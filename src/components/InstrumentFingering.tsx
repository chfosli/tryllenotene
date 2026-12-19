import React from 'react';
import { getFingeringBadgeNb, getInstrumentConfig } from '../data/instruments';
import { getNoteById } from '../data/notes';
import type { InstrumentId } from '../types/game';

interface InstrumentFingeringProps {
  noteId: string;
  instrument: InstrumentId;
  compact?: boolean;
}

/**
 * Visual brass fingering / slide-position chart supporting all 5 brassband instruments:
 * - Kornett: Horizontal 3-valve cornet
 * - Althorn: Upright compact Eb tenor/alto horn (3 valves)
 * - Trombone: Animated 7-position slide trombone!
 * - Baryton: Upright fuller-bore baritone horn (3 valves)
 * - Tuba: Grand wide-bore upright tuba (3 valves)
 */
export const InstrumentFingering: React.FC<InstrumentFingeringProps> = ({
  noteId,
  instrument,
  compact = false,
}) => {
  const note = getNoteById(noteId);
  const inst = getInstrumentConfig(instrument);
  const [v1, v2, v3] = note.fingering.valves;
  const slidePos = note.fingering.slidePosition;
  const badgeText = getFingeringBadgeNb(note, instrument);

  // ==================== TROMBONE 7-POSITION SLIDE ====================
  if (instrument === 'trombone') {
    // Slide extends smoothly from x=106 (pos 1) out to x=178 (pos 7)
    const slideEnd = 104 + (slidePos - 1) * 12;

    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-amber-400/30 bg-slate-950/75 px-3.5 py-3 text-center">
        <span className="text-[11px] font-bold tracking-wider uppercase text-amber-300">
          {inst.fingeringHeaderNb}
        </span>

        <svg
          viewBox="0 0 198 134"
          className={compact ? 'h-28 w-40' : 'h-32 w-48'}
          aria-label={`Trombone posisjon ${slidePos} for ${note.registerLabelNb}`}
        >
          <defs>
            <linearGradient id="trombBrass" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="55%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
          </defs>

          {/* Back tuning bow & bell section (upper/left) */}
          <path
            d="M 102 36 L 26 36 Q 14 36 14 48 Q 14 60 26 60 L 60 60"
            fill="none"
            stroke="url(#trombBrass)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Bell flare pointing right */}
          <path
            d="M 88 33 Q 108 32 122 14 L 122 56 Q 108 40 88 39 Z"
            fill="url(#trombBrass)"
            stroke="#92400e"
            strokeWidth="1.5"
          />

          {/* Mouthpiece (top-middle pointing left) */}
          <polygon points="48,55 60,57.5 60,62.5 48,65" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />

          {/* Inner slide rails (silver) */}
          <line x1="60" y1="60" x2={slideEnd - 6} y2="60" stroke="#cbd5e1" strokeWidth="3.2" />
          <line x1="60" y1="76" x2={slideEnd - 6} y2="76" stroke="#cbd5e1" strokeWidth="3.2" />
          {/* Hand brace */}
          <line x1="66" y1="36" x2="66" y2="76" stroke="#ca8a04" strokeWidth="3.5" />

          {/* Movable Outer Slide (gold, moves right according to position 1–7!) */}
          <path
            d={`M ${slideEnd - 44} 60 L ${slideEnd - 8} 60 Q ${slideEnd} 60 ${slideEnd} 68 Q ${slideEnd} 76 ${slideEnd - 8} 76 L ${slideEnd - 44} 76`}
            fill="none"
            stroke="#facc15"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Slide grip bar (highlighted gold) */}
          <line
            x1={slideEnd - 38}
            y1="57"
            x2={slideEnd - 38}
            y2="79"
            stroke="#fef08a"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* 7 Position dots below */}
          {[1, 2, 3, 4, 5, 6, 7].map((pos) => {
            const cx = 24 + (pos - 1) * 25;
            const active = pos === slidePos;
            return (
              <g key={pos}>
                <circle
                  cx={cx}
                  cy="112"
                  r={active ? 12 : 9.5}
                  fill={active ? '#facc15' : '#1e293b'}
                  stroke={active ? '#fef08a' : '#64748b'}
                  strokeWidth={active ? 2.5 : 1.8}
                />
                <text
                  x={cx}
                  y="117"
                  textAnchor="middle"
                  fill={active ? '#1e1b4b' : '#94a3b8'}
                  fontSize={active ? '13.5' : '11.5'}
                  fontWeight="800"
                  fontFamily="Fredoka, sans-serif"
                >
                  {pos}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="rounded-xl border border-amber-300/40 bg-amber-400/20 px-3.5 py-1 text-base font-extrabold text-amber-100">
          {badgeText}
        </div>
        {note.fingering.tipNb && (
          <div className="max-w-[175px] text-[11px] font-bold leading-snug text-slate-300">
            ✨ {note.fingering.tipNb}
          </div>
        )}
      </div>
    );
  }

  // ==================== 3-VALVE INSTRUMENTS (CORNET / ALTHORN / BARITONE / TUBA) ====================
  const ValveRowCircles = () => (
    <g>
      {[
        { num: 1, pressed: v1, cx: 56 },
        { num: 2, pressed: v2, cx: 92 },
        { num: 3, pressed: v3, cx: 128 },
      ].map(({ num, pressed, cx }) => (
        <g key={num}>
          <circle
            cx={cx}
            cy="126"
            r={compact ? 14 : 16}
            fill={pressed ? '#facc15' : '#1e293b'}
            stroke={pressed ? '#fef08a' : '#64748b'}
            strokeWidth="2.5"
          />
          <text
            x={cx}
            y="132"
            textAnchor="middle"
            fill={pressed ? '#1e1b4b' : '#94a3b8'}
            fontSize={compact ? '15' : '16'}
            fontWeight="800"
            fontFamily="Fredoka, sans-serif"
          >
            {num}
          </text>
        </g>
      ))}
    </g>
  );

  // Upright brass silhouette for Althorn, Baritone, Tuba (distinct proportions!)
  const isUpright = instrument === 'althorn' || instrument === 'baritone' || instrument === 'tuba';
  const uprightScale = instrument === 'tuba' ? 1.12 : instrument === 'baritone' ? 1.0 : 0.88;
  const bellWidth = instrument === 'tuba' ? 48 : instrument === 'baritone' ? 38 : 30;
  const tubeStroke = instrument === 'tuba' ? 10 : instrument === 'baritone' ? 7.5 : 6;

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-amber-400/30 bg-slate-950/75 px-3.5 py-3 text-center">
      <span className="text-[11px] font-bold tracking-wider uppercase text-amber-300">
        {inst.fingeringHeaderNb}
      </span>

      <svg
        viewBox="0 0 184 150"
        className={compact ? 'h-28 w-36' : 'h-32 w-44'}
        aria-label={`${inst.nameNb}-grep for ${note.registerLabelNb}: ${badgeText}`}
      >
        <defs>
          <linearGradient id="brassGradV" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
        </defs>

        {!isUpright ? (
          /* CORNET: Horizontal silhouette */
          <g>
            <polygon points="8,61 22,64 22,70 8,73" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
            <path
              d="M 22 67 L 138 67 Q 152 67 166 52 L 166 86 Q 152 74 138 74 L 38 74 Q 28 74 28 84 Q 28 94 40 94 L 122 94 Q 134 94 134 83"
              fill="none"
              stroke="#eab308"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 140 65 Q 158 64 174 44 L 174 92 Q 158 74 140 73 Z"
              fill="url(#brassGradV)"
              stroke="#92400e"
              strokeWidth="1.6"
            />
            {[
              { cx: 56, pressed: v1 },
              { cx: 92, pressed: v2 },
              { cx: 128, pressed: v3 },
            ].map(({ cx, pressed }, i) => {
              const capY = pressed ? 30 : 18;
              return (
                <g key={i}>
                  <line x1={cx} y1={capY + 4} x2={cx} y2={46} stroke="#cbd5e1" strokeWidth="3.5" />
                  <rect
                    x={cx - 10}
                    y={capY}
                    width="20"
                    height="7"
                    rx="3.5"
                    fill={pressed ? '#facc15' : '#f8fafc'}
                    stroke={pressed ? '#b45309' : '#64748b'}
                    strokeWidth="1.5"
                  />
                  <rect
                    x={cx - 10}
                    y="46"
                    width="20"
                    height="52"
                    rx="4"
                    fill="url(#brassGradV)"
                    stroke="#92400e"
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}
          </g>
        ) : (
          /* ALTHORN / BARITONE / TUBA: Authentic upright oval wrap + upward bell + 3 top pistons */
          <g transform={`translate(92, 54) scale(${uprightScale}) translate(-92, -54)`}>
            {/* Oval outer brass wrap */}
            <rect
              x="44"
              y="26"
              width="96"
              height="70"
              rx="32"
              fill="none"
              stroke="url(#brassGradV)"
              strokeWidth={tubeStroke}
            />
            {/* Upward flared bell on left side */}
            <path
              d={`M 54 34 Q ${54 - bellWidth * 0.25} 20 ${54 - bellWidth / 2} 8 L ${54 + bellWidth / 2} 8 Q ${54 + bellWidth * 0.25} 20 68 34 Z`}
              fill="url(#brassGradV)"
              stroke="#92400e"
              strokeWidth="1.6"
            />
            {/* Mouthpiece curving off right */}
            <path d="M 136 44 Q 154 42 158 34" fill="none" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
            <circle cx="160" cy="32" r="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />

            {/* 3 Vertical Top-Action Pistons inside the wrap */}
            {[
              { cx: 74, pressed: v1 },
              { cx: 95, pressed: v2 },
              { cx: 116, pressed: v3 },
            ].map(({ cx, pressed }, i) => {
              const capY = pressed ? 32 : 21;
              return (
                <g key={i}>
                  <line x1={cx} y1={capY + 4} x2={cx} y2={44} stroke="#cbd5e1" strokeWidth="3" />
                  <rect
                    x={cx - 7.5}
                    y={capY}
                    width="15"
                    height="6"
                    rx="3"
                    fill={pressed ? '#facc15' : '#f8fafc'}
                    stroke={pressed ? '#b45309' : '#64748b'}
                    strokeWidth="1.4"
                  />
                  <rect
                    x={cx - 7.5}
                    y="44"
                    width="15"
                    height="42"
                    rx="3.5"
                    fill="url(#brassGradV)"
                    stroke="#92400e"
                    strokeWidth="1.4"
                  />
                </g>
              );
            })}
          </g>
        )}

        <ValveRowCircles />
      </svg>

      <div className="rounded-xl border border-amber-300/40 bg-amber-400/20 px-3.5 py-1 text-base font-extrabold text-amber-100">
        {badgeText}
      </div>

      {note.fingering.tipNb && (
        <div className="max-w-[165px] text-[11px] font-bold leading-snug text-slate-300">
          ✨ {note.fingering.tipNb}
        </div>
      )}
    </div>
  );
};
