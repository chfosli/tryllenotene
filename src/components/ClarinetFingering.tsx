import React from 'react';
import { getNoteById } from '../data/notes';

interface ClarinetFingeringProps {
  noteId: string;
  compact?: boolean;
}

/**
 * Clean, visual Boehm Bb-clarinet fingering chart showing:
 * - Register key (teardrop lever) & Thumb hole (back)
 * - Left hand 3 tone holes (LH 1, 2, 3)
 * - Right hand 3 tone holes (RH 1, 2, 3)
 * - Optional extra key instruction pill (A-key, pinky keys, side Eb, etc.)
 */
export const ClarinetFingering: React.FC<ClarinetFingeringProps> = ({ noteId, compact = false }) => {
  const note = getNoteById(noteId);
  const f = note.fingering;

  const Hole = ({ cx, cy, filled, label }: { cx: number; cy: number; filled: boolean; label: string }) => (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={compact ? 8.5 : 10}
        fill={filled ? '#facc15' : '#1e293b'}
        stroke={filled ? '#fef08a' : '#94a3b8'}
        strokeWidth="2.2"
      />
      {!compact && (
        <text
          x={cx + 22}
          y={cy + 4}
          fill="#cbd5e1"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Nunito, sans-serif"
        >
          {label}
        </text>
      )}
    </g>
  );

  return (
    <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-amber-400/25 bg-slate-950/75 px-3 py-2.5 text-center">
      <span className="text-[11px] font-bold tracking-wider uppercase text-amber-300">
        Klarinett-grep
      </span>

      <svg
        viewBox={compact ? '0 0 96 198' : '0 0 132 206'}
        className={compact ? 'h-36 w-20' : 'h-44 w-28'}
        aria-label={`Klarinettgrep for ${note.registerLabelNb}`}
      >
        {/* Ebony Clarinet Body */}
        <rect
          x={compact ? 36 : 40}
          y="10"
          width="26"
          height="176"
          rx="12"
          fill="#18181b"
          stroke="#52525b"
          strokeWidth="2"
        />
        {/* Silver barrel rings */}
        <line x1={compact ? 36 : 40} x2={compact ? 62 : 66} y1="24" y2="24" stroke="#d4d4d8" strokeWidth="2.5" />
        <line x1={compact ? 36 : 40} x2={compact ? 62 : 66} y1="106" y2="106" stroke="#d4d4d8" strokeWidth="3" />
        <line x1={compact ? 36 : 40} x2={compact ? 62 : 66} y1="176" y2="176" stroke="#d4d4d8" strokeWidth="2.5" />

        {/* Back side indicator: Register key (top-left) & Thumb hole (below register) */}
        <rect
          x={compact ? 11 : 12}
          y="22"
          width="14"
          height="24"
          rx="7"
          fill={f.registerKey ? '#facc15' : '#1e293b'}
          stroke={f.registerKey ? '#fef08a' : '#94a3b8'}
          strokeWidth="2"
        />
        <text
          x={compact ? 18 : 19}
          y="37"
          textAnchor="middle"
          fill={f.registerKey ? '#1e1b4b' : '#94a3b8'}
          fontSize="9.5"
          fontWeight="800"
        >
          R
        </text>

        <circle
          cx={compact ? 18 : 19}
          cy="60"
          r="8.5"
          fill={f.thumb ? '#facc15' : '#1e293b'}
          stroke={f.thumb ? '#fef08a' : '#94a3b8'}
          strokeWidth="2"
        />
        <text
          x={compact ? 18 : 19}
          y="63.5"
          textAnchor="middle"
          fill={f.thumb ? '#1e1b4b' : '#94a3b8'}
          fontSize="9.5"
          fontWeight="800"
        >
          T
        </text>

        {/* Left hand 3 holes */}
        <Hole cx={compact ? 49 : 53} cy={42} filled={f.lh1} label="V1" />
        <Hole cx={compact ? 49 : 53} cy={66} filled={f.lh2} label="V2" />
        <Hole cx={compact ? 49 : 53} cy={90} filled={f.lh3} label="V3" />

        {/* Right hand 3 holes */}
        <Hole cx={compact ? 49 : 53} cy={124} filled={f.rh1} label="H1" />
        <Hole cx={compact ? 49 : 53} cy={148} filled={f.rh2} label="H2" />
        <Hole cx={compact ? 49 : 53} cy={170} filled={f.rh3} label="H3" />
      </svg>

      <div className="flex items-center justify-center gap-2 text-[10px] text-slate-300">
        <span><strong className="text-amber-300">R</strong> = Register</span>
        <span><strong className="text-amber-300">T</strong> = Tommel</span>
      </div>

      {f.extraKeysNb && (
        <div className="max-w-[160px] rounded-xl bg-amber-400/15 px-2.5 py-1 text-[11px] font-bold leading-snug text-amber-200 border border-amber-400/30">
          + {f.extraKeysNb}
        </div>
      )}
    </div>
  );
};
