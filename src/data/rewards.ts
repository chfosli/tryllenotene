import type { GameState, InstrumentId, OwlHouse, StickerCategory, StickerDef, WardrobeItemDef } from '../types/game';
import { getInstrumentConfig } from './instruments';
import { WORLDS } from './worlds';

export const OWL_HOUSES: { id: OwlHouse; nameNb: string; mottoNb: string; gradient: string; ring: string; emoji: string }[] = [
  { id: 'crimson', nameNb: 'Rød Gullvinge', mottoNb: 'Modig og sterk i klangen', gradient: 'from-red-700 to-amber-600', ring: 'ring-amber-400', emoji: '🦁' },
  { id: 'sapphire', nameNb: 'Blå Stjerneravn', mottoNb: 'Klok og lynrask på noter', gradient: 'from-blue-700 to-indigo-600', ring: 'ring-sky-400', emoji: '🦅' },
  { id: 'emerald', nameNb: 'Grønn Skogslange', mottoNb: 'Målrettet og full av stil', gradient: 'from-emerald-700 to-teal-600', ring: 'ring-emerald-300', emoji: '🐍' },
  { id: 'amber', nameNb: 'Gul Solgrevling', mottoNb: 'Varm, trofast og flink å øve', gradient: 'from-amber-600 to-yellow-500', ring: 'ring-yellow-300', emoji: '🦡' },
];

export const MAGIC_SYMBOLS: { id: string; emoji: string; labelNb: string }[] = [
  { id: 'owl', emoji: '🦉', labelNb: 'Ugle' },
  { id: 'wand', emoji: '🪄', labelNb: 'Tryllestav' },
  { id: 'star', emoji: '⭐', labelNb: 'Stjerne' },
  { id: 'bolt', emoji: '⚡', labelNb: 'Lyn' },
  { id: 'note', emoji: '🎵', labelNb: 'Note' },
  { id: 'potion', emoji: '🧪', labelNb: 'Trylledrikk' },
  { id: 'broom', emoji: '🧹', labelNb: 'Kost' },
  { id: 'castle', emoji: '🏰', labelNb: 'Slott' },
];

const STATIC_WARDROBE_ITEMS: WardrobeItemDef[] = [
  // Scarves
  { id: 'scarf_crimson', slot: 'scarf', nameNb: 'Rødt & gull skjerf', descriptionNb: 'Varmt skjerf fra Rød Gullvinge', cost: 0, emoji: '🧣' },
  { id: 'scarf_sapphire', slot: 'scarf', nameNb: 'Blått & bronse skjerf', descriptionNb: 'Klokt skjerf fra Blå Stjerneravn', cost: 25, emoji: '🧣' },
  { id: 'scarf_emerald', slot: 'scarf', nameNb: 'Grønt & sølv skjerf', descriptionNb: 'Elegant skjerf fra Grønn Skogslange', cost: 25, emoji: '🧣' },
  { id: 'scarf_amber', slot: 'scarf', nameNb: 'Gult & sort skjerf', descriptionNb: 'Koselig skjerf fra Gul Solgrevling', cost: 25, emoji: '🧣' },
  { id: 'scarf_rainbow', slot: 'scarf', nameNb: 'Stjernestøv-skjerf', descriptionNb: 'Lilla og rosa magisk konsert-skjerf!', cost: 65, emoji: '🌈' },

  // Hats
  { id: 'hat_wizard', slot: 'hat', nameNb: 'Spiss trollmannshatt', descriptionNb: 'Klassisk blå hatt med gullstjerne', cost: 40, emoji: '🧙' },
  { id: 'hat_korps', slot: 'hat', nameNb: 'Skolekorps-lue', descriptionNb: 'Klar for 17. mai-tog og konsert!', cost: 55, emoji: '🎺' },
  { id: 'hat_sorting', slot: 'hat', nameNb: 'Gammel tenkehatt', descriptionNb: 'Hvisker gode tips om notelinjer', cost: 75, emoji: '🎩' },
  { id: 'hat_crown', slot: 'hat', nameNb: 'Stjernekrone', descriptionNb: 'For ekte notemestere!', cost: 120, emoji: '👑' },

  // Accessories
  { id: 'acc_glasses', slot: 'accessory', nameNb: 'Runde trollmannsbriller', descriptionNb: 'Ser selv tre hjelpelinjer krystallklart!', cost: 35, emoji: '👓' },
  { id: 'acc_starglasses', slot: 'accessory', nameNb: 'Gullstjerne-briller', descriptionNb: 'Glitrer hver gang du treffer rett', cost: 70, emoji: '🕶️' },
  { id: 'acc_cape', slot: 'accessory', nameNb: 'Magisk stjernekappe', descriptionNb: 'Lilla konsertkappe med gullkant', cost: 90, emoji: '🦸' },
  { id: 'acc_snitch', slot: 'accessory', nameNb: 'Flyvende gullvinge', descriptionNb: 'En liten gullkule som svever ved uglen!', cost: 140, emoji: '✨' },
];

