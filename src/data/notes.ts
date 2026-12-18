import type { KeySignatureDef, KeySignatureId, NotationSystem, NoteDefinition } from '../types/game';

export const KEY_SIGNATURES: Record<KeySignatureId, KeySignatureDef> = {
  C: {
    id: 'C',
    nameNb: 'Ingen faste fortegn (C-dur)',
    shortLabelNb: 'Ingen fortegn',
    accidentalsCount: 0,
    sharps: [],
    flats: [],
    symbolSteps: [],
    symbolType: null,
    explanationNb: 'Ingen kryss eller b ved G-nøkkelen – alle stamtonene spilles helt vanlig!',
  },
  G: {
    id: 'G',
    nameNb: '1 kryss – F# (G-dur / E-moll)',
    shortLabelNb: '1 kryss (F#)',
    accidentalsCount: 1,
    sharps: ['F'],
    flats: [],
    symbolSteps: [8],
    symbolType: '#',
    explanationNb: 'Én # helt til venstre på F-linja! Det er en trylleformel som gjør ALLE F-er i sangen til F# – akkurat som i «Mitt hjerte alltid vanker»!',
  },
  D: {
    id: 'D',
    nameNb: '2 kryss – F#, C# (D-dur)',
    shortLabelNb: '2 kryss (F#, C#)',
    accidentalsCount: 2,
    sharps: ['F', 'C'],
    flats: [],
    symbolSteps: [8, 5],
    symbolType: '#',
    explanationNb: 'To kryss ved G-nøkkelen! Både alle F-er (F#) og alle C-er (C#) løftes et halvt trinn opp gjennom hele stykket.',
  },
  A: {
    id: 'A',
    nameNb: '3 kryss – F#, C#, G# (A-dur)',
    shortLabelNb: '3 kryss (F#, C#, G#)',
    accidentalsCount: 3,
    sharps: ['F', 'C', 'G'],
    flats: [],
    symbolSteps: [8, 5, 9],
    symbolType: '#',
    explanationNb: 'Tre kryss ved G-nøkkelen! Alle F, C og G blir til F#, C# og G#.',
  },
  F: {
    id: 'F',
    nameNb: '1 b – Bb (F-dur)',
    shortLabelNb: '1 b (Bb)',
    accidentalsCount: -1,
    sharps: [],
    flats: ['B'],
    symbolSteps: [4],
    symbolType: 'b',
    explanationNb: 'Én b helt til venstre på midterste linje! Det gjør ALLE B-er i hele sangen til Bb – akkurat som i «Musevisa»!',
  },
  Bb: {
    id: 'Bb',
    nameNb: '2 b-er – Bb, Eb (Bb-dur)',
    shortLabelNb: '2 b-er (Bb, Eb)',
    accidentalsCount: -2,
    sharps: [],
    flats: ['B', 'E'],
    symbolSteps: [4, 7],
    symbolType: 'b',
    explanationNb: 'To b-er ved G-nøkkelen! Både alle B-er og alle E-er senkes et halvt trinn til Bb og Eb.',
  },
  Eb: {
    id: 'Eb',
    nameNb: '3 b-er – Bb, Eb, Ab (Eb-dur)',
    shortLabelNb: '3 b-er (Bb, Eb, Ab)',
    accidentalsCount: -3,
    sharps: [],
    flats: ['B', 'E', 'A'],
    symbolSteps: [4, 7, 3],
    symbolType: 'b',
    explanationNb: 'Tre b-er ved G-nøkkelen! B, E og A forvandles til Bb, Eb og Ab i hele sangen.',
  },
};

const NOTE_COLORS: Record<string, string> = {
  C: '#ef4444', // Ruby red
  D: '#f97316', // Warm amber/orange
  E: '#eab308', // Golden yellow
  F: '#22c55e', // Emerald green
  G: '#06b6d4', // Sky/teal
  A: '#6366f1', // Indigo
  B: '#d946ef', // Magical magenta
};

