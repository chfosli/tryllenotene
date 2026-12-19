import React, { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Coins,
  HelpCircle,
  Sparkles,
  Star,
  Timer,
  Volume2,
  Wand2,
} from 'lucide-react';
import {
  playBrassNote,
  playGentleNudge,
  playLevelFanfare,
  playMelodySequence,
  playSparkleSuccess,
  unlockAudio,
} from '../audio/brassAudio';
import {
  KEY_SIGNATURES,
  formatNoteName,
  formatPitchClass,
  getDisplayedAccidental,
  getNoteById,
  getPitchClassKey,
} from '../data/notes';
import type { LevelDef, NoteDefinition, PlayerProfile } from '../types/game';
import { InstrumentFingering } from './InstrumentFingering';
import { MusicStaff } from './MusicStaff';
import { OwlMascot } from './OwlMascot';

export type PracticeKind = 'campaign' | 'tricky' | 'custom' | 'lightning';

export interface RoundOutcome {
  levelId: string;
  practiceKind: PracticeKind;
  isLightning?: boolean;
  isCustom?: boolean;
  stars: number;
  accuracy: number;
  correctCount: number;
  totalQuestions: number;
  coinsEarned: number;
  noteDeltas: { noteId: string; correctDelta: number; wrongDelta: number }[];
}

interface GamePlayViewProps {
  level: LevelDef;
  player: PlayerProfile;
  practiceKind?: PracticeKind;
  isLightning?: boolean;
  isCustom?: boolean;
  hasLesson?: boolean;
  onReviewLesson?: () => void;
  onFinish: (outcome: RoundOutcome) => void;
  onExit: () => void;
}

function buildQuestionQueue(pool: string[], count: number): string[] {
  const queue: string[] = [];
  let prev = '';
  for (let i = 0; i < count; i++) {
    const candidates = pool.length > 1 ? pool.filter((n) => n !== prev) : pool;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    queue.push(pick);
    prev = pick;
  }
  return queue;
}

const NATURAL_LETTERS: NoteDefinition['letter'][] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

