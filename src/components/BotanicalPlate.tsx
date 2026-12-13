import type { PlateVariant } from '../types/plant.ts';

interface BotanicalPlateProps {
  variant: PlateVariant;
  scientificName: string;
  accessionCode: string;
  family: string;
  className?: string;
}

export function BotanicalPlate({
  variant,
  scientificName,
  accessionCode,
  family,
  className = '',
}: BotanicalPlateProps) {
  return (
    <div
      className={`relative flex flex-col justify-between bg-[#F3F5F1] border border-[#DCE2DA] p-5 overflow-hidden select-none ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#5A6B60] tracking-wide">
        <span>{accessionCode}</span>
        <span>{family}</span>
      </div>

      <div className="my-auto flex items-center justify-center py-3">
        <svg
          viewBox="0 0 180 120"
          className="w-40 h-28 text-[#1B4D3E]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {variant === 'pinnate' && (
            <>
              <path d="M22 96 C55 70, 102 44, 154 22" />
              <path d="M48 77 C36 63, 35 47, 46 39 C56 49, 57 64, 48 77 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M52 74 C66 82, 81 79, 86 68 C73 62, 60 64, 52 74 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M78 58 C67 44, 67 28, 79 21 C88 32, 88 47, 78 58 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M83 55 C97 63, 112 60, 117 48 C104 42, 91 45, 83 55 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M111 40 C102 27, 104 14, 116 9 C124 20, 121 32, 111 40 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M116 38 C129 45, 143 42, 147 32 C135 27, 124 29, 116 38 Z" fill="#1B4D3E" fillOpacity="0.06" />
            </>
          )}
          {variant === 'lanceolate' && (
            <>
              <path d="M90 106 L90 16" />
              <path
                d="M90 16 C64 36, 56 68, 90 98 C124 68, 116 36, 90 16 Z"
                fill="#1B4D3E"
                fillOpacity="0.07"
              />
              <path d="M90 42 L72 56 M90 56 L70 72 M90 70 L74 84" strokeOpacity="0.55" />
              <path d="M90 42 L108 56 M90 56 L110 72 M90 70 L106 84" strokeOpacity="0.55" />
            </>
          )}
          {variant === 'umbel' && (
            <>
              <path d="M90 108 L90 44" />
              <path d="M90 56 L58 34 M90 56 L122 34 M90 48 L72 22 M90 48 L108 22 M90 44 L90 16" />
              <circle cx="56" cy="32" r="6.5" fill="#1B4D3E" fillOpacity="0.08" />
              <circle cx="124" cy="32" r="6.5" fill="#1B4D3E" fillOpacity="0.08" />
              <circle cx="71" cy="20" r="7" fill="#1B4D3E" fillOpacity="0.08" />
              <circle cx="109" cy="20" r="7" fill="#1B4D3E" fillOpacity="0.08" />
              <circle cx="90" cy="14" r="8" fill="#1B4D3E" fillOpacity="0.1" />
              <path d="M90 88 C74 86, 62 76, 58 64 M90 88 C106 86, 118 76, 122 64" strokeOpacity="0.65" />
            </>
          )}
          {variant === 'rosette' && (
            <>
              <path d="M90 64 C76 40, 78 18, 90 12 C102 18, 104 40, 90 64 Z" fill="#1B4D3E" fillOpacity="0.08" />
              <path d="M90 64 C62 56, 42 36, 42 22 C56 26, 76 42, 90 64 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M90 64 C118 56, 138 36, 138 22 C124 26, 104 42, 90 64 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M90 64 C64 78, 42 82, 34 74 C44 62, 68 58, 90 64 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <path d="M90 64 C116 78, 138 82, 146 74 C136 62, 112 58, 90 64 Z" fill="#1B4D3E" fillOpacity="0.06" />
              <circle cx="90" cy="64" r="4" fill="#1B4D3E" fillOpacity="0.25" />
            </>
          )}
          {variant === 'ovate' && (
            <>
              <path d="M90 106 L90 36" />
              <path
                d="M90 84 C64 80, 48 62, 54 44 C70 46, 84 62, 90 84 Z"
                fill="#1B4D3E"
                fillOpacity="0.07"
              />
              <path
                d="M90 70 C116 66, 132 48, 126 30 C110 32, 96 48, 90 70 Z"
                fill="#1B4D3E"
                fillOpacity="0.07"
              />
              <path
                d="M90 50 C74 36, 76 18, 90 12 C104 18, 106 36, 90 50 Z"
                fill="#1B4D3E"
                fillOpacity="0.09"
              />
              <path d="M90 84 L62 54 M90 70 L118 40" strokeOpacity="0.45" />
            </>
          )}
          {variant === 'bilobed' && (
            <>
              <path d="M90 106 L90 72" />
              <path
                d="M90 72 C68 62, 42 48, 46 22 C60 16, 78 24, 88 38 L90 48 L92 38 C102 24, 120 16, 134 22 C138 48, 112 62, 90 72 Z"
                fill="#1B4D3E"
                fillOpacity="0.08"
              />
              <path d="M90 72 L64 28 M90 72 L76 26 M90 72 L104 26 M90 72 L116 28" strokeOpacity="0.45" />
            </>
          )}
        </svg>
      </div>

      <div className="pt-2 border-t border-[#DCE2DA] flex items-baseline justify-between gap-2">
        <span className="font-sans italic text-xs text-[#2B3D32] truncate">
          {scientificName}
        </span>
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#66786D] shrink-0">
          Plate
        </span>
      </div>
    </div>
  );
}
