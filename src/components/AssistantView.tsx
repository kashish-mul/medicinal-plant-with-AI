import { BookOpen, Loader2, Send, ShieldAlert, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { AssistantMessage, PlantMonograph, RetrievedChunk } from '../types/plant.ts';

interface AssistantViewProps {
  plants: PlantMonograph[];
  messages: AssistantMessage[];
  focusPlantId: string | null;
  pendingPrompt: string | null;
  onConsumePendingPrompt: () => void;
  onChangeFocusPlant: (plantId: string | null) => void;
  onUpdateMessages: (messages: AssistantMessage[]) => void;
  onOpenMonograph: (plant: PlantMonograph) => void;
}

const SUGGESTED_QUESTIONS = [
  'Compare the clinical evidence vs. traditional uses of Turmeric (Curcuma longa) and Ginger.',
  'Which plants in the knowledge base have notable drug interactions or hepatotoxicity warnings?',
  'How do Centella asiatica and Bacopa monnieri differ botanically and pharmacologically?',
  'What does clinical research say about Ashwagandha for perceived stress and sleep?',
];

function FormattedReply({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-2 text-sm text-[#1E2B23] leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;

        // Render **bold** segments safely without raw HTML injection
        const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
        const rendered = parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={j} className="font-semibold text-[#111C15]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={j}>{part}</span>;
        });

        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-2">
              <span className="text-[#1B4D3E] mt-1.5 text-[10px]" aria-hidden="true">
                ■
              </span>
              <div className="flex-1">{rendered.slice(0).map((node, idx) => (idx === 0 && typeof trimmed === 'string' ? node : node))}</div>
            </div>
          );
        }

        if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
          return (
            <h4 key={i} className="font-display text-base font-semibold text-[#111C15] pt-1">
              {trimmed.replace(/^#{2,3}\s+/, '')}
            </h4>
          );
        }

        return <p key={i}>{rendered}</p>;
      })}
    </div>
  );
}