export function getWardrobeItemsForInstrument(instrumentId: InstrumentId): WardrobeItemDef[] {
  const inst = getInstrumentConfig(instrumentId);
  const lower = inst.nameNb.toLowerCase();
  const hyphen = lower === 'althorn' ? '-' : '';
  const detail =
    inst.mechanism === 'slide' ? 'med glitrende trekk!' : 'med skinnende ventiler!';

  return [
    ...STATIC_WARDROBE_ITEMS,
    {
      id: 'cornet_classic',
      slot: 'instrument',
      nameNb: `Klassisk messing${hyphen}${lower}`,
      descriptionNb: `Skinnende gyllen korps${hyphen}${lower} ${detail}`,
      cost: 0,
      emoji: '🎺',
    },
    {
      id: 'cornet_silver',
      slot: 'instrument',
      nameNb: `Blank sølv${hyphen}${lower}`,
      descriptionNb: `Sølvblank konsert${hyphen}${lower} klar for 17. mai!`,
      cost: 65,
      emoji: '🥈',
    },
    {
      id: 'cornet_starlight',
      slot: 'instrument',
      nameNb: `Stjernelys-${lower}`,
      descriptionNb: `Magisk krystallblå ${lower} som glitrer i mørket!`,
      cost: 110,
      emoji: '💎',
    },
    {
      id: 'cornet_royal',
      slot: 'instrument',
      nameNb: `Oldtidens gull${hyphen}${lower}`,
      descriptionNb: `Legendarisk gull${hyphen}${lower} med rubindetaljer!`,
      cost: 160,
      emoji: '👑',
    },
  ];
}

export const STICKER_CATEGORIES: { id: StickerCategory; titleNb: string; emoji: string }[] = [
  { id: 'tricky', titleNb: 'Smart repetisjon (Trylle-nøtter)', emoji: '🌰' },
  { id: 'lightning', titleNb: 'Valgfri utfordring (Lynrunde)', emoji: '⚡' },
  { id: 'custom', titleNb: 'Eget øvingsrom (Tryllebrygg)', emoji: '🧪' },
  { id: 'campaign', titleNb: 'Notereisen (Verdener)', emoji: '🗺️' },
  { id: 'milestone', titleNb: 'Korps-milepæler', emoji: '🏆' },
];

