import { PLANT_KNOWLEDGE_BASE } from '../data/plants.ts';
import type { PlantMonograph, RetrievedChunk } from '../types/plant.ts';
import { getGeminiClient } from './gemini.ts';

interface IndexedChunk {
  plantId: string;
  commonName: string;
  scientificName: string;
  otherCommonNames: string[];
  section: string;
  text: string;
  embedding?: number[];
}

function buildKnowledgeChunks(plants: PlantMonograph[]): IndexedChunk[] {
  const chunks: IndexedChunk[] = [];

  for (const plant of plants) {
    chunks.push({
      plantId: plant.id,
      commonName: plant.commonName,
      scientificName: plant.scientificName,
      otherCommonNames: plant.otherCommonNames,
      section: 'Botany, Morphology & Active Compounds',
      text: [
        `${plant.commonName} (${plant.scientificName}), Family: ${plant.family}. Also known as: ${plant.otherCommonNames.join(', ')}.`,
        `Part used: ${plant.partUsed}. Habitat: ${plant.habitat}`,
        `Morphology: ${plant.morphology}`,
        `Overview: ${plant.description}`,
        `Active Phytochemicals: ${plant.activeCompounds.map((c) => `${c.name} (${c.chemicalClass}): ${c.notes}`).join(' ')}`,
      ].join('\n'),
    });

    chunks.push({
      plantId: plant.id,
      commonName: plant.commonName,
      scientificName: plant.scientificName,
      otherCommonNames: plant.otherCommonNames,
      section: 'Traditional Uses vs. Clinical Research',
      text: [
        `${plant.commonName} (${plant.scientificName}) — Evidence Tier: ${plant.evidenceTier}.`,
        `Traditional / Historical Uses: ${plant.traditionalUses.map((u) => `[${u.system}] ${u.use} (${u.context})`).join(' ')}`,
        `Evidence-Based Scientific Research: ${plant.evidenceBasedResearch.map((r) => `${r.area} (${r.evidenceLevel} evidence, ${r.citation}): ${r.summary}`).join(' ')}`,
      ].join('\n'),
    });

    chunks.push({
      plantId: plant.id,
      commonName: plant.commonName,
      scientificName: plant.scientificName,
      otherCommonNames: plant.otherCommonNames,
      section: 'Safety Precautions, Limitations & References',
      text: [
        `${plant.commonName} (${plant.scientificName}) Safety & Limitations.`,
        `Safety Precautions & Contraindications: ${plant.safetyPrecautions.join(' ')}`,
        `Evidence Limitations: ${plant.evidenceLimitations}`,
        `References: ${plant.references.join(' | ')}`,
      ].join('\n'),
    });
  }

  return chunks;
}

const KNOWLEDGE_CHUNKS: IndexedChunk[] = buildKnowledgeChunks(PLANT_KNOWLEDGE_BASE);
let embeddingsReadyPromise: Promise<boolean> | null = null;

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

async function ensureChunkEmbeddings(): Promise<boolean> {
  if (KNOWLEDGE_CHUNKS.every((c) => Array.isArray(c.embedding) && c.embedding.length > 0)) {
    return true;
  }

  if (!embeddingsReadyPromise) {
    embeddingsReadyPromise = (async () => {
      try {
        const ai = getGeminiClient();
        const batchSize = 20;
        const batches: IndexedChunk[][] = [];
        for (let i = 0; i < KNOWLEDGE_CHUNKS.length; i += batchSize) {
          batches.push(KNOWLEDGE_CHUNKS.slice(i, i + batchSize));
        }
        await Promise.all(
          batches.map(async (batch) => {
            const response = await ai.models.embedContent({
              model: 'gemini-embedding-2',
              contents: batch.map((c) => c.text),
            });
            const vectors = response.embeddings ?? [];
            batch.forEach((chunk, idx) => {
              const values = vectors[idx]?.values;
              if (values && values.length > 0) {
                chunk.embedding = values;
              }
            });
          }),
        );
        return KNOWLEDGE_CHUNKS.every((c) => Array.isArray(c.embedding) && c.embedding.length > 0);
      } catch (err) {
        console.warn('Embedding index unavailable, using lexical retrieval fallback:', err);
        embeddingsReadyPromise = null;
        return false;
      }
    })();
  }

  return embeddingsReadyPromise;
}

function lexicalScore(query: string, chunk: IndexedChunk): number {
  const qLower = query.toLowerCase();
  const tokens = qLower
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3);

  const textLower = chunk.text.toLowerCase();
  let score = 0;

  if (
    textLower.includes(chunk.commonName.toLowerCase()) &&
    qLower.includes(chunk.commonName.toLowerCase().split(' ')[0])
  ) {
    score += 0.35;
  }

  for (const alias of chunk.otherCommonNames) {
    if (qLower.includes(alias.toLowerCase())) {
      score += 0.4;
    }
  }

  if (qLower.includes(chunk.scientificName.toLowerCase())) {
    score += 0.5;
  }

  for (const token of tokens) {
    if (textLower.includes(token)) {
      score += 0.08;
    }
  }

  return Math.min(0.99, score);
}

export async function retrieveKnowledgeChunks(
  query: string,
  focusPlantId?: string | null,
  topK = 5,
): Promise<{
  chunks: RetrievedChunk[];
  method: 'gemini-embedding-2' | 'lexical-fallback';
}> {
  const useVectors = await ensureChunkEmbeddings();

  if (useVectors) {
    try {
      const ai = getGeminiClient();
      const queryRes = await ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents: query,
      });
      const queryVector = queryRes.embeddings?.[0]?.values;

      if (queryVector && queryVector.length > 0) {
        const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
          let sim = chunk.embedding ? cosineSimilarity(queryVector, chunk.embedding) : 0;
          if (focusPlantId && chunk.plantId === focusPlantId) {
            sim += 0.14;
          }
          const qLower = query.toLowerCase();
          if (
            qLower.includes(chunk.scientificName.toLowerCase()) ||
            chunk.otherCommonNames.some((n) => qLower.includes(n.toLowerCase()))
          ) {
            sim += 0.1;
          }
          return { chunk, score: Math.min(0.99, Math.max(0, sim)) };
        })
          .sort((a, b) => b.score - a.score)
          .slice(0, topK);

        return {
          method: 'gemini-embedding-2',
          chunks: scored.map(({ chunk, score }) => ({
            plantId: chunk.plantId,
            commonName: chunk.commonName,
            scientificName: chunk.scientificName,
            section: chunk.section,
            excerpt: chunk.text,
            score: Number(score.toFixed(3)),
          })),
        };
      }
    } catch (err) {
      console.warn('Query embedding failed, falling back to lexical retrieval:', err);
    }
  }

  const scoredLexical = KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = lexicalScore(query, chunk);
    if (focusPlantId && chunk.plantId === focusPlantId) {
      score = Math.min(0.99, score + 0.35);
    }
    return { chunk, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return {
    method: 'lexical-fallback',
    chunks: scoredLexical.map(({ chunk, score }) => ({
      plantId: chunk.plantId,
      commonName: chunk.commonName,
      scientificName: chunk.scientificName,
      section: chunk.section,
      excerpt: chunk.text,
      score: Number(score.toFixed(3)),
    })),
  };
}
