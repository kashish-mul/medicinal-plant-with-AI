import {
  GoogleGenAI,
  type GenerateContentConfig,
  type GenerateContentParameters,
  type GenerateContentResponse,
} from '@google/genai';

let cachedClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }

  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  return cachedClient;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

function extractRawErrorDetails(error: unknown): {
  statusCode?: number;
  statusText?: string;
  message: string;
} {
  if (!(error instanceof Error)) {
    return { message: String(error) };
  }

  const msg = error.message || 'Upstream AI service error.';
  const statusMatch = /"code"\s*:\s*(\d{3})/.exec(msg);
  const statusStrMatch = /"status"\s*:\s*"([A-Z_]+)"/.exec(msg);
  const nestedMsgMatch = /"message"\s*:\s*"([^"]+)"/.exec(msg);

  const anyErr = error as { status?: number; code?: number };
  const statusCode =
    anyErr.status ??
    anyErr.code ??
    (statusMatch ? Number(statusMatch[1]) : undefined);

  return {
    statusCode,
    statusText: statusStrMatch?.[1],
    message: nestedMsgMatch?.[1] || msg,
  };
}

function isTransientCapacityError(error: unknown): boolean {
  const { statusCode, statusText, message } = extractRawErrorDetails(error);
  const lower = message.toLowerCase();
  return (
    statusCode === 503 ||
    statusCode === 502 ||
    statusCode === 504 ||
    statusCode === 500 ||
    statusCode === 429 ||
    statusText === 'UNAVAILABLE' ||
    statusText === 'RESOURCE_EXHAUSTED' ||
    lower.includes('high demand') ||
    lower.includes('unavailable') ||
    lower.includes('temporarily') ||
    lower.includes('timed out') ||
    lower.includes('fetch failed') ||
    lower.includes('econnreset')
  );
}

export async function generateContentWithRetry(params: {
  contents: GenerateContentParameters['contents'];
  config?: GenerateContentConfig;
  primaryModel?: 'gemini-3.5-flash-lite' | 'gemini-4-hydrogen';
}): Promise<GenerateContentResponse> {
  const ai = getGeminiClient();
  const primaryModel = params.primaryModel ?? 'gemini-4-hydrogen';
  const fallbackModel =
    primaryModel === 'gemini-3.5-flash-lite'
      ? 'gemini-4-hydrogen'
      : 'gemini-3.5-flash-lite';

  const buildConfigForModel = (model: string): GenerateContentConfig | undefined => {
    if (!params.config) return undefined;
    if (model === 'gemini-3.5-flash-lite') {
      const { thinkingConfig: _omit, ...rest } = params.config;
      return rest;
    }
    return params.config;
  };

  let lastError: unknown;

  // Attempt primary model (short retry only if not 503 high-demand; on 503 fail over immediately)
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const timeoutMs = primaryModel === 'gemini-3.5-flash-lite' ? 18000 : 25000;
      return await withTimeout(
        ai.models.generateContent({
          model: primaryModel,
          contents: params.contents,
          config: buildConfigForModel(primaryModel),
        }),
        timeoutMs,
        primaryModel,
      );
    } catch (error) {
      lastError = error;
      if (!isTransientCapacityError(error)) {
        throw error;
      }
      const { statusCode, statusText, message } = extractRawErrorDetails(error);
      const isCapacitySpike =
        statusCode === 503 ||
        statusText === 'UNAVAILABLE' ||
        message.toLowerCase().includes('high demand') ||
        message.toLowerCase().includes('timed out');
      // Immediately switch to fallback model on 503/timeout instead of waiting
      if (isCapacitySpike || attempt === 1) {
        break;
      }
      await sleep(500);
    }
  }

  // Fallback model attempt
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await withTimeout(
        ai.models.generateContent({
          model: fallbackModel,
          contents: params.contents,
          config: buildConfigForModel(fallbackModel),
        }),
        25000,
        fallbackModel,
      );
    } catch (error) {
      lastError = error;
      if (!isTransientCapacityError(error) || attempt === 1) {
        throw error;
      }
      await sleep(700 + Math.floor(Math.random() * 250));
    }
  }

  throw lastError;
}

export function formatGeminiHttpError(
  error: unknown,
  fallbackMessage: string,
): { statusCode: number; message: string } {
  const details = extractRawErrorDetails(error);
  const lower = details.message.toLowerCase();

  if (lower.includes('timed out')) {
    return {
      statusCode: 504,
      message:
        'The AI model took longer than expected to respond. Please click Try Again (or choose Max 1024 px for large photos).',
    };
  }

  if (
    details.statusCode === 503 ||
    details.statusText === 'UNAVAILABLE' ||
    lower.includes('high demand')
  ) {
    return {
      statusCode: 503,
      message:
        'The AI model is temporarily experiencing high demand. Automatic retries and fallback were attempted — please click Try Again in a few seconds.',
    };
  }

  if (
    details.statusCode === 429 ||
    details.statusText === 'RESOURCE_EXHAUSTED'
  ) {
    return {
      statusCode: 429,
      message:
        'API request quota or rate limit was reached temporarily. Please wait a moment and try again.',
    };
  }

  if (
    details.statusCode === 403 ||
    details.statusText === 'PERMISSION_DENIED' ||
    details.statusText === 'API_KEY_INVALID'
  ) {
    return {
      statusCode: details.statusCode || 403,
      message:
        'Gemini API key permission issue. Please verify your API key in Settings > Secrets.',
    };
  }

  return {
    statusCode: details.statusCode && details.statusCode >= 400 ? details.statusCode : 500,
    message: details.message || fallbackMessage,
  };
}
