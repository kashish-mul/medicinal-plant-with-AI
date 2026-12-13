export type PlantCategory =
  | 'Adaptogenic & Nervous'
  | 'Anti-inflammatory & Immune'
  | 'Digestive & Metabolic'
  | 'Topical & Dermal'
  | 'Cognitive & Vascular';

export type EvidenceTier =
  | 'Clinical & Traditional'
  | 'Moderate Clinical Evidence'
  | 'Preclinical & Traditional';

export type PlateVariant =
  | 'pinnate'
  | 'lanceolate'
  | 'umbel'
  | 'rosette'
  | 'ovate'
  | 'bilobed';

export interface ActiveCompound {
  name: string;
  chemicalClass: string;
  notes: string;
}

export interface TraditionalUse {
  system: string;
  use: string;
  context: string;
}

export interface EvidenceStudy {
  area: string;
  summary: string;
  evidenceLevel: 'Strong' | 'Moderate' | 'Preliminary';
  citation: string;
}

export interface PlantMonograph {
  id: string;
  accessionCode: string;
  commonName: string;
  otherCommonNames: string[];
  scientificName: string;
  family: string;
  category: PlantCategory;
  evidenceTier: EvidenceTier;
  imageUrl: string | null;
  plateVariant: PlateVariant;
  partUsed: string;
  habitat: string;
  morphology: string;
  description: string;
  activeCompounds: ActiveCompound[];
  traditionalUses: TraditionalUse[];
  evidenceBasedResearch: EvidenceStudy[];
  safetyPrecautions: string[];
  evidenceLimitations: string;
  references: string[];
}

export interface IdentificationResult {
  isPlant: boolean;
  identifiedCommonName: string;
  otherCommonNames?: string[];
  identifiedScientificName: string;
  botanicalFamily: string;
  confidencePercent: number;
  matchedPlantId: string | null;
  visualMorphologyObserved: string[];
  differentialLookAlikes: string[];
  description: string;
  leafDescription?: string;
  partUsedAndHabitat?: string;
  medicinalSystemsUsedIn?: string[];
  activeCompounds: string[];
  traditionalUses: string[];
  evidenceBasedSummary: string;
  safetyPrecautions: string[];
  evidenceLimitations: string;
  uncertaintyNote: string;
}

export interface IdentificationHistoryItem {
  id: string;
  timestamp: string;
  imagePreview: string;
  notes: string;
  result: IdentificationResult;
}

export interface SavedPlantRecord {
  plantId: string;
  savedAt: string;
  personalNotes: string;
}

export interface RetrievedChunk {
  plantId: string;
  commonName: string;
  scientificName: string;
  section: string;
  excerpt: string;
  score: number;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: RetrievedChunk[];
  retrievalMethod?: 'gemini-embedding-2' | 'lexical-fallback';
}