export function AssistantView({
  plants,
  messages,
  focusPlantId,
  pendingPrompt,
  onConsumePendingPrompt,
  onChangeFocusPlant,
  onUpdateMessages,
  onOpenMonograph,
}: AssistantViewProps) {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const latestSources: RetrievedChunk[] = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'assistant' && messages[i].sources?.length) {
        return messages[i].sources ?? [];
      }
    }
    return [];
  })();

  const latestMethod = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'assistant' && messages[i].retrievalMethod) {
        return messages[i].retrievalMethod;
      }
    }
    return null;
  })();

  useEffect(() => {
    if (pendingPrompt) {
      setInput(pendingPrompt);
      onConsumePendingPrompt();
    }
  }, [pendingPrompt, onConsumePendingPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isSending]);

  async function sendMessage(textToSend?: string) {
    const content = (textToSend ?? input).trim();
    if (!content || isSending) return;

    setErrorMsg(null);
    setLastFailedPrompt(null);
    if (!textToSend) setInput('');

    const lastMsg = messages[messages.length - 1];
    const isRetryOfLastUser =
      lastMsg && lastMsg.role === 'user' && lastMsg.content === content;

    const nextMessages = isRetryOfLastUser
      ? messages
      : [
          ...messages,
          {
            id: `msg_${Date.now()}`,
            role: 'user' as const,
            content,
            timestamp: new Date().toISOString(),
          },
        ];

    if (!isRetryOfLastUser) {
      onUpdateMessages(nextMessages);
    }
    setIsSending(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          focusPlantId,
          history: nextMessages.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const rawText = await res.text();
      let data: {
        reply?: string;
        sources?: RetrievedChunk[];
        retrievalMethod?: 'gemini-embedding-2' | 'lexical-fallback';
        error?: string;
      } = {};
      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        throw new Error(
          'The AI Assistant requires the Node.js backend server with GEMINI_API_KEY configured. On static hosts like GitHub Pages, use the Knowledge Base and Dashboard.',
        );
      }

      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Assistant request failed.');
      }

      const assistantMessage: AssistantMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
        sources: data.sources,
        retrievalMethod: data.retrievalMethod,
      };

      onUpdateMessages([...nextMessages, assistantMessage]);
    } catch (err) {
      setLastFailedPrompt(content);
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach AI assistant.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#DCE2DA] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#4B6053]">
            Retrieval-Augmented Generation · Curated Monograph Grounding
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111C15] mt-1">
            Botanical Research Assistant
          </h1>
          <p className="text-sm text-[#47584D] mt-2 max-w-2xl">
            Ask questions about morphology, active phytochemicals, clinical trial limitations,
            and drug interactions. Responses retrieve directly from the 20-species knowledge base
            with explicit citations.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => onUpdateMessages([])}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-[#CFD8CE] text-[#394A40] hover:bg-[#F1F4F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Conversation
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Context + Retrieved Sources */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-[#DCE2DA] p-5 space-y-3">
            <label htmlFor="focus-plant" className="block text-xs font-semibold text-[#111C15]">
              Species Context Focus
            </label>
            <select
              id="focus-plant"
              value={focusPlantId ?? ''}
              onChange={(e) => onChangeFocusPlant(e.target.value || null)}
              className="w-full px-3 py-2 text-sm bg-[#F8FAF7] border border-[#CFD8CE] text-[#111C15] focus:outline-none focus:border-[#1B4D3E]"
            >
              <option value="">All 20 Curated Species</option>
              {plants.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.commonName} ({p.scientificName})
                </option>
              ))}
            </select>
            <p className="text-xs text-[#54665A] leading-relaxed">
              Locking focus boosts retrieval priority for that species while still referencing
              relevant cross-species safety or pharmacological comparisons.
            </p>
          </div>

          <div className="bg-white border border-[#DCE2DA] p-5 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#394A40]">
              Suggested Research Queries
            </h2>
            <div className="space-y-2">
              {SUGGESTED_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={isSending}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left p-2.5 text-xs text-[#243229] bg-[#F8FAF7] border border-[#E2E7E0] hover:border-[#1B4D3E] hover:bg-[#F1F4F0] transition-colors leading-relaxed cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#DCE2DA] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#394A40]">
                Retrieved Sources
              </h2>
              {latestMethod && (
                <span className="text-[11px] font-mono text-[#5B6E62]">
                  {latestMethod === 'gemini-embedding-2' ? 'Vector RAG' : 'Lexical RAG'}
                </span>
              )}
            </div>

            {latestSources.length === 0 ? (
              <p className="text-xs text-[#5B6E62] leading-relaxed">
                Retrieved monograph passages and similarity scores will appear here after your
                first question.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {latestSources.map((src, i) => {
                  const plant = plants.find((p) => p.id === src.plantId);
                  return (
                    <li
                      key={`${src.plantId}-${i}`}
                      className="p-3 bg-[#F8FAF7] border border-[#E2E7E0] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#111C15] truncate">
                          {src.commonName}
                        </span>
                        <span className="font-mono tabular-nums text-[11px] text-[#1B4D3E] shrink-0">
                          {(src.score * 100).toFixed(0)}% match
                        </span>
                      </div>
                      <div className="text-[11px] text-[#54665A]">{src.section}</div>
                      {plant && (
                        <button
                          type="button"
                          onClick={() => onOpenMonograph(plant)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1B4D3E] hover:underline pt-1 cursor-pointer"
                        >
                          <BookOpen className="w-3 h-3" />
                          Open Monograph
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>

        {/* Right Stage: Chat Interface */}
        <section className="lg:col-span-8 bg-white border border-[#DCE2DA] flex flex-col min-h-[580px] max-h-[75vh]">
          <div className="px-5 py-3 bg-[#FDF8F2] border-b border-[#E8D5BD] flex items-center gap-2 text-xs text-[#542F10]">
            <ShieldAlert className="w-4 h-4 text-[#9A4A0B] shrink-0" />
            <span>
              Educational information only — does not diagnose conditions or recommend plants as
              medical treatment.
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.length === 0 ? (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-10 h-10 bg-[#F3F5F1] border border-[#DCE2DA] flex items-center justify-center text-[#1B4D3E]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl font-semibold text-[#111C15]">
                  Ask a Botanical or Ethnopharmacology Question
                </h2>
                <p className="text-sm text-[#54665A] max-w-md leading-relaxed">
                  Every query embeds against our 60-passage curated plant archive to surface
                  verified phytochemistry, traditional context, clinical trial findings, and
                  contraindications.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div className="text-[11px] font-mono text-[#627468] mb-1">
                    {msg.role === 'user' ? 'Researcher' : 'Botanical RAG Assistant'}
                  </div>
                  <div
                    className={`max-w-[90%] p-4 border ${
                      msg.role === 'user'
                        ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                        : 'bg-[#F8FAF7] text-[#111C15] border-[#DCE2DA]'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <FormattedReply text={msg.content} />
                    )}
                  </div>
                </div>
              ))
            )}

            {isSending && (
              <div className="flex items-start gap-2.5 text-xs text-[#47584D]">
                <Loader2 className="w-4 h-4 animate-spin text-[#1B4D3E]" />
                <span>Retrieving botanical passages and synthesizing grounded response...</span>
              </div>
            )}

            {errorMsg && (
              <div
                className="bg-[#FEF2F2] border border-[#FECACA] p-3 text-xs text-[#991B1B] flex items-center justify-between gap-3"
                role="alert"
              >
                <span>{errorMsg}</span>
                {lastFailedPrompt && !isSending && (
                  <button
                    type="button"
                    onClick={() => sendMessage(lastFailedPrompt)}
                    className="px-2.5 py-1 bg-white border border-[#FCA5A5] text-[#991B1B] font-medium hover:bg-[#FEE2E2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Try Again
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 border-t border-[#DCE2DA] bg-[#FAFBF9] flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSending}
              placeholder="Ask about plant compounds, evidence levels, interactions, or morphology..."
              aria-label="Ask the botanical AI assistant"
              className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-[#CFD8CE] text-[#111C15] placeholder:text-[#7E8E84] focus:outline-none focus:border-[#1B4D3E]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