export const STICKERS: StickerDef[] = [
  // ---- SMART REPETISJON (Trylle-nøtter) ----
  {
    id: 'sticker_tricky_1',
    category: 'tricky',
    nameNb: 'Nøtteknekker!',
    descriptionNb: 'Fullfør din første runde med Smart repetisjon',
    emoji: '🌰',
  },
  {
    id: 'sticker_tricky_3',
    category: 'tricky',
    nameNb: 'Tålmodig trollmann',
    descriptionNb: 'Fullfør 3 runder med Smart repetisjon',
    emoji: '🧠',
  },
  {
    id: 'sticker_tricky_10',
    category: 'tricky',
    nameNb: 'Nøttemester!',
    descriptionNb: 'Fullfør 10 runder med Smart repetisjon',
    emoji: '💎',
  },
  {
    id: 'sticker_tricky_perfect',
    category: 'tricky',
    nameNb: 'Perfekt nøtteknekk!',
    descriptionNb: 'Få 100 % riktig på en Smart repetisjon-runde',
    emoji: '🌟',
  },

  // ---- VALGFRI UTFORDRING (Lynrunde) ----
  {
    id: 'sticker_lightning_first',
    category: 'lightning',
    nameNb: 'Første lynrunde!',
    descriptionNb: 'Prøv den valgfrie 60-sekunders lynrunden',
    emoji: '🚀',
  },
  {
    id: 'sticker_lightning_10',
    category: 'lightning',
    nameNb: 'Rask på labben',
    descriptionNb: 'Klare minst 10 riktige noter i Lynrunden',
    emoji: '💨',
  },
  {
    id: 'sticker_lightning15',
    category: 'lightning',
    nameNb: 'Lynrask musikant',
    descriptionNb: 'Klare minst 15 riktige i Lynrunden',
    emoji: '⚡',
  },
  {
    id: 'sticker_lightning_25',
    category: 'lightning',
    nameNb: 'Rumpeldunk-tempo!',
    descriptionNb: 'Klare minst 25 riktige noter på 60 sekunder',
    emoji: '🧹',
  },
  {
    id: 'sticker_lightning_5rounds',
    category: 'lightning',
    nameNb: 'Lynrunde-entusiast',
    descriptionNb: 'Fullfør 5 valgfrie lynrunder totalt',
    emoji: '🌩️',
  },

  // ---- EGET ØVINGSROM (Tryllebrygg) ----
  {
    id: 'sticker_brew_first',
    category: 'custom',
    nameNb: 'Tryllebrygg-lærling',
    descriptionNb: 'Lag og fullfør ditt første egne tryllebrygg',
    emoji: '🧪',
  },
  {
    id: 'sticker_brew_5',
    category: 'custom',
    nameNb: 'Mesterbrygger',
    descriptionNb: 'Fullfør 5 runder i ditt eget øvingsrom',
    emoji: '⚗️',
  },

  // ---- KAMPANJE / VERDENER ----
  {
    id: 'sticker_first_level',
    category: 'campaign',
    nameNb: 'Første uglepost!',
    descriptionNb: 'Fullfør ditt aller første nivå',
    emoji: '🦉',
  },
  {
    id: 'sticker_perfect',
    category: 'campaign',
    nameNb: 'Tre gullstjerner!',
    descriptionNb: 'Få 3 stjerner på et nivå',
    emoji: '⭐',
  },
  {
    id: 'sticker_world1',
    category: 'campaign',
    nameNb: 'Starttone-mester',
    descriptionNb: 'Fullfør hele Verden 1 (C, D, E)',
    emoji: '🎵',
  },
  {
    id: 'sticker_world2',
    category: 'campaign',
    nameNb: 'Fem venner på rad',
    descriptionNb: 'Fullfør Verden 2 (C–G)',
    emoji: '🕯️',
  },
  {
    id: 'sticker_world4',
    category: 'campaign',
    nameNb: 'Opp i høyden!',
    descriptionNb: 'Fullfør Astronomitårnet (C2–G2)',
    emoji: '🔭',
  },
  {
    id: 'sticker_world5',
    category: 'campaign',
    nameNb: 'Fortegn-trollmann',
    descriptionNb: 'Fullfør Den forbudte skogen (# og b)',
    emoji: '🌲',
  },
  {
    id: 'sticker_world6',
    category: 'campaign',
    nameNb: 'Kjellerdykker',
    descriptionNb: 'Mestre de dype kjellertonene',
    emoji: '🦇',
  },
  {
    id: 'sticker_world8',
    category: 'campaign',
    nameNb: 'Nøkkelmester',
    descriptionNb: 'Mestre 2–3 fortegn og ♮',
    emoji: '🗝️',
  },
  {
    id: 'sticker_world10',
    category: 'campaign',
    nameNb: 'Korps-legende',
    descriptionNb: 'Fullfør alle 10 verdener!',
    emoji: '🏆',
  },

  // ---- MILEPÆLER ----
  {
    id: 'sticker_streak3',
    category: 'milestone',
    nameNb: '3 dagers flamme',
    descriptionNb: 'Øv 3 dager på rad',
    emoji: '🔥',
  },
  {
    id: 'sticker_streak7',
    category: 'milestone',
    nameNb: '7 dagers stjerneflamme',
    descriptionNb: 'Øv 7 dager på rad – skikkelig korpsånd!',
    emoji: '🎇',
  },
  {
    id: 'sticker_notes50',
    category: 'milestone',
    nameNb: '50 riktige noter',
    descriptionNb: 'Svar riktig på 50 noter totalt',
    emoji: '✨',
  },
  {
    id: 'sticker_notes150',
    category: 'milestone',
    nameNb: '150 riktige noter!',
    descriptionNb: 'Svar riktig på 150 noter totalt',
    emoji: '🎼',
  },
  {
    id: 'sticker_wardrobe_3',
    category: 'milestone',
    nameNb: 'Stilig ugle!',
    descriptionNb: 'Lås opp minst 3 nye ting i ugle-garderoben',
    emoji: '🧙',
  },
];

