import type { GameState, OwlHouse, StickerDef, WardrobeItemDef } from '../types/game';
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

export const WARDROBE_ITEMS: WardrobeItemDef[] = [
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

  // Cornets
  { id: 'cornet_classic', slot: 'instrument', nameNb: 'Klassisk messingkornett', descriptionNb: 'Skinnende gyllen korpskornett med 3 ventiler', cost: 0, emoji: '🎺' },
  { id: 'cornet_silver', slot: 'instrument', nameNb: 'Blank sølvkornett', descriptionNb: 'Sølvblank konsertkornett for 17. mai!', cost: 65, emoji: '🥈' },
  { id: 'cornet_starlight', slot: 'instrument', nameNb: 'Stjernelys-kornett', descriptionNb: 'Magisk krystallblå kornett som glitrer!', cost: 110, emoji: '💎' },
  { id: 'cornet_royal', slot: 'instrument', nameNb: 'Oldtidens gullkornett', descriptionNb: 'Legendarisk gullkornett med rubin-ventiler!', cost: 160, emoji: '👑' },
];

export const STICKERS: StickerDef[] = [
  { id: 'sticker_first_level', nameNb: 'Første uglepost!', descriptionNb: 'Fullfør ditt aller første nivå', emoji: '🦉' },
  { id: 'sticker_perfect', nameNb: 'Tre gullstjerner!', descriptionNb: 'Få 3 stjerner på et nivå', emoji: '🌟' },
  { id: 'sticker_world1', nameNb: 'Starttone-mester', descriptionNb: 'Fullfør hele Verden 1 (E, D, C)', emoji: '🎵' },
  { id: 'sticker_world2', nameNb: 'Fem venner på rad', descriptionNb: 'Fullfør Verden 2 (C–G)', emoji: '🕯️' },
  { id: 'sticker_world4', nameNb: 'Opp i høyden!', descriptionNb: 'Fullfør Astronomitårnet (C2–G2)', emoji: '🔭' },
  { id: 'sticker_world5', nameNb: 'Fortegn-trollmann', descriptionNb: 'Fullfør Den forbudte skogen (# og b)', emoji: '🌲' },
  { id: 'sticker_world6', nameNb: 'Kjellerdykker', descriptionNb: 'Mestre de dype kornett-tonene', emoji: '🦇' },
  { id: 'sticker_world8', nameNb: 'Nøkkelmester', descriptionNb: 'Mestre 2–3 fortegn og ♮', emoji: '🗝️' },
  { id: 'sticker_world10', nameNb: 'Solokornett-legende', descriptionNb: 'Fullfør alle 10 verdener!', emoji: '🏆' },
  { id: 'sticker_streak3', nameNb: '3 dagers flamme', descriptionNb: 'Øv 3 dager på rad', emoji: '🔥' },
  { id: 'sticker_notes50', nameNb: '50 riktige noter', descriptionNb: 'Svar riktig på 50 noter totalt', emoji: '✨' },
  { id: 'sticker_lightning15', nameNb: 'Lynrask kornett', descriptionNb: 'Klare minst 15 riktige i Lynrunden', emoji: '⚡' },
];

export function evaluateNewlyEarnedStickers(state: GameState): string[] {
  const owned = new Set(state.unlockedRewards.filter((r) => r.type === 'sticker').map((r) => r.id));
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

  check('sticker_first_level', completedLevels.length >= 1);
  check('sticker_perfect', completedLevels.some(([, p]) => p.stars >= 3));
  check('sticker_world1', isWorldDone(1));
  check('sticker_world2', isWorldDone(2));
  check('sticker_world4', isWorldDone(4));
  check('sticker_world5', isWorldDone(5));
  check('sticker_world6', isWorldDone(6));
  check('sticker_world8', isWorldDone(8));
  check('sticker_world10', isWorldDone(10));
  check('sticker_streak3', state.player.streakDays >= 3);
  check('sticker_notes50', totalCorrect >= 50);
  check('sticker_lightning15', state.player.lightningBestScore >= 15);

  return newlyEarned;
}
