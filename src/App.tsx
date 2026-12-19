import { useEffect, useMemo, useState } from 'react';
import {
  Coins,
  Compass,
  Flame,
  FlaskConical,
  Loader2,
  Shield,
  Sparkles,
  Star,
  UserCog,
} from 'lucide-react';
import { ExtraPracticeView } from './components/ExtraPracticeView';
import { GamePlayView, type PracticeKind, type RoundOutcome } from './components/GamePlayView';
import { LessonParchment } from './components/LessonParchment';
import { OwlMascot } from './components/OwlMascot';
import { ParentCornerView } from './components/ParentCornerView';
import { WardrobeView } from './components/WardrobeView';
import { WelcomeScreen } from './components/WelcomeScreen';
import { WorldMapView } from './components/WorldMapView';
import { getInstrumentConfig } from './data/instruments';
import { STICKERS, evaluateNewlyEarnedStickers } from './data/rewards';
import { ALL_LEVELS } from './data/worlds';
import {
  clearLocalGameState,
  fetchPlayerStateRemote,
  loadLocalGameState,
  loadLocalSessionToken,
  saveLocalGameState,
  syncPlayerProgressRemote,
  type SyncPayload,
} from './lib/supabase';
import type {
  EquippedItems,
  GameState,
  InstrumentId,
  LevelDef,
  NotationSystem,
  SoundTransposition,
  WardrobeItemDef,
} from './types/game';