const rawNotes: NoteDefinition[] = [
  // ============ LOW CORNET REGISTER: F#3 - B3 (World 6) ============
  {
    id: 'F#3',
    letter: 'F',
    accidental: '#',
    octave: 3,
    staffStep: -6,
    writtenMidi: 54,
    color: NOTE_COLORS.F,
    registerLabelNb: 'Dypeste F#',
    positionHintNb: 'På den 3. hjelpelinjen under, med kryss',
    mnemonicNb: 'Lav F# er den aller dypeste vanlige tonen på kornetten! Du trykker ned alle tre ventilene (1–2–3).',
    enharmonicId: 'Gb3',
    fingering: { valves: [true, true, true], labelNb: '1 – 2 – 3', tipNb: 'Alle tre ventiler!' },
  },
  {
    id: 'Gb3',
    letter: 'G',
    accidental: 'b',
    octave: 3,
    staffStep: -5,
    writtenMidi: 54,
    color: NOTE_COLORS.G,
    registerLabelNb: 'Dypeste Gb',
    positionHintNb: 'Under 2. hjelpelinje, med b',
    mnemonicNb: 'Lav Gb er tvillingtonen til lav F# – begge bruker alle tre ventilene (1–2–3)!',
    enharmonicId: 'F#3',
    fingering: { valves: [true, true, true], labelNb: '1 – 2 – 3', tipNb: 'Tvillingtone til lav F#' },
  },
  {
    id: 'G3',
    letter: 'G',
    accidental: '',
    octave: 3,
    staffStep: -5,
    writtenMidi: 55,
    color: NOTE_COLORS.G,
    registerLabelNb: 'Lav G',
    positionHintNb: 'Rett under 2 hjelpelinjer nederst',
    mnemonicNb: 'Lav G henger rett under to hjelpelinjer i kjelleren! På kornetten bruker den ventil 1 og 3.',
    fingering: { valves: [true, false, true], labelNb: '1 – 3', tipNb: 'Varm, rolig luft!' },
  },
  {
    id: 'G#3',
    letter: 'G',
    accidental: '#',
    octave: 3,
    staffStep: -5,
    writtenMidi: 56,
    color: NOTE_COLORS.G,
    registerLabelNb: 'Lav G#',
    positionHintNb: 'Under 2. hjelpelinje, med kryss',
    mnemonicNb: 'Lav G# er en halv tone lysere enn lav G og spilles med ventil 2 og 3.',
    enharmonicId: 'Ab3',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },
  {
    id: 'Ab3',
    letter: 'A',
    accidental: 'b',
    octave: 3,
    staffStep: -4,
    writtenMidi: 56,
    color: NOTE_COLORS.A,
    registerLabelNb: 'Lav Ab',
    positionHintNb: 'På 2. hjelpelinje under, med b',
    mnemonicNb: 'Lav Ab bor på 2. hjelpelinje med en b – og har samme grep (2–3) som lav G#!',
    enharmonicId: 'G#3',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },
  {
    id: 'A3',
    letter: 'A',
    accidental: '',
    octave: 3,
    staffStep: -4,
    writtenMidi: 57,
    color: NOTE_COLORS.A,
    registerLabelNb: 'Lav A',
    positionHintNb: 'På den 2. hjelpelinjen under',
    mnemonicNb: 'Lav A har to små hjelpelinjer under systemet – på kornetten spilles den med ventil 1 og 2!',
    fingering: { valves: [true, true, false], labelNb: '1 – 2' },
  },
  {
    id: 'Bb3',
    letter: 'B',
    accidental: 'b',
    octave: 3,
    staffStep: -3,
    writtenMidi: 58,
    color: NOTE_COLORS.B,
    registerLabelNb: 'Lav Bb',
    positionHintNb: 'Henger rett under C-linja, med b',
    mnemonicNb: 'Lav Bb henger rett under midt-C sin hjelpelinje med en b. Superlett grep: bare ventil 1!',
    fingering: { valves: [true, false, false], labelNb: '1' },
  },
  {
    id: 'B3',
    letter: 'B',
    accidental: '',
    octave: 3,
    staffStep: -3,
    writtenMidi: 59,
    color: NOTE_COLORS.B,
    registerLabelNb: 'Lav B',
    positionHintNb: 'Henger rett under C-linja',
    mnemonicNb: 'Lav B henger som en flaggermus rett under den første hjelpelinjen (midt-C)! Bare midterste ventil (2)!',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },

  // ============ FUNDAMENTALS: C4 - B4 (Worlds 1, 2, 3, 5) ============
  {
    id: 'C4',
    letter: 'C',
    accidental: '',
    octave: 4,
    staffStep: -2,
    writtenMidi: 60,
    color: NOTE_COLORS.C,
    registerLabelNb: 'Midt-C',
    positionHintNb: 'På sin egen lille strek (hjelpelinje) under linjene',
    mnemonicNb: 'C flyr på sitt eget lille kosteskaft rett under notelinjene! På kornetten er den helt åpen (0 ventiler)!',
    fingering: { valves: [false, false, false], labelNb: '0 (Åpen!)', tipNb: 'Ingen ventiler nede' },
  },
  {
    id: 'C#4',
    letter: 'C',
    accidental: '#',
    octave: 4,
    staffStep: -2,
    writtenMidi: 61,
    color: NOTE_COLORS.C,
    registerLabelNb: 'C#',
    positionHintNb: 'På C-streken under linjene, med kryss',
    mnemonicNb: 'C# er C løftet et halvt trinn med kryss (#). På kornetten trykker du ned alle tre ventilene (1–2–3)!',
    enharmonicId: 'Db4',
    fingering: { valves: [true, true, true], labelNb: '1 – 2 – 3', tipNb: 'Skyv 3. bøyle litt ut' },
  },
  {
    id: 'Db4',
    letter: 'D',
    accidental: 'b',
    octave: 4,
    staffStep: -1,
    writtenMidi: 61,
    color: NOTE_COLORS.D,
    registerLabelNb: 'Db',
    positionHintNb: 'Rett under 1. linje, med b',
    mnemonicNb: 'Db er tvillingtonen til C# – nøyaktig samme klang og samme ventilgrep (1–2–3)!',
    enharmonicId: 'C#4',
    fingering: { valves: [true, true, true], labelNb: '1 – 2 – 3', tipNb: 'Samme grep som C#' },
  },
  {
    id: 'D4',
    letter: 'D',
    accidental: '',
    octave: 4,
    staffStep: -1,
    writtenMidi: 62,
    color: NOTE_COLORS.D,
    registerLabelNb: 'D',
    positionHintNb: 'Henger rett under den nederste linja',
    mnemonicNb: 'D henger som en liten magisk dråpe rett under den første notelinja! Spilles med ventil 1 og 3.',
    fingering: { valves: [true, false, true], labelNb: '1 – 3' },
  },
  {
    id: 'D#4',
    letter: 'D',
    accidental: '#',
    octave: 4,
    staffStep: -1,
    writtenMidi: 63,
    color: NOTE_COLORS.D,
    registerLabelNb: 'D#',
    positionHintNb: 'Rett under 1. linje, med kryss',
    mnemonicNb: 'D# er D løftet et halvt trinn opp med kryss (#) – akkurat den du spiller i «Mitt hjerte alltid vanker»! Ventil 2 og 3.',
    enharmonicId: 'Eb4',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },
  {
    id: 'Eb4',
    letter: 'E',
    accidental: 'b',
    octave: 4,
    staffStep: 0,
    writtenMidi: 63,
    color: NOTE_COLORS.E,
    registerLabelNb: 'Eb',
    positionHintNb: 'På 1. linje med b foran',
    mnemonicNb: 'Eb sitter på 1. linje med en b som senker E et halvt trinn. Tvillingtonen til D# – begge bruker ventil 2 og 3!',
    enharmonicId: 'D#4',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },
  {
    id: 'E4',
    letter: 'E',
    accidental: '',
    octave: 4,
    staffStep: 0,
    writtenMidi: 64,
    color: NOTE_COLORS.E,
    registerLabelNb: 'E',
    positionHintNb: 'På den 1. linja (nederst)',
    mnemonicNb: 'E sitter trygt helt nederst på den aller første linja! På kornetten spilles den med ventil 1 og 2.',
    fingering: { valves: [true, true, false], labelNb: '1 – 2' },
  },
  {
    id: 'F4',
    letter: 'F',
    accidental: '',
    octave: 4,
    staffStep: 1,
    writtenMidi: 65,
    color: NOTE_COLORS.F,
    registerLabelNb: 'F',
    positionHintNb: 'I det 1. mellomrommet (mellom linje 1 og 2)',
    mnemonicNb: 'F gjemmer seg i det Første mellomrommet – mellom linje 1 og 2! På kornetten er det bare ventil 1!',
    fingering: { valves: [true, false, false], labelNb: '1' },
  },
  {
    id: 'F#4',
    letter: 'F',
    accidental: '#',
    octave: 4,
    staffStep: 1,
    writtenMidi: 66,
    color: NOTE_COLORS.F,
    registerLabelNb: 'F#',
    positionHintNb: 'I 1. mellomrom, med kryss (eller 1 kryss i nøkkelen)',
    mnemonicNb: 'F# er en halv tone lysere enn F – superlett grep på kornett: bare midterste ventil (2)!',
    enharmonicId: 'Gb4',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },
  {
    id: 'Gb4',
    letter: 'G',
    accidental: 'b',
    octave: 4,
    staffStep: 2,
    writtenMidi: 66,
    color: NOTE_COLORS.G,
    registerLabelNb: 'Gb',
    positionHintNb: 'På G-linja (linje 2), med b',
    mnemonicNb: 'Gb er G senket et halvt trinn – tvillingtonen til F#, så begge bruker bare ventil 2!',
    enharmonicId: 'F#4',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },
  {
    id: 'G4',
    letter: 'G',
    accidental: '',
    octave: 4,
    staffStep: 2,
    writtenMidi: 67,
    color: NOTE_COLORS.G,
    registerLabelNb: 'G',
    positionHintNb: 'På 2. linje – der G-nøkkelen krøller seg!',
    mnemonicNb: 'G bor på linje 2 – akkurat der G-nøkkelen lager sin store krøll! Helt åpen tone (0 ventiler) på kornetten.',
    fingering: { valves: [false, false, false], labelNb: '0 (Åpen!)', tipNb: 'Ingen ventiler nede' },
  },
  {
    id: 'G#4',
    letter: 'G',
    accidental: '#',
    octave: 4,
    staffStep: 2,
    writtenMidi: 68,
    color: NOTE_COLORS.G,
    registerLabelNb: 'G#',
    positionHintNb: 'På 2. linje, med kryss',
    mnemonicNb: 'G# er G med kryss – spilles med ventil 2 og 3!',
    enharmonicId: 'Ab4',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },
  {
    id: 'Ab4',
    letter: 'A',
    accidental: 'b',
    octave: 4,
    staffStep: 3,
    writtenMidi: 68,
    color: NOTE_COLORS.A,
    registerLabelNb: 'Ab',
    positionHintNb: 'I 2. mellomrom, med b',
    mnemonicNb: 'Ab er A senket et halvt trinn med b. Tvillingtonen til G# – begge bruker ventil 2 og 3!',
    enharmonicId: 'G#4',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },
  {
    id: 'A4',
    letter: 'A',
    accidental: '',
    octave: 4,
    staffStep: 3,
    writtenMidi: 69,
    color: NOTE_COLORS.A,
    registerLabelNb: 'A',
    positionHintNb: 'I det 2. mellomrommet (rett over G)',
    mnemonicNb: 'A bor i andre mellomrom, rett oppå G-linja! På kornetten spilles A med ventil 1 og 2.',
    fingering: { valves: [true, true, false], labelNb: '1 – 2' },
  },
  {
    id: 'Bb4',
    letter: 'B',
    accidental: 'b',
    octave: 4,
    staffStep: 4,
    writtenMidi: 70,
    color: NOTE_COLORS.B,
    registerLabelNb: 'Bb',
    positionHintNb: 'På midterste linje (linje 3), med b',
    mnemonicNb: 'Bb bor midt på den 3. linja med en b – en supervanlig korpstone (som i «Musevisa»)! Bare ventil 1!',
    enharmonicId: 'A#4',
    fingering: { valves: [true, false, false], labelNb: '1' },
  },
  {
    id: 'B4',
    letter: 'B',
    accidental: '',
    octave: 4,
    staffStep: 4,
    writtenMidi: 71,
    color: NOTE_COLORS.B,
    registerLabelNb: 'B (midt på linja)',
    positionHintNb: 'Midt i systemet – på linje 3',
    mnemonicNb: 'B balanserer akkurat på den midterste linja (linje 3)! På kornetten er det bare midterste ventil (2)!',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },

  // ============ UPPER MIDDLE REGISTER: C5 - G5 (Worlds 4, 5, 8) ============
  {
    id: 'C5',
    letter: 'C',
    accidental: '',
    octave: 5,
    staffStep: 5,
    writtenMidi: 72,
    color: NOTE_COLORS.C,
    registerLabelNb: 'Høy C',
    positionHintNb: 'I 3. mellomrom (rett over midtlinja)',
    mnemonicNb: 'Høy C bor i det 3. mellomrommet – rett over midterste linje! Helt åpen (0 ventiler), bare med litt raskere luft!',
    fingering: { valves: [false, false, false], labelNb: '0 (Åpen!)', tipNb: 'Rask og stødig luftstrøm' },
  },
  {
    id: 'C#5',
    letter: 'C',
    accidental: '#',
    octave: 5,
    staffStep: 5,
    writtenMidi: 73,
    color: NOTE_COLORS.C,
    registerLabelNb: 'Høy C#',
    positionHintNb: 'I 3. mellomrom, med kryss',
    mnemonicNb: 'Høy C# er høy C løftet et halvt trinn med kryss (#) – akkurat som i «Mitt hjerte alltid vanker»! Ventil 1 og 2.',
    enharmonicId: 'Db5',
    fingering: { valves: [true, true, false], labelNb: '1 – 2' },
  },
  {
    id: 'Db5',
    letter: 'D',
    accidental: 'b',
    octave: 5,
    staffStep: 6,
    writtenMidi: 73,
    color: NOTE_COLORS.D,
    registerLabelNb: 'Høy Db',
    positionHintNb: 'På 4. linje, med b',
    mnemonicNb: 'Høy Db er tvillingtonen til høy C# – begge bruker ventil 1 og 2!',
    enharmonicId: 'C#5',
    fingering: { valves: [true, true, false], labelNb: '1 – 2' },
  },
  {
    id: 'D5',
    letter: 'D',
    accidental: '',
    octave: 5,
    staffStep: 6,
    writtenMidi: 74,
    color: NOTE_COLORS.D,
    registerLabelNb: 'Høy D',
    positionHintNb: 'På 4. linje (nest øverste linje)',
    mnemonicNb: 'Høy D står stolt på den 4. linja! Du spiller den både i «Musevisa» og «Mitt hjerte alltid vanker» – bare ventil 1!',
    fingering: { valves: [true, false, false], labelNb: '1' },
  },
  {
    id: 'D#5',
    letter: 'D',
    accidental: '#',
    octave: 5,
    staffStep: 6,
    writtenMidi: 75,
    color: NOTE_COLORS.D,
    registerLabelNb: 'Høy D#',
    positionHintNb: 'På 4. linje, med kryss',
    mnemonicNb: 'Høy D# er høy D med kryss – samme grep (ventil 2) og klang som høy Eb!',
    enharmonicId: 'Eb5',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },
  {
    id: 'Eb5',
    letter: 'E',
    accidental: 'b',
    octave: 5,
    staffStep: 7,
    writtenMidi: 75,
    color: NOTE_COLORS.E,
    registerLabelNb: 'Høy Eb',
    positionHintNb: 'I øverste mellomrom (4. mellomrom), med b',
    mnemonicNb: 'Høy Eb bor i det øverste mellomrommet med en b – viktig i Bb-dur og Eb-dur! Bare ventil 2!',
    enharmonicId: 'D#5',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },
  {
    id: 'E5',
    letter: 'E',
    accidental: '',
    octave: 5,
    staffStep: 7,
    writtenMidi: 76,
    color: NOTE_COLORS.E,
    registerLabelNb: 'Høy E',
    positionHintNb: 'I det øverste mellomrommet (4. mellomrom)',
    mnemonicNb: 'Høy E sitter i det aller øverste mellomrommet – helt åpen tone (0 ventiler) på kornetten!',
    fingering: { valves: [false, false, false], labelNb: '0 (Åpen!)', tipNb: 'Lys og åpen naturtone!' },
  },
  {
    id: 'F5',
    letter: 'F',
    accidental: '',
    octave: 5,
    staffStep: 8,
    writtenMidi: 77,
    color: NOTE_COLORS.F,
    registerLabelNb: 'Høy F',
    positionHintNb: 'Helt øverst på den 5. linja',
    mnemonicNb: 'Høy F står helt på toppen av den 5. og øverste linja! Bare ventil 1!',
    fingering: { valves: [true, false, false], labelNb: '1' },
  },
  {
    id: 'F#5',
    letter: 'F',
    accidental: '#',
    octave: 5,
    staffStep: 8,
    writtenMidi: 78,
    color: NOTE_COLORS.F,
    registerLabelNb: 'Høy F#',
    positionHintNb: 'På øverste linje, med kryss',
    mnemonicNb: 'Høy F# bor på øverste linje med kryss – akkurat der krysset i G-dur står! Bare ventil 2!',
    enharmonicId: 'Gb5',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },
  {
    id: 'Gb5',
    letter: 'G',
    accidental: 'b',
    octave: 5,
    staffStep: 9,
    writtenMidi: 78,
    color: NOTE_COLORS.G,
    registerLabelNb: 'Høy Gb',
    positionHintNb: 'Rett oppå topplinja, med b',
    mnemonicNb: 'Høy Gb er tvillingtonen til høy F# – begge bruker bare ventil 2!',
    enharmonicId: 'F#5',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },
  {
    id: 'G5',
    letter: 'G',
    accidental: '',
    octave: 5,
    staffStep: 9,
    writtenMidi: 79,
    color: NOTE_COLORS.G,
    registerLabelNb: 'Høy G',
    positionHintNb: 'Hviler rett oppå den øverste linja',
    mnemonicNb: 'Høy G sitter som en ugle helt oppå taket av den øverste notelinja! Nok en åpen naturtone (0 ventiler)!',
    fingering: { valves: [false, false, false], labelNb: '0 (Åpen!)', tipNb: 'Støtt godt med magen!' },
  },
  {
    id: 'G#5',
    letter: 'G',
    accidental: '#',
    octave: 5,
    staffStep: 9,
    writtenMidi: 80,
    color: NOTE_COLORS.G,
    registerLabelNb: 'Høy G#',
    positionHintNb: 'Oppå topplinja, med kryss',
    mnemonicNb: 'Høy G# er høy G med kryss – spilles med ventil 2 og 3!',
    enharmonicId: 'Ab5',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },
  {
    id: 'Ab5',
    letter: 'A',
    accidental: 'b',
    octave: 5,
    staffStep: 10,
    writtenMidi: 80,
    color: NOTE_COLORS.A,
    registerLabelNb: 'Høy Ab',
    positionHintNb: 'På 1. hjelpelinje over, med b',
    mnemonicNb: 'Høy Ab sitter på første hjelpelinje over notelinjene med b – tvillingtonen til høy G# (ventil 2–3)!',
    enharmonicId: 'G#5',
    fingering: { valves: [false, true, true], labelNb: '2 – 3' },
  },

  // ============ HIGH CORNET REGISTER: A5 - C6 (World 7) ============
  {
    id: 'A5',
    letter: 'A',
    accidental: '',
    octave: 5,
    staffStep: 10,
    writtenMidi: 81,
    color: NOTE_COLORS.A,
    registerLabelNb: 'Stjerne-A',
    positionHintNb: 'På den 1. hjelpelinjen over systemet',
    mnemonicNb: 'Høy A flyr på den første hjelpelinjen over notelinjene! På kornett spilles den med ventil 1 og 2.',
    fingering: { valves: [true, true, false], labelNb: '1 – 2' },
  },
  {
    id: 'Bb5',
    letter: 'B',
    accidental: 'b',
    octave: 5,
    staffStep: 11,
    writtenMidi: 82,
    color: NOTE_COLORS.B,
    registerLabelNb: 'Stjerne-Bb',
    positionHintNb: 'Hviler oppå 1. hjelpelinje over, med b',
    mnemonicNb: 'Høy Bb sitter oppå den første hjelpelinjen med en b foran – bare ventil 1!',
    fingering: { valves: [true, false, false], labelNb: '1' },
  },
  {
    id: 'B5',
    letter: 'B',
    accidental: '',
    octave: 5,
    staffStep: 11,
    writtenMidi: 83,
    color: NOTE_COLORS.B,
    registerLabelNb: 'Stjerne-B',
    positionHintNb: 'Hviler rett oppå 1. hjelpelinje over',
    mnemonicNb: 'Høy B balanserer oppå den første hjelpelinjen over notelinjene – bare midterste ventil (2)!',
    fingering: { valves: [false, true, false], labelNb: '2' },
  },
  {
    id: 'C6',
    letter: 'C',
    accidental: '',
    octave: 6,
    staffStep: 12,
    writtenMidi: 84,
    color: NOTE_COLORS.C,
    registerLabelNb: 'Topp-C',
    positionHintNb: 'På den 2. hjelpelinjen over systemet',
    mnemonicNb: 'Topp-C står høyt oppe på to hjelpelinjer! Den strålende åpne topp-naturtonen på kornett (0 ventiler)!',
    fingering: { valves: [false, false, false], labelNb: '0 (Åpen!)', tipNb: 'Strålende 1.-kornett-tone!' },
  },

  // ============ SOLO / HOVEDKORPS TOP REGISTER: C#6 - D6 (World 9) ============
  {
    id: 'C#6',
    letter: 'C',
    accidental: '#',
    octave: 6,
    staffStep: 12,
    writtenMidi: 85,
    color: NOTE_COLORS.C,
    registerLabelNb: 'Solist-C#',
    positionHintNb: 'På 2. hjelpelinje over, med kryss',
    mnemonicNb: 'Solist-C# er en skikkelig hovedkorps-tone på to hjelpelinjer med kryss! Spilles med ventil 1 og 2.',
    enharmonicId: 'Db6',
    fingering: { valves: [true, true, false], labelNb: '1 – 2', tipNb: 'Ekte solist-register!' },
  },
  {
    id: 'D6',
    letter: 'D',
    accidental: '',
    octave: 6,
    staffStep: 13,
    writtenMidi: 86,
    color: NOTE_COLORS.D,
    registerLabelNb: 'Solist-D',
    positionHintNb: 'Hviler rett oppå 2. hjelpelinje over',
    mnemonicNb: 'Solist-D sitter oppå to hjelpelinjer – nå leser du noter som en ekte solokornettist i hovedkorpset! Bare ventil 1!',
    fingering: { valves: [true, false, false], labelNb: '1', tipNb: 'Ekte solokornett-høyde!' },
  },
];

