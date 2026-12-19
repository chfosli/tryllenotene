import React, { useMemo, useState } from 'react';
import { Flame, FlaskConical, Play, Sparkles, Timer, Zap } from 'lucide-react';
import { ALL_NOTES, KEY_SIGNATURES, formatNoteName, getNoteById } from '../data/notes';
import { ALL_LEVELS } from '../data/worlds';
import type { CustomPracticeConfig, GameState, KeySignatureId, LevelDef } from '../types/game';
import type { PracticeKind } from './GamePlayView';

interface ExtraPracticeViewProps {
  gameState: GameState;
  onStartCustomLevel: (level: LevelDef, practiceKind: PracticeKind) => void;
}

const REGISTERS = [
  { id: 'low' as const, labelNb: 'Kjelleren (Lav F#–B)', minMidi: 54, maxMidi: 59 },
  { id: 'mid' as const, labelNb: 'Grunntonene (Midt-C–B)', minMidi: 60, maxMidi: 71 },
  { id: 'high' as const, labelNb: 'Opp i høyden (Høy C–G)', minMidi: 72, maxMidi: 79 },
  { id: 'top' as const, labelNb: 'Stjerner & Solist (A2–D3)', minMidi: 80, maxMidi: 86 },
];

export const ExtraPracticeView: React.FC<ExtraPracticeViewProps> = ({
  gameState,
  onStartCustomLevel,
}) => {
  const { player, noteStats, levelProgress } = gameState;

  const [config, setConfig] = useState<CustomPracticeConfig>({
    registerIds: ['mid', 'high'],
    keySignature: 'F',
    includeAccidentals: false,
    mode: 'identify',
    questionCount: 12,
  });

  const trickyNotes = useMemo(() => {
    const entries = Object.entries(noteStats)
      .map(([noteId, stat]) => {
        const total = stat.correct + stat.wrong;
        const accuracy = total > 0 ? stat.correct / total : 1;
        return { noteId, ...stat, total, accuracy };
      })
      .filter((e) => e.total >= 1)
      .sort((a, b) => a.accuracy - b.accuracy || b.wrong - a.wrong);

    return entries.slice(0, 5);
  }, [noteStats]);

  const unlockedNotePool = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < ALL_LEVELS.length; i++) {
      const lvl = ALL_LEVELS[i];
      const unlocked =
        i === 0 ||
        lvl.worldId <= player.parentUnlockedWorld ||
        (levelProgress[ALL_LEVELS[i - 1].id]?.stars ?? 0) > 0;
      if (unlocked) {
        lvl.notePool.forEach((n) => set.add(n));
      }
    }
    return Array.from(set);
  }, [levelProgress, player.parentUnlockedWorld]);

  const handleStartTricky = () => {
    const pool = trickyNotes.length >= 2 ? trickyNotes.map((t) => t.noteId) : ['C4', 'D4', 'E4', 'F4', 'G4'];
    const lvl: LevelDef = {
      id: 'custom_tricky',
      worldId: 1,
      orderInWorld: 0,
      titleNb: 'Øv på trylle-nøttene dine',
      subtitleNb: 'Ekstra magisk trening på notene som trenger litt øving',
      mode: 'identify',
      keySignature: 'C',
      newNoteIds: [],
      notePool: pool,
      questionCount: 10,
      coinReward: 20,
    };
    onStartCustomLevel(lvl, 'tricky');
  };

  const handleStartLightning = () => {
    const lvl: LevelDef = {
      id: 'custom_lightning',
      worldId: 1,
      orderInWorld: 0,
      titleNb: 'Flyvende noter (Lynrunde)',
      subtitleNb: 'Hvor mange riktige klarer du på 60 sekunder?',
      mode: 'identify',
      keySignature: 'C',
      newNoteIds: [],
      notePool: unlockedNotePool.length >= 3 ? unlockedNotePool : ['C4', 'D4', 'E4', 'F4', 'G4'],
      questionCount: 60,
      coinReward: 25,
    };
    onStartCustomLevel(lvl, 'lightning');
  };

  const toggleRegister = (id: 'low' | 'mid' | 'high' | 'top') => {
    setConfig((prev) => {
      const exists = prev.registerIds.includes(id);
      if (exists && prev.registerIds.length === 1) return prev;
      return {
        ...prev,
        registerIds: exists ? prev.registerIds.filter((r) => r !== id) : [...prev.registerIds, id],
      };
    });
  };

  const customNotePool = useMemo(() => {
    const keySig = KEY_SIGNATURES[config.keySignature];
    const selectedRanges = REGISTERS.filter((r) => config.registerIds.includes(r.id));

    return ALL_NOTES.filter((n) => {
      const inRange = selectedRanges.some((r) => n.writtenMidi >= r.minMidi && n.writtenMidi <= r.maxMidi);
      if (!inRange) return false;

      if (config.mode === 'place') {
        const expectedAcc = keySig.sharps.includes(n.letter as 'F' | 'C' | 'G')
          ? '#'
          : keySig.flats.includes(n.letter as 'B' | 'E' | 'A')
            ? 'b'
            : '';
        return n.accidental === expectedAcc;
      }

      if (config.includeAccidentals) {
        return true;
      }

      const expectedAcc = keySig.sharps.includes(n.letter as 'F' | 'C' | 'G')
        ? '#'
        : keySig.flats.includes(n.letter as 'B' | 'E' | 'A')
          ? 'b'
          : '';
      return n.accidental === expectedAcc;
    }).map((n) => n.id);
  }, [config]);

  const handleStartCustomBrew = () => {
    const pool = customNotePool.length >= 2 ? customNotePool : ['C4', 'D4', 'E4', 'F4', 'G4'];
    const keySig = KEY_SIGNATURES[config.keySignature];
    const lvl: LevelDef = {
      id: 'custom_brew',
      worldId: 4,
      orderInWorld: 0,
      titleNb: `Eget tryllebrygg (${keySig.shortLabelNb})`,
      subtitleNb: 'Skreddersydd øving for korpssangene dine',
      mode: config.mode,
      keySignature: config.keySignature,
      newNoteIds: [],
      notePool: pool,
      questionCount: config.questionCount,
      coinReward: 22,
    };
    onStartCustomLevel(lvl, 'custom');
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-3 pb-10 pt-2 sm:px-6">
      {/* Row 1: Tricky notes + Optional Lightning Round */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Adaptive Tricky Notes */}
        <div className="enchanted-panel flex flex-col justify-between rounded-3xl p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-amber-300">
                <Flame className="h-5 w-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">Smart repetisjon</span>
              </div>
              <span className="rounded-full bg-amber-500/20 border border-amber-400/35 px-3 py-0.5 text-xs font-extrabold text-amber-200">
                🌰 {player.trickyRoundsCompleted} runder
              </span>
            </div>
            <h3 className="mt-1 text-2xl font-extrabold text-amber-50">
              Øv på trylle-nøttene mine
            </h3>
            <p className="mt-1 text-sm font-semibold text-slate-300">
              Spillet finner automatisk de notene du har bommet mest på, så de blir superlette – og gir egne klistremerker!
            </p>

            {trickyNotes.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {trickyNotes.map((t) => {
                  const note = getNoteById(t.noteId);
                  return (
                    <span
                      key={t.noteId}
                      className="rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-1.5 text-sm font-extrabold text-amber-200"
                    >
                      {formatNoteName(note, player.notationSystem)}{' '}
                      <span className="text-xs font-semibold text-amber-300/80">
                        ({Math.round(t.accuracy * 100)}%)
                      </span>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="mt-4 rounded-2xl bg-slate-900/70 p-3 text-xs font-bold text-slate-400">
                Spill et par nivåer på kartet først, så samler vi nøttene dine her!
              </p>
            )}
          </div>

          <button
            onClick={handleStartTricky}
            className="magic-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-400 py-3.5 text-base font-extrabold text-slate-950 shadow-lg"
          >
            <Sparkles className="h-5 w-5" />
            Øv på nøttene nå!
          </button>
        </div>

        {/* Optional Lightning Round */}
        <div className="enchanted-panel flex flex-col justify-between rounded-3xl p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sky-300">
                <Zap className="h-5 w-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">Valgfri utfordring</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-sky-500/20 border border-sky-400/35 px-2.5 py-0.5 text-xs font-extrabold text-sky-200">
                  ⚡ {player.lightningRoundsCompleted} runder
                </span>
                <span className="rounded-full bg-indigo-500/25 border border-indigo-400/35 px-2.5 py-0.5 text-xs font-extrabold text-indigo-200">
                  Rekord: {player.lightningBestScore}
                </span>
              </div>
            </div>
            <h3 className="mt-1 text-2xl font-extrabold text-amber-50">
              Flyvende noter (Lynrunde)
            </h3>
            <p className="mt-1 text-sm font-semibold text-slate-300">
              60 sekunder med noter fra verdene du har låst opp! Helt frivillig – slå din egen rekord og samle lyn-klistremerker!
            </p>
          </div>

          <button
            onClick={handleStartLightning}
            className="magic-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 py-3.5 text-base font-extrabold text-white shadow-lg"
          >
            <Timer className="h-5 w-5" />
            Start 60-sekunders lynrunde!
          </button>
        </div>
      </div>

      {/* Row 2: Custom Practice Room ("Tryllebrygg") */}
      <div className="enchanted-panel rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-emerald-300">
            <FlaskConical className="h-5 w-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">Eget øvingsrom</span>
          </div>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-0.5 text-xs font-extrabold text-emerald-200">
            🧪 {player.customRoundsCompleted} brygg fullført
          </span>
        </div>
        <h3 className="mt-1 text-2xl font-extrabold text-amber-50">
          Lag ditt eget «Tryllebrygg»
        </h3>
        <p className="mt-1 text-sm font-semibold text-slate-300">
          Fått en ny sang i korpset? Velg toneområde og faste fortegn under for å øve nøyaktig på det du trenger!
        </p>

        {/* Register pills */}
        <div className="mt-4">
          <label className="text-xs font-extrabold uppercase tracking-wider text-amber-200">
            1. Velg toneområde (kan velge flere)
          </label>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {REGISTERS.map((reg) => {
              const active = config.registerIds.includes(reg.id);
              return (
                <button
                  key={reg.id}
                  onClick={() => toggleRegister(reg.id)}
                  className={`magic-btn rounded-2xl border-2 px-3.5 py-3 text-left text-sm font-extrabold transition ${
                    active
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                      : 'border-slate-700 bg-slate-900/70 text-slate-300'
                  }`}
                >
                  {active ? '✓ ' : ''}
                  {reg.labelNb}
                </button>
              );
            })}
          </div>
        </div>

        {/* Key Signature picker */}
        <div className="mt-4">
          <label className="text-xs font-extrabold uppercase tracking-wider text-amber-200">
            2. Velg faste fortegn (toneart)
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {(Object.keys(KEY_SIGNATURES) as KeySignatureId[]).map((ks) => {
              const active = config.keySignature === ks;
              return (
                <button
                  key={ks}
                  onClick={() => setConfig((c) => ({ ...c, keySignature: ks }))}
                  className={`magic-btn rounded-xl border-2 px-3.5 py-2 text-sm font-extrabold ${
                    active
                      ? 'border-amber-300 bg-amber-400/25 text-amber-100'
                      : 'border-slate-700 bg-slate-900/70 text-slate-300'
                  }`}
                >
                  {KEY_SIGNATURES[ks].shortLabelNb}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode & Accidentals */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="flex rounded-2xl border border-slate-700 bg-slate-900/80 p-1">
            <button
              onClick={() => setConfig((c) => ({ ...c, mode: 'identify' }))}
              className={`rounded-xl px-4 py-2 text-sm font-extrabold ${
                config.mode === 'identify' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
              }`}
            >
              🪄 Finn noten
            </button>
            <button
              onClick={() => setConfig((c) => ({ ...c, mode: 'place' }))}
              className={`rounded-xl px-4 py-2 text-sm font-extrabold ${
                config.mode === 'place' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
              }`}
            >
              ✍️ Plasser noten
            </button>
          </div>

          {config.mode === 'identify' && (
            <label className="flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-bold text-slate-200">
              <input
                type="checkbox"
                checked={config.includeAccidentals}
                onChange={(e) => setConfig((c) => ({ ...c, includeAccidentals: e.target.checked }))}
                className="h-4 w-4 accent-amber-400"
              />
              Ta med ekstra tilfeldige fortegn (# og b)
            </label>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/70 pt-4">
          <span className="text-sm font-bold text-slate-300">
            Antall noter i brygget: <strong className="text-amber-300">{customNotePool.length} noter</strong>
          </span>
          <button
            onClick={handleStartCustomBrew}
            className="magic-btn flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 px-7 py-3.5 text-base font-extrabold text-slate-950 shadow-lg"
          >
            <Play className="h-5 w-5 fill-slate-950" />
            Start eget tryllebrygg!
          </button>
        </div>
      </div>
    </div>
  );
};
