import { Bookmark, BookmarkCheck, MessageSquare, ShieldAlert, X } from 'lucide-react';
import { useState } from 'react';
import type { PlantMonograph } from '../types/plant.ts';
import { BotanicalPlate } from './BotanicalPlate.tsx';

interface PlantMonographModalProps {
  plant: PlantMonograph | null;
  isSaved: boolean;
  onToggleSave: (plantId: string) => void;
  onAskAssistant: (plant: PlantMonograph) => void;
  onClose: () => void;
}

export function PlantMonographModal({
  plant,
  isSaved,
  onToggleSave,
  onAskAssistant,
  onClose,
}: PlantMonographModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!plant) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111C15]/55 backdrop-blur-[2px] p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBFBF9] border border-[#D4DBD2] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#FBFBF9]/95 backdrop-blur-sm border-b border-[#E2E7E0] px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#4E6054]">
            <span>{plant.accessionCode}</span>
            <span aria-hidden="true">·</span>
            <span>{plant.family}</span>
            <span aria-hidden="true">·</span>
            <span>{plant.evidenceTier}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(plant.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                  : 'bg-white text-[#111C15] border-[#D0D8CE] hover:bg-[#F1F4F0]'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              {isSaved ? 'Saved' : 'Save Plant'}
            </button>
            <button
              type="button"
              onClick={() => {
                onAskAssistant(plant);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Ask Assistant
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close monograph"
              className="p-2 text-[#4E6054] hover:text-[#111C15] hover:bg-[#F1F4F0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5">
              {plant.imageUrl && !imgFailed ? (
                <div className="h-full min-h-[220px] border border-[#DCE2DA] bg-[#F1F4F0] overflow-hidden">
                  <img
                    src={plant.imageUrl}
                    alt={`${plant.commonName} (${plant.scientificName}) botanical specimen`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <BotanicalPlate
                  variant={plant.plateVariant}
                  scientificName={plant.scientificName}
                  accessionCode={plant.accessionCode}
                  family={plant.family}
                  className="h-full min-h-[220px]"
                />
              )}
            </div>

            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs text-[#54665A] mb-1.5">
                  {plant.category}
                  <span aria-hidden="true"> · </span>
                  {plant.otherCommonNames.join(', ')}
                </p>
                <h2
                  id="monograph-title"
                  className="font-display text-3xl font-semibold text-[#111C15] tracking-tight"
                >
                  {plant.commonName}
                </h2>
                <p className="font-sans italic text-base font-medium text-[#355242] mt-1">
                  {plant.scientificName}
                </p>
                <p className="text-sm text-[#2C3A31] leading-relaxed mt-4">
                  {plant.description}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E7E0] text-xs">
                <div>
                  <dt className="text-[#5B6E62] font-medium">Part Studied</dt>
                  <dd className="text-[#111C15] mt-1">{plant.partUsed}</dd>
                </div>
                <div>
                  <dt className="text-[#5B6E62] font-medium">Native Distribution</dt>
                  <dd className="text-[#111C15] mt-1">{plant.habitat}</dd>
                </div>
              </dl>
            </div>
          </div>

          <section className="pt-6 border-t border-[#E2E7E0]">
            <h3 className="text-sm font-semibold text-[#111C15] mb-2">
              Botanical Morphology &amp; Field Identification
            </h3>
            <p className="text-sm text-[#2C3A31] leading-relaxed">{plant.morphology}</p>
          </section>

          <section className="pt-6 border-t border-[#E2E7E0]">
            <h3 className="text-sm font-semibold text-[#111C15] mb-3">
              Documented Active Phytochemicals
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plant.activeCompounds.map((compound) => (
                <div
                  key={compound.name}
                  className="bg-[#F3F5F1] border border-[#DCE2DA] p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111C15]">
                      {compound.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#526458]">
                      {compound.chemicalClass}
                    </span>
                  </div>
                  <p className="text-xs text-[#394A40] leading-relaxed mt-1.5">
                    {compound.notes}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#E2E7E0]">
            <div className="bg-white border border-[#DCE2DA] p-5 space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-[#111C15]">
                  Traditional &amp; Historical Uses
                </h3>
                <p className="text-xs text-[#5B6E62] mt-0.5">
                  Ethnobotanical records — distinct from clinical validation
                </p>
              </div>
              <ul className="space-y-3">
                {plant.traditionalUses.map((item, idx) => (
                  <li key={idx} className="pt-2.5 border-t border-[#EDF0EB] first:border-t-0 first:pt-0">
                    <div className="text-xs font-medium text-[#1B4D3E]">{item.system}</div>
                    <div className="text-sm font-medium text-[#111C15] mt-0.5">{item.use}</div>
                    <div className="text-xs text-[#47584D] mt-1 leading-relaxed">{item.context}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#DCE2DA] p-5 space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-[#111C15]">
                  Evidence-Based Research
                </h3>
                <p className="text-xs text-[#5B6E62] mt-0.5">
                  Published clinical trials and systematic reviews
                </p>
              </div>
              <ul className="space-y-3">
                {plant.evidenceBasedResearch.map((study, idx) => (
                  <li key={idx} className="pt-2.5 border-t border-[#EDF0EB] first:border-t-0 first:pt-0">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#111C15]">{study.area}</span>
                      <span className="font-mono text-[#1B4D3E] shrink-0">
                        {study.evidenceLevel} Evidence
                      </span>
                    </div>
                    <p className="text-xs text-[#334239] mt-1 leading-relaxed">
                      {study.summary}
                    </p>
                    <p className="text-[11px] font-mono text-[#5B6E62] mt-1">
                      {study.citation}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="bg-[#FDF8F2] border border-[#E8D5BD] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#7C3A06]">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Safety Precautions, Contraindications &amp; Evidence Limitations</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#4F2B0D] list-disc pl-4">
              {plant.safetyPrecautions.map((warning, idx) => (
                <li key={idx} className="leading-relaxed">
                  {warning}
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#EBDCCB] text-xs text-[#5C3A1C] leading-relaxed">
              <strong className="font-semibold">Evidence Limitations:</strong>{' '}
              {plant.evidenceLimitations}
            </div>
          </section>

          <section className="pt-4 border-t border-[#E2E7E0]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B6E62] mb-2">
              Peer-Reviewed &amp; Institutional References
            </h3>
            <ol className="space-y-1 text-xs text-[#3F5045] list-decimal pl-4">
              {plant.references.map((ref, idx) => (
                <li key={idx} className="leading-relaxed">
                  {ref}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
