import React from 'react';
import {
  KEY_SIGNATURES,
  getDisplayedAccidental,
  getNoteById,
  formatNoteName,
} from '../data/notes';
import type { KeySignatureId, MelodyNote, NotationSystem } from '../types/game';

const STEP_Y = 11;
const Y_E4 = 186; // staffStep = 0 (Line 1)

export function stepToY(staffStep: number): number {
  return Y_E4 - staffStep * STEP_Y;
}

/** Crisp, platform-independent SVG Treble Clef centered on G4 (y=164) */
function TrebleClef({ x = 36 }: { x?: number }) {
  // Anchored so the spiral wraps around y=164 (line 2, G4)
  return (
    <g transform={`translate(${x}, 78) scale(1.04)`} fill="#261b12">
      <path
        d="M 24 121
           C 17 121, 12 115, 13 108
           C 14 102, 20 99, 25 102
           C 29 104, 30 110, 26 113
           C 23 115, 19 114, 19 111
           C 21 111, 22 109, 22 107
           C 21 105, 18 105, 17 108
           C 16 113, 21 117, 27 115
           C 34 113, 36 105, 34 96
           L 26 30
           C 25 19, 28 7, 35 4
           C 40 2, 43 9, 41 18
           C 39 28, 30 39, 20 50
           C 9 62, 4 74, 8 87
           C 12 98, 24 103, 35 99
           C 44 96, 48 87, 45 78
           C 42 70, 34 66, 26 68
           C 19 70, 15 77, 18 84
           C 20 89, 26 91, 30 89
           C 25 89, 22 85, 22 81
           C 23 76, 28 73, 33 75
           C 38 77, 40 83, 38 89
           C 35 94, 27 97, 20 94
           C 12 90, 10 80, 14 70
           C 19 59, 31 48, 39 36
           C 45 27, 47 16, 44 7
           C 41 -1, 33 -2, 28 4
           C 22 11, 21 23, 23 35
           L 31 97
           C 32 106, 30 118, 24 121 Z"
      />
    </g>
  );
}

/** Crisp SVG accidental glyphs that render identically on all tablets */
function AccidentalGlyph({
  type,
  x,
  y,
  color = '#261b12',
  scale = 1,
}: {
  type: '#' | 'b' | 'n';
  x: number;
  y: number;
  color?: string;
  scale?: number;
}) {
  if (type === '#') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={color} strokeLinecap="round">
        <line x1="-4.5" y1="-13" x2="-4.5" y2="13" strokeWidth="2.1" />
        <line x1="4.5" y1="-15" x2="4.5" y2="11" strokeWidth="2.1" />
        <line x1="-9.5" y1="-4" x2="9.5" y2="-7.5" strokeWidth="3.2" />
        <line x1="-9.5" y1="6.5" x2="9.5" y2="3" strokeWidth="3.2" />
      </g>
    );
  }
  if (type === 'b') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color}>
        <line x1="-5" y1="-21" x2="-5" y2="9" strokeWidth="2.3" strokeLinecap="round" />
        <path
          d="M -5 1 C 2 -6, 8 -3, 7 3 C 6 7, 1 9, -5 9"
          strokeWidth="2.7"
          strokeLinejoin="round"
        />
      </g>
    );
  }
  // Natural sign ♮
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={color} strokeLinecap="round">
      <line x1="-4.5" y1="-15" x2="-4.5" y2="6" strokeWidth="2.1" />
      <line x1="4.5" y1="-6" x2="4.5" y2="15" strokeWidth="2.1" />
      <line x1="-4.5" y1="-4.5" x2="4.5" y2="-7.5" strokeWidth="3.1" />
      <line x1="-4.5" y1="6.5" x2="4.5" y2="3.5" strokeWidth="3.1" />
    </g>
  );
}

