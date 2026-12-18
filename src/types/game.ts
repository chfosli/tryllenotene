export type NotationSystem = 'international' | 'norwegian';
export type SoundTransposition = 'bb_cornet' | 'concert_c';
export type OwlHouse = 'crimson' | 'sapphire' | 'emerald' | 'amber';
export type Accidental = '' | '#' | 'b' | 'n'; // 'n' = natural (♮) shown explicitly

export type KeySignatureId = 'C' | 'G' | 'D' | 'A' | 'F' | 'Bb' | 'Eb';

export interface KeySignatureDef {
  id: KeySignatureId;
  nameNb: string;
  shortLabelNb: string;
  accidentalsCount: number; // positive = sharps, negative = flats
  sharps: ('F' | 'C' | 'G')[];
  flats: ('B' | 'E' | 'A')[];
  /** Staff steps where key signature symbols sit in treble clef */
  symbolSteps: number[];
  symbolType: '#' | 'b' | null;
  explanationNb: string;
}

export interface CornetFingeringDef {
  /** Which of the 3 cornet valves (1, 2, 3) are pressed down */
  valves: [boolean, boolean, boolean];
  /** Short readable label like "0 (Åpen)", "1 – 2", "1 – 3" */
  labelNb: string;
  /** Optional extra playing tip (e.g. "Bruk rask luft!" or "3. bøyle litt ut") */
  tipNb?: string;
}

export interface NoteDefinition {
  /** Canonical written pitch ID, e.g. 'C4', 'F#4', 'Bb4', 'D5' */
  id: string;
  /** Diatonic letter: C, D, E, F, G, A, B */
  letter: 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
  /** Accidental inherent to this note: '', '#', or 'b' */
  accidental: '' | '#' | 'b';
  /** Scientific octave of written note (C4 = Middle C) */
  octave: number;
  /** Diatonic position on treble staff where E4 (line 1) = 0 */
  staffStep: number;
  /** Written MIDI note number (C4 = 60). Bb cornet sounds 2 semitones lower. */
  writtenMidi: number;
  /** Gentle color used for beginner color-coding */
  color: string;
  /** Child-friendly Norwegian register label, e.g. "Midt-C", "Høy D", "Lav G" */
  registerLabelNb: string;
  /** Warm Norwegian mnemonic / rule for the learning parchment */
  mnemonicNb: string;
  /** Extra fun visual clue */
  positionHintNb: string;
  /** Optional enharmonic partner ID (e.g. F#4 <-> Gb4) */
  enharmonicId?: string;
  /** 3-valve Bb-cornet fingering */
  fingering: CornetFingeringDef;
}

export type LevelMode = 'identify' | 'place' | 'melody';

export interface MelodyNote {
  noteId: string;
  /** Show an explicit natural sign (♮) if cancelling key signature */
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
  /** Notes newly introduced in this level (triggers parchment lesson before first play) */
  newNoteIds: string[];
  /** Optional concept lessons (e.g. key signature or natural sign) */
  conceptSlides?: LessonSlide[];
  /** Pool of note IDs tested in this level */
  notePool: string[];
  /** Optional melody sequence when mode === 'melody' */
  melody?: MelodyNote[];
  /** Optional note IDs that may appear with explicit natural signs (♮) */
  naturalNoteIds?: string[];
  /** Number of questions in identify / place modes */
  questionCount: number;
  /** Coin reward for finishing */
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

export interface StickerDef {
  id: string;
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