export const NOTES_BY_ID: Record<string, NoteDefinition> = Object.fromEntries(
  rawNotes.map((n) => [n.id, n]),
);

export const ALL_NOTES: NoteDefinition[] = rawNotes;

export function getNoteById(id: string): NoteDefinition {
  const found = NOTES_BY_ID[id];
  if (!found) {
    // Graceful fallback if an old cached stat references a removed note
    return NOTES_BY_ID.C4;
  }
  return found;
}

/**
 * Format a pitch class (letter + accidental) for display according to user's chosen notation system.
 * International: B = "B", Bb = "B♭"
 * Norwegian:     B = "H", Bb = "B"
 */
export function formatPitchClass(
  letter: NoteDefinition['letter'],
  accidental: '' | '#' | 'b',
  notation: NotationSystem,
): string {
  if (notation === 'norwegian') {
    if (letter === 'B' && accidental === '') return 'H';
    if (letter === 'B' && accidental === 'b') return 'B';
  }
  const accGlyph = accidental === '#' ? '♯' : accidental === 'b' ? '♭' : '';
  return `${letter}${accGlyph}`;
}

export function formatNoteName(note: NoteDefinition, notation: NotationSystem): string {
  return formatPitchClass(note.letter, note.accidental, notation);
}

/** Canonical pitch class token like "F#", "Bb", "C" used for answer comparison */
export function getPitchClassKey(letter: NoteDefinition['letter'], accidental: '' | '#' | 'b'): string {
  return `${letter}${accidental}`;
}