type ActiveTab = 'map' | 'extra' | 'wardrobe' | 'parent';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function diffDays(prevIso: string, todayIso: string): number {
  const a = new Date(`${prevIso}T00:00:00Z`).getTime();
  const b = new Date(`${todayIso}T00:00:00Z`).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [booting, setBooting] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'saved' | 'syncing' | 'offline'>('saved');

  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [activeSession, setActiveSession] = useState<{
    level: LevelDef;
    stage: 'lesson' | 'play';
    practiceKind: PracticeKind;
    isLightning?: boolean;
    isCustom?: boolean;
  } | null>(null);

  const [stickerToast, setStickerToast] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab, activeSession?.level.id, activeSession?.stage, Boolean(gameState)]);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      const cached = loadLocalGameState();
      const token = cached?.player?.sessionToken ?? loadLocalSessionToken();

      if (cached) {
        setGameState(cached);
        setBooting(false);
      }

      if (token) {
        try {
          const remote = await fetchPlayerStateRemote(token);
          if (!cancelled && remote) {
            setGameState(remote);
            saveLocalGameState(remote);
            setSyncStatus('saved');
          }
        } catch {
          if (!cancelled) setSyncStatus('offline');
        }
      }

      if (!cancelled) {
        setBooting(false);
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalStarsEarned = useMemo(() => {
    if (!gameState) return 0;
    return Object.values(gameState.levelProgress).reduce((sum, p) => sum + (p.stars ?? 0), 0);
  }, [gameState]);

  const maxTotalStars = ALL_LEVELS.length * 3;

  const showNewStickerToast = (newStickerIds: string[]) => {
    if (newStickerIds.length === 0) return;
    const first = STICKERS.find((s) => s.id === newStickerIds[0]);
    if (first) {
      const extra = newStickerIds.length > 1 ? ` (+${newStickerIds.length - 1} til!)` : '';
      setStickerToast(`${first.emoji} Nytt klistremerke: ${first.nameNb}${extra}`);
      setTimeout(() => setStickerToast(null), 5000);
    }
  };

  const pushSync = async (nextState: GameState, payload: SyncPayload) => {
    setGameState(nextState);
    saveLocalGameState(nextState);
    setSyncStatus('syncing');
    try {
      const synced = await syncPlayerProgressRemote(nextState.player.sessionToken, payload);
      setGameState(synced);
      saveLocalGameState(synced);
      setSyncStatus('saved');
    } catch {
      setSyncStatus('offline');
    }
  };

  const handleAuthenticated = (state: GameState) => {
    setGameState(state);
    saveLocalGameState(state);
    setSyncStatus('saved');
    setActiveTab('map');
  };

  const handleStartLevel = (level: LevelDef, forceLesson = false) => {
    if (!gameState) return;
    const hasLesson = level.newNoteIds.length > 0 || (level.conceptSlides?.length ?? 0) > 0;
    const alreadySeen = Boolean(gameState.levelProgress[level.id]?.lessonSeen);
    const shouldShowLesson = hasLesson && (forceLesson || !alreadySeen);

    setActiveSession({
      level,
      stage: shouldShowLesson ? 'lesson' : 'play',
      practiceKind: 'campaign',
      isLightning: false,
      isCustom: false,
    });
  };

  const handleStartCustomLevel = (level: LevelDef, practiceKind: PracticeKind) => {
    setActiveSession({
      level,
      stage: 'play',
      practiceKind,
      isLightning: practiceKind === 'lightning',
      isCustom: practiceKind !== 'campaign',
    });
  };

  const handleCompleteLesson = () => {
    if (!gameState || !activeSession) return;
    const lvlId = activeSession.level.id;
    const prevProg = gameState.levelProgress[lvlId] ?? {
      stars: 0,
      bestAccuracy: 0,
      attempts: 0,
      lessonSeen: false,
      completedAt: null,
    };

    const nextProg = { ...prevProg, lessonSeen: true };
    const nextState: GameState = {
      ...gameState,
      levelProgress: { ...gameState.levelProgress, [lvlId]: nextProg },
    };

    void pushSync(nextState, {
      levelUpdates: [
        {
          levelId: lvlId,
          stars: nextProg.stars,
          bestAccuracy: nextProg.bestAccuracy,
          attempts: nextProg.attempts,
          lessonSeen: true,
        },
      ],
    });

    setActiveSession({ ...activeSession, stage: 'play' });
  };

  const handleFinishRound = (outcome: RoundOutcome) => {
    if (!gameState) return;

    const today = getTodayIso();
    let streakDays = gameState.player.streakDays;
    let streakShields = gameState.player.streakShields;
    const lastDate = gameState.player.lastPracticeDate;

    if (!lastDate) {
      streakDays = 1;
    } else {
      const gap = diffDays(lastDate, today);
      if (gap === 1) {
        streakDays += 1;
      } else if (gap === 2 && streakShields > 0) {
        streakShields -= 1;
        streakDays += 1;
      } else if (gap > 1) {
        streakDays = 1;
      }
    }

    const trickyRoundsCompleted =
      gameState.player.trickyRoundsCompleted + (outcome.practiceKind === 'tricky' ? 1 : 0);
    const trickyPerfectCount =
      gameState.player.trickyPerfectCount +
      (outcome.practiceKind === 'tricky' && outcome.accuracy === 100 ? 1 : 0);
    const customRoundsCompleted =
      gameState.player.customRoundsCompleted + (outcome.practiceKind === 'custom' ? 1 : 0);
    const lightningRoundsCompleted =
      gameState.player.lightningRoundsCompleted + (outcome.practiceKind === 'lightning' ? 1 : 0);

    const nextPlayer = {
      ...gameState.player,
      coins: gameState.player.coins + outcome.coinsEarned,
      streakDays,
      streakShields,
      lastPracticeDate: today,
      lightningBestScore: outcome.isLightning
        ? Math.max(gameState.player.lightningBestScore, outcome.correctCount)
        : gameState.player.lightningBestScore,
      trickyRoundsCompleted,
      trickyPerfectCount,
      customRoundsCompleted,
      lightningRoundsCompleted,
    };

    const nextLevelProgress = { ...gameState.levelProgress };
    const levelUpdates: SyncPayload['levelUpdates'] = [];

    if (outcome.practiceKind === 'campaign') {
      const prev = nextLevelProgress[outcome.levelId] ?? {
        stars: 0,
        bestAccuracy: 0,
        attempts: 0,
        lessonSeen: true,
        completedAt: null,
      };
      const updated = {
        stars: Math.max(prev.stars, outcome.stars),
        bestAccuracy: Math.max(prev.bestAccuracy, outcome.accuracy),
        attempts: prev.attempts + 1,
        lessonSeen: true,
        completedAt: prev.completedAt ?? new Date().toISOString(),
      };
      nextLevelProgress[outcome.levelId] = updated;
      levelUpdates.push({
        levelId: outcome.levelId,
        stars: updated.stars,
        bestAccuracy: updated.bestAccuracy,
        attempts: updated.attempts,
        lessonSeen: true,
      });
    }

    const nextNoteStats = { ...gameState.noteStats };
    for (const d of outcome.noteDeltas) {
      const prev = nextNoteStats[d.noteId] ?? {
        correct: 0,
        wrong: 0,
        lastSeenAt: new Date().toISOString(),
      };
      nextNoteStats[d.noteId] = {
        correct: prev.correct + d.correctDelta,
        wrong: prev.wrong + d.wrongDelta,
        lastSeenAt: new Date().toISOString(),
      };
    }

    const draftState: GameState = {
      ...gameState,
      player: nextPlayer,
      levelProgress: nextLevelProgress,
      noteStats: nextNoteStats,
    };

    const newStickerIds = evaluateNewlyEarnedStickers(draftState);
    const newRewards = newStickerIds.map((id) => ({ id, type: 'sticker' as const }));
    const nextUnlockedRewards = [
      ...gameState.unlockedRewards,
      ...newRewards.map((r) => ({ ...r, unlockedAt: new Date().toISOString() })),
    ];

    showNewStickerToast(newStickerIds);

    const finalState: GameState = {
      ...draftState,
      unlockedRewards: nextUnlockedRewards,
    };

    void pushSync(finalState, {
      playerUpdates: {
        coins: nextPlayer.coins,
        streakDays: nextPlayer.streakDays,
        streakShields: nextPlayer.streakShields,
        lastPracticeDate: nextPlayer.lastPracticeDate,
        lightningBestScore: nextPlayer.lightningBestScore,
        trickyRoundsCompleted: nextPlayer.trickyRoundsCompleted,
        trickyPerfectCount: nextPlayer.trickyPerfectCount,
        customRoundsCompleted: nextPlayer.customRoundsCompleted,
        lightningRoundsCompleted: nextPlayer.lightningRoundsCompleted,
      },
      levelUpdates,
      noteDeltas: outcome.noteDeltas,
      newRewards,
    });
  };

  const handleBuyAndEquip = (item: WardrobeItemDef) => {
    if (!gameState || gameState.player.coins < item.cost) return;
    const nextCoins = gameState.player.coins - item.cost;
    const nextEquipped: EquippedItems = {
      ...gameState.player.equippedItems,
      [item.slot]: item.id,
    };

    const draftRewards = [
      ...gameState.unlockedRewards,
      { id: item.id, type: 'wardrobe' as const, unlockedAt: new Date().toISOString() },
    ];

    const draftState: GameState = {
      ...gameState,
      player: {
        ...gameState.player,
        coins: nextCoins,
        equippedItems: nextEquipped,
      },
      unlockedRewards: draftRewards,
    };

    const newStickerIds = evaluateNewlyEarnedStickers(draftState);
    const stickerRewards = newStickerIds.map((id) => ({ id, type: 'sticker' as const }));
    showNewStickerToast(newStickerIds);

    const finalState: GameState = {
      ...draftState,
      unlockedRewards: [
        ...draftRewards,
        ...stickerRewards.map((r) => ({ ...r, unlockedAt: new Date().toISOString() })),
      ],
    };

    void pushSync(finalState, {
      playerUpdates: { coins: nextCoins, equippedItems: nextEquipped },
      newRewards: [{ id: item.id, type: 'wardrobe' }, ...stickerRewards],
    });
  };

  const handleEquipSlot = (slot: keyof EquippedItems, itemId: string | null) => {
    if (!gameState) return;
    const nextEquipped: EquippedItems = {
      ...gameState.player.equippedItems,
      [slot]: itemId,
    };
    const nextState: GameState = {
      ...gameState,
      player: { ...gameState.player, equippedItems: nextEquipped },
    };
    void pushSync(nextState, { playerUpdates: { equippedItems: nextEquipped } });
  };

  const handleUpdateSettings = (patch: {
    instrument?: InstrumentId;
    notationSystem?: NotationSystem;
    soundTransposition?: SoundTransposition;
    showFingering?: boolean;
    showNoteColors?: boolean;
    parentUnlockedWorld?: number;
  }) => {
    if (!gameState) return;
    const nextPlayer = { ...gameState.player, ...patch };
    const nextState: GameState = { ...gameState, player: nextPlayer };
    void pushSync(nextState, { playerUpdates: patch });
  };

  const handleLogout = () => {
    clearLocalGameState();
    setGameState(null);
    setActiveSession(null);
  };

  if (booting) {
    return (
      <div className="starry-bg flex min-h-screen flex-col items-center justify-center gap-3 text-amber-200">
        <Loader2 className="h-10 w-10 animate-spin text-amber-400" />
        <p className="font-heading text-lg font-bold">Henter ugleposten din...</p>
      </div>
    );
  }

  if (!gameState) {
    return <WelcomeScreen onAuthenticated={handleAuthenticated} />;
  }

  const inst = getInstrumentConfig(gameState.player.instrument);

  return (
    <div className="starry-bg flex min-h-screen flex-col">
      {/* Sticker Unlocked Toast */}
      {stickerToast && (
        <div className="animate-sparkle-pop fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-2xl border-2 border-amber-300 bg-indigo-950/95 px-5 py-3 text-base font-extrabold text-amber-200 shadow-2xl">
          {stickerToast}
        </div>
      )}

      {/* Top Magical HUD */}
      {!activeSession && (
        <header className="sticky top-0 z-30 border-b border-amber-400/20 bg-[#100f2c]/90 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
            {/* Brand + Mini Owl */}
            <div className="flex items-center gap-2.5">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-amber-400/40 bg-indigo-950/80">
                <OwlMascot
                  equipped={gameState.player.equippedItems}
                  house={gameState.player.owlHouse}
                  instrumentType={gameState.player.instrument}
                  size="sm"
                  className="!h-11 !w-11"
                />
              </div>
              <div>
                <h1 className="font-magical text-lg font-bold leading-tight text-amber-300 sm:text-xl">
                  Tryllenotene
                </h1>
                <div className="text-xs font-bold text-slate-300">
                  {gameState.player.displayName} · {inst.nameNb} ·{' '}
                  {gameState.player.notationSystem === 'international' ? 'B/B♭' : 'H/B'}
                </div>
              </div>
            </div>

            {/* Stats Badges */}
            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-1 rounded-xl border border-orange-400/35 bg-orange-500/15 px-2.5 py-1.5 text-xs font-extrabold text-orange-200 sm:text-sm"
                title="Øvingsflamme (dager på rad)"
              >
                <Flame className="h-4 w-4 text-orange-400" />
                {gameState.player.streakDays}
                {gameState.player.streakShields > 0 && (
                  <Shield className="ml-0.5 h-3.5 w-3.5 text-sky-300" />
                )}
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/15 px-2.5 py-1.5 text-xs font-extrabold text-amber-200 sm:text-sm">
                <Star className="h-4 w-4 fill-amber-400 text-amber-300" />
                {totalStarsEarned}/{maxTotalStars}
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-yellow-400/35 bg-yellow-500/15 px-2.5 py-1.5 text-xs font-extrabold text-yellow-200 sm:text-sm">
                <Coins className="h-4 w-4 text-yellow-300" />
                {gameState.player.coins}
              </div>
            </div>
          </div>

          {/* Tablet-Friendly Navigation Tabs */}
          <nav className="mx-auto grid w-full max-w-5xl grid-cols-4 gap-1.5 px-3 pb-2.5 sm:px-6">
            {[
              { id: 'map' as const, label: 'Kart', icon: Compass },
              { id: 'extra' as const, label: 'Øv ekstra', icon: FlaskConical },
              { id: 'wardrobe' as const, label: 'Garderobe', icon: Sparkles },
              { id: 'parent' as const, label: 'Foreldre', icon: UserCog },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`magic-btn flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold sm:py-2.5 sm:text-sm ${
                  activeTab === id
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow'
                    : 'bg-slate-900/75 text-slate-300 hover:bg-slate-800 hover:text-amber-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 py-2">
        {activeSession ? (
          activeSession.stage === 'lesson' ? (
            <LessonParchment
              level={activeSession.level}
              player={gameState.player}
              onCompleteLesson={handleCompleteLesson}
              onBack={() => setActiveSession(null)}
            />
          ) : (
            <GamePlayView
              level={activeSession.level}
              player={gameState.player}
              practiceKind={activeSession.practiceKind}
              isLightning={activeSession.isLightning}
              isCustom={activeSession.isCustom}
              hasLesson={
                activeSession.level.newNoteIds.length > 0 ||
                (activeSession.level.conceptSlides?.length ?? 0) > 0
              }
              onReviewLesson={() =>
                setActiveSession({ ...activeSession, stage: 'lesson' })
              }
              onFinish={handleFinishRound}
              onExit={() => setActiveSession(null)}
            />
          )
        ) : activeTab === 'map' ? (
          <WorldMapView gameState={gameState} onStartLevel={handleStartLevel} />
        ) : activeTab === 'extra' ? (
          <ExtraPracticeView
            gameState={gameState}
            onStartCustomLevel={handleStartCustomLevel}
          />
        ) : activeTab === 'wardrobe' ? (
          <WardrobeView
            gameState={gameState}
            onBuyAndEquip={handleBuyAndEquip}
            onEquipSlot={handleEquipSlot}
          />
        ) : (
          <ParentCornerView
            gameState={gameState}
            syncStatus={syncStatus}
            onUpdateSettings={handleUpdateSettings}
            onLogout={handleLogout}
          />
        )}
      </main>
    </div>
  );
}

export default App;
