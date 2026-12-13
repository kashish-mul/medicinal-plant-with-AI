import {
  AlertTriangle,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  ImagePlus,
  Loader2,
  MessageSquare,
  RotateCcw,
  Search,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import { useRef, useState } from 'react';
import type {
  IdentificationHistoryItem,
  IdentificationResult,
  PlantMonograph,
} from '../types/plant.ts';
import { createCompactThumbnail } from '../lib/storage.ts';

interface IdentifyStudioProps {
  plants: PlantMonograph[];
  savedPlantIds: Set<string>;
  onIdentificationComplete: (item: IdentificationHistoryItem) => void;
  onToggleSavePlant: (plantId: string) => void;
  onOpenMonograph: (plant: PlantMonograph) => void;
  onAskAssistant: (plantId: string | null, prefillPrompt?: string) => void;
  activeHistorySelection: IdentificationHistoryItem | null;
  onClearHistorySelection: () => void;
  uploadInputRef: React.RefObject<HTMLInputElement | null>;
}

const SAMPLE_SPECIMENS = [
  {
    id: 'ocimum-tenuiflorum',
    label: 'Holy Basil (Tulsi)',
    scientificName: 'Ocimum tenuiflorum',
    url: './src/assets/images/specimen_tulsi_1797157321423.jpg',
  },
  {
    id: 'curcuma-longa',
    label: 'Turmeric Rhizome',
    scientificName: 'Curcuma longa',
    url: './src/assets/images/specimen_turmeric_1797157322101.jpg',
  },
  {
    id: 'withania-somnifera',
    label: 'Ashwagandha',
    scientificName: 'Withania somnifera',
    url: './src/assets/images/specimen_ashwagandha_1797157321843.jpg',
  },
  {
    id: 'azadirachta-indica',
    label: 'Neem Leaflets',
    scientificName: 'Azadirachta indica',
    url: './src/assets/images/specimen_neem_1797157322310.jpg',
  },
  {
    id: 'aloe-vera',
    label: 'Aloe Vera Cut',
    scientificName: 'Aloe vera',
    url: './src/assets/images/specimen_aloe_1797157322896.jpg',
  },
];

export function IdentifyStudio({
  plants,
  savedPlantIds,
  onIdentificationComplete,
  onToggleSavePlant,
  onOpenMonograph,
  onAskAssistant,
  activeHistorySelection,
  onClearHistorySelection,
  uploadInputRef,
}: IdentifyStudioProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [sizePreset, setSizePreset] = useState<'original' | '2048' | '1600' | '1024'>('1024');
  const [rawSource, setRawSource] = useState<{
    dataUrl: string;
    declaredMime: string;
    fileName: string;
    originalBytes: number;
  } | null>(null);
  const [imageSpecs, setImageSpecs] = useState<{
    fileName: string;
    originalBytes: number;
    originalWidth: number;
    originalHeight: number;
    originalFormat: string;
    outputBytes: number;
    outputWidth: number;
    outputHeight: number;
    outputFormat: string;
  } | null>(null);
  const [notes, setNotes] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const displayedPreview = activeHistorySelection?.imagePreview ?? previewUrl;
  const displayedResult = activeHistorySelection?.result ?? result;
  const displayedNotes = activeHistorySelection?.notes ?? notes;

  const matchedPlant = displayedResult?.matchedPlantId
    ? plants.find((p) => p.id === displayedResult.matchedPlantId) ?? null
    : null;

  const DIRECT_GEMINI_MIMES = new Set([
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/heic',
    'image/heif',
  ]);

  function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function estimateDataUrlBytes(dataUrl: string): number {
    const base64Part = dataUrl.split(',')[1] ?? '';
    return Math.round((base64Part.length * 3) / 4);
  }

  function formatMimeLabel(mime: string): string {
    return mime.replace(/^image\//i, '').toUpperCase();
  }

  async function processImageWithPreset(
    rawDataUrl: string,
    declaredMime: string,
    fileName: string,
    originalBytes: number,
    targetPreset: 'original' | '2048' | '1600' | '1024',
  ) {
    const lowerMime = (declaredMime || '').toLowerCase();
    const normalizedDirect = lowerMime === 'image/jpg' ? 'image/jpeg' : lowerMime;
    const maxEdge = targetPreset === 'original' ? null : Number(targetPreset);

    if (normalizedDirect === 'image/heic' || normalizedDirect === 'image/heif') {
      setMimeType(normalizedDirect);
      setPreviewUrl(rawDataUrl);
      setImageSpecs({
        fileName,
        originalBytes,
        originalWidth: 0,
        originalHeight: 0,
        originalFormat: formatMimeLabel(normalizedDirect),
        outputBytes: originalBytes,
        outputWidth: 0,
        outputHeight: 0,
        outputFormat: formatMimeLabel(normalizedDirect),
      });
      return;
    }

    await new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const needsFormatConvert = !DIRECT_GEMINI_MIMES.has(normalizedDirect);
        const needsResize =
          maxEdge !== null && (img.width > maxEdge || img.height > maxEdge);

        if (!needsFormatConvert && !needsResize) {
          const finalMime = normalizedDirect || 'image/jpeg';
          setMimeType(finalMime);
          setPreviewUrl(rawDataUrl);
          setImageSpecs({
            fileName,
            originalBytes,
            originalWidth: img.width,
            originalHeight: img.height,
            originalFormat: formatMimeLabel(finalMime),
            outputBytes: originalBytes,
            outputWidth: img.width,
            outputHeight: img.height,
            outputFormat: formatMimeLabel(finalMime),
          });
          resolve();
          return;
        }

        const scale =
          maxEdge !== null ? Math.min(1, maxEdge / Math.max(img.width, img.height)) : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Unable to initialize image converter canvas.'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const targetMime =
          normalizedDirect === 'image/png' || normalizedDirect === 'image/webp'
            ? normalizedDirect
            : 'image/jpeg';
        const outputUrl = canvas.toDataURL(targetMime, 0.92);
        const outputBytes = estimateDataUrlBytes(outputUrl);

        setMimeType(targetMime);
        setPreviewUrl(outputUrl);
        setImageSpecs({
          fileName,
          originalBytes,
          originalWidth: img.width,
          originalHeight: img.height,
          originalFormat: formatMimeLabel(declaredMime || targetMime),
          outputBytes,
          outputWidth: canvas.width,
          outputHeight: canvas.height,
          outputFormat: formatMimeLabel(targetMime),
        });
        resolve();
      };
      img.onerror = () => {
        if (DIRECT_GEMINI_MIMES.has(normalizedDirect)) {
          setMimeType(normalizedDirect);
          setPreviewUrl(rawDataUrl);
          setImageSpecs({
            fileName,
            originalBytes,
            originalWidth: 0,
            originalHeight: 0,
            originalFormat: formatMimeLabel(normalizedDirect),
            outputBytes: originalBytes,
            outputWidth: 0,
            outputHeight: 0,
            outputFormat: formatMimeLabel(normalizedDirect),
          });
          resolve();
        } else {
          reject(
            new Error(
              `Unsupported image format (${declaredMime || 'unknown'}). Please upload a JPEG, PNG, or WebP photograph.`,
            ),
          );
        }
      };
      img.src = rawDataUrl;
    });
  }

  async function handleFile(file: File) {
    const ext = file.name.toLowerCase().split('.').pop() ?? '';
    const extMimeMap: Record<string, string> = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      webp: 'image/webp',
      heic: 'image/heic',
      heif: 'image/heif',
      avif: 'image/avif',
      jxl: 'image/jxl',
    };
    const inferredMime = file.type || extMimeMap[ext] || '';

    if (!inferredMime.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPEG, PNG, WebP, HEIC, or AVIF).');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setErrorMsg('Image exceeds the 50 MB upload limit. Please select a smaller file.');
      return;
    }
    onClearHistorySelection();
    setErrorMsg(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      const source = {
        dataUrl: reader.result,
        declaredMime: inferredMime,
        fileName: file.name,
        originalBytes: file.size,
      };
      setRawSource(source);
      try {
        await processImageWithPreset(
          source.dataUrl,
          source.declaredMime,
          source.fileName,
          source.originalBytes,
          sizePreset,
        );
      } catch (err) {
        setPreviewUrl(null);
        setImageSpecs(null);
        setRawSource(null);
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Unsupported image format. Please upload a JPEG, PNG, or WebP photograph.',
        );
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSampleSelect(url: string) {
    onClearHistorySelection();
    setErrorMsg(null);
    setResult(null);
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('Unable to load sample specimen.');
      const blob = await resp.blob();
      const rawMime = blob.type || 'image/jpeg';
      const fileName = url.split('/').pop() || 'sample-specimen.jpg';
      const reader = new FileReader();
      reader.onload = async () => {
        if (typeof reader.result !== 'string') return;
        const source = {
          dataUrl: reader.result,
          declaredMime: rawMime,
          fileName,
          originalBytes: blob.size,
        };
        setRawSource(source);
        try {
          await processImageWithPreset(
            source.dataUrl,
            source.declaredMime,
            source.fileName,
            source.originalBytes,
            sizePreset,
          );
        } catch (err) {
          setErrorMsg(
            err instanceof Error ? err.message : 'Failed to prepare sample image.',
          );
        }
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load sample image.');
    }
  }

  async function handleSizePresetChange(
    nextPreset: 'original' | '2048' | '1600' | '1024',
  ) {
    setSizePreset(nextPreset);
    if (!rawSource) return;
    setErrorMsg(null);
    try {
      await processImageWithPreset(
        rawSource.dataUrl,
        rawSource.declaredMime,
        rawSource.fileName,
        rawSource.originalBytes,
        nextPreset,
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to apply image size.',
      );
    }
  }

  async function runIdentification() {
    if (!previewUrl) {
      setErrorMsg('Upload a plant photograph or pick a sample specimen first.');
      return;
    }
    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/identify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: previewUrl,
          mimeType,
          notes: notes.trim(),
        }),
      });

      const rawText = await res.text();
      let data: { result?: IdentificationResult; error?: string } = {};
      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        throw new Error(
          'Live AI identification requires the Node.js backend server with GEMINI_API_KEY configured. On static hosts like GitHub Pages, browse the 20 monographs in the Knowledge Base.',
        );
      }

      if (!res.ok || !data.result) {
        throw new Error(data.error || 'Identification request failed.');
      }

      const idResult = data.result as IdentificationResult;
      setResult(idResult);

      const compactPreview = await createCompactThumbnail(previewUrl);
      const historyItem: IdentificationHistoryItem = {
        id: `id_${Date.now()}`,
        timestamp: new Date().toISOString(),
        imagePreview: compactPreview,
        notes: notes.trim(),
        result: idResult,
      };
      onIdentificationComplete(historyItem);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unexpected identification error.');
    } finally {
      setIsAnalyzing(false);
    }
  }

  function handleReset() {
    onClearHistorySelection();
    setPreviewUrl(null);
    setRawSource(null);
    setImageSpecs(null);
    setResult(null);
    setNotes('');
    setErrorMsg(null);
    if (uploadInputRef.current) {
      uploadInputRef.current.value = '';
    }
  }

  return (
    <div className="space-y-12">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#DCE2DA] pb-10">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-mono text-[#4B6053]">
              Botanical Classification · Ethnopharmacology Knowledge Base · Educational Research
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111C15] tracking-tight leading-[1.12]">
              Identify medicinal flora with verified botanical rigor.
            </h1>
            <p className="text-base text-[#394A40] leading-relaxed max-w-2xl">
              Upload a field photograph to inspect morphological features, match against 20 curated
              medicinal monographs, and examine traditional uses alongside peer-reviewed clinical
              evidence and safety boundaries.
            </p>
          </div>

          <div className="bg-[#FDF8F2] border border-[#E8D5BD] p-4 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-[#9A4A0B] shrink-0 mt-0.5" />
            <p className="text-xs text-[#542F10] leading-relaxed">
              <strong className="font-semibold">Educational Platform Only:</strong> This system
              does not provide medical diagnosis or treatment recommendations. Traditional uses are
              separated from clinical evidence, and plants should never be consumed or applied as
              medical therapy without qualified clinical guidance.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          {!heroImgFailed ? (
            <div className="h-full min-h-[260px] border border-[#DCE2DA] bg-[#EDF0EB] overflow-hidden relative">
              <img
                src="./src/assets/images/hero_botanical_herbarium_1797157321329.jpg"
                alt="Botanical herbarium study bench with pressed Holy Basil and sliced Turmeric rhizome"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111C15]/80 via-[#111C15]/35 to-transparent p-4">
                <p className="text-xs font-sans italic text-white/95">
                  Fig. 1 — Herbarium comparison plate: Ocimum tenuiflorum &amp; Curcuma longa
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[260px] border border-[#DCE2DA] bg-[#F1F4F0] flex items-center justify-center p-8 text-center">
              <div>
                <p className="font-display text-lg font-semibold text-[#1B4D3E]">Medicinal Plant Herbarium</p>
                <p className="text-xs text-[#526458] mt-1">20 Curated Species Monographs</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4-Column Platform Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#DCE2DA] p-4">
          <div className="text-xs text-[#54665A]">Curated Knowledge Base</div>
          <div className="text-2xl font-mono font-semibold tabular-nums text-[#111C15] mt-1">
            20 <span className="text-xs font-sans font-normal text-[#5B6E62]">species</span>
          </div>
        </div>
        <div className="bg-white border border-[#DCE2DA] p-4">
          <div className="text-xs text-[#54665A]">Visual Analysis Engine</div>
          <div className="text-2xl font-mono font-semibold tabular-nums text-[#111C15] mt-1">
            Multimodal
          </div>
        </div>
        <div className="bg-white border border-[#DCE2DA] p-4">
          <div className="text-xs text-[#54665A]">Retrieval Architecture</div>
          <div className="text-2xl font-mono font-semibold tabular-nums text-[#111C15] mt-1">
            60 <span className="text-xs font-sans font-normal text-[#5B6E62]">indexed chunks</span>
          </div>
        </div>
        <div className="bg-white border border-[#DCE2DA] p-4">
          <div className="text-xs text-[#54665A]">Evidence Separation</div>
          <div className="text-2xl font-mono font-semibold tabular-nums text-[#111C15] mt-1">
            Dual-Track
          </div>
        </div>
      </section>

      {/* Main Identification Workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Uploader + Sample Picker */}
        <div className="lg:col-span-5 bg-white border border-[#DCE2DA] p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold text-[#111C15]">
              Specimen Upload
            </h2>
            {(displayedPreview || displayedResult) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#47584D] hover:text-[#111C15] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>

          <input
            ref={uploadInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif,image/avif"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />

          <div
            ref={dropZoneRef}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFile(file);
            }}
            onClick={() => uploadInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                uploadInputRef.current?.click();
              }
            }}
            className={`relative border border-dashed transition-colors cursor-pointer overflow-hidden ${
              isDragging
                ? 'border-[#1B4D3E] bg-[#1B4D3E]/5'
                : 'border-[#C5D0C3] bg-[#F8FAF7] hover:border-[#1B4D3E]'
            }`}
          >
            {displayedPreview ? (
              <div className="relative aspect-[4/3] w-full bg-[#EDF0EB]">
                <img
                  src={displayedPreview}
                  alt="Uploaded botanical specimen preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#111C15]/70 px-3 py-2 text-xs text-white flex items-center justify-between">
                  <span>Click or drop to replace specimen photo</span>
                  <Upload className="w-3.5 h-3.5 shrink-0" />
                </div>
              </div>
            ) : (
              <div className="py-12 px-6 text-center space-y-2.5">
                <div className="mx-auto w-10 h-10 bg-white border border-[#DCE2DA] flex items-center justify-center text-[#1B4D3E]">
                  <ImagePlus className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium text-[#111C15]">
                  Drop a plant photograph or click to browse
                </div>
                <p className="text-xs text-[#54665A]">
                  Supports any image size up to 50 MB · JPEG, PNG, WebP, HEIC, AVIF
                </p>
              </div>
            )}
          </div>

          {/* Image Size Specification & Resize Selector */}
          <div className="bg-[#F8FAF7] border border-[#E2E7E0] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="image-size-preset" className="text-xs font-medium text-[#394A40]">
                Upload Size Mode
              </label>
              <select
                id="image-size-preset"
                value={sizePreset}
                disabled={Boolean(activeHistorySelection)}
                onChange={(e) =>
                  handleSizePresetChange(
                    e.target.value as 'original' | '2048' | '1600' | '1024',
                  )
                }
                className="px-2.5 py-1 text-xs bg-white border border-[#CFD8CE] text-[#111C15] focus:outline-none focus:border-[#1B4D3E] disabled:bg-[#F3F5F1]"
              >
                <option value="1024">Fast (Max 1024 px)</option>
                <option value="1600">Balanced (Max 1600 px)</option>
                <option value="2048">High Detail (Max 2048 px)</option>
                <option value="original">Original Size (Exact)</option>
              </select>
            </div>

            {imageSpecs && !activeHistorySelection && (
              <div className="pt-2 border-t border-[#E2E7E0] space-y-1 text-[11px] font-mono tabular-nums text-[#47584D]">
                <div className="truncate text-[#111C15] font-sans font-medium">
                  {imageSpecs.fileName}
                </div>
                <div>
                  Original:{' '}
                  {imageSpecs.originalWidth > 0
                    ? `${imageSpecs.originalWidth} × ${imageSpecs.originalHeight} px`
                    : 'Native dimensions'}{' '}
                  · {formatBytes(imageSpecs.originalBytes)} · {imageSpecs.originalFormat}
                </div>
                {(imageSpecs.outputWidth !== imageSpecs.originalWidth ||
                  imageSpecs.outputHeight !== imageSpecs.originalHeight ||
                  imageSpecs.outputFormat !== imageSpecs.originalFormat) && (
                  <div className="text-[#1B4D3E]">
                    Prepared:{' '}
                    {imageSpecs.outputWidth > 0
                      ? `${imageSpecs.outputWidth} × ${imageSpecs.outputHeight} px`
                      : 'Native dimensions'}{' '}
                    · {formatBytes(imageSpecs.outputBytes)} · {imageSpecs.outputFormat}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="field-notes" className="block text-xs font-medium text-[#394A40]">
              Optional Field Notes (region, aroma, plant height)
            </label>
            <input
              id="field-notes"
              type="text"
              value={displayedNotes}
              disabled={Boolean(activeHistorySelection)}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Woody shrub with red berries inside papery husk, dry soil"
              className="w-full px-3 py-2 text-sm bg-white border border-[#CFD8CE] text-[#111C15] placeholder:text-[#7E8E84] focus:outline-none focus:border-[#1B4D3E] disabled:bg-[#F3F5F1]"
            />
          </div>

          {errorMsg && (
            <div
              className="bg-[#FEF2F2] border border-[#FECACA] p-3 text-xs text-[#991B1B] flex items-center justify-between gap-3"
              role="alert"
            >
              <span>{errorMsg}</span>
              {previewUrl && !isAnalyzing && (
                <button
                  type="button"
                  onClick={runIdentification}
                  className="px-2.5 py-1 bg-white border border-[#FCA5A5] text-[#991B1B] font-medium hover:bg-[#FEE2E2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Try Again
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            disabled={!previewUrl || isAnalyzing || Boolean(activeHistorySelection)}
            onClick={runIdentification}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing Botanical Morphology...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Identify Specimen
              </>
            )}
          </button>

          <div className="pt-4 border-t border-[#E6EBE4] space-y-2.5">
            <div className="text-xs font-medium text-[#47584D]">
              Test with Archival Reference Specimens
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_SPECIMENS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSampleSelect(sample.url)}
                  className="px-2.5 py-1.5 text-xs bg-[#F3F5F1] border border-[#DCE2DA] text-[#1F2E24] hover:bg-[#E7ECE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Identification Result Panel */}
        <div className="lg:col-span-7 bg-white border border-[#DCE2DA] p-6 min-h-[460px]">
          {isAnalyzing ? (
            <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center space-y-3 py-12">
              <Loader2 className="w-7 h-7 text-[#1B4D3E] animate-spin" />
              <div className="font-display text-lg font-medium text-[#111C15]">
                Inspecting leaf venation, margins, and botanical traits
              </div>
              <p className="text-xs text-[#54665A] max-w-sm">
                Cross-referencing visual morphology against the 20-species curated medicinal
                monograph catalog.
              </p>
            </div>
          ) : !displayedResult ? (
            <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center space-y-3 py-12">
              <div className="w-11 h-11 bg-[#F3F5F1] border border-[#DCE2DA] flex items-center justify-center text-[#1B4D3E]">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#111C15]">
                Awaiting Botanical Specimen
              </h3>
              <p className="text-sm text-[#4E6054] max-w-md leading-relaxed">
                Upload a plant image or choose one of the archival reference specimens on the left,
                then select <span className="font-medium text-[#111C15]">Identify Specimen</span> to
                generate morphology observations, phytochemical summaries, and evidence-separated
                reference notes.
              </p>
            </div>
          ) : !displayedResult.isPlant ? (
            <div className="space-y-4">
              <div className="bg-[#FEF2F2] border border-[#FECACA] p-5 space-y-2">
                <div className="text-sm font-semibold text-[#991B1B]">
                  No Botanical Plant Detected
                </div>
                <p className="text-sm text-[#7F1D1D] leading-relaxed">
                  {displayedResult.uncertaintyNote ||
                    'The uploaded photograph does not appear to show an identifiable plant specimen.'}
                </p>
              </div>
              <p className="text-xs text-[#54665A]">
                Tip: Upload a clear, well-lit photograph showing leaves, stems, flowers, or
                rhizomes in focus.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Result Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E2E7E0]">
                <div>
                  <div className="text-xs font-mono text-[#4B6053] flex flex-wrap items-center gap-2">
                    <span>{displayedResult.botanicalFamily}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      Confidence: {Math.round(displayedResult.confidencePercent)}%
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {matchedPlant
                        ? `Matched (${matchedPlant.accessionCode})`
                        : 'External Botanical Match'}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-[#111C15] mt-1">
                    {displayedResult.identifiedCommonName}
                  </h2>
                  <p className="font-sans italic text-base font-medium text-[#355242] mt-0.5">
                    {displayedResult.identifiedScientificName}
                  </p>
                  {displayedResult.otherCommonNames &&
                    displayedResult.otherCommonNames.length > 0 && (
                      <p className="text-xs text-[#4E6054] mt-1">
                        <span className="font-medium text-[#111C15]">Also called: </span>
                        {displayedResult.otherCommonNames.join(' · ')}
                      </p>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {matchedPlant && (
                    <>
                      <button
                        type="button"
                        onClick={() => onToggleSavePlant(matchedPlant.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          savedPlantIds.has(matchedPlant.id)
                            ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                            : 'bg-white text-[#111C15] border-[#D0D8CE] hover:bg-[#F1F4F0]'
                        }`}
                      >
                        {savedPlantIds.has(matchedPlant.id) ? (
                          <BookmarkCheck className="w-3.5 h-3.5" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" />
                        )}
                        {savedPlantIds.has(matchedPlant.id) ? 'Saved' : 'Save'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenMonograph(matchedPlant)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Full Monograph
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onAskAssistant(
                        matchedPlant?.id ?? null,
                        `Explain the botany, leaf morphology, medicinal systems, benefits, and safety precautions for ${displayedResult.identifiedCommonName} (${displayedResult.identifiedScientificName}).`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#F3F5F1] border border-[#DCE2DA] text-[#111C15] hover:bg-[#E7ECE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Ask AI Assistant
                  </button>
                </div>
              </div>

              {/* Plant & Leaf Description */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#394A40] mb-1">
                    Plant Overview
                  </h3>
                  <p className="text-sm text-[#2C3A31] leading-relaxed">
                    {displayedResult.description}
                  </p>
                </div>

                {displayedResult.leafDescription && (
                  <div className="bg-[#F8FAF7] border border-[#E2E7E0] p-4 space-y-1.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#394A40]">
                      Leaf &amp; Botanical Anatomy Description
                    </h3>
                    <p className="text-xs text-[#243229] leading-relaxed">
                      {displayedResult.leafDescription}
                    </p>
                    {displayedResult.partUsedAndHabitat && (
                      <p className="text-xs text-[#4E6054] pt-1.5 border-t border-[#E2E7E0]">
                        {displayedResult.partUsedAndHabitat}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Observed Morphology & Look-alikes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F8FAF7] border border-[#E2E7E0] p-4 space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#394A40]">
                    Observed Features in Photo
                  </h3>
                  <ul className="space-y-1 text-xs text-[#243229] list-disc pl-4">
                    {displayedResult.visualMorphologyObserved.map((feat, i) => (
                      <li key={i}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F8FAF7] border border-[#E2E7E0] p-4 space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#394A40]">
                    Differential Look-Alikes &amp; Caveats
                  </h3>
                  <ul className="space-y-1 text-xs text-[#243229] list-disc pl-4">
                    {displayedResult.differentialLookAlikes.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  {displayedResult.uncertaintyNote && (
                    <p className="text-[11px] text-[#54665A] pt-1 border-t border-[#E2E7E0]">
                      {displayedResult.uncertaintyNote}
                    </p>
                  )}
                </div>
              </div>

              {/* Medicinal Systems Used In & Active Compounds */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E2E7E0]">
                {displayedResult.medicinalSystemsUsedIn &&
                  displayedResult.medicinalSystemsUsedIn.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#394A40] mb-1.5">
                        Medicinal Systems Used In
                      </h3>
                      <p className="text-xs text-[#111C15] leading-relaxed">
                        {displayedResult.medicinalSystemsUsedIn.join(' · ')}
                      </p>
                    </div>
                  )}

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#394A40] mb-1.5">
                    Active Phytochemical Constituents
                  </h3>
                  <p className="text-xs text-[#111C15] leading-relaxed">
                    {displayedResult.activeCompounds.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Traditional Benefits vs Studied Evidence */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E2E7E0]">
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
                    Traditional Uses &amp; Historical Benefits
                  </h3>
                  <ul className="space-y-1 text-xs text-[#2C3A31] list-disc pl-4">
                    {displayedResult.traditionalUses.map((use, i) => (
                      <li key={i} className="leading-relaxed">
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
                    Evidence-Based Benefits &amp; Research
                  </h3>
                  <p className="text-xs text-[#2C3A31] leading-relaxed">
                    {displayedResult.evidenceBasedSummary}
                  </p>
                </div>
              </div>

              {/* Safety Precautions, Side Effects & Causes of Risk */}
              <div className="bg-[#FDF8F2] border border-[#E8D5BD] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#7C3A06]">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Precautions, Side Effects &amp; Risks It Can Cause</span>
                </div>
                <ul className="space-y-1 text-xs text-[#4F2B0D] list-disc pl-4">
                  {displayedResult.safetyPrecautions.map((warn, i) => (
                    <li key={i} className="leading-relaxed">
                      {warn}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#5C3A1C] pt-1 border-t border-[#EBDCCB]">
                  {displayedResult.evidenceLimitations}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