/**
 * Given a note and a key signature, determine which accidental glyph (if any) must be drawn
 * right beside the notehead on the staff.
 */
export function getDisplayedAccidental(
  note: NoteDefinition,
  keySigId: KeySignatureId,
  forceNatural = false,
): '' | '#' | 'b' | 'n' {
  const keySig = KEY_SIGNATURES[keySigId];
  const keyIsSharp = keySig.sharps.includes(note.letter as 'F' | 'C' | 'G');
  const keyIsFlat = keySig.flats.includes(note.letter as 'B' | 'E' | 'A');

  if (note.accidental === '#') {
    return keyIsSharp ? '' : '#';
  }
  if (note.accidental === 'b') {
    return keyIsFlat ? '' : 'b';
  }
  if (keyIsSharp || keyIsFlat || forceNatural) {
    return 'n';
  }
  return '';
}

const LETTERS_CYCLE: NoteDefinition['letter'][] = ['E', 'F', 'G', 'A', 'B', 'C', 'D'];

export function staffStepToLetterAndOctave(staffStep: number): {
  letter: NoteDefinition['letter'];
  octave: number;
} {
  const diatonicIndex = 30 + staffStep;
  const octave = Math.floor(diatonicIndex / 7);
  const cBasedIdx = ((diatonicIndex % 7) + 7) % 7;
  const letter = (['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const)[cBasedIdx];
  return { letter, octave };
}

export function getDiatonicNoteForStaffStep(
  staffStep: number,
  keySigId: KeySignatureId,
): NoteDefinition | null {
  const { letter, octave } = staffStepToLetterAndOctave(staffStep);
  const keySig = KEY_SIGNATURES[keySigId];
  let acc: '' | '#' | 'b' = '';
  if (keySig.sharps.includes(letter as 'F' | 'C' | 'G')) acc = '#';
  else if (keySig.flats.includes(letter as 'B' | 'E' | 'A')) acc = 'b';
  return NOTES_BY_ID[`${letter}${acc}${octave}`] ?? NOTES_BY_ID[`${letter}${octave}`] ?? null;
}

export function getNoteColor(letter: NoteDefinition['letter']): string {
  return NOTE_COLORS[letter] ?? '#facc15';
}

export const LETTERS_ORDER = LETTERS_CYCLE;
