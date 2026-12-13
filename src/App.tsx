import { Upload } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AssistantView } from './components/AssistantView.tsx';
import { DashboardView } from './components/DashboardView.tsx';
import { IdentifyStudio } from './components/IdentifyStudio.tsx';
import { KnowledgeBaseView } from './components/KnowledgeBaseView.tsx';
import { PlantMonographModal } from './components/PlantMonographModal.tsx';
import { PLANT_KNOWLEDGE_BASE } from './data/plants.ts';
import {
  loadChatHistory,
  loadHistory,
  loadSavedPlants,
  saveChatHistory,
  saveHistory,
  saveSavedPlants,
} from './lib/storage.ts';
import type {
  AssistantMessage,
  IdentificationHistoryItem,
  PlantMonograph,
  SavedPlantRecord,
} from './types/plant.ts';

type AppTab = 'identify' | 'knowledge' | 'assistant' | 'dashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('identify');
  const [plants, setPlants] = useState<PlantMonograph[]>(PLANT_KNOWLEDGE_BASE);
  const [selectedMonograph, setSelectedMonograph] = useState<PlantMonograph | null>(null);

  const [history, setHistory] = useState<IdentificationHistoryItem[]>(() => loadHistory());
  const [activeHistorySelection, setActiveHistorySelection] =
    useState<IdentificationHistoryItem | null>(null);

  const [savedRecords, setSavedRecords] = useState<SavedPlantRecord[]>(() =>
    loadSavedPlants(),
  );
  const [chatMessages, setChatMessages] = useState<AssistantMessage[]>(() =>
    loadChatHistory(),
  );

  const [assistantFocusPlantId, setAssistantFocusPlantId] = useState<string | null>(null);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetch('/api/plants')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.plants && Array.isArray(data.plants) && data.plants.length > 0) {
          setPlants(data.plants);
        }
      })
      .catch(() => {
        // Initial bundled catalog remains available seamlessly
      });
  }, []);

  const savedPlantIds = useMemo(
    () => new Set(savedRecords.map((r) => r.plantId)),
    [savedRecords],
  );

  function handleIdentificationComplete(item: IdentificationHistoryItem) {
    setHistory((prev) => {
      const next = [item, ...prev];
      saveHistory(next);
      return next;
    });
  }

  function handleToggleSavePlant(plantId: string) {
    setSavedRecords((prev) => {
      const exists = prev.some((r) => r.plantId === plantId);
      const next = exists
        ? prev.filter((r) => r.plantId !== plantId)
        : [
            {
              plantId,
              savedAt: new Date().toISOString(),
              personalNotes: '',
            },
            ...prev,
          ];
      saveSavedPlants(next);
      return next;
    });
  }

  function handleUpdatePlantNotes(plantId: string, notes: string) {
    setSavedRecords((prev) => {
      const next = prev.map((r) =>
        r.plantId === plantId ? { ...r, personalNotes: notes } : r,
      );
      saveSavedPlants(next);
      return next;
    });
  }

  function handleDeleteHistoryItem(id: string) {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveHistory(next);
      return next;
    });
    if (activeHistorySelection?.id === id) {
      setActiveHistorySelection(null);
    }
  }

  function handleClearHistory() {
    setHistory([]);
    saveHistory([]);
    setActiveHistorySelection(null);
  }

  function handleUpdateChatMessages(nextMessages: AssistantMessage[]) {
    setChatMessages(nextMessages);
    saveChatHistory(nextMessages);
  }

  function handleAskAssistant(plantId: string | null, prefillPrompt?: string) {
    setAssistantFocusPlantId(plantId);
    if (prefillPrompt) {
      setPendingPrompt(prefillPrompt);
    }
    setActiveTab('assistant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleHeaderUploadClick() {
    setActiveTab('identify');
    setActiveHistorySelection(null);
    setTimeout(() => {
      uploadInputRef.current?.click();
    }, 60);
  }

  const navItems: Array<{ id: AppTab; label: string }> = [
    { id: 'identify', label: 'Identify' },
    { id: 'knowledge', label: 'Knowledge Base' },
    { id: 'assistant', label: 'AI Assistant' },
    { id: 'dashboard', label: 'Dashboard' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#111C15]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F8F9F7]/95 backdrop-blur-sm border-b border-[#DCE2DA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('identify')}
            className="font-display text-xl font-semibold tracking-tight text-[#111C15] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Medicinal Plant AI
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#1B4D3E] text-[#111C15]'
                      : 'border-transparent text-[#4E6054] hover:text-[#111C15]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleHeaderUploadClick}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Specimen
            </button>
          </div>
        </div>

        {/* Mobile Nav Row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E6EBE4] px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1B4D3E] text-white'
                    : 'text-[#4E6054] hover:text-[#111C15]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-10">
        {activeTab === 'identify' && (
          <IdentifyStudio
            plants={plants}
            savedPlantIds={savedPlantIds}
            onIdentificationComplete={handleIdentificationComplete}
            onToggleSavePlant={handleToggleSavePlant}
            onOpenMonograph={(plant) => setSelectedMonograph(plant)}
            onAskAssistant={handleAskAssistant}
            activeHistorySelection={activeHistorySelection}
            onClearHistorySelection={() => setActiveHistorySelection(null)}
            uploadInputRef={uploadInputRef}
          />
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeBaseView
            plants={plants}
            savedPlantIds={savedPlantIds}
            onToggleSavePlant={handleToggleSavePlant}
            onOpenMonograph={(plant) => setSelectedMonograph(plant)}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantView
            plants={plants}
            messages={chatMessages}
            focusPlantId={assistantFocusPlantId}
            pendingPrompt={pendingPrompt}
            onConsumePendingPrompt={() => setPendingPrompt(null)}
            onChangeFocusPlant={setAssistantFocusPlantId}
            onUpdateMessages={handleUpdateChatMessages}
            onOpenMonograph={(plant) => setSelectedMonograph(plant)}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            plants={plants}
            history={history}
            savedRecords={savedRecords}
            onSelectHistoryItem={(item) => {
              setActiveHistorySelection(item);
              setActiveTab('identify');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDeleteHistoryItem={handleDeleteHistoryItem}
            onClearHistory={handleClearHistory}
            onUpdatePlantNotes={handleUpdatePlantNotes}
            onRemoveSavedPlant={handleToggleSavePlant}
            onOpenMonograph={(plant) => setSelectedMonograph(plant)}
            onAskAssistant={(plantId) => handleAskAssistant(plantId)}
            onGoToIdentify={() => setActiveTab('identify')}
          />
        )}
      </main>

      <footer className="border-t border-[#DCE2DA] bg-[#F3F5F1] mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4E6054]">
          <p className="max-w-2xl leading-relaxed">
            Medicinal Plant AI is an educational botanical and ethnopharmacology reference platform.
            It does not provide medical advice, diagnosis, or treatment recommendations.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('identify')}
              className="hover:text-[#111C15] cursor-pointer"
            >
              Identify
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('knowledge')}
              className="hover:text-[#111C15] cursor-pointer"
            >
              Knowledge Base
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('assistant')}
              className="hover:text-[#111C15] cursor-pointer"
            >
              Assistant
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className="hover:text-[#111C15] cursor-pointer"
            >
              Dashboard
            </button>
          </div>
        </div>
      </footer>

      <PlantMonographModal
        plant={selectedMonograph}
        isSaved={selectedMonograph ? savedPlantIds.has(selectedMonograph.id) : false}
        onToggleSave={handleToggleSavePlant}
        onAskAssistant={(plant) =>
          handleAskAssistant(
            plant.id,
            `Summarize the key active compounds, traditional uses vs. clinical evidence, and safety precautions for ${plant.commonName} (${plant.scientificName}).`,
          )
        }
        onClose={() => setSelectedMonograph(null)}
      />
    </div>
  );
}