export function evaluateNewlyEarnedStickers(state: GameState): string[] {
  const owned = new Set(state.unlockedRewards.filter((r) => r.type === 'sticker').map((r) => r.id));
  const ownedWardrobeCount = state.unlockedRewards.filter((r) => r.type === 'wardrobe').length;
  const newlyEarned: string[] = [];

  const completedLevels = Object.entries(state.levelProgress).filter(([, p]) => p.stars > 0);
  const totalCorrect = Object.values(state.noteStats).reduce((sum, n) => sum + n.correct, 0);

  const isWorldDone = (worldId: number) => {
    const world = WORLDS.find((w) => w.id === worldId);
    if (!world) return false;
    return world.levels.every((l) => (state.levelProgress[l.id]?.stars ?? 0) > 0);
  };

  const check = (id: string, condition: boolean) => {
    if (condition && !owned.has(id)) {
      newlyEarned.push(id);
    }
  };

  // Smart repetisjon
  check('sticker_tricky_1', state.player.trickyRoundsCompleted >= 1);
  check('sticker_tricky_3', state.player.trickyRoundsCompleted >= 3);
  check('sticker_tricky_10', state.player.trickyRoundsCompleted >= 10);
  check('sticker_tricky_perfect', state.player.trickyPerfectCount >= 1);

  // Valgfri utfordring (Lynrunde)
  check('sticker_lightning_first', state.player.lightningRoundsCompleted >= 1 || state.player.lightningBestScore > 0);
  check('sticker_lightning_10', state.player.lightningBestScore >= 10);
  check('sticker_lightning15', state.player.lightningBestScore >= 15);
  check('sticker_lightning_25', state.player.lightningBestScore >= 25);
  check('sticker_lightning_5rounds', state.player.lightningRoundsCompleted >= 5);

  // Eget tryllebrygg
  check('sticker_brew_first', state.player.customRoundsCompleted >= 1);
  check('sticker_brew_5', state.player.customRoundsCompleted >= 5);

  // Kampanje
  check('sticker_first_level', completedLevels.length >= 1);
  check('sticker_perfect', completedLevels.some(([, p]) => p.stars >= 3));
  check('sticker_world1', isWorldDone(1));
  check('sticker_world2', isWorldDone(2));
  check('sticker_world4', isWorldDone(4));
  check('sticker_world5', isWorldDone(5));
  check('sticker_world6', isWorldDone(6));
  check('sticker_world8', isWorldDone(8));
  check('sticker_world10', isWorldDone(10));

  // Milepæler
  check('sticker_streak3', state.player.streakDays >= 3);
  check('sticker_streak7', state.player.streakDays >= 7);
  check('sticker_notes50', totalCorrect >= 50);
  check('sticker_notes150', totalCorrect >= 150);
  // Starter gets 2 free wardrobe items (scarf + classic instrument), so >= 5 means 3 unlocked new items
  check('sticker_wardrobe_3', ownedWardrobeCount >= 5);

  return newlyEarned;
}
