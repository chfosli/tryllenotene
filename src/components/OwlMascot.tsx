import React from 'react';
import type { EquippedItems, InstrumentId, OwlHouse } from '../types/game';

interface OwlMascotProps {
  equipped?: EquippedItems;
  house?: OwlHouse;
  instrumentType?: InstrumentId;
  mood?: 'happy' | 'cheering' | 'thinking' | 'teaching';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SCARF_COLORS: Record<string, { main: string; stripe: string }> = {
  scarf_crimson: { main: '#b91c1c', stripe: '#facc15' },
  scarf_sapphire: { main: '#1d4ed8', stripe: '#d97706' },
  scarf_emerald: { main: '#15803d', stripe: '#e2e8f0' },
  scarf_amber: { main: '#ca8a04', stripe: '#1f2937' },
  scarf_rainbow: { main: '#7c3aed', stripe: '#f472b6' },
};

const HOUSE_DEFAULT_SCARF: Record<OwlHouse, string> = {
  crimson: 'scarf_crimson',
  sapphire: 'scarf_sapphire',
  emerald: 'scarf_emerald',
  amber: 'scarf_amber',
};

export const OwlMascot: React.FC<OwlMascotProps> = ({
  equipped,
  house = 'crimson',
  instrumentType = 'cornet',
  mood = 'happy',
  size = 'md',
  className = '',
}) => {
  const scarfKey = equipped?.scarf ?? HOUSE_DEFAULT_SCARF[house];
  const scarf = SCARF_COLORS[scarfKey] ?? SCARF_COLORS.scarf_crimson;
  const hat = equipped?.hat ?? null;
  const accessory = equipped?.accessory ?? null;
  const finish = equipped?.instrument ?? 'cornet_classic';

  const sizeClass =
    size === 'sm' ? 'h-20 w-20' : size === 'lg' ? 'h-44 w-44' : 'h-28 w-28';

  const brassMain =
    finish === 'cornet_silver'
      ? '#e2e8f0'
      : finish === 'cornet_starlight'
        ? '#38bdf8'
        : finish === 'cornet_royal'
          ? '#facc15'
          : '#eab308';

  const brassStroke =
    finish === 'cornet_silver'
      ? '#64748b'
      : finish === 'cornet_starlight'
        ? '#0369a1'
        : '#92400e';

  const accentCap =
    finish === 'cornet_royal'
      ? '#ef4444'
      : finish === 'cornet_starlight'
        ? '#f0f9ff'
        : '#fef9c3';

  return (
    <div className={`relative inline-flex items-center justify-center ${sizeClass} ${className}`}>
      <svg viewBox="0 0 164 160" className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
        {/* Soft magical glow behind owl */}
        <circle cx="80" cy="86" r="56" fill="rgba(250, 204, 21, 0.12)" />

        {/* Optional Magic Cape */}
        {accessory === 'acc_cape' && (
          <path
            d="M 38 92 Q 20 132 32 146 Q 80 156 128 146 Q 140 132 122 92 Z"
            fill="#4c1d95"
            stroke="#facc15"
            strokeWidth="2.5"
          />
        )}

        {/* Owl Wings */}
        <ellipse
          cx="40"
          cy={mood === 'cheering' ? '82' : '98'}
          rx="16"
          ry="26"
          transform={mood === 'cheering' ? 'rotate(-36 40 82)' : 'rotate(16 40 98)'}
          fill="#e2e8f0"
          stroke="#cbd5e1"
          strokeWidth="2"
        />
        <ellipse
          cx="120"
          cy={mood === 'cheering' ? '82' : '98'}
          rx="16"
          ry="26"
          transform={mood === 'cheering' ? 'rotate(36 120 82)' : 'rotate(-16 120 98)'}
          fill="#e2e8f0"
          stroke="#cbd5e1"
          strokeWidth="2"
        />

        {/* Snowy Owl Body */}
        <ellipse cx="80" cy="94" rx="42" ry="44" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        {/* Belly feathers */}
        <ellipse cx="80" cy="105" rx="28" ry="28" fill="#f1f5f9" />
        <path d="M 66 102 Q 70 107 74 102 M 84 102 Q 88 107 92 102 M 74 114 Q 78 119 82 114" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Owl Ear Tufts */}
        <path d="M 46 65 Q 36 42 58 53 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M 114 65 Q 124 42 102 53 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Little feet */}
        <path d="M 65 135 L 62 145 M 69 136 L 69 146 M 91 136 L 91 146 M 95 135 L 98 145" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />

        {/* House Scarf */}
        <path
          d="M 44 100 Q 80 116 116 100 L 113 114 Q 80 128 47 114 Z"
          fill={scarf.main}
        />
        <rect x="57" y="104" width="9" height="12" rx="2" fill={scarf.stripe} />
        <rect x="94" y="104" width="9" height="12" rx="2" fill={scarf.stripe} />
        <path d="M 98 110 L 114 134 L 101 138 L 89 114 Z" fill={scarf.main} />
        <line x1="96" y1="123" x2="108" y2="120" stroke={scarf.stripe} strokeWidth="4" />

        {/* Eyes */}
        <circle cx="64" cy="76" r="13.5" fill="#fef08a" stroke="#1e293b" strokeWidth="2.5" />
        <circle cx="96" cy="76" r="13.5" fill="#fef08a" stroke="#1e293b" strokeWidth="2.5" />

        {mood === 'cheering' ? (
          <>
            <path d="M 56 77 Q 64 68 72 77" stroke="#0f172a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M 88 77 Q 96 68 104 77" stroke="#0f172a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={mood === 'thinking' ? 66 : 65} cy={mood === 'thinking' ? 74 : 76} r="6.5" fill="#0f172a" />
            <circle cx={mood === 'thinking' ? 98 : 97} cy={mood === 'thinking' ? 74 : 76} r="6.5" fill="#0f172a" />
            <circle cx="67.5" cy="73.5" r="2.3" fill="#ffffff" />
            <circle cx="99.5" cy="73.5" r="2.3" fill="#ffffff" />
          </>
        )}

        {/* Cute rosy cheeks */}
        <ellipse cx="49" cy="86" rx="5" ry="3" fill="#fda4af" opacity="0.6" />
        <ellipse cx="111" cy="86" rx="5" ry="3" fill="#fda4af" opacity="0.6" />

        {/* Beak */}
        <polygon points="80,82 72,93 88,93" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />

        {/* Accessories */}
        {accessory === 'acc_glasses' && (
          <g stroke="#1e293b" strokeWidth="2.6" fill="none">
            <circle cx="64" cy="76" r="15.5" />
            <circle cx="96" cy="76" r="15.5" />
            <line x1="79.5" y1="76" x2="80.5" y2="76" />
          </g>
        )}
        {accessory === 'acc_starglasses' && (
          <g stroke="#f59e0b" strokeWidth="2.8" fill="rgba(250, 204, 21, 0.16)">
            <circle cx="64" cy="76" r="16" />
            <circle cx="96" cy="76" r="16" />
            <line x1="80" y1="76" x2="80" y2="76" />
            <text x="48" y="62" fontSize="11" fill="#facc15" stroke="none">✦</text>
            <text x="106" y="62" fontSize="11" fill="#facc15" stroke="none">✦</text>
          </g>
        )}
        {accessory === 'acc_snitch' && (
          <g transform="translate(130, 40)">
            <path d="M -14 0 Q -6 -10 0 -2" stroke="#f8fafc" strokeWidth="2.5" fill="none" />
            <path d="M 14 0 Q 6 -10 0 -2" stroke="#f8fafc" strokeWidth="2.5" fill="none" />
            <circle cx="0" cy="0" r="6" fill="#facc15" stroke="#b45309" strokeWidth="1.5" />
          </g>
        )}

        {/* ==================== HELD INSTRUMENT (ALL 5 TYPES!) ==================== */}
        {instrumentType === 'cornet' && (
          <g transform="translate(88, 98) rotate(-14)">
            <polygon points="0,12 6,13.5 6,16.5 0,18" fill="#e2e8f0" stroke="#475569" strokeWidth="0.9" />
            <rect x="6" y="13" width="38" height="4.5" rx="2" fill={brassMain} stroke={brassStroke} strokeWidth="1.1" />
            <path d="M 12 17.5 Q 10 25 18 25 L 36 25 Q 42 25 42 18" fill="none" stroke={brassMain} strokeWidth="3.5" strokeLinecap="round" />
            <rect x="19" y="9" width="3.5" height="12" rx="1" fill={brassMain} stroke={brassStroke} strokeWidth="0.9" />
            <rect x="24.5" y="9" width="3.5" height="12" rx="1" fill={brassMain} stroke={brassStroke} strokeWidth="0.9" />
            <rect x="30" y="9" width="3.5" height="12" rx="1" fill={brassMain} stroke={brassStroke} strokeWidth="0.9" />
            <circle cx="20.75" cy="8.2" r="1.7" fill={accentCap} />
            <circle cx="26.25" cy="8.2" r="1.7" fill={accentCap} />
            <circle cx="31.75" cy="8.2" r="1.7" fill={accentCap} />
            <path d="M 41 13 Q 50 11 56 3 L 56 27 Q 50 19 41 17.5 Z" fill={brassMain} stroke={brassStroke} strokeWidth="1.2" />
          </g>
        )}

        {instrumentType === 'trombone' && (
          <g transform="translate(82, 102) rotate(-22)">
            {/* Back bell bow */}
            <path d="M 4 10 L 34 10" stroke={brassMain} strokeWidth="4" strokeLinecap="round" />
            <path d="M 4 10 Q -2 10 -2 15 Q -2 20 4 20 L 66 20 Q 71 20 71 24 Q 71 28 66 28 L 16 28" fill="none" stroke={brassMain} strokeWidth="3.6" strokeLinecap="round" />
            {/* Slide brace */}
            <line x1="22" y1="10" x2="22" y2="28" stroke={accentCap} strokeWidth="2.5" />
            {/* Flared bell */}
            <path d="M 32 7.5 Q 42 6 48 -2 L 48 22 Q 42 14 32 12.5 Z" fill={brassMain} stroke={brassStroke} strokeWidth="1.2" />
          </g>
        )}

        {(instrumentType === 'althorn' || instrumentType === 'baritone' || instrumentType === 'tuba') && (
          <g
            transform={
              instrumentType === 'tuba'
                ? 'translate(106, 72) scale(1.14)'
                : instrumentType === 'baritone'
                  ? 'translate(108, 78) scale(0.98)'
                  : 'translate(110, 84) scale(0.84)'
            }
          >
            {/* Oval upright brass wrap */}
            <rect
              x="4"
              y="20"
              width="32"
              height="44"
              rx="14"
              fill="none"
              stroke={brassMain}
              strokeWidth={instrumentType === 'tuba' ? 7 : instrumentType === 'baritone' ? 5.5 : 4.5}
            />
            <rect
              x="4"
              y="20"
              width="32"
              height="44"
              rx="14"
              fill="none"
              stroke={brassStroke}
              strokeWidth="1"
            />
            {/* Upward flared bell */}
            <path
              d={
                instrumentType === 'tuba'
                  ? 'M 6 24 Q 2 10 -4 0 L 28 0 Q 22 10 18 24 Z'
                  : 'M 7 24 Q 4 12 1 3 L 23 3 Q 20 12 17 24 Z'
              }
              fill={brassMain}
              stroke={brassStroke}
              strokeWidth="1.2"
            />
            {/* 3 tiny valves */}
            <circle cx="15" cy="36" r="2.2" fill={accentCap} />
            <circle cx="21" cy="36" r="2.2" fill={accentCap} />
            <circle cx="27" cy="36" r="2.2" fill={accentCap} />
          </g>
        )}

        {finish === 'cornet_starlight' && (
          <text x="136" y="88" fontSize="12" fill="#7dd3fc">✦</text>
        )}
        {finish === 'cornet_royal' && (
          <text x="136" y="88" fontSize="12" fill="#facc15">★</text>
        )}

        {/* Hats */}
        {hat === 'hat_wizard' && (
          <g>
            <ellipse cx="80" cy="54" rx="44" ry="9" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
            <path d="M 50 53 L 82 10 L 110 53 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
            <path d="M 54 49 Q 80 44 106 49" stroke="#facc15" strokeWidth="4.5" fill="none" />
            <text x="76" y="34" fontSize="11" fill="#facc15">★</text>
          </g>
        )}
        {hat === 'hat_sorting' && (
          <g>
            <ellipse cx="80" cy="54" rx="45" ry="9" fill="#78350f" stroke="#451a03" strokeWidth="2" />
            <path d="M 50 53 Q 64 26 88 12 Q 96 34 110 53 Z" fill="#78350f" stroke="#451a03" strokeWidth="2" />
            <path d="M 62 42 Q 78 38 94 42" stroke="#451a03" strokeWidth="2.5" fill="none" />
          </g>
        )}
        {hat === 'hat_korps' && (
          <g>
            <rect x="52" y="34" width="56" height="20" rx="6" fill="#1e3a8a" stroke="#facc15" strokeWidth="2" />
            <path d="M 48 52 Q 80 60 112 52 L 106 58 Q 80 64 54 58 Z" fill="#0f172a" />
            <circle cx="80" cy="44" r="5" fill="#facc15" />
          </g>
        )}
        {hat === 'hat_crown' && (
          <g>
            <path
              d="M 54 53 L 58 28 L 70 42 L 80 22 L 90 42 L 102 28 L 106 53 Z"
              fill="#facc15"
              stroke="#b45309"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="80" cy="43" r="3" fill="#ef4444" />
            <circle cx="66" cy="46" r="2.5" fill="#3b82f6" />
            <circle cx="94" cy="46" r="2.5" fill="#22c55e" />
          </g>
        )}

        {/* Teaching sparkle */}
        {mood === 'teaching' && (
          <g fill="#facc15">
            <text x="18" y="38" fontSize="16">✦</text>
            <text x="128" y="30" fontSize="13">★</text>
          </g>
        )}
      </svg>
    </div>
  );
};
