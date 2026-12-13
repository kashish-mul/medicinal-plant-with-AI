import { Bookmark, BookmarkCheck, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { EvidenceTier, PlantCategory, PlantMonograph } from '../types/plant.ts';
import { BotanicalPlate } from './BotanicalPlate.tsx';

interface KnowledgeBaseViewProps {
  plants: PlantMonograph[];
  savedPlantIds: Set<string>;
  onToggleSavePlant: (plantId: string) => void;
  onOpenMonograph: (plant: PlantMonograph) => void;
}

const CATEGORIES: Array<'All' | PlantCategory> = [
  'All',
  'Adaptogenic & Nervous',
  'Anti-inflammatory & Immune',
  'Digestive & Metabolic',
  'Topical & Dermal',
  'Cognitive & Vascular',
];

const EVIDENCE_TIERS: Array<'All' | EvidenceTier> = [
  'All',
  'Clinical & Traditional',
  'Moderate Clinical Evidence',
  'Preclinical & Traditional',
];

export function KnowledgeBaseView({
  plants,
  savedPlantIds,
  onToggleSavePlant,
  onOpenMonograph,
}: KnowledgeBaseViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PlantCategory>('All');
  const [selectedTier, setSelectedTier] = useState<'All' | EvidenceTier>('All');
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const filteredPlants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return plants.filter((plant) => {
      if (selectedCategory !== 'All' && plant.category !== selectedCategory) return false;
      if (selectedTier !== 'All' && plant.evidenceTier !== selectedTier) return false;
      if (!q) return true;
      const haystack = [
        plant.commonName,
        plant.scientificName,
        plant.family,
        plant.accessionCode,
        ...plant.otherCommonNames,
        ...plant.activeCompounds.map((c) => c.name),
        ...plant.traditionalUses.map((u) => u.use),
        ...plant.evidenceBasedResearch.map((r) => r.area),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [plants, searchQuery, selectedCategory, selectedTier]);

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DCE2DA] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#4B6053]">
            Curated Botanical Catalog · 20 Documented Species
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111C15] mt-1">
            Medicinal Plant Knowledge Base
          </h1>
          <p className="text-sm text-[#47584D] mt-2 max-w-2xl">
            Search by common name, binomial nomenclature, botanical family, or active
            phytochemical constituent. Every monograph separates historical ethnobotany from
            clinical evidence.
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-[#4E6054] shrink-0">
          Showing {filteredPlants.length} of {plants.length} monographs
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-[#DCE2DA] p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 text-[#5B6E62] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search species, scientific name, family, or compound (e.g., Curcumin, Lamiaceae, Tulsi)..."
              aria-label="Search medicinal plants"
              className="w-full pl-9 pr-9 py-2 text-sm bg-[#F8FAF7] border border-[#CFD8CE] text-[#111C15] placeholder:text-[#7A8B80] focus:outline-none focus:border-[#1B4D3E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5B6E62] hover:text-[#111C15] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="md:col-span-4 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#5B6E62] shrink-0" />
            <select
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value as 'All' | EvidenceTier)}
              aria-label="Filter by evidence tier"
              className="w-full px-3 py-2 text-sm bg-[#F8FAF7] border border-[#CFD8CE] text-[#111C15] focus:outline-none focus:border-[#1B4D3E]"
            >
              {EVIDENCE_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier === 'All' ? 'All Evidence Tiers' : tier}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F4F0]">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111C15] shadow-sm'
                    : 'text-[#4E6054] hover:text-[#111C15]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredPlants.length === 0 ? (
        <div className="bg-white border border-[#DCE2DA] p-12 text-center space-y-3">
          <p className="font-display text-xl font-semibold text-[#111C15]">No matching botanical monographs</p>
          <p className="text-sm text-[#54665A]">
            Adjust your search query or reset the category and evidence tier filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedTier('All');
            }}
            className="px-4 py-2 text-xs font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlants.map((plant) => {
            const isSaved = savedPlantIds.has(plant.id);
            const showPhoto = Boolean(plant.imageUrl) && !failedImages.has(plant.id);

            return (
              <article
                key={plant.id}
                className="bg-white border border-[#DCE2DA] flex flex-col justify-between transition-colors hover:border-[#9EB0A3]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenMonograph(plant)}
                    className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F4F0] border-b border-[#DCE2DA]">
                      {showPhoto && plant.imageUrl ? (
                        <img
                          src={plant.imageUrl}
                          alt={`${plant.commonName} (${plant.scientificName}) specimen`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => new Set(prev).add(plant.id))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <BotanicalPlate
                          variant={plant.plateVariant}
                          scientificName={plant.scientificName}
                          accessionCode={plant.accessionCode}
                          family={plant.family}
                          className="w-full h-full border-0"
                        />
                      )}
                    </div>
                  </button>

                  <div className="p-5 space-y-2.5">
                    <div className="text-[11px] font-mono text-[#54665A] flex items-center gap-1.5 truncate">
                      <span>{plant.accessionCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{plant.family}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{plant.evidenceTier}</span>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenMonograph(plant)}
                        className="text-left group cursor-pointer"
                      >
                        <h2 className="font-display text-xl font-semibold text-[#111C15] group-hover:text-[#1B4D3E] transition-colors">
                          {plant.commonName}
                        </h2>
                        <p className="font-sans italic text-sm text-[#3E5848]">
                          {plant.scientificName}
                        </p>
                      </button>
                    </div>

                    <p className="text-xs text-[#394A40] leading-relaxed line-clamp-3">
                      {plant.description}
                    </p>

                    <div className="pt-1 text-xs text-[#54665A] truncate">
                      <span className="font-medium text-[#2B3D32]">Key compounds: </span>
                      {plant.activeCompounds.map((c) => c.name).join(', ')}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[#EDF0EB] flex items-center justify-between gap-3 bg-[#FAFBF9]">
                  <button
                    type="button"
                    onClick={() => onOpenMonograph(plant)}
                    className="text-xs font-semibold text-[#1B4D3E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read Monograph
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSavePlant(plant.id)}
                    aria-label={isSaved ? `Remove ${plant.commonName} from saved` : `Save ${plant.commonName}`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSaved
                        ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                        : 'bg-white text-[#2B3D32] border-[#CFD8CE] hover:bg-[#F1F4F0]'
                    }`}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-3.5 h-3.5" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" />
                    )}
                    {isSaved ? 'Saved' : 'Save'}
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
