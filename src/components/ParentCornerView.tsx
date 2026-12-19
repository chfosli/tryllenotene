import React, { useMemo, useState } from 'react';
import { Cloud, LogOut, Music2, ShieldCheck, SlidersHorizontal, Unlock } from 'lucide-react';
import { INSTRUMENT_LIST, getInstrumentConfig } from '../data/instruments';
import { formatNoteName, getNoteById } from '../data/notes';
import { WORLDS } from '../data/worlds';
import type { GameState, InstrumentId, NotationSystem, SoundTransposition } from '../types/game';

interface ParentCornerViewProps {
  gameState: GameState;
  syncStatus: 'saved' | 'syncing' | 'offline';
  onUpdateSettings: (patch: {
    instrument?: InstrumentId;
    notationSystem?: NotationSystem;
    soundTransposition?: SoundTransposition;
    showFingering?: boolean;
    showNoteColors?: boolean;
    parentUnlockedWorld?: number;
  }) => void;
  onLogout: () => void;
}

export const ParentCornerView: React.FC<ParentCornerViewProps> = ({
  gameState,
  syncStatus,
  onUpdateSettings,
  onLogout,
}) => {
  const { player, noteStats } = gameState;
  const inst = getInstrumentConfig(player.instrument);
  const [unlockedGate, setUnlockedGate] = useState(false);
  const [gateInput, setGateInput] = useState('');
  const [gateError, setGateError] = useState(false);

  const challenge = useMemo(() => {
    const a = 6 + Math.floor(Math.random() * 4);
    const b = 7 + Math.floor(Math.random() * 3);
    return { a, b, answer: a * b };
  }, []);

  const practicedNotes = useMemo(() => {
    return Object.entries(noteStats)
      .map(([noteId, stat]) => {
        const total = stat.correct + stat.wrong;
        const pct = total > 0 ? Math.round((stat.correct / total) * 100) : 0;
        return { note: getNoteById(noteId), ...stat, total, pct };
      })
      .filter((x) => x.total > 0)
      .sort((a, b) => a.pct - b.pct);
  }, [noteStats]);

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(gateInput.trim(), 10) === challenge.answer) {
      setUnlockedGate(true);
      setGateError(false);
    } else {
      setGateError(true);
    }
  };

  if (!unlockedGate) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-col items-center px-4 py-10">
        <div className="enchanted-panel w-full rounded-3xl p-6 text-center">
          <ShieldCheck className="mx-auto h-12 w-12 text-amber-300" />
          <h2 className="mt-2 text-2xl font-extrabold text-amber-100">Foreldrehjørne</h2>
          <p className="mt-1 text-sm font-semibold text-slate-300">
            Svar på et lite voksen-regnestykke for å åpne innstillinger og fremgangsoversikt:
          </p>

          <form onSubmit={handleGateSubmit} className="mt-5 flex flex-col gap-3">
            <div className="rounded-2xl bg-slate-900/80 py-4 text-3xl font-extrabold text-amber-300">
              {challenge.a} × {challenge.b} = ?
            </div>
            <input
              type="number"
              inputMode="numeric"
              value={gateInput}
              onChange={(e) => setGateInput(e.target.value)}
              placeholder="Skriv svaret..."
              className="rounded-2xl border-2 border-amber-400/35 bg-slate-950/80 px-4 py-3 text-center text-xl font-extrabold text-white outline-none focus:border-amber-300"
            />
            {gateError && (
              <p className="text-sm font-bold text-rose-300">Ikke helt – prøv igjen!</p>
            )}
            <button
              type="submit"
              className="magic-btn rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 py-3.5 text-base font-extrabold text-slate-950"
            >
              Åpne Foreldrehjørne
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-3 pb-10 pt-2 sm:px-6">
      {/* Settings Panel */}
      <div className="enchanted-panel rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-amber-300" />
            <h2 className="text-2xl font-extrabold text-amber-100">
              Innstillinger for {player.displayName}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 border border-slate-700 px-3 py-1 text-xs font-bold text-emerald-300">
            <Cloud className="h-4 w-4" />
            {syncStatus === 'saved'
              ? 'Lagret i Supabase'
              : syncStatus === 'syncing'
                ? 'Lagrer...'
                : 'Lagret lokalt (synker når på nett)'}
          </span>
        </div>

        {/* Instrument Selector */}
        <div className="mt-5 rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4">
          <div className="flex items-center gap-1.5">
            <Music2 className="h-4 w-4 text-amber-300" />
            <h3 className="text-sm font-extrabold text-amber-200">
              Valgt korpsinstrument ({inst.shortKeyNb})
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Tilpasser klang, transponering, ugle-illustrasjon og greptabell/trekkposisjon (alle progresjonsdata bevares).
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {INSTRUMENT_LIST.map((item) => (
              <button
                key={item.id}
                onClick={() => onUpdateSettings({ instrument: item.id })}
                className={`magic-btn rounded-xl border-2 px-3.5 py-2 text-sm font-extrabold ${
                  player.instrument === item.id
                    ? 'border-amber-300 bg-amber-400/25 text-amber-100'
                    : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-amber-400/40'
                }`}
              >
                {item.nameNb} ({item.shortKeyNb.split('-')[0]})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Notation System: B/Bb vs H/B */}
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4">
            <h3 className="text-sm font-extrabold text-amber-200">Notenavn-standard</h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Velg om korpset bruker B/Bb (internasjonalt) eller H/B (tradisjonelt norsk).
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => onUpdateSettings({ notationSystem: 'international' })}
                className={`magic-btn rounded-xl border-2 py-2.5 text-sm font-extrabold ${
                  player.notationSystem === 'international'
                    ? 'border-amber-300 bg-amber-400/20 text-amber-100'
                    : 'border-slate-700 bg-slate-950/60 text-slate-300'
                }`}
              >
                B / B♭ (Standard)
              </button>
              <button
                onClick={() => onUpdateSettings({ notationSystem: 'norwegian' })}
                className={`magic-btn rounded-xl border-2 py-2.5 text-sm font-extrabold ${
                  player.notationSystem === 'norwegian'
                    ? 'border-amber-300 bg-amber-400/20 text-amber-100'
                    : 'border-slate-700 bg-slate-950/60 text-slate-300'
                }`}
              >
                H / B (Norsk)
              </button>
            </div>
          </div>

          {/* Sound Transposition */}
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4">
            <h3 className="text-sm font-extrabold text-amber-200">Lydstemming</h3>
            <p className="mt-0.5 text-xs text-slate-400">{inst.transpositionHintNb}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => onUpdateSettings({ soundTransposition: 'instrument_native' })}
                className={`magic-btn rounded-xl border-2 py-2.5 text-sm font-extrabold ${
                  player.soundTransposition !== 'concert_c'
                    ? 'border-amber-300 bg-amber-400/20 text-amber-100'
                    : 'border-slate-700 bg-slate-950/60 text-slate-300'
                }`}
              >
                {inst.shortKeyNb}
              </button>
              <button
                onClick={() => onUpdateSettings({ soundTransposition: 'concert_c' })}
                className={`magic-btn rounded-xl border-2 py-2.5 text-sm font-extrabold ${
                  player.soundTransposition === 'concert_c'
                    ? 'border-amber-300 bg-amber-400/20 text-amber-100'
                    : 'border-slate-700 bg-slate-950/60 text-slate-300'
                }`}
              >
                Konsertstemt (C)
              </button>
            </div>
          </div>

          {/* Toggles */}
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4 flex flex-col gap-3">
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold text-amber-200">
                  Vis {inst.fingeringHeaderNb.toLowerCase()}
                </div>
                <div className="text-xs text-slate-400">
                  {inst.mechanism === 'slide'
                    ? 'Viser trekkposisjon (1–7) i læringskort og som hint'
                    : 'Viser ventilgrep (1–2–3) i læringskort og som hint'}
                </div>
              </div>
              <input
                type="checkbox"
                checked={player.showFingering}
                onChange={(e) => onUpdateSettings({ showFingering: e.target.checked })}
                className="h-5 w-5 accent-amber-400"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-slate-800 pt-3">
              <div>
                <div className="text-sm font-extrabold text-amber-200">Fargehjelp i starten</div>
                <div className="text-xs text-slate-400">Fargede noter i Verden 1–3 og læringskort</div>
              </div>
              <input
                type="checkbox"
                checked={player.showNoteColors}
                onChange={(e) => onUpdateSettings({ showNoteColors: e.target.checked })}
                className="h-5 w-5 accent-amber-400"
              />
            </label>
          </div>

          {/* Manual World Unlock */}
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4">
            <div className="flex items-center gap-1.5">
              <Unlock className="h-4 w-4 text-amber-300" />
              <h3 className="text-sm font-extrabold text-amber-200">
                Åpne verdener manuelt (opptil Verden {player.parentUnlockedWorld})
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Praktisk hvis hun vil hoppe rett til f.eks. Verden 4 (høy C–G) eller Verden 5 (fortegn).
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {WORLDS.map((w) => (
                <button
                  key={w.id}
                  onClick={() => onUpdateSettings({ parentUnlockedWorld: w.id })}
                  className={`magic-btn h-9 w-9 rounded-xl text-sm font-extrabold ${
                    w.id <= player.parentUnlockedWorld
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                  title={`Lås opp t.o.m. Verden ${w.id}: ${w.titleNb}`}
                >
                  {w.id}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Note Mastery Overview */}
      <div className="enchanted-panel rounded-3xl p-5 sm:p-6">
        <h3 className="text-xl font-extrabold text-amber-100">
          Mestringsoversikt per note
        </h3>
        <p className="mt-1 text-sm text-slate-300">
          Sortert med notene som trenger mest øving først.
        </p>

        {practicedNotes.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-slate-900/70 p-4 text-sm font-semibold text-slate-400">
            Ingen øvingsdata ennå – når dere spiller noen runder vises detaljert fremgang her!
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
            {practicedNotes.map(({ note, correct, wrong, pct }) => {
              const colorClass =
                pct >= 85
                  ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                  : pct >= 60
                    ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                    : 'border-rose-400/45 bg-rose-500/15 text-rose-200';
              return (
                <div key={note.id} className={`rounded-2xl border p-3 text-center ${colorClass}`}>
                  <div className="text-xl font-extrabold">
                    {formatNoteName(note, player.notationSystem)}
                  </div>
                  <div className="text-[11px] font-bold opacity-85">{note.registerLabelNb}</div>
                  <div className="mt-1.5 text-sm font-extrabold">{pct}% riktig</div>
                  <div className="text-[10px] opacity-80">
                    {correct} rett · {wrong} feil
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Switch Profile / Logout */}
      <div className="flex justify-end">
        <button
          onClick={onLogout}
          className="magic-btn flex items-center gap-2 rounded-2xl border border-rose-400/40 bg-rose-500/15 px-5 py-3 text-sm font-extrabold text-rose-200 hover:bg-rose-500/25"
        >
          <LogOut className="h-4 w-4" />
          Bytt spiller / Logg ut
        </button>
      </div>
    </div>
  );
};
