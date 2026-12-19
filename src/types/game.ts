export type InstrumentId = 'cornet' | 'althorn' | 'trombone' | 'baritone' | 'tuba';
export type NotationSystem = 'international' | 'norwegian';
export type SoundTransposition = 'instrument_native' | 'bb_cornet' | 'concert_c';
export type OwlHouse = 'crimson' | 'sapphire' | 'emerald' | 'amber';
export type Accidental = '' | '#' | 'b' | 'n';

export type KeySignatureId = 'C' | 'G' | 'D' | 'A' | 'F' | 'Bb' | 'Eb';

export interface KeySignatureDef {
  id: KeySignatureId;
  nameNb: string;
  shortLabelNb: string;
  accidentalsCount: number;
  sharps: ('F' | 'C' | 'G')[];
  flats: ('B' | 'E' | 'A')[];
  symbolSteps: number[];
  symbolType: '#' | 'b' | null;
  explanationNb: string;
}

export interface BrassFingeringDef {
  /** Which of the 3 valves (1, 2, 3) are pressed down (for cornet, althorn, baritone, tuba) */
  valves: [boolean, boolean, boolean];
  /** Short readable valve label like "0 (Åpen!)", "1 – 2", "1 – 3" */
  labelNb: string;
  /** Bb-trombone slide position (1 = all the way in, 7 = all the way out) */
  slidePosition: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /** Optional extra playing tip */
  tipNb?: string;
}

export interface NoteDefinition {
  id: string;
  letter: 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
  accidental: '' | '#' | 'b';
  octave: number;
  staffStep: number;
  writtenMidi: number;
  color: string;
  registerLabelNb: string;
  /** Visual/position mnemonic (instrument-neutral; instrument fingering sentence is appended dynamically) */
  mnemonicNb: string;
  positionHintNb: string;
  enharmonicId?: string;
  fingering: BrassFingeringDef;
}

export type LevelMode = 'identify' | 'place' | 'melody';

export interface MelodyNote {
  noteId: string;
  showNatural?: boolean;
  durationBeats?: number;
}

export interface LessonSlide {
  kind: 'note' | 'concept';
  noteId?: string;
  titleNb: string;
  bodyNb: string;
  tipNb?: string;
  keySignature?: KeySignatureId;
  exampleNoteIds?: string[];
  showNaturalDemo?: boolean;
}

export interface LevelDef {
  id: string;
  worldId: number;
  orderInWorld: number;
  titleNb: string;
  subtitleNb: string;
  mode: LevelMode;
  keySignature: KeySignatureId;
  newNoteIds: string[];
  conceptSlides?: LessonSlide[];
  notePool: string[];
  melody?: MelodyNote[];
  naturalNoteIds?: string[];
  questionCount: number;
  coinReward: number;
}

export interface WorldDef {
  id: number;
  titleNb: string;
  locationNb: string;
  descriptionNb: string;
  accentFrom: string;
  accentTo: string;
  badgeEmoji: string;
  levels: LevelDef[];
}

export interface EquippedItems {
  hat: string | null;
  scarf: string | null;
  accessory: string | null;
  instrument: string | null;
}

export interface PlayerProfile {
  id: string;
  displayName: string;
  sessionToken: string;
  instrument: InstrumentId;
  notationSystem: NotationSystem;
  soundTransposition: SoundTransposition;
  showFingering: boolean;
  showNoteColors: boolean;
  owlHouse: OwlHouse;
  equippedItems: EquippedItems;
  coins: number;
  streakDays: number;
  streakShields: number;
  lastPracticeDate: string | null;
  lightningBestScore: number;
  trickyRoundsCompleted: number;
  trickyPerfectCount: number;
  customRoundsCompleted: number;
  lightningRoundsCompleted: number;
  parentUnlockedWorld: number;
}

export interface LevelProgressEntry {
  stars: number;
  bestAccuracy: number;
  attempts: number;
  lessonSeen: boolean;
  completedAt: string | null;
}

export interface NoteStatEntry {
  correct: number;
  wrong: number;
  lastSeenAt: string;
}

export interface UnlockedReward {
  id: string;
  type: 'wardrobe' | 'sticker';
  unlockedAt: string;
}

export interface GameState {
  player: PlayerProfile;
  levelProgress: Record<string, LevelProgressEntry>;
  noteStats: Record<string, NoteStatEntry>;
  unlockedRewards: UnlockedReward[];
}

export interface WardrobeItemDef {
  id: string;
  slot: 'hat' | 'scarf' | 'accessory' | 'instrument';
  nameNb: string;
  descriptionNb: string;
  cost: number;
  emoji: string;
}

export type StickerCategory = 'campaign' | 'tricky' | 'lightning' | 'custom' | 'milestone';

export interface StickerDef {
  id: string;
  category: StickerCategory;
  nameNb: string;
  descriptionNb: string;
  emoji: string;
}

export interface CustomPracticeConfig {
  registerIds: ('low' | 'mid' | 'high' | 'top')[];
  keySignature: KeySignatureId;
  includeAccidentals: boolean;
  mode: 'identify' | 'place';
  questionCount: number;
}
