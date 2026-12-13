import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Type, ThinkingLevel } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { PLANT_KNOWLEDGE_BASE } from './src/data/plants.ts';
import {
  formatGeminiHttpError,
  generateContentWithRetry,
} from './src/server/gemini.ts';
import { retrieveKnowledgeChunks } from './src/server/rag.ts';
import type { IdentificationResult } from './src/types/plant.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '50mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', speciesCount: PLANT_KNOWLEDGE_BASE.length });
  });

  app.get('/api/plants', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';

    let results = PLANT_KNOWLEDGE_BASE;

    if (category && category !== 'All') {
      results = results.filter((p) => p.category === category);
    }

    if (q) {
      results = results.filter((p) => {
        const haystack = [
          p.commonName,
          p.scientificName,
          p.family,
          ...p.otherCommonNames,
          ...p.activeCompounds.map((c) => c.name),
          ...p.traditionalUses.map((u) => u.use),
          ...p.evidenceBasedResearch.map((r) => r.area),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    res.json({ plants: results, total: results.length });
  });

  app.get('/api/plants/:id', (req, res) => {
    const plant = PLANT_KNOWLEDGE_BASE.find((p) => p.id === req.params.id);
    if (!plant) {
      res.status(404).json({ error: 'Plant monograph not found.' });
      return;
    }
    res.json({ plant });
  });

  app.post('/api/identify', async (req, res) => {
    try {
      const { imageBase64, mimeType, notes } = req.body as {
        imageBase64?: string;
        mimeType?: string;
        notes?: string;
      };

      if (!imageBase64 || typeof imageBase64 !== 'string') {
        res.status(400).json({ error: 'An uploaded plant image is required.' });
        return;
      }

      const dataUrlMatch = /^data:([^;,]+);base64,/i.exec(imageBase64);
      const cleanBase64 = imageBase64.includes(',')
        ? imageBase64.split(',')[1]
        : imageBase64;

      const rawMime = (
        dataUrlMatch?.[1] ||
        (typeof mimeType === 'string' ? mimeType : '') ||
        'image/jpeg'
      )
        .trim()
        .toLowerCase();

      const resolvedMime = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
      const supportedImageMimes = new Set([
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/heic',
        'image/heif',
      ]);

      if (!supportedImageMimes.has(resolvedMime)) {
        res.status(400).json({
          error: `Unsupported image format (${resolvedMime}). Please upload a JPEG, PNG, or WebP photograph.`,
        });
        return;
      }

      const visionPrompt = [
        'Identify the botanical specimen in this photograph accurately and concisely.',
        'If it is NOT a plant/herb/rhizome/flower/seed, set isPlant=false and explain briefly in uncertaintyNote.',
        notes ? `Field notes: ${notes}` : '',
        'Return up to 3 concise visualMorphologyObserved traits from the photo and 2 differentialLookAlikes.',
      ]
        .filter(Boolean)
        .join('\n');

      const visionResponse = await generateContentWithRetry({
        primaryModel: 'gemini-3.5-flash-lite',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: resolvedMime,
                data: cleanBase64,
              },
            },
            { text: visionPrompt },
          ],
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isPlant: { type: Type.BOOLEAN },
              identifiedCommonName: { type: Type.STRING },
              identifiedScientificName: { type: Type.STRING },
              botanicalFamily: { type: Type.STRING },
              confidencePercent: { type: Type.NUMBER },
              visualMorphologyObserved: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              differentialLookAlikes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              uncertaintyNote: { type: Type.STRING },
            },
            required: [
              'isPlant',
              'identifiedCommonName',
              'identifiedScientificName',
              'botanicalFamily',
              'confidencePercent',
              'visualMorphologyObserved',
              'differentialLookAlikes',
              'uncertaintyNote',
            ],
          },
        },
      });

      const baseVision = JSON.parse((visionResponse.text ?? '{}').trim()) as {
        isPlant: boolean;
        identifiedCommonName: string;
        identifiedScientificName: string;
        botanicalFamily: string;
        confidencePercent: number;
        visualMorphologyObserved: string[];
        differentialLookAlikes: string[];
        uncertaintyNote: string;
      };

      if (!baseVision.isPlant) {
        const nonPlantResult: IdentificationResult = {
          ...baseVision,
          matchedPlantId: null,
          otherCommonNames: [],
          description: '',
          leafDescription: '',
          partUsedAndHabitat: '',
          medicinalSystemsUsedIn: [],
          activeCompounds: [],
          traditionalUses: [],
          evidenceBasedSummary: '',
          safetyPrecautions: [],
          evidenceLimitations: '',
        };
        res.json({ result: nonPlantResult });
        return;
      }

      // Deterministic 0ms catalog match across scientific name, common name, and synonyms
      const sciLower = (baseVision.identifiedScientificName || '').toLowerCase();
      const comLower = (baseVision.identifiedCommonName || '').toLowerCase();
      const matched =
        PLANT_KNOWLEDGE_BASE.find((p) => {
          const pSci = p.scientificName.toLowerCase();
          const pCom = p.commonName.toLowerCase();
          if (sciLower && (sciLower.includes(pSci) || pSci.includes(sciLower))) {
            return true;
          }
          if (comLower && (comLower.includes(pCom) || pCom.includes(comLower))) {
            return true;
          }
          return p.otherCommonNames.some((alias) => {
            const a = alias.toLowerCase();
            return (sciLower && sciLower.includes(a)) || (comLower && comLower.includes(a));
          });
        }) ?? null;

      if (matched) {
        const hydratedResult: IdentificationResult = {
          isPlant: true,
          identifiedCommonName: baseVision.identifiedCommonName || matched.commonName,
          otherCommonNames: matched.otherCommonNames,
          identifiedScientificName: matched.scientificName,
          botanicalFamily: matched.family,
          confidencePercent: baseVision.confidencePercent,
          matchedPlantId: matched.id,
          visualMorphologyObserved: baseVision.visualMorphologyObserved,
          differentialLookAlikes: baseVision.differentialLookAlikes,
          description: matched.description,
          leafDescription: matched.morphology,
          partUsedAndHabitat: `Part Used: ${matched.partUsed}. Habitat: ${matched.habitat}`,
          medicinalSystemsUsedIn: Array.from(
            new Set([
              ...matched.traditionalUses.map((u) => u.system),
              `Modern Phytotherapy (${matched.evidenceTier})`,
            ]),
          ),
          activeCompounds: matched.activeCompounds.map(
            (c) => `${c.name} (${c.chemicalClass})`,
          ),
          traditionalUses: matched.traditionalUses.map(
            (u) => `${u.system}: ${u.use} — ${u.context}`,
          ),
          evidenceBasedSummary: matched.evidenceBasedResearch
            .map((r) => `${r.area} (${r.evidenceLevel} evidence, ${r.citation}): ${r.summary}`)
            .join(' '),
          safetyPrecautions: matched.safetyPrecautions,
          evidenceLimitations: matched.evidenceLimitations,
          uncertaintyNote: baseVision.uncertaintyNote,
        };
        res.json({ result: hydratedResult });
        return;
      }

      // Fast text-only enrichment for external species not in the 20-species catalog
      const enrichPrompt = [
        `Provide concise educational botanical and ethnopharmacological details for ${baseVision.identifiedCommonName} (${baseVision.identifiedScientificName}, Family: ${baseVision.botanicalFamily}).`,
        'Include: otherCommonNames (regional/common names it is called), description (plant overview), leafDescription (leaf shape, margin, venation, arrangement, and stem/flower traits), partUsedAndHabitat, medicinalSystemsUsedIn, activeCompounds, traditionalUses, evidenceBasedSummary (distinguishing traditional uses from clinical research), safetyPrecautions (side effects, contraindications, risks it can cause), and evidenceLimitations.',
        'Educational reference only: never diagnose or recommend consuming/applying plants as medical treatment.',
      ].join('\n');

      const enrichResponse = await generateContentWithRetry({
        primaryModel: 'gemini-3.5-flash-lite',
        contents: enrichPrompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              otherCommonNames: { type: Type.ARRAY, items: { type: Type.STRING } },
              description: { type: Type.STRING },
              leafDescription: { type: Type.STRING },
              partUsedAndHabitat: { type: Type.STRING },
              medicinalSystemsUsedIn: { type: Type.ARRAY, items: { type: Type.STRING } },
              activeCompounds: { type: Type.ARRAY, items: { type: Type.STRING } },
              traditionalUses: { type: Type.ARRAY, items: { type: Type.STRING } },
              evidenceBasedSummary: { type: Type.STRING },
              safetyPrecautions: { type: Type.ARRAY, items: { type: Type.STRING } },
              evidenceLimitations: { type: Type.STRING },
            },
            required: [
              'otherCommonNames',
              'description',
              'leafDescription',
              'partUsedAndHabitat',
              'medicinalSystemsUsedIn',
              'activeCompounds',
              'traditionalUses',
              'evidenceBasedSummary',
              'safetyPrecautions',
              'evidenceLimitations',
            ],
          },
        },
      });

      const details = JSON.parse((enrichResponse.text ?? '{}').trim()) as Partial<IdentificationResult>;

      const externalResult: IdentificationResult = {
        isPlant: true,
        identifiedCommonName: baseVision.identifiedCommonName,
        otherCommonNames: details.otherCommonNames ?? [],
        identifiedScientificName: baseVision.identifiedScientificName,
        botanicalFamily: baseVision.botanicalFamily,
        confidencePercent: baseVision.confidencePercent,
        matchedPlantId: null,
        visualMorphologyObserved: baseVision.visualMorphologyObserved,
        differentialLookAlikes: baseVision.differentialLookAlikes,
        description: details.description ?? '',
        leafDescription: details.leafDescription ?? '',
        partUsedAndHabitat: details.partUsedAndHabitat ?? '',
        medicinalSystemsUsedIn: details.medicinalSystemsUsedIn ?? [],
        activeCompounds: details.activeCompounds ?? [],
        traditionalUses: details.traditionalUses ?? [],
        evidenceBasedSummary: details.evidenceBasedSummary ?? '',
        safetyPrecautions: details.safetyPrecautions ?? [],
        evidenceLimitations: details.evidenceLimitations ?? '',
        uncertaintyNote: baseVision.uncertaintyNote,
      };

      res.json({ result: externalResult });
    } catch (error: unknown) {
      console.error('Plant identification error:', error);
      const { statusCode, message } = formatGeminiHttpError(
        error,
        'Failed to identify plant specimen.',
      );
      res.status(statusCode).json({ error: message });
    }
  });

  app.post('/api/assistant', async (req, res) => {
    try {
      const { message, history, focusPlantId } = req.body as {
        message?: string;
        history?: Array<{ role: 'user' | 'assistant'; content: string }>;
        focusPlantId?: string | null;
      };

      if (!message || typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'A question message is required.' });
        return;
      }

      const trimmedMessage = message.trim();
      const { chunks, method } = await retrieveKnowledgeChunks(
        trimmedMessage,
        focusPlantId,
        5,
      );

      const contextBlock = chunks
        .map(
          (c, i) =>
            `[Source ${i + 1}: ${c.commonName} (${c.scientificName}) — ${c.section}]\n${c.excerpt}`,
        )
        .join('\n\n---\n\n');

      const recentHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .map((h) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.content}`)
            .join('\n')
        : '';

      const systemInstruction = [
        'You are a scholarly botanical and ethnopharmacology educational research assistant for Medicinal Plant AI.',
        'Ground your answers primarily in the Retrieved Knowledge Base Sources provided below.',
        'Cite sources inline using [Common Name — Scientific Name] whenever referencing monograph details.',
        'MANDATORY SCIENTIFIC & SAFETY RULES:',
        '1. Clearly separate documented Traditional / Historical Uses from Evidence-Based Scientific Research.',
        '2. Mention safety precautions, drug interactions, and evidence limitations whenever relevant.',
        '3. This platform is strictly educational. Never diagnose any disease, never prescribe dosages, and never recommend consuming or applying plants as a medical treatment. Advise consulting a qualified healthcare professional for personal health decisions.',
        '4. If a user asks about a plant or clinical claim not covered in the retrieved sources, explicitly state what is outside the curated 20-species knowledge base.',
      ].join('\n');

      const userPrompt = [
        recentHistory ? `Recent conversation:\n${recentHistory}\n` : '',
        `Retrieved Knowledge Base Sources:\n${contextBlock}`,
        `\nUser Question: ${trimmedMessage}`,
      ]
        .filter(Boolean)
        .join('\n');

      const response = await generateContentWithRetry({
        contents: userPrompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response received from AI model.' });
        return;
      }

      res.json({
        reply,
        sources: chunks,
        retrievalMethod: method,
      });
    } catch (error: unknown) {
      console.error('RAG assistant error:', error);
      const { statusCode, message } = formatGeminiHttpError(
        error,
        'Failed to generate assistant response.',
      );
      res.status(statusCode).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Medicinal Plant AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
