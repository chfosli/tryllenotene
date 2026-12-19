import type { InstrumentId, NoteDefinition } from '../types/game';

export interface InstrumentConfig {
  id: InstrumentId;
  nameNb: string;
  pluralNb: string;
  definiteNb: string;
  playerNounNb: string;
  shortKeyNb: string;
  mechanism: 'valves' | 'slide';
  /** Semitone shift from written treble-clef note to real sounding pitch */
  semitoneOffset: number;
  /** Short child-friendly description shown on the instrument picker */
  taglineNb: string;
  /** Description shown in Parent Corner transposition picker */
  transpositionHintNb: string;
  /** Label for the fingering box header */
  fingeringHeaderNb: string;
  /** Label for the "Hear note" button */
  hearButtonNb: string;
}

export const INSTRUMENTS: Record<InstrumentId, InstrumentConfig> = {
  cornet: {
    id: 'cornet',
    nameNb: 'Kornett',
    pluralNb: 'Kornetter',
    definiteNb: 'kornetten',
    playerNounNb: 'kornettister',
    shortKeyNb: 'Bb-kornett',
    mechanism: 'valves',
    semitoneOffset: -2,
    taglineNb: 'Lys og varm melodistemme i Bb (3 ventiler)',
    transpositionHintNb: 'Bb-kornett klinger én hel tone dypere enn skrevet.',
    fingeringHeaderNb: 'Kornett-grep',
    hearButtonNb: 'Hør kornett-tonen!',
  },
  althorn: {
    id: 'althorn',
    nameNb: 'Althorn',
    pluralNb: 'Althorn',
    definiteNb: 'althornet',
    playerNounNb: 'althornister',
    shortKeyNb: 'Eb-althorn',
    mechanism: 'valves',
    semitoneOffset: -9,
    taglineNb: 'Rund og varm mellomstemme i Eb (3 ventiler)',
    transpositionHintNb: 'Eb-althorn klinger en stor sekst dypere enn skrevet i G-nøkkel.',
    fingeringHeaderNb: 'Althorn-grep',
    hearButtonNb: 'Hør althorn-tonen!',
  },
  trombone: {
    id: 'trombone',
    nameNb: 'Trombone',
    pluralNb: 'Tromboner',
    definiteNb: 'trombonen',
    playerNounNb: 'trombonister',
    shortKeyNb: 'Bb-trombone',
    mechanism: 'slide',
    semitoneOffset: -14,
    taglineNb: 'Kul trekkbasun i Bb (7 trekkposisjoner)',
    transpositionHintNb: 'Bb-trombone i G-nøkkel klinger en oktav og én tone dypere enn skrevet.',
    fingeringHeaderNb: 'Trombone-posisjon',
    hearButtonNb: 'Hør trombone-tonen!',
  },
  baritone: {
    id: 'baritone',
    nameNb: 'Baryton',
    pluralNb: 'Barytoner',
    definiteNb: 'barytonen',
    playerNounNb: 'barytonister',
    shortKeyNb: 'Bb-baryton',
    mechanism: 'valves',
    semitoneOffset: -14,
    taglineNb: 'Fyldig og myk stemme i Bb (3 ventiler)',
    transpositionHintNb: 'Bb-baryton i G-nøkkel klinger en oktav og én tone dypere enn skrevet.',
    fingeringHeaderNb: 'Baryton-grep',
    hearButtonNb: 'Hør baryton-tonen!',
  },
  tuba: {
    id: 'tuba',
    nameNb: 'Tuba',
    pluralNb: 'Tubaer',
    definiteNb: 'tubaen',
    playerNounNb: 'tubaister',
    shortKeyNb: 'Eb-tuba',
    mechanism: 'valves',
    semitoneOffset: -21,
    taglineNb: 'Dyp og mektig basstone i Eb (3 ventiler)',
    transpositionHintNb: 'Eb-tuba i G-nøkkel klinger dypt og mektig (en oktav + sekst under skrevet).',
    fingeringHeaderNb: 'Tuba-grep',
    hearButtonNb: 'Hør tuba-tonen!',
  },
};

export const INSTRUMENT_LIST: InstrumentConfig[] = [
  INSTRUMENTS.cornet,
  INSTRUMENTS.althorn,
  INSTRUMENTS.trombone,
  INSTRUMENTS.baritone,
  INSTRUMENTS.tuba,
];

export function getInstrumentConfig(id: InstrumentId | undefined): InstrumentConfig {
  return INSTRUMENTS[id ?? 'cornet'] ?? INSTRUMENTS.cornet;
}

/** Build an authentic instrument-specific fingering sentence for any note */
export function getFingeringSentenceNb(note: NoteDefinition, instrumentId: InstrumentId): string {
  const inst = getInstrumentConfig(instrumentId);
  if (inst.mechanism === 'slide') {
    const pos = note.fingering.slidePosition;
    if (pos === 1) {
      return `På ${inst.definiteNb} er trekken helt inne i posisjon 1!`;
    }
    if (pos === 7) {
      return `På ${inst.definiteNb} drar du trekken helt ut til posisjon 7!`;
    }
    return `På ${inst.definiteNb} drar du trekken til posisjon ${pos}!`;
  }

  const [v1, v2, v3] = note.fingering.valves;
  const pressed = [v1 ? '1' : null, v2 ? '2' : null, v3 ? '3' : null].filter(Boolean);
  if (pressed.length === 0) {
    return `På ${inst.definiteNb} er den helt åpen (0 ventiler)!`;
  }
  if (pressed.length === 1) {
    return `På ${inst.definiteNb} trykker du bare ned ventil ${pressed[0]}!`;
  }
  if (pressed.length === 3) {
    return `På ${inst.definiteNb} trykker du ned alle tre ventilene (1–2–3)!`;
  }
  return `På ${inst.definiteNb} spilles den med ventil ${pressed[0]} og ${pressed[1]}!`;
}

/** Short label for the fingering badge */
export function getFingeringBadgeNb(note: NoteDefinition, instrumentId: InstrumentId): string {
  const inst = getInstrumentConfig(instrumentId);
  if (inst.mechanism === 'slide') {
    const pos = note.fingering.slidePosition;
    return pos === 1 ? 'Posisjon 1 (Inne)' : `Posisjon ${pos}`;
  }
  return note.fingering.labelNb;
}

/** Combine a note's visual staff mnemonic with its authentic instrument fingering sentence */
export function getFullNoteMnemonicNb(note: NoteDefinition, instrumentId: InstrumentId): string {
  return `${note.mnemonicNb} ${getFingeringSentenceNb(note, instrumentId)}`;
}
