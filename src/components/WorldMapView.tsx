import React, { useMemo, useState } from 'react';
import { BookOpen, Lock, Play, Sparkles, Star } from 'lucide-react';
import { ALL_LEVELS, WORLDS } from '../data/worlds';
import type { GameState, LevelDef } from '../types/game';
import { OwlMascot } from './OwlMascot';

interface WorldMapViewProps {
  gameState: GameState;
  onStartLevel: (level: LevelDef, forceLesson?: boolean) => void;
}

export const WorldMapView: React.FC<WorldMapViewProps> = ({ gameState, onStartLevel }) => {
  const { player, levelProgress } = gameState;

  // Determine which levels are unlocked:
  // Level 1 is always unlocked. Every subsequent level unlocks once previous level has >= 1 star,
  // OR if parent manually unlocked up to player.parentUnlockedWorld.
  const unlockedLevelIds = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < ALL_LEVELS.length; i++) {
      const lvl = ALL_LEVELS[i];
      if (i === 0 || lvl.worldId <= player.parentUnlockedWorld) {
        set.add(lvl.id);
      } else {
        const prev = ALL_LEVELS[i - 1];
        if ((levelProgress[prev.id]?.stars ?? 0) > 0) {
          set.add(lvl.id);
        }
      }
    }
    return set;
  }, [levelProgress, player.parentUnlockedWorld]);

  // Find the next recommended level ("Continue where she left off")
  const nextRecommendedLevel = useMemo(() => {
    const firstUnfinished = ALL_LEVELS.find(
      (l) => unlockedLevelIds.has(l.id) && (levelProgress[l.id]?.stars ?? 0) === 0,
    );
    return firstUnfinished ?? ALL_LEVELS[ALL_LEVELS.length - 1];
  }, [levelProgress, unlockedLevelIds]);

  const [selectedWorldId, setSelectedWorldId] = useState<number>(nextRecommendedLevel.worldId);
  const currentWorld = WORLDS.find((w) => w.id === selectedWorldId) ?? WORLDS[0];

  const isWorldUnlocked = (worldId: number) => {
    const world = WORLDS.find((w) => w.id === worldId);
    if (!world) return false;
    return world.levels.some((l) => unlockedLevelIds.has(l.id));
  };

  const getWorldStars = (worldId: number) => {
    const world = WORLDS.find((w) => w.id === worldId);
    if (!world) return { earned: 0, max: 0 };
    const earned = world.levels.reduce((s, l) => s + (levelProgress[l.id]?.stars ?? 0), 0);
    return { earned, max: world.levels.length * 3 };
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-3 pb-10 pt-2 sm:px-6">
      {/* HERO: Continue where she left off */}
      <div className="enchanted-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-4">
            <OwlMascot
              equipped={player.equippedItems}
              house={player.owlHouse}
              instrumentType={player.instrument}
              mood="happy"
              size="md"
              className="animate-float shrink-0"
            />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-300/35 px-3 py-0.5 text-xs font-extrabold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                Hei, {player.displayName}! Klar for musikk-magi?
              </span>
              <h2 className="mt-1.5 text-xl font-extrabold text-amber-100 sm:text-2xl">
                Neste steg: {nextRecommendedLevel.titleNb}
              </h2>
              <p className="text-sm font-semibold text-slate-300">
                Verden {nextRecommendedLevel.worldId} · {nextRecommendedLevel.subtitleNb}
              </p>
            </div>
          </div>

          <button
            onClick={() => onStartLevel(nextRecommendedLevel)}
            className="magic-btn flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 px-7 py-4 text-lg font-extrabold text-slate-950 shadow-lg shadow-amber-500/30 hover:brightness-105 sm:w-auto"
          >
            <Play className="h-5 w-5 fill-slate-950" />
            Fortsett reisen!
          </button>
        </div>
      </div>

      {/* 10 Worlds Horizontal Selector */}
      <div>
        <div className="mb-2 flex items-center justify-between px-1">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-300">
            Velg verden (1–10)
          </h3>
          <span className="text-xs font-bold text-slate-400">
            Sveip for å se alle 10 verdener →
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2">
          {WORLDS.map((w) => {
            const unlocked = isWorldUnlocked(w.id);
            const active = w.id === selectedWorldId;
            const { earned, max } = getWorldStars(w.id);

            return (
              <button
                key={w.id}
                onClick={() => setSelectedWorldId(w.id)}
                className={`magic-btn flex shrink-0 flex-col items-start rounded-2xl border-2 px-4 py-3 text-left transition-all ${
                  active
                    ? 'border-amber-300 bg-indigo-900/95 shadow-lg shadow-amber-500/20'
                    : unlocked
                      ? 'border-amber-400/25 bg-slate-900/75 hover:border-amber-300/60'
                      : 'border-slate-700/70 bg-slate-950/65 opacity-75'
                }`}
                style={{ minWidth: '158px' }}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-xl">{unlocked ? w.badgeEmoji : '🔒'}</span>
                  <span className="flex items-center gap-1 rounded-full bg-slate-950/60 px-2 py-0.5 text-xs font-extrabold text-amber-300">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {earned}/{max}
                  </span>
                </div>
                <div className="mt-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300/90">
                  Verden {w.id}
                </div>
                <div className="text-sm font-extrabold text-white">{w.titleNb}</div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-300 line-clamp-1">
                  {w.locationNb}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected World Detail + Level Cards */}
      <div className="enchanted-panel rounded-3xl p-4 sm:p-6">
        <div
          className="mb-5 rounded-2xl p-4 text-white shadow-inner"
          style={{
            background: `linear-gradient(120deg, ${currentWorld.accentFrom}, ${currentWorld.accentTo})`,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-white/85">
                Verden {currentWorld.id} · {currentWorld.locationNb}
              </div>
              <h3 className="mt-0.5 text-2xl font-extrabold sm:text-3xl">
                {currentWorld.badgeEmoji} {currentWorld.titleNb}
              </h3>
            </div>
            <div className="rounded-2xl bg-black/25 px-3.5 py-2 text-right">
              <div className="text-xs font-bold text-amber-100">Stjerner</div>
              <div className="text-lg font-extrabold text-amber-300">
                {getWorldStars(currentWorld.id).earned} / {getWorldStars(currentWorld.id).max} ★
              </div>
            </div>
          </div>
          <p className="mt-2 text-sm font-semibold text-white/95 sm:text-base">
            {currentWorld.descriptionNb}
          </p>
        </div>

        {/* Level Path Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {currentWorld.levels.map((lvl) => {
            const isUnlocked = unlockedLevelIds.has(lvl.id);
            const prog = levelProgress[lvl.id];
            const stars = prog?.stars ?? 0;
            const hasLesson = lvl.newNoteIds.length > 0 || (lvl.conceptSlides?.length ?? 0) > 0;
            const modeTag =
              lvl.mode === 'melody'
                ? '🎵 Mini-konsert'
                : lvl.mode === 'place'
                  ? '✍️ Plasser noten'
                  : '🪄 Finn noten';

            return (
              <div
                key={lvl.id}
                className={`relative flex flex-col justify-between rounded-2xl border-2 p-4 transition-all ${
                  isUnlocked
                    ? stars > 0
                      ? 'border-emerald-400/40 bg-slate-900/85'
                      : 'border-amber-300/60 bg-indigo-950/90 shadow-md shadow-amber-500/10'
                    : 'border-slate-800 bg-slate-950/60 opacity-65'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-slate-800/90 px-2.5 py-0.5 text-xs font-extrabold text-amber-200">
                      Nivå {lvl.worldId}.{lvl.orderInWorld} · {modeTag}
                    </span>

                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`h-5 w-5 ${
                            s <= stars
                              ? 'fill-amber-400 text-amber-300'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h4 className="mt-2 text-lg font-extrabold text-amber-50">{lvl.titleNb}</h4>
                  <p className="text-sm font-semibold text-slate-300">{lvl.subtitleNb}</p>

                  {hasLesson && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-amber-400/15 px-2.5 py-0.5 text-xs font-bold text-amber-200">
                      🦉 Inneholder uglepost-forklaring
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2">
                  {isUnlocked ? (
                    <>
                      <button
                        onClick={() => onStartLevel(lvl, false)}
                        className="magic-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 py-3 text-base font-extrabold text-slate-950 shadow"
                      >
                        <Play className="h-4 w-4 fill-slate-950" />
                        {stars > 0 ? 'Spill igjen' : 'Start nivå'}
                      </button>

                      {hasLesson && (
                        <button
                          onClick={() => onStartLevel(lvl, true)}
                          className="magic-btn flex items-center gap-1 rounded-xl border border-amber-300/35 bg-slate-800/90 px-3.5 py-3 text-xs font-bold text-amber-200 hover:bg-slate-700"
                          title="Les uglepost-forklaringen på nytt"
                        >
                          <BookOpen className="h-4 w-4" />
                          Lær
                        </button>
                      )}
                    </>
                  ) : (
                    <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-bold text-slate-400">
                      <Lock className="h-4 w-4" />
                      Fullfør forrige nivå først
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