export const GamePlayView: React.FC<GamePlayViewProps> = ({
  level,
  player,
  practiceKind = 'campaign',
  isLightning = false,
  isCustom = false,
  hasLesson = false,
  onReviewLesson,
  onFinish,
  onExit,
}) => {
  const [questions, setQuestions] = useState<string[]>(() =>
    level.mode === 'melody' && level.melody
      ? level.melody.map((m) => m.noteId)
      : buildQuestionQueue(level.notePool, isLightning ? 60 : level.questionCount),
  );
  const [qIndex, setQIndex] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [hadWrongOnCurrent, setHadWrongOnCurrent] = useState(false);
  const [streakInRound, setStreakInRound] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: 'idle' | 'correct' | 'wrong';
    messageNb: string;
  }>({ type: 'idle', messageNb: '' });
  const [showFingeringHint, setShowFingeringHint] = useState(false);
  const [finishedOutcome, setFinishedOutcome] = useState<RoundOutcome | null>(null);

  // Place mode state
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [correctStepFeedback, setCorrectStepFeedback] = useState<number | null>(null);

  // Lightning timer state
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [lightningScore, setLightningScore] = useState(0);

  // Track per-note stats in this round
  const statsMapRef = useRef<Map<string, { correctDelta: number; wrongDelta: number }>>(new Map());
  const finishedRef = useRef(false);

  const currentNoteId = questions[qIndex] ?? level.notePool[0];
  const currentNote = getNoteById(currentNoteId);

  // Determine staff bounds for placement mode
  const { minPlaceStep, maxPlaceStep } = useMemo(() => {
    const steps = level.notePool.map((id) => getNoteById(id).staffStep);
    const min = Math.min(...steps);
    const max = Math.max(...steps);
    return {
      minPlaceStep: Math.max(-6, min - 1),
      maxPlaceStep: Math.min(13, max + 1),
    };
  }, [level.notePool]);

  // Build smart answer buttons for identify & melody modes
  const { naturalButtons, accidentalButtons } = useMemo(() => {
    const poolNotes = (
      level.mode === 'melody' && level.melody
        ? level.melody.map((m) => getNoteById(m.noteId))
        : level.notePool.map((id) => getNoteById(id))
    );

    const lettersPresent = new Set(poolNotes.map((n) => n.letter));
    const accidentalsPresent = new Set(
      poolNotes
        .filter((n) => n.accidental !== '')
        .map((n) => getPitchClassKey(n.letter, n.accidental)),
    );

    // Ensure at least 3 natural buttons so very early levels feel like a game
    if (lettersPresent.size < 3) {
      lettersPresent.add('C');
      lettersPresent.add('D');
      lettersPresent.add('E');
    }

    // If level has >= 5 notes or accidentals, show all 7 natural letters for good transfer
    const showAllNaturals = lettersPresent.size >= 5 || accidentalsPresent.size > 0;
    const natList = (showAllNaturals ? NATURAL_LETTERS : NATURAL_LETTERS.filter((l) => lettersPresent.has(l))).map(
      (letter) => ({
        key: getPitchClassKey(letter, ''),
        label: formatPitchClass(letter, '', player.notationSystem),
      }),
    );

    // Include key-signature accidentals and any accidentals present in the pool
    const keySig = KEY_SIGNATURES[level.keySignature];
    keySig.sharps.forEach((l) => accidentalsPresent.add(`${l}#`));
    keySig.flats.forEach((l) => accidentalsPresent.add(`${l}b`));

    const accList = Array.from(accidentalsPresent)
      .sort()
      .map((token) => {
        const letter = token[0] as NoteDefinition['letter'];
        const acc = token.slice(1) as '#' | 'b';
        return {
          key: token,
          label: formatPitchClass(letter, acc, player.notationSystem),
        };
      });

    return { naturalButtons: natList, accidentalButtons: accList };
  }, [level, player.notationSystem]);

  // Play initial placement starting step nicely in middle of range
  useEffect(() => {
    if (level.mode === 'place') {
      setSelectedStep(Math.round((minPlaceStep + maxPlaceStep) / 2));
      setCorrectStepFeedback(null);
    }
  }, [qIndex, level.mode, minPlaceStep, maxPlaceStep]);

  // Lightning countdown timer
  useEffect(() => {
    if (!isLightning || finishedOutcome) return;
    if (secondsLeft <= 0) {
      finalizeRound(lightningScore, Math.max(1, qIndex));
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLightning, secondsLeft, finishedOutcome]);

  const recordStat = (noteId: string, isCorrect: boolean) => {
    const existing = statsMapRef.current.get(noteId) ?? { correctDelta: 0, wrongDelta: 0 };
    if (isCorrect) existing.correctDelta += 1;
    else existing.wrongDelta += 1;
    statsMapRef.current.set(noteId, existing);
  };

  const finalizeRound = (finalFirstTryCorrect: number, totalQ: number) => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const accuracy = Math.round((finalFirstTryCorrect / Math.max(1, totalQ)) * 100);
    const stars = isLightning
      ? finalFirstTryCorrect >= 20
        ? 3
        : finalFirstTryCorrect >= 12
          ? 2
          : finalFirstTryCorrect >= 5
            ? 1
            : 0
      : accuracy >= 90
        ? 3
        : accuracy >= 70
          ? 2
          : 1;

    const coinsEarned = isLightning
      ? Math.max(5, finalFirstTryCorrect * 2)
      : Math.round(level.coinReward * (stars === 3 ? 1.25 : stars === 2 ? 1 : 0.75));

    const noteDeltas = Array.from(statsMapRef.current.entries()).map(([noteId, d]) => ({
      noteId,
      correctDelta: d.correctDelta,
      wrongDelta: d.wrongDelta,
    }));

    const outcome: RoundOutcome = {
      levelId: level.id,
      practiceKind,
      isLightning,
      isCustom,
      stars,
      accuracy,
      correctCount: finalFirstTryCorrect,
      totalQuestions: totalQ,
      coinsEarned,
      noteDeltas,
    };

    setFinishedOutcome(outcome);
    onFinish(outcome);

    if (level.mode === 'melody' && level.melody) {
      setTimeout(() => {
        playMelodySequence(level.melody!, player.instrument, player.soundTransposition, 126);
      }, 280);
    } else {
      playLevelFanfare();
    }

    confetti({
      particleCount: stars >= 3 ? 95 : 55,
      spread: 72,
      origin: { y: 0.6 },
      colors: ['#facc15', '#f59e0b', '#a855f7', '#38bdf8', '#22c55e'],
    });
  };

  const advanceQuestion = (wasFirstTry: boolean) => {
    const nextCorrect = firstTryCorrect + (wasFirstTry ? 1 : 0);
    if (wasFirstTry) setFirstTryCorrect(nextCorrect);

    if (isLightning) {
      setLightningScore((s) => s + 1);
      if (qIndex + 5 >= questions.length) {
        setQuestions((prev) => [...prev, ...buildQuestionQueue(level.notePool, 25)]);
      }
      setQIndex((i) => i + 1);
      setHadWrongOnCurrent(false);
      setFeedback({ type: 'idle', messageNb: '' });
      setShowFingeringHint(false);
      return;
    }

    if (qIndex < questions.length - 1) {
      setQIndex((i) => i + 1);
      setHadWrongOnCurrent(false);
      setFeedback({ type: 'idle', messageNb: '' });
      setCorrectStepFeedback(null);
      setShowFingeringHint(false);
    } else {
      finalizeRound(nextCorrect, questions.length);
    }
  };

  const handleIdentifyChoice = (choiceKey: string) => {
    if (feedback.type === 'correct' || finishedOutcome) return;
    unlockAudio();

    const targetKey = getPitchClassKey(currentNote.letter, currentNote.accidental);
    const isCorrect = choiceKey === targetKey;

    if (isCorrect) {
      recordStat(currentNote.id, true);
      const wasFirstTry = !hadWrongOnCurrent;
      setStreakInRound((s) => s + 1);
      playBrassNote(currentNote.id, player.instrument, player.soundTransposition, level.mode === 'melody' ? 0.55 : 0.7);
      if (level.mode !== 'melody') {
        playSparkleSuccess();
      }
      const cheers = ['Magisk treff! ✨', 'Blinkskudd! 🦉', 'Helt riktig! 🌟', 'Trylleflink! 🪄', 'Superklang! 🎵'];
      setFeedback({
        type: 'correct',
        messageNb: `${cheers[qIndex % cheers.length]} Det er ${formatNoteName(currentNote, player.notationSystem)}!`,
      });
      setTimeout(() => advanceQuestion(wasFirstTry), isLightning ? 260 : level.mode === 'melody' ? 420 : 820);
    } else {
      recordStat(currentNote.id, false);
      setHadWrongOnCurrent(true);
      setStreakInRound(0);
      playGentleNudge();
      const keySig = KEY_SIGNATURES[level.keySignature];
      const keyHint =
        keySig.accidentalsCount !== 0 &&
        (keySig.sharps.includes(currentNote.letter as 'F' | 'C' | 'G') ||
          keySig.flats.includes(currentNote.letter as 'B' | 'E' | 'A'))
          ? ` Husk fast fortegn ved G-nøkkelen (${keySig.shortLabelNb})!`
          : '';
      setFeedback({
        type: 'wrong',
        messageNb: `Nesten! Tips: ${currentNote.positionHintNb}.${keyHint} Prøv igjen!`,
      });
    }
  };

  const handleCheckPlacement = () => {
    if (selectedStep === null || feedback.type === 'correct' || finishedOutcome) return;
    unlockAudio();

    if (selectedStep === currentNote.staffStep) {
      recordStat(currentNote.id, true);
      const wasFirstTry = !hadWrongOnCurrent;
      setStreakInRound((s) => s + 1);
      playBrassNote(currentNote.id, player.instrument, player.soundTransposition, 0.72);
      playSparkleSuccess();
      setFeedback({
        type: 'correct',
        messageNb: `Midt i blinken! ✨ ${formatNoteName(currentNote, player.notationSystem)} sitter akkurat der!`,
      });
      setTimeout(() => advanceQuestion(wasFirstTry), 920);
    } else {
      recordStat(currentNote.id, false);
      setHadWrongOnCurrent(true);
      setStreakInRound(0);
      playGentleNudge();
      setCorrectStepFeedback(currentNote.staffStep);
      const directionHint =
        selectedStep < currentNote.staffStep ? 'litt høyere opp ↑' : 'litt lenger ned ↓';
      setFeedback({
        type: 'wrong',
        messageNb: `Nesten! Prøv ${directionHint} (${currentNote.positionHintNb}). Se den grønne hjelpenoten!`,
      });
    }
  };

  const handleNudgeStep = (delta: number) => {
    unlockAudio();
    setSelectedStep((prev) => {
      const base = prev ?? Math.round((minPlaceStep + maxPlaceStep) / 2);
      return Math.max(minPlaceStep, Math.min(maxPlaceStep, base + delta));
    });
  };

  // ==================== CELEBRATION MODAL ====================
  if (finishedOutcome) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-6">
        <div className="enchanted-panel animate-sparkle-pop flex w-full flex-col items-center rounded-3xl p-6 text-center sm:p-8">
          <OwlMascot
            equipped={player.equippedItems}
            house={player.owlHouse}
            instrumentType={player.instrument}
            mood="cheering"
            size="lg"
            className="animate-float"
          />

          <h2 className="font-magical mt-2 text-2xl font-bold text-amber-300 sm:text-3xl">
            {isLightning ? 'Lynrunde fullført!' : 'Magisk jobba!'}
          </h2>
          <p className="mt-1 text-base font-semibold text-slate-200">
            {level.titleNb}
          </p>

          {/* 3 Gold Stars */}
          <div className="mt-5 flex items-center gap-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-14 w-14 transition-all ${
                  s <= finishedOutcome.stars
                    ? 'fill-amber-400 text-amber-300 drop-shadow-[0_0_16px_rgba(250,204,21,0.75)]'
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Stats pills */}
          <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-3">
            <div className="rounded-2xl border border-amber-400/30 bg-slate-900/70 p-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {isLightning ? 'Riktige noter' : 'Treffsikkerhet'}
              </div>
              <div className="mt-1 text-2xl font-extrabold text-amber-200">
                {isLightning ? `${finishedOutcome.correctCount} noter` : `${finishedOutcome.accuracy}%`}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-400/30 bg-slate-900/70 p-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Stjernemynter
              </div>
              <div className="mt-1 flex items-center justify-center gap-1.5 text-2xl font-extrabold text-yellow-300">
                <Coins className="h-6 w-6" />+{finishedOutcome.coinsEarned}
              </div>
            </div>
          </div>

          {level.mode === 'melody' && level.melody && (
            <button
              onClick={() => {
                unlockAudio();
                playMelodySequence(level.melody!, player.instrument, player.soundTransposition, 122);
              }}
              className="magic-btn mt-5 flex items-center gap-2 rounded-2xl border border-sky-400/40 bg-sky-500/20 px-5 py-3 text-base font-bold text-sky-100"
            >
              <Volume2 className="h-5 w-5 text-sky-300" />
              Hør konserten din en gang til!
            </button>
          )}

          <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={onExit}
              className="magic-btn rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 px-8 py-4 text-lg font-extrabold text-slate-950 shadow-lg shadow-amber-500/30"
            >
              Tilbake til kartet ✨
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = isLightning
    ? Math.round((secondsLeft / 60) * 100)
    : Math.round((qIndex / Math.max(1, questions.length)) * 100);

  const keySig = KEY_SIGNATURES[level.keySignature];

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3.5 px-3 py-3 sm:px-6 sm:py-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={onExit}
          className="magic-btn rounded-2xl border border-amber-400/30 bg-slate-900/80 px-4 py-2 text-sm font-bold text-amber-200 hover:bg-slate-800"
        >
          ← Avslutt
        </button>

        <div className="flex flex-1 items-center gap-3 px-2">
          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-slate-800/90 border border-amber-400/20">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isLightning
                  ? 'bg-gradient-to-r from-sky-400 to-indigo-500'
                  : 'bg-gradient-to-r from-amber-400 to-yellow-300'
              }`}
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>
          {isLightning ? (
            <div className="flex items-center gap-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 px-3 py-1 text-sm font-extrabold text-sky-200">
              <Timer className="h-4 w-4" />
              {secondsLeft}s · {lightningScore} poeng
            </div>
          ) : (
            <span className="text-sm font-extrabold text-amber-200">
              {qIndex + 1} / {questions.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {streakInRound >= 3 && (
            <span className="animate-sparkle-pop rounded-full bg-amber-500/25 border border-amber-400/40 px-3 py-1 text-xs font-extrabold text-amber-200">
              🔥 {streakInRound} på rad!
            </span>
          )}
          {hasLesson && onReviewLesson && (
            <button
              onClick={onReviewLesson}
              className="magic-btn flex items-center gap-1.5 rounded-2xl border border-amber-300/30 bg-indigo-950/80 px-3 py-2 text-xs font-bold text-amber-200"
              title="Se uglepost-forklaring på nytt"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Uglepost</span>
            </button>
          )}
        </div>
      </div>

      {/* Level Title + Key Signature Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <h2 className="text-lg font-extrabold text-amber-100 sm:text-xl">
            {level.titleNb}
          </h2>
          <p className="text-xs font-semibold text-slate-300 sm:text-sm">
            {level.mode === 'place'
              ? `Trykk på notelinjene (eller bruk pilene) for å sette ${formatNoteName(currentNote, player.notationSystem)} (${currentNote.registerLabelNb}) på plass!`
              : level.mode === 'melody'
                ? 'Spill neste lysende note i konserten!'
                : 'Hvilken note ser du på pergamentet?'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {level.keySignature !== 'C' && (
            <span className="rounded-xl border border-amber-400/40 bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-200">
              🪄 Fast fortegn: {keySig.shortLabelNb}
            </span>
          )}
          <button
            onClick={() => {
              unlockAudio();
              playBrassNote(currentNote.id, player.instrument, player.soundTransposition, 0.75);
            }}
            className="magic-btn flex items-center gap-1.5 rounded-xl border border-sky-400/40 bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-sky-100"
          >
            <Volume2 className="h-4 w-4 text-sky-300" />
            Hør tone
          </button>
          {player.showFingering && (
            <button
              onClick={() => setShowFingeringHint((v) => !v)}
              className={`magic-btn flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                showFingeringHint
                  ? 'border-amber-300 bg-amber-400/25 text-amber-100'
                  : 'border-slate-600 bg-slate-800/70 text-slate-200'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              Grep
            </button>
          )}
        </div>
      </div>

      {/* Main Staff + Optional Fingering Sidecar */}
      <div className="flex flex-col items-center gap-3 md:flex-row md:items-stretch">
        <div className={`w-full flex-1 ${feedback.type === 'wrong' ? 'animate-gentle-shake' : ''}`}>
          {level.mode === 'melody' && level.melody ? (
            <MusicStaff
              mode="melody"
              keySignature={level.keySignature}
              notationSystem={player.notationSystem}
              showNoteColors={player.showNoteColors}
              melody={level.melody}
              activeMelodyIndex={qIndex}
            />
          ) : level.mode === 'place' ? (
            <MusicStaff
              mode="place"
              keySignature={level.keySignature}
              notationSystem={player.notationSystem}
              showNoteColors={player.showNoteColors}
              selectedStep={selectedStep}
              placeAccidental={getDisplayedAccidental(currentNote, level.keySignature)}
              minStep={minPlaceStep}
              maxStep={maxPlaceStep}
              correctStepFeedback={correctStepFeedback}
              onSelectStep={(step) => {
                unlockAudio();
                setSelectedStep(step);
              }}
            />
          ) : (
            <MusicStaff
              mode="single"
              keySignature={level.keySignature}
              notationSystem={player.notationSystem}
              showNoteColors={player.showNoteColors && level.worldId <= 3}
              noteId={currentNote.id}
              forceNatural={Boolean(level.naturalNoteIds?.includes(currentNote.id))}
              showNoteLabel={feedback.type === 'correct'}
            />
          )}
        </div>

        {showFingeringHint && player.showFingering && (
          <div className="shrink-0">
            <InstrumentFingering
              noteId={currentNote.id}
              instrument={player.instrument}
              compact
            />
          </div>
        )}
      </div>

      {/* Feedback Banner (fixed gentle height so layout doesn't jump) */}
      <div className="min-h-[48px] flex items-center justify-center">
        {feedback.type !== 'idle' ? (
          <div
            className={`animate-sparkle-pop flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-center text-sm font-extrabold sm:text-base ${
              feedback.type === 'correct'
                ? 'border-emerald-400/45 bg-emerald-500/20 text-emerald-200'
                : 'border-amber-400/45 bg-amber-500/20 text-amber-100'
            }`}
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>{feedback.messageNb}</span>
          </div>
        ) : level.mode === 'place' ? (
          <div className="flex items-center gap-2 rounded-2xl border border-indigo-400/35 bg-indigo-950/80 px-5 py-2 text-lg font-extrabold text-amber-200">
            <span>Plasser noten:</span>
            <span className="rounded-xl bg-amber-400 px-3 py-0.5 text-xl text-slate-950">
              {formatNoteName(currentNote, player.notationSystem)}
            </span>
            <span className="text-sm font-bold text-slate-300">({currentNote.registerLabelNb})</span>
          </div>
        ) : (
          <p className="text-xs font-semibold text-slate-400">
            Trykk på riktig noteknapp under ✨
          </p>
        )}
      </div>

      {/* CONTROLS: Identify / Melody Note Pad OR Placement Fine-Tuner */}
      {level.mode === 'place' ? (
        <div className="enchanted-panel flex flex-col items-center gap-3 rounded-3xl p-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNudgeStep(-1)}
              className="magic-btn flex items-center gap-2 rounded-2xl border-2 border-indigo-400/40 bg-indigo-950 px-5 py-3.5 text-base font-extrabold text-indigo-100 hover:bg-indigo-900"
            >
              <ArrowDown className="h-5 w-5" />
              Ned
            </button>
            <button
              onClick={() => handleNudgeStep(1)}
              className="magic-btn flex items-center gap-2 rounded-2xl border-2 border-indigo-400/40 bg-indigo-950 px-5 py-3.5 text-base font-extrabold text-indigo-100 hover:bg-indigo-900"
            >
              <ArrowUp className="h-5 w-5" />
              Opp
            </button>
          </div>

          <button
            onClick={handleCheckPlacement}
            className="magic-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 px-8 py-4 text-lg font-extrabold text-slate-950 shadow-lg shadow-amber-500/30 sm:w-auto"
          >
            <Wand2 className="h-5 w-5" />
            Tryll noten på plass!
          </button>
        </div>
      ) : (
        <div className="enchanted-panel flex flex-col gap-3 rounded-3xl p-3.5 sm:p-4">
          {/* Accidental row (when level uses sharps/flats) */}
          {accidentalButtons.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2.5">
              {accidentalButtons.map((btn) => (
                <button
                  key={btn.key}
                  onClick={() => handleIdentifyChoice(btn.key)}
                  className="magic-btn min-w-[74px] flex-1 max-w-[120px] rounded-2xl border-2 border-purple-400/50 bg-gradient-to-b from-purple-900/90 to-indigo-950 py-3.5 text-xl font-extrabold text-purple-100 shadow-md hover:border-amber-300 sm:py-4 sm:text-2xl"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          )}

          {/* Natural note buttons */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {naturalButtons.map((btn) => (
              <button
                key={btn.key}
                onClick={() => handleIdentifyChoice(btn.key)}
                className="magic-btn min-w-[66px] flex-1 max-w-[128px] rounded-2xl border-2 border-amber-300/45 bg-gradient-to-b from-amber-50 to-amber-100 py-4 text-2xl font-extrabold text-slate-900 shadow-md hover:border-amber-400 hover:brightness-105 sm:py-5 sm:text-3xl"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
