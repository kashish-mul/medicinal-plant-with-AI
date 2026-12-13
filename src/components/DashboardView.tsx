import {
  BookOpen,
  Download,
  ExternalLink,
  History,
  MessageSquare,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import type {
  IdentificationHistoryItem,
  PlantMonograph,
  SavedPlantRecord,
} from '../types/plant.ts';
import { BotanicalPlate } from './BotanicalPlate.tsx';

interface DashboardViewProps {
  plants: PlantMonograph[];
  history: IdentificationHistoryItem[];
  savedRecords: SavedPlantRecord[];
  onSelectHistoryItem: (item: IdentificationHistoryItem) => void;
  onDeleteHistoryItem: (id: string) => void;
  onClearHistory: () => void;
  onUpdatePlantNotes: (plantId: string, notes: string) => void;
  onRemoveSavedPlant: (plantId: string) => void;
  onOpenMonograph: (plant: PlantMonograph) => void;
  onAskAssistant: (plantId: string) => void;
  onGoToIdentify: () => void;
}

export function DashboardView({
  plants,
  history,
  savedRecords,
  onSelectHistoryItem,
  onDeleteHistoryItem,
  onClearHistory,
  onUpdatePlantNotes,
  onRemoveSavedPlant,
  onOpenMonograph,
  onAskAssistant,
  onGoToIdentify,
}: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState<'history' | 'saved'>('history');
  const [failedThumbs, setFailedThumbs] = useState<Set<string>>(new Set());

  function exportResearchLog() {
    const payload = {
      exportedAt: new Date().toISOString(),
      savedPlants: savedRecords.map((rec) => {
        const plant = plants.find((p) => p.id === rec.plantId);
        return {
          plantId: rec.plantId,
          commonName: plant?.commonName ?? rec.plantId,
          scientificName: plant?.scientificName ?? '',
          savedAt: rec.savedAt,
          personalNotes: rec.personalNotes,
        };
      }),
      identificationHistory: history.map((item) => ({
        id: item.id,
        timestamp: item.timestamp,
        notes: item.notes,
        result: item.result,
      })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `medicinal-plant-ai-log-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DCE2DA] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#4B6053]">
            Local Browser Herbarium · Persisted in Browser Storage
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111C15] mt-1">
            Research Dashboard
          </h1>
          <p className="text-sm text-[#47584D] mt-2 max-w-2xl">
            Review past specimen identifications, manage bookmarked plant monographs, and record
            botanical field notes.
          </p>
        </div>

        <button
          type="button"
          onClick={exportResearchLog}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-[#CFD8CE] text-[#111C15] hover:bg-[#F1F4F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Export Research Log
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#DCE2DA] p-5">
          <div className="text-xs text-[#54665A]">Specimens Identified</div>
          <div className="text-3xl font-mono font-semibold tabular-nums text-[#111C15] mt-1">
            {history.length}
          </div>
        </div>
        <div className="bg-white border border-[#DCE2DA] p-5">
          <div className="text-xs text-[#54665A]">Saved Plant Monographs</div>
          <div className="text-3xl font-mono font-semibold tabular-nums text-[#111C15] mt-1">
            {savedRecords.length}
          </div>
        </div>
        <div className="bg-white border border-[#DCE2DA] p-5">
          <div className="text-xs text-[#54665A]">Catalog Coverage</div>
          <div className="text-3xl font-mono font-semibold tabular-nums text-[#111C15] mt-1">
            {plants.length}{' '}
            <span className="text-xs font-sans font-normal text-[#5B6E62]">species</span>
          </div>
        </div>
      </div>

      {/* Segmented View Tabs */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-1 p-1 bg-[#EDF0EB]">
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'history'
                ? 'bg-white text-[#111C15] shadow-sm'
                : 'text-[#4E6054] hover:text-[#111C15]'
            }`}
          >
            Identification History ({history.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-white text-[#111C15] shadow-sm'
                : 'text-[#4E6054] hover:text-[#111C15]'
            }`}
          >
            Saved Plants ({savedRecords.length})
          </button>
        </div>

        {activeTab === 'history' && history.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#7F1D1D] border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear History
          </button>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === 'history' ? (
        history.length === 0 ? (
          <div className="bg-white border border-[#DCE2DA] p-12 text-center space-y-3">
            <div className="mx-auto w-10 h-10 bg-[#F3F5F1] border border-[#DCE2DA] flex items-center justify-center text-[#1B4D3E]">
              <History className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl font-semibold text-[#111C15]">No Identifications Logged Yet</h2>
            <p className="text-sm text-[#54665A] max-w-md mx-auto">
              Upload a photograph or test an archival reference specimen in the Identification
              Studio to log results here automatically.
            </p>
            <button
              type="button"
              onClick={onGoToIdentify}
              className="px-4 py-2 text-xs font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] transition-colors cursor-pointer"
            >
              Go to Identify Studio
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {history.map((item) => {
              const dateLabel = new Date(item.timestamp).toLocaleString(undefined, {
                dateStyle: 'medium',
                timeStyle: 'short',
              });
              const thumbFailed = failedThumbs.has(item.id);
              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#DCE2DA] p-4 flex gap-4 items-start"
                >
                  <div className="w-24 h-24 shrink-0 bg-[#F1F4F0] border border-[#DCE2DA] overflow-hidden">
                    {!thumbFailed && item.imagePreview ? (
                      <img
                        src={item.imagePreview}
                        alt={item.result.identifiedCommonName}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) => new Set(prev).add(item.id))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] font-mono text-[#5B6E62]">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="text-[11px] font-mono text-[#5B6E62] flex items-center gap-1.5">
                      <span>{dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-[#1B4D3E]">
                        {Math.round(item.result.confidencePercent)}%
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#111C15] truncate">
                      {item.result.isPlant
                        ? item.result.identifiedCommonName
                        : 'Non-Plant Image'}
                    </h3>
                    <p className="font-sans italic text-xs text-[#3E5848] truncate">
                      {item.result.identifiedScientificName || item.result.botanicalFamily}
                    </p>
                    {item.notes && (
                      <p className="text-xs text-[#54665A] truncate">Note: {item.notes}</p>
                    )}

                    <div className="pt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectHistoryItem(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] hover:underline cursor-pointer"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Inspect Result
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteHistoryItem(item.id)}
                        className="text-xs text-[#7F1D1D] hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : savedRecords.length === 0 ? (
        <div className="bg-white border border-[#DCE2DA] p-12 text-center space-y-3">
          <div className="mx-auto w-10 h-10 bg-[#F3F5F1] border border-[#DCE2DA] flex items-center justify-center text-[#1B4D3E]">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-semibold text-[#111C15]">No Saved Monographs Yet</h2>
          <p className="text-sm text-[#54665A] max-w-md mx-auto">
            Bookmark species from the Knowledge Base or Identification Studio to build your
            personal herbarium reference list with notes.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedRecords.map((record) => {
            const plant = plants.find((p) => p.id === record.plantId);
            if (!plant) return null;
            const thumbFailed = failedThumbs.has(plant.id);

            return (
              <article
                key={plant.id}
                className="bg-white border border-[#DCE2DA] p-5 space-y-4"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-24 h-20 shrink-0 bg-[#F1F4F0] border border-[#DCE2DA] overflow-hidden">
                    {plant.imageUrl && !thumbFailed ? (
                      <img
                        src={plant.imageUrl}
                        alt={plant.commonName}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) => new Set(prev).add(plant.id))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BotanicalPlate
                        variant={plant.plateVariant}
                        scientificName={plant.scientificName}
                        accessionCode={plant.accessionCode}
                        family={plant.family}
                        className="w-full h-full border-0 p-2"
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-mono text-[#5B6E62]">
                      {plant.accessionCode} · {plant.family}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#111C15]">
                      {plant.commonName}
                    </h3>
                    <p className="font-sans italic text-xs text-[#3E5848]">
                      {plant.scientificName}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={`note-${plant.id}`}
                    className="block text-xs font-medium text-[#394A40]"
                  >
                    Personal Research Notes
                  </label>
                  <textarea
                    id={`note-${plant.id}`}
                    rows={3}
                    value={record.personalNotes}
                    onChange={(e) => onUpdatePlantNotes(plant.id, e.target.value)}
                    placeholder="Record specimen observations, citations, or botanical morphology notes..."
                    className="w-full px-3 py-2 text-xs bg-[#F8FAF7] border border-[#CFD8CE] text-[#111C15] placeholder:text-[#7E8E84] focus:outline-none focus:border-[#1B4D3E]"
                  />
                </div>

                <div className="pt-2 border-t border-[#EDF0EB] flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenMonograph(plant)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Monograph
                    </button>
                    <button
                      type="button"
                      onClick={() => onAskAssistant(plant.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#2B3D32] hover:underline cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Ask Assistant
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveSavedPlant(plant.id)}
                    className="text-xs text-[#7F1D1D] hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