function LedgerLines({ x, staffStep }: { x: number; staffStep: number }) {
  const lines: number[] = [];
  if (staffStep <= -2) {
    for (let s = -2; s >= staffStep; s -= 2) {
      lines.push(s);
    }
  } else if (staffStep >= 10) {
    for (let s = 10; s <= staffStep; s += 2) {
      lines.push(s);
    }
  }
  return (
    <>
      {lines.map((s) => (
        <line
          key={s}
          x1={x - 21}
          x2={x + 21}
          y1={stepToY(s)}
          y2={stepToY(s)}
          stroke="#473322"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
    </>
  );
}

function NoteFigure({
  x,
  staffStep,
  color,
  accidental,
  isGhost = false,
  isActive = false,
  isCompleted = false,
  label,
}: {
  x: number;
  staffStep: number;
  color: string;
  accidental: '' | '#' | 'b' | 'n';
  isGhost?: boolean;
  isActive?: boolean;
  isCompleted?: boolean;
  label?: string;
}) {
  const y = stepToY(staffStep);
  const stemUp = staffStep < 4;
  const stemX = stemUp ? x + 11.5 : x - 11.5;
  const stemY2 = stemUp ? y - 56 : y + 56;
  const fillColor = isCompleted ? '#d97706' : color;

  return (
    <g opacity={isGhost ? 0.55 : 1}>
      <LedgerLines x={x} staffStep={staffStep} />

      {isActive && (
        <circle
          cx={x}
          cy={y}
          r={24}
          fill="rgba(250, 204, 21, 0.3)"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
      )}

      {accidental !== '' && (
        <AccidentalGlyph
          type={accidental}
          x={x - 26}
          y={y}
          color={fillColor}
          scale={1.08}
        />
      )}

      {/* Stem */}
      <line
        x1={stemX}
        y1={y}
        x2={stemX}
        y2={stemY2}
        stroke={fillColor}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Notehead */}
      <ellipse
        cx={x}
        cy={y}
        rx="12.5"
        ry="9.4"
        transform={`rotate(-18 ${x} ${y})`}
        fill={fillColor}
        stroke="#1e150e"
        strokeWidth="1.5"
      />

      {/* Subtle magical specular shine */}
      <ellipse
        cx={x - 3.5}
        cy={y - 2.5}
        rx="4"
        ry="2"
        transform={`rotate(-22 ${x - 3.5} ${y - 2.5})`}
        fill="rgba(255,255,255,0.42)"
      />

      {label && (
        <g transform={`translate(${x}, ${stemUp ? y + 26 : y - 24})`}>
          <rect
            x="-22"
            y="-11"
            width="44"
            height="22"
            rx="11"
            fill="#1e1b4b"
            stroke="#facc15"
            strokeWidth="1.5"
          />
          <text
            x="0"
            y="4.5"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="13"
            fontWeight="700"
            fontFamily="Fredoka, sans-serif"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

export interface MusicStaffProps {
  mode: 'single' | 'place' | 'melody';
  keySignature?: KeySignatureId;
  notationSystem?: NotationSystem;
  showNoteColors?: boolean;
  /** For mode === 'single' */
  noteId?: string;
  forceNatural?: boolean;
  showNoteLabel?: boolean;
  highlightStep?: number;
  highlightKeySignature?: boolean;
  /** For mode === 'place' */
  selectedStep?: number | null;
  placeAccidental?: '' | '#' | 'b' | 'n';
  minStep?: number;
  maxStep?: number;
  correctStepFeedback?: number | null;
  onSelectStep?: (step: number) => void;
  /** For mode === 'melody' */
  melody?: MelodyNote[];
  activeMelodyIndex?: number;
}

export const MusicStaff: React.FC<MusicStaffProps> = ({
  mode,
  keySignature = 'C',
  notationSystem = 'international',
  showNoteColors = true,
  noteId,
  forceNatural = false,
  showNoteLabel = false,
  highlightStep,
  highlightKeySignature = false,
  selectedStep = null,
  placeAccidental = '',
  minStep = -2,
  maxStep = 9,
  correctStepFeedback = null,
  onSelectStep,
  melody = [],
  activeMelodyIndex = 0,
}) => {
  const keySig = KEY_SIGNATURES[keySignature];
  const staffLines = [0, 2, 4, 6, 8];
  const width = mode === 'melody' ? Math.max(580, 175 + melody.length * 64) : 540;
  const height = 286;

  // Compute interactive step range for placement mode
  const interactiveSteps: number[] = [];
  if (mode === 'place') {
    for (let s = maxStep; s >= minStep; s--) {
      interactiveSteps.push(s);
    }
  }

  const singleNote = noteId ? getNoteById(noteId) : null;
  const singleColor = singleNote
    ? showNoteColors
      ? singleNote.color
      : '#261b12'
    : '#261b12';

  return (
    <div className="parchment-card relative w-full overflow-x-auto rounded-3xl px-2 py-2 sm:px-4 sm:py-3">
      {/* Decorative corner stars */}
      <span className="pointer-events-none absolute top-2 left-3 text-amber-600/45 text-sm">✦</span>
      <span className="pointer-events-none absolute top-2 right-3 text-amber-600/45 text-sm">✦</span>
      <span className="pointer-events-none absolute bottom-1.5 left-3 text-amber-600/45 text-sm">✦</span>
      <span className="pointer-events-none absolute bottom-1.5 right-3 text-amber-600/45 text-sm">✦</span>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mx-auto block w-full max-w-[680px] select-none"
        role="img"
        aria-label="Notesystem med G-nøkkel"
      >
        {/* Optional glowing highlight band for a specific line or space (used in learning cards) */}
        {highlightStep !== undefined && (
          <rect
            x="24"
            y={stepToY(highlightStep) - 9}
            width={width - 48}
            height="18"
            rx="9"
            fill="rgba(245, 158, 11, 0.28)"
            stroke="rgba(217, 119, 6, 0.65)"
            strokeWidth="1.5"
          />
        )}

        {/* 5 Staff lines */}
        {staffLines.map((step) => (
          <line
            key={step}
            x1="24"
            x2={width - 24}
            y1={stepToY(step)}
            y2={stepToY(step)}
            stroke="#473322"
            strokeWidth="2.1"
          />
        ))}

        {/* Left barline & right double barline */}
        <line x1="24" x2="24" y1={stepToY(8)} y2={stepToY(0)} stroke="#3b2818" strokeWidth="3" />
        <line x1={width - 31} x2={width - 31} y1={stepToY(8)} y2={stepToY(0)} stroke="#3b2818" strokeWidth="2" />
        <line x1={width - 24} x2={width - 24} y1={stepToY(8)} y2={stepToY(0)} stroke="#3b2818" strokeWidth="4.5" />

        {/* Treble Clef */}
        <TrebleClef x={30} />

        {/* Key Signature */}
        {keySig.symbolType && (
          <g>
            {highlightKeySignature && (
              <rect
                x="88"
                y={stepToY(9) - 18}
                width={keySig.symbolSteps.length * 19 + 16}
                height={stepToY(2) - stepToY(9) + 34}
                rx="10"
                fill="rgba(245, 158, 11, 0.28)"
                stroke="#d97706"
                strokeWidth="2"
              />
            )}
            {keySig.symbolSteps.map((step, idx) => (
              <AccidentalGlyph
                key={`${step}-${idx}`}
                type={keySig.symbolType!}
                x={104 + idx * 19}
                y={stepToY(step)}
                color={highlightKeySignature ? '#b45309' : '#261b12'}
                scale={0.95}
              />
            ))}
          </g>
        )}

        {/* MODE 1: SINGLE NOTE */}
        {mode === 'single' && singleNote && (
          <NoteFigure
            x={Math.round(width * 0.56)}
            staffStep={singleNote.staffStep}
            color={singleColor}
            accidental={getDisplayedAccidental(singleNote, keySignature, forceNatural)}
            label={showNoteLabel ? formatNoteName(singleNote, notationSystem) : undefined}
          />
        )}

        {/* MODE 2: INTERACTIVE PLACEMENT */}
        {mode === 'place' && (
          <g>
            {/* Subtle target column */}
            <rect
              x="235"
              y={stepToY(maxStep) - 12}
              width="190"
              height={stepToY(minStep) - stepToY(maxStep) + 24}
              rx="18"
              fill="rgba(217, 119, 6, 0.08)"
              stroke="rgba(180, 83, 9, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />

            {/* Clickable horizontal touch bands for each staff step */}
            {interactiveSteps.map((step) => {
              const y = stepToY(step);
              const isSelected = selectedStep === step;
              return (
                <g
                  key={step}
                  onClick={() => onSelectStep?.(step)}
                  className="cursor-pointer"
                >
                  <rect
                    x="185"
                    y={y - STEP_Y / 2}
                    width="290"
                    height={STEP_Y}
                    fill={isSelected ? 'rgba(245, 158, 11, 0.28)' : 'transparent'}
                    rx="4"
                  />
                  {/* Faint ledger guide if outside 5 lines */}
                  {(step <= -2 || step >= 10) && step % 2 === 0 && (
                    <line
                      x1={310}
                      x2={350}
                      y1={y}
                      y2={y}
                      stroke="rgba(71, 51, 34, 0.25)"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                  )}
                </g>
              );
            })}

            {/* Show ghost of correct answer if user missed */}
            {correctStepFeedback !== null && (
              <NoteFigure
                x={330}
                staffStep={correctStepFeedback}
                color="#16a34a"
                accidental={placeAccidental}
                isActive
              />
            )}

            {/* User's currently placed note */}
            {selectedStep !== null && (
              <NoteFigure
                x={330}
                staffStep={selectedStep}
                color="#4f46e5"
                accidental={placeAccidental}
                isGhost={correctStepFeedback !== null && correctStepFeedback !== selectedStep}
              />
            )}
          </g>
        )}

        {/* MODE 3: MINI-CONCERT MELODY */}
        {mode === 'melody' &&
          melody.map((item, idx) => {
            const note = getNoteById(item.noteId);
            const startX = 160 + (keySig.symbolSteps.length > 0 ? keySig.symbolSteps.length * 16 : 0);
            const spacing = Math.min(64, (width - startX - 50) / Math.max(1, melody.length));
            const x = startX + idx * spacing;
            const isCompleted = idx < activeMelodyIndex;
            const isActive = idx === activeMelodyIndex;
            const color = isCompleted
              ? '#d97706'
              : isActive
                ? showNoteColors
                  ? note.color
                  : '#4f46e5'
                : '#3b2818';

            return (
              <g key={`${item.noteId}-${idx}`}>
                {/* Measure barline every 4 notes */}
                {idx > 0 && idx % 4 === 0 && (
                  <line
                    x1={x - spacing / 2}
                    x2={x - spacing / 2}
                    y1={stepToY(8)}
                    y2={stepToY(0)}
                    stroke="rgba(71, 51, 34, 0.55)"
                    strokeWidth="1.5"
                  />
                )}
                <NoteFigure
                  x={x}
                  staffStep={note.staffStep}
                  color={color}
                  accidental={getDisplayedAccidental(note, keySignature, Boolean(item.showNatural))}
                  isActive={isActive}
                  isCompleted={isCompleted}
                  label={isCompleted ? formatNoteName(note, notationSystem) : undefined}
                />
              </g>
            );
          })}
      </svg>
    </div>
  );
};
