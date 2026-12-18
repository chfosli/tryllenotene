import React from 'react';
import { getNoteById } from '../data/notes';

interface CornetFingeringProps {
  noteId: string;
  compact?: boolean;
}

/**
 * Clean, visual 3-valve Bb-Cornet fingering diagram showing:
 * - Brass cornet silhouette with mouthpiece & bell
 * - 3 large numbered valve pistons (1, 2, 3) that depress & glow gold when pressed
 * - Crisp large valve combination badge (e.g. "0 (Åpen!)" or "1 – 2")
 */
export const CornetFingering: React.FC<CornetFingeringProps> = ({ noteId, compact = false }) => {
  const note = getNoteById(noteId);
  const [v1, v2, v3] = note.fingering.valves;

  const Valve = ({
    cx,
    num,
    pressed,
  }: {
    cx: number;
    num: number;
    pressed: boolean;
  }) => {
    const capY = pressed ? 30 : 18;
    return (
      <g>
        {/* Valve stem */}
        <line
          x1={cx}
          y1={capY + 4}
          x2={cx}
          y2={46}
          stroke="#cbd5e1"
          strokeWidth="3.5"
        />
        {/* Pearl button top */}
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
        {/* Brass valve casing */}
        <rect
          x={cx - 10}
          y="46"
          width="20"
          height="52"
          rx="4"
          fill="url(#brassGrad)"
          stroke="#92400e"
          strokeWidth="1.6"
        />
        {/* Big clear valve circle indicator below */}
        <circle
          cx={cx}
          cy="124"
          r={compact ? 14 : 16}
          fill={pressed ? '#facc15' : '#1e293b'}
          stroke={pressed ? '#fef08a' : '#64748b'}
          strokeWidth="2.5"
        />
        <text
          x={cx}
          y="130"
          textAnchor="middle"
          fill={pressed ? '#1e1b4b' : '#94a3b8'}
          fontSize={compact ? '15' : '16'}
          fontWeight="800"
          fontFamily="Fredoka, sans-serif"
        >
          {num}
        </text>
      </g>
    );
  };

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-amber-400/30 bg-slate-950/75 px-3.5 py-3 text-center">
      <span className="text-[11px] font-bold tracking-wider uppercase text-amber-300">
        Kornett-grep
      </span>

      <svg
        viewBox="0 0 184 148"
        className={compact ? 'h-28 w-36' : 'h-32 w-44'}
        aria-label={`Kornettgrep for ${note.registerLabelNb}: ${note.fingering.labelNb}`}
      >
        <defs>
          <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
        </defs>

        {/* Mouthpiece (left) */}
        <polygon points="8,61 22,64 22,70 8,73" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
        {/* Leadpipe & main tubing */}
        <path
          d="M 22 67 L 138 67 Q 152 67 166 52 L 166 86 Q 152 74 138 74 L 38 74 Q 28 74 28 84 Q 28 94 40 94 L 122 94 Q 134 94 134 83"
          fill="none"
          stroke="#eab308"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bell flare (right) */}
        <path
          d="M 140 65 Q 158 64 174 44 L 174 92 Q 158 74 140 73 Z"
          fill="url(#brassGrad)"
          stroke="#92400e"
          strokeWidth="1.6"
        />

        {/* 3 Valves (1 = closest to player/mouthpiece on left, 2 = middle, 3 = closest to bell on right) */}
        <Valve cx={56} num={1} pressed={v1} />
        <Valve cx={90} num={2} pressed={v2} />
        <Valve cx={124} num={3} pressed={v3} />
      </svg>

      {/* Big readable combination badge */}
      <div className="rounded-xl border border-amber-300/40 bg-amber-400/20 px-3.5 py-1 text-base font-extrabold text-amber-100">
        {note.fingering.labelNb}
      </div>

      {note.fingering.tipNb && (
        <div className="max-w-[165px] text-[11px] font-bold leading-snug text-slate-300">
          ✨ {note.fingering.tipNb}
        </div>
      )}
    </div>
  );
};
