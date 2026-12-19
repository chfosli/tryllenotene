import React, { useState } from 'react';
import { Delete, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { playSparkleSuccess, unlockAudio } from '../audio/brassAudio';
import { INSTRUMENT_LIST, getInstrumentConfig } from '../data/instruments';
import { MAGIC_SYMBOLS, OWL_HOUSES } from '../data/rewards';
import { loginPlayerRemote, registerPlayerRemote } from '../lib/supabase';
import type { GameState, InstrumentId, NotationSystem, OwlHouse } from '../types/game';
import { OwlMascot } from './OwlMascot';

interface WelcomeScreenProps {
  onAuthenticated: (state: GameState) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onAuthenticated }) => {
  const [tab, setTab] = useState<'register' | 'login'>('register');
  const [displayName, setDisplayName] = useState('');
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([]);
  const [instrument, setInstrument] = useState<InstrumentId>('cornet');
  const [owlHouse, setOwlHouse] = useState<OwlHouse>('crimson');
  const [notationSystem, setNotationSystem] = useState<NotationSystem>('international');
  const [loading, setLoading] = useState(false);
  const [errorNb, setErrorNb] = useState<string | null>(null);

  const selectedInstConfig = getInstrumentConfig(instrument);

  const handleSymbolTap = (id: string) => {
    unlockAudio();
    if (selectedSymbols.length >= 4) return;
    setSelectedSymbols((prev) => [...prev, id]);
    setErrorNb(null);
  };

  const handleBackspace = () => {
    setSelectedSymbols((prev) => prev.slice(0, -1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    unlockAudio();
    const trimmed = displayName.trim();
    if (trimmed.length < 1) {
      setErrorNb('Skriv inn navnet ditt først! 🦉');
      return;
    }
    if (selectedSymbols.length !== 4) {
      setErrorNb('Velg 4 magiske symboler som din hemmelige kode!');
      return;
    }

    const magicCode = selectedSymbols.join('-');
    setLoading(true);
    setErrorNb(null);

    try {
      const state =
        tab === 'register'
          ? await registerPlayerRemote({
              displayName: trimmed,
              magicCode,
              owlHouse,
              notationSystem,
              instrument,
            })
          : await loginPlayerRemote({
              displayName: trimmed,
              magicCode,
            });

      playSparkleSuccess();
      onAuthenticated(state);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('NAME_TAKEN')) {
        setErrorNb(
          'Dette navnet finnes allerede! Bytt til «Har allerede ugle» for å logge inn, eller legg til et tall/etternavn.',
        );
      } else if (msg.includes('PLAYER_NOT_FOUND')) {
        setErrorNb('Fant ingen ugle med det navnet – sjekk stavemåten eller lag en ny spiller!');
      } else if (msg.includes('WRONG_CODE')) {
        setErrorNb('Ups! Den magiske 4-symbolkoden stemte ikke helt. Prøv igjen! ✨');
      } else {
        setErrorNb('Klarte ikke koble til magi-skyen akkurat nå. Sjekk internett og prøv igjen!');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="starry-bg flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="mx-auto w-full max-w-xl">
        {/* Title & Owl */}
        <div className="mb-5 flex flex-col items-center text-center">
          <OwlMascot
            house={owlHouse}
            instrumentType={instrument}
            equipped={{
              hat: 'hat_wizard',
              scarf: `scarf_${owlHouse}`,
              accessory: null,
              instrument: 'cornet_classic',
            }}
            mood="happy"
            size="lg"
            className="animate-float"
          />
          <h1 className="font-magical mt-1 text-3xl font-bold tracking-wide text-amber-300 drop-shadow-[0_4px_12px_rgba(250,204,21,0.3)] sm:text-4xl">
            Tryllenotene
          </h1>
          <p className="mt-1.5 text-base font-semibold text-slate-200">
            Magisk notespill for unge {selectedInstConfig.playerNounNb} ✨
          </p>
        </div>

        {/* Auth Card */}
        <div className="enchanted-panel rounded-3xl p-5 sm:p-7">
          {/* Mode Tabs */}
          <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-slate-950/70 p-1.5 border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setErrorNb(null);
              }}
              className={`magic-btn rounded-xl py-2.5 text-sm font-extrabold sm:text-base ${
                tab === 'register'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🦉 Ny spiller
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setErrorNb(null);
              }}
              className={`magic-btn rounded-xl py-2.5 text-sm font-extrabold sm:text-base ${
                tab === 'login'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🪄 Har allerede ugle
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name */}
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                1. Hva heter du?
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={32}
                placeholder="Skriv fornavnet ditt..."
                className="mt-1.5 w-full rounded-2xl border-2 border-amber-400/35 bg-slate-950/85 px-4 py-3.5 text-lg font-extrabold text-white placeholder-slate-500 outline-none focus:border-amber-300"
              />
            </div>

            {/* Instrument Picker (only on register) */}
            {tab === 'register' && (
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  2. Hvilket instrument spiller du?
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {INSTRUMENT_LIST.map((inst) => {
                    const active = instrument === inst.id;
                    return (
                      <button
                        type="button"
                        key={inst.id}
                        onClick={() => {
                          unlockAudio();
                          setInstrument(inst.id);
                        }}
                        className={`magic-btn flex flex-col items-start rounded-2xl border-2 px-3.5 py-2.5 text-left transition ${
                          active
                            ? 'border-amber-300 bg-gradient-to-r from-amber-500/25 to-indigo-800/80 text-white shadow-md shadow-amber-500/15'
                            : 'border-slate-700/80 bg-slate-900/75 text-slate-200 hover:border-amber-400/50'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-amber-100">
                            {active ? '✓ ' : ''}
                            {inst.nameNb}
                          </span>
                          <span className="rounded-lg bg-slate-950/70 px-2 py-0.5 text-[10px] font-extrabold text-amber-300">
                            {inst.shortKeyNb}
                          </span>
                        </div>
                        <span className="mt-0.5 text-[11px] font-semibold text-slate-300">
                          {inst.taglineNb}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* House Picker (only on register) */}
            {tab === 'register' && (
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  3. Velg fargen på ugle-skjerfet ditt
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {OWL_HOUSES.map((h) => (
                    <button
                      type="button"
                      key={h.id}
                      onClick={() => setOwlHouse(h.id)}
                      className={`magic-btn flex items-center gap-2.5 rounded-2xl border-2 p-3 text-left ${
                        owlHouse === h.id
                          ? `border-amber-300 bg-gradient-to-r ${h.gradient} text-white shadow-lg`
                          : 'border-slate-700/80 bg-slate-900/75 text-slate-200'
                      }`}
                    >
                      <span className="text-2xl">{h.emoji}</span>
                      <div>
                        <div className="text-sm font-extrabold">{h.nameNb}</div>
                        <div className="text-[11px] opacity-85">{h.mottoNb}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 4-Symbol Magic Code */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {tab === 'register'
                    ? '4. Lag din hemmelige 4-symbolkode'
                    : '2. Trykk din hemmelige 4-symbolkode'}
                </label>
                {selectedSymbols.length > 0 && (
                  <button
                    type="button"
                    onClick={handleBackspace}
                    className="flex items-center gap-1 text-xs font-bold text-slate-300 hover:text-amber-200"
                  >
                    <Delete className="h-4 w-4" /> Slett siste
                  </button>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-300">
                {tab === 'register'
                  ? 'Velg 4 symboler du husker! Nettbrettet husker deg automatisk, og koden lar deg også fortsette på andre enheter.'
                  : 'Trykk de 4 symbolene du valgte da du laget uglen din.'}
              </p>

              {/* 4 Code Slots */}
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {[0, 1, 2, 3].map((slotIdx) => {
                  const symId = selectedSymbols[slotIdx];
                  const sym = MAGIC_SYMBOLS.find((s) => s.id === symId);
                  return (
                    <div
                      key={slotIdx}
                      className={`flex h-14 items-center justify-center rounded-2xl border-2 text-3xl transition ${
                        sym
                          ? 'border-amber-300 bg-amber-400/20 animate-sparkle-pop'
                          : 'border-dashed border-slate-600 bg-slate-950/60 text-slate-600'
                      }`}
                    >
                      {sym ? sym.emoji : '·'}
                    </div>
                  );
                })}
              </div>

              {/* 8 Symbol Buttons */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {MAGIC_SYMBOLS.map((sym) => (
                  <button
                    type="button"
                    key={sym.id}
                    onClick={() => handleSymbolTap(sym.id)}
                    className="magic-btn flex flex-col items-center justify-center rounded-2xl border border-amber-400/25 bg-slate-900/90 py-2.5 hover:border-amber-300 hover:bg-indigo-950"
                  >
                    <span className="text-2xl">{sym.emoji}</span>
                    <span className="mt-0.5 text-[10px] font-bold text-slate-300">{sym.labelNb}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Notation toggle on register */}
            {tab === 'register' && (
              <div className="flex items-center justify-between rounded-2xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5">
                <span className="text-xs font-bold text-slate-300">Notenavn i korpset:</span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setNotationSystem('international')}
                    className={`rounded-lg px-3 py-1 text-xs font-extrabold ${
                      notationSystem === 'international'
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    B / B♭
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotationSystem('norwegian')}
                    className={`rounded-lg px-3 py-1 text-xs font-extrabold ${
                      notationSystem === 'norwegian'
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    H / B
                  </button>
                </div>
              </div>
            )}

            {errorNb && (
              <div className="rounded-2xl border border-rose-400/45 bg-rose-500/20 px-4 py-3 text-center text-sm font-bold text-rose-100">
                {errorNb}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="magic-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 py-4 text-lg font-extrabold text-slate-950 shadow-lg shadow-amber-500/30 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Åpner porten til Tryllenotene...
                </>
              ) : tab === 'register' ? (
                <>
                  <Wand2 className="h-5 w-5" />
                  Start eventyret!
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  Fortsett der jeg sluttet!
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
