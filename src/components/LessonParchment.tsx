import React, { useMemo, useState } from 'react';
import { Volume2, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { playBrassNote, playGentleNudge, playSparkleSuccess, unlockAudio } from '../audio/brassAudio';
import { getFullNoteMnemonicNb, getInstrumentConfig } from '../data/instruments';
import { formatNoteName, getNoteById, getPitchClassKey } from '../data/notes';
import type { LessonSlide, LevelDef, PlayerProfile } from '../types/game';
import { InstrumentFingering } from './InstrumentFingering';
import { MusicStaff } from './MusicStaff';
import { OwlMascot } from './OwlMascot';

interface LessonParchmentProps {
  level: LevelDef;
  player: PlayerProfile;
  onCompleteLesson: () => void;
  onBack: () => void;
}

export const LessonParchment: React.FC<LessonParchmentProps> = ({
  level,
  player,
  onCompleteLesson,
  onBack,
}) => {
  const inst = getInstrumentConfig(player.instrument);

  const slides: LessonSlide[] = useMemo(() => {
    const list: LessonSlide[] = [];
    if (level.conceptSlides) {
      list.push(...level.conceptSlides);
    }
    for (const noteId of level.newNoteIds) {
      const note = getNoteById(noteId);
      const displayName = formatNoteName(note, player.notationSystem);
      const showReg = note.registerLabelNb.toLowerCase() !== displayName.toLowerCase();
      list.push({
        kind: 'note',
        noteId,
        titleNb: showReg
          ? `Ny tryllenote: ${displayName} (${note.registerLabelNb})`
          : `Ny tryllenote: ${displayName}`,
        bodyNb: getFullNoteMnemonicNb(note, player.instrument),
        tipNb: note.positionHintNb,
        keySignature: level.keySignature,
      });
    }
    return list;
  }, [level, player.notationSystem, player.instrument]);

  const [slideIdx, setSlideIdx] = useState(0);
  const [inWarmup, setInWarmup] = useState(false);
  const [warmupIdx, setWarmupIdx] = useState(0);
  const [warmupFeedback, setWarmupFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const warmupTargets = useMemo(() => {
    const candidates =
      level.newNoteIds.length > 0
        ? level.newNoteIds
        : (level.conceptSlides?.flatMap((c) => c.exampleNoteIds ?? []) ?? level.notePool.slice(0, 2));
    if (candidates.length === 0) return [];
    if (candidates.length === 1) return [candidates[0], candidates[0]];
    return candidates.slice(0, 2);
  }, [level]);

  const currentSlide = slides[slideIdx];
  const currentWarmupNoteId = warmupTargets[warmupIdx];
  const currentWarmupNote = currentWarmupNoteId ? getNoteById(currentWarmupNoteId) : null;

  const warmupOptions = useMemo(() => {
    if (!currentWarmupNote) return [];
    const seen = new Set<string>([getPitchClassKey(currentWarmupNote.letter, currentWarmupNote.accidental)]);
    const opts = [
      {
        key: getPitchClassKey(currentWarmupNote.letter, currentWarmupNote.accidental),
        label: formatNoteName(currentWarmupNote, player.notationSystem),
      },
    ];
    for (const pid of level.notePool) {
      const n = getNoteById(pid);
      const k = getPitchClassKey(n.letter, n.accidental);
      if (!seen.has(k) && opts.length < 3) {
        seen.add(k);
        opts.push({ key: k, label: formatNoteName(n, player.notationSystem) });
      }
    }
    return opts.sort((a, b) => a.label.localeCompare(b.label));
  }, [currentWarmupNote, level.notePool, player.notationSystem]);

  const handlePlaySound = (noteId?: string) => {
    unlockAudio();
    if (noteId) {
      playBrassNote(noteId, player.instrument, player.soundTransposition, 0.85);
    }
  };

  const handleNextSlide = () => {
    unlockAudio();
    if (slideIdx < slides.length - 1) {
      setSlideIdx((i) => i + 1);
    } else if (warmupTargets.length > 0) {
      setInWarmup(true);
      setWarmupIdx(0);
      setWarmupFeedback('idle');
    } else {
      onCompleteLesson();
    }
  };

  const handleWarmupAnswer = (choiceKey: string) => {
    if (!currentWarmupNote || warmupFeedback === 'correct') return;
    unlockAudio();
    const targetKey = getPitchClassKey(currentWarmupNote.letter, currentWarmupNote.accidental);
    if (choiceKey === targetKey) {
      setWarmupFeedback('correct');
      playBrassNote(currentWarmupNote.id, player.instrument, player.soundTransposition, 0.65);
      playSparkleSuccess();
      setTimeout(() => {
        if (warmupIdx < warmupTargets.length - 1) {
          setWarmupIdx((i) => i + 1);
          setWarmupFeedback('idle');
        } else {
          onCompleteLesson();
        }
      }, 950);
    } else {
      setWarmupFeedback('wrong');
      playGentleNudge();
    }
  };

  if (slides.length === 0) {
    onCompleteLesson();
    return null;
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-3 py-4 sm:px-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="magic-btn rounded-2xl border border-amber-400/30 bg-slate-900/75 px-4 py-2 text-sm font-bold text-amber-200 hover:bg-slate-800"
        >
          ← Tilbake
        </button>
        <div className="flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/15 px-4 py-1.5 text-sm font-bold text-amber-200">
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span>{inWarmup ? 'Trygg prøverunde' : `Uglepost ${slideIdx + 1} av ${slides.length}`}</span>
        </div>
      </div>

      {/* Main Parchment Teaching Card */}
      {!inWarmup && currentSlide && (
        <div className="enchanted-panel rounded-3xl p-4 sm:p-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <OwlMascot
              equipped={player.equippedItems}
              house={player.owlHouse}
              instrumentType={player.instrument}
              mood="teaching"
              size="md"
              className="animate-float shrink-0"
            />
            <div className="flex-1 text-center sm:text-left">
              <p className="text-xs font-extrabold tracking-widest uppercase text-amber-300">
                Uglepost før vi spiller
              </p>
              <h2 className="mt-0.5 text-2xl font-bold text-amber-100 sm:text-3xl">
                {currentSlide.titleNb}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-slate-100 sm:text-lg">
                {currentSlide.bodyNb}
              </p>
              {currentSlide.tipNb && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-amber-300/30 bg-amber-400/15 px-3.5 py-2 text-sm font-bold text-amber-200">
                  <span>✨</span>
                  <span>{currentSlide.tipNb}</span>
                </div>
              )}
            </div>
          </div>

          {/* Visual Staff + Optional Brass Fingering / Slide Position */}
          <div className="mt-5 flex flex-col items-center gap-4 md:flex-row">
            <div className="w-full flex-1">
              <MusicStaff
                mode="single"
                keySignature={currentSlide.keySignature ?? level.keySignature}
                notationSystem={player.notationSystem}
                showNoteColors={true}
                noteId={currentSlide.noteId ?? currentSlide.exampleNoteIds?.[0]}
                forceNatural={Boolean(currentSlide.showNaturalDemo)}
                showNoteLabel={true}
                highlightStep={
                  currentSlide.noteId ? getNoteById(currentSlide.noteId).staffStep : undefined
                }
                highlightKeySignature={
                  currentSlide.kind === 'concept' &&
                  Boolean(currentSlide.keySignature && currentSlide.keySignature !== 'C')
                }
              />
            </div>

            {player.showFingering && (currentSlide.noteId ?? currentSlide.exampleNoteIds?.[0]) && (
              <div className="shrink-0">
                <InstrumentFingering
                  noteId={(currentSlide.noteId ?? currentSlide.exampleNoteIds?.[0])!}
                  instrument={player.instrument}
                />
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            {(currentSlide.noteId ?? currentSlide.exampleNoteIds?.[0]) ? (
              <button
                onClick={() => handlePlaySound(currentSlide.noteId ?? currentSlide.exampleNoteIds?.[0])}
                className="magic-btn flex items-center gap-2.5 rounded-2xl border-2 border-sky-400/50 bg-sky-500/20 px-5 py-3.5 text-base font-bold text-sky-100 hover:bg-sky-500/30"
              >
                <Volume2 className="h-5 w-5 text-sky-300" />
                {inst.hearButtonNb}
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={handleNextSlide}
              className="magic-btn ml-auto flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 px-7 py-3.5 text-lg font-extrabold text-slate-950 shadow-lg shadow-amber-500/30 hover:brightness-105"
            >
              <span>{slideIdx < slides.length - 1 ? 'Neste kort' : 'Prøv selv!'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Safe Warm-up Check */}
      {inWarmup && currentWarmupNote && (
        <div className="enchanted-panel rounded-3xl p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <OwlMascot
                equipped={player.equippedItems}
                house={player.owlHouse}
                instrumentType={player.instrument}
                mood={warmupFeedback === 'correct' ? 'cheering' : 'happy'}
                size="sm"
              />
              <div>
                <h2 className="text-xl font-bold text-amber-100 sm:text-2xl">
                  Prøv selv! ({warmupIdx + 1} av {warmupTargets.length})
                </h2>
                <p className="text-sm text-slate-300">
                  Helt ufarlig oppvarming før spillet begynner – hvilken note ser du?
                </p>
              </div>
            </div>
            <button
              onClick={() => handlePlaySound(currentWarmupNote.id)}
              className="magic-btn flex items-center gap-1.5 rounded-2xl border border-sky-400/40 bg-sky-500/20 px-3.5 py-2.5 text-sm font-bold text-sky-100"
            >
              <Volume2 className="h-4 w-4" />
              Hør
            </button>
          </div>

          <div className="mt-4">
            <MusicStaff
              mode="single"
              keySignature={level.keySignature}
              notationSystem={player.notationSystem}
              showNoteColors={true}
              noteId={currentWarmupNote.id}
              forceNatural={Boolean(level.naturalNoteIds?.includes(currentWarmupNote.id))}
              showNoteLabel={warmupFeedback === 'correct'}
            />
          </div>

          {warmupFeedback === 'wrong' && (
            <div className="mt-3 rounded-2xl border border-amber-400/40 bg-amber-500/15 px-4 py-2.5 text-center text-sm font-bold text-amber-200">
              Nesten! Tips: {currentWarmupNote.positionHintNb} – prøv igjen! ✨
            </div>
          )}

          {warmupFeedback === 'correct' && (
            <div className="animate-sparkle-pop mt-3 flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-2.5 text-base font-extrabold text-emerald-200">
              <CheckCircle2 className="h-5 w-5" />
              Kjempebra! Det er {formatNoteName(currentWarmupNote, player.notationSystem)}!
            </div>
          )}

          <div
            className={`mt-5 grid gap-3 ${
              warmupOptions.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {warmupOptions.map((opt) => (
              <button
                key={opt.key}
                onClick={() => handleWarmupAnswer(opt.key)}
                className="magic-btn rounded-2xl border-2 border-amber-300/40 bg-indigo-950/90 py-4 text-2xl font-extrabold text-amber-100 shadow-md hover:border-amber-300 hover:bg-indigo-900"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
