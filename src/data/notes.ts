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
  // ============ LOW CHALUMEAU (World 6) ============
  {
    id: 'E3',
    letter: 'E',
    accidental: '',
    octave: 3,
    staffStep: -7,
    writtenMidi: 52,
    color: NOTE_COLORS.E,
    registerLabelNb: 'Dypeste E',
    positionHintNb: 'Rett under 3 hjelpelinjer nederst',
    mnemonicNb: 'Lav E er den aller dypeste tonen på hele klarinetten! Den gjemmer seg helt under tre små hjelpelinjer i fangekjelleren.',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Venstre eller høyre lillefinger (E-klaff)' },
  },
  {
    id: 'F3',
    letter: 'F',
    accidental: '',
    octave: 3,
    staffStep: -6,
    writtenMidi: 53,
    color: NOTE_COLORS.F,
    registerLabelNb: 'Lav F',
    positionHintNb: 'På den 3. hjelpelinjen under',
    mnemonicNb: 'Lav F balanserer helt nede på den tredje hjelpelinjen – tre trinn under notelinjene!',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Lillefinger (F-klaff)' },
  },
  {
    id: 'F#3',
    letter: 'F',
    accidental: '#',
    octave: 3,
    staffStep: -6,
    writtenMidi: 54,
    color: NOTE_COLORS.F,
    registerLabelNb: 'Lav F#',
    positionHintNb: 'På 3. hjelpelinje under, med kryss',
    mnemonicNb: 'Lav F# bor på 3. hjelpelinje under med et kryss som løfter tonen litt opp.',
    enharmonicId: 'Gb3',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Lillefinger (F#-klaff)' },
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
    positionHintNb: 'Rett under 2. hjelpelinje',
    mnemonicNb: 'Lav G henger rett under to hjelpelinjer! På klarinetten dekker du alle de seks hovedhullene og tommelen.',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true },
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
    mnemonicNb: 'Lav G# er en halv tone lysere enn lav G.',
    enharmonicId: 'Ab3',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Høyre lillefinger (Ab/G#-klaff)' },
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
    mnemonicNb: 'Lav Ab bor på 2. hjelpelinje med en b foran – og klinger likt som lav G#!',
    enharmonicId: 'G#3',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Høyre lillefinger (Ab/G#-klaff)' },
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
    mnemonicNb: 'Lav A har to små hjelpelinjer – ett trinn under lav B og to streker ned fra systemet!',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: false },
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
    positionHintNb: 'Rett under midt-C sin hjelpelinje, med b',
    mnemonicNb: 'Lav Bb henger rett under C-linja med en b. Tommel + venstre 1-2-3 + høyre pekefinger!',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: false, rh3: false },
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
    mnemonicNb: 'Lav B henger som en flaggermus rett under den første hjelpelinjen (midt-C)!',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: true, rh3: false },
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
    mnemonicNb: 'C flyr på sitt eget lille kosteskaft! En egen liten strek tvers gjennom noten, rett under notelinjene.',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'C# er C med en tryllestav-løft (#) et halvt trinn opp!',
    enharmonicId: 'Db4',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Venstre lillefinger (C#-klaff)' },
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
    mnemonicNb: 'Db er tvillingtonen til C# – to forskjellige navn på akkurat samme klang og grep!',
    enharmonicId: 'C#4',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Venstre lillefinger (C#-klaff)' },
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
    mnemonicNb: 'D henger som en liten magisk dråpe rett under den første notelinja!',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: false, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'D# er D løftet et halvt trinn opp med kryss (#) – akkurat den du spiller i «Mitt hjerte alltid vanker»!',
    enharmonicId: 'Eb4',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Nederste sideklaff (høyre pekefinger)' },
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
    mnemonicNb: 'Eb sitter på 1. linje med en b som senker E et halvt trinn. Tvillingtonen til D#!',
    enharmonicId: 'D#4',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: true, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Nederste sideklaff (høyre pekefinger)' },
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
    mnemonicNb: 'E sitter trygt helt nederst på den aller første linja – lett å kjenne igjen!',
    fingering: { registerKey: false, thumb: true, lh1: true, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'F gjemmer seg i det Første mellomrommet – mellom linje 1 og linje 2! På klarinetten er det bare tommelen bak!',
    fingering: { registerKey: false, thumb: true, lh1: false, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'F# er en halv tone lysere enn F. Superlett grep på klarinett: bare venstre pekefinger, og tommelen er åpen!',
    enharmonicId: 'Gb4',
    fingering: { registerKey: false, thumb: false, lh1: true, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'Gb er G senket et halvt trinn – og er tvillingtonen til F#!',
    enharmonicId: 'F#4',
    fingering: { registerKey: false, thumb: false, lh1: true, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'G bor på linje 2 – akkurat der den store G-nøkkelen lager sin magiske krøll! Helt åpen tone på klarinetten.',
    fingering: { registerKey: false, thumb: false, lh1: false, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Ingen hull dekket (åpen G!)' },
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
    mnemonicNb: 'G# er G med kryss – bruk sideklaffen på venstre side med pekefingeren!',
    enharmonicId: 'Ab4',
    fingering: { registerKey: false, thumb: false, lh1: false, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Venstre sideklaff (G#/Ab-klaff)' },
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
    mnemonicNb: 'Ab er A senket et halvt trinn med b. Den er tvillingtonen til G#!',
    enharmonicId: 'G#4',
    fingering: { registerKey: false, thumb: false, lh1: false, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Venstre sideklaff (G#/Ab-klaff)' },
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
    mnemonicNb: 'A bor i andre mellomrom, rett oppå G-linja! Bruk dråpeklaffen (A-klaffen) øverst med venstre pekefinger.',
    fingering: { registerKey: false, thumb: false, lh1: false, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'A-klaff (venstre pekefinger)' },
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
    mnemonicNb: 'Bb bor midt på den 3. linja med en b – en supervanlig korpstone (som i «Musevisa»)! Trykk A-klaff + registerklaff bak.',
    enharmonicId: 'A#4',
    fingering: { registerKey: true, thumb: false, lh1: false, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'A-klaff + Registerklaff bak' },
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
    mnemonicNb: 'B balanserer akkurat på midterste linje (linje 3)! På klarinetten er dette første tone «over kneika» med registerklaffen.',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Registerklaff + lillefinger (B-klaff)' },
  },

  // ============ CLARION / OVER KNEIKA: C5 - G5 (Worlds 4, 5, 8) ============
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
    mnemonicNb: 'Høy C bor i det 3. mellomrommet – rett over midterste linje! En av hovedtonene i «Musevisa».',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Registerklaff + lillefinger (C-klaff)' },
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
    mnemonicNb: 'Høy C# er høy C løftet et halvt trinn opp med kryss (#) – akkurat som i «Mitt hjerte alltid vanker»!',
    enharmonicId: 'Db5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Registerklaff + lillefinger (C#-klaff)' },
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
    mnemonicNb: 'Høy Db er tvillingtonen til høy C#!',
    enharmonicId: 'C#5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Registerklaff + lillefinger (C#-klaff)' },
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
    mnemonicNb: 'Høy D står stolt på den 4. linja – den nest øverste! Du bruker den både i «Musevisa» og «Mitt hjerte alltid vanker».',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true },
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
    mnemonicNb: 'Høy D# er høy D med kryss – samme grep og klang som høy Eb!',
    enharmonicId: 'Eb5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Høyre lillefinger (Eb/D#-klaff)' },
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
    mnemonicNb: 'Høy Eb bor i det øverste mellomrommet med en b – viktig i Bb-dur og Eb-dur!',
    enharmonicId: 'D#5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: true, extraKeysNb: 'Høyre lillefinger (Eb-klaff)' },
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
    mnemonicNb: 'Høy E sitter i det aller øverste mellomrommet – rett under topplinja!',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: true, rh3: false },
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
    mnemonicNb: 'Høy F står helt på toppen av den 5. og øverste linja i tårnet!',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: true, rh2: false, rh3: false },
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
    mnemonicNb: 'Høy F# bor på øverste linje med kryss – akkurat der krysset i G-dur står!',
    enharmonicId: 'Gb5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: true, rh3: false },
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
    mnemonicNb: 'Høy Gb er tvillingtonen til høy F#!',
    enharmonicId: 'F#5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: true, rh3: false },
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
    mnemonicNb: 'Høy G sitter som en ugle helt oppå taket av den øverste notelinja! Samme fingre som midt-C, pluss registerklaffen.',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'Høy G# er høy G med kryss – samme fingre som høy G pluss venstre lillefinger!',
    enharmonicId: 'Ab5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Venstre lillefinger (G#/C#-klaff)' },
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
    mnemonicNb: 'Høy Ab sitter på første hjelpelinje over notelinjene med b – tvillingtonen til høy G#!',
    enharmonicId: 'G#5',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Venstre lillefinger (G#/C#-klaff)' },
  },

  // ============ HIGH CLARION: A5 - C6 (World 7) ============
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
    mnemonicNb: 'Høy A flyr på den første hjelpelinjen over notelinjene – ett trinn opp i stjerneobservatoriet!',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: false, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'Høy Bb sitter oppå den første hjelpelinjen med en b foran.',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: true, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Nederste sideklaff (høyre pekefinger)' },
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
    mnemonicNb: 'Høy B balanserer oppå den første hjelpelinjen over notelinjene – bare register, tommel og venstre pekefinger!',
    fingering: { registerKey: true, thumb: true, lh1: true, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false },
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
    mnemonicNb: 'Topp-C står høyt oppe på to hjelpelinjer! Lett grep: bare registerklaff og tommel bak!',
    fingering: { registerKey: true, thumb: true, lh1: false, lh2: false, lh3: false, rh1: false, rh2: false, rh3: false },
  },

  // ============ ALTISSIMO: C#6 - E6 (World 9) ============
  {
    id: 'C#6',
    letter: 'C',
    accidental: '#',
    octave: 6,
    staffStep: 12,
    writtenMidi: 85,
    color: NOTE_COLORS.C,
    registerLabelNb: 'Altissimo C#',
    positionHintNb: 'På 2. hjelpelinje over, med kryss',
    mnemonicNb: 'Altissimo C# er begynnelsen på det aller høyeste tårn-registeret på klarinetten! To hjelpelinjer + kryss.',
    enharmonicId: 'Db6',
    fingering: { registerKey: true, thumb: true, lh1: false, lh2: true, lh3: true, rh1: true, rh2: true, rh3: false, extraKeysNb: 'Åpen venstre pekefinger + høyre Eb-klaff' },
  },
  {
    id: 'D6',
    letter: 'D',
    accidental: '',
    octave: 6,
    staffStep: 13,
    writtenMidi: 86,
    color: NOTE_COLORS.D,
    registerLabelNb: 'Altissimo D',
    positionHintNb: 'Hviler rett oppå 2. hjelpelinje over',
    mnemonicNb: 'Altissimo D sitter oppå to hjelpelinjer – du er nå på hovedkorps-nivå!',
    fingering: { registerKey: true, thumb: true, lh1: false, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Åpen venstre pekefinger + høyre Eb-klaff' },
  },
  {
    id: 'Eb6',
    letter: 'E',
    accidental: 'b',
    octave: 6,
    staffStep: 14,
    writtenMidi: 87,
    color: NOTE_COLORS.E,
    registerLabelNb: 'Altissimo Eb',
    positionHintNb: 'På 3. hjelpelinje over, med b',
    mnemonicNb: 'Altissimo Eb sitter på tre hjelpelinjer med b – en ekte mestertone!',
    fingering: { registerKey: true, thumb: true, lh1: false, lh2: true, lh3: true, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Venstre C#-klaff + høyre Eb-klaff' },
  },
  {
    id: 'E6',
    letter: 'E',
    accidental: '',
    octave: 6,
    staffStep: 14,
    writtenMidi: 88,
    color: NOTE_COLORS.E,
    registerLabelNb: 'Altissimo E',
    positionHintNb: 'Helt oppe på den 3. hjelpelinjen over!',
    mnemonicNb: 'Altissimo E troner på tre hjelpelinjer helt i himmeltårnet – nå kan du lese noter som en ekte 1.-klarinettist!',
    fingering: { registerKey: true, thumb: true, lh1: false, lh2: true, lh3: false, rh1: false, rh2: false, rh3: false, extraKeysNb: 'Register + tommel + venstre langfinger + Eb-klaff' },
  },
];

export const NOTES_BY_ID: Record<string, NoteDefinition> = Object.fromEntries(
  rawNotes.map((n) => [n.id, n]),
);

export const ALL_NOTES: NoteDefinition[] = rawNotes;

export function getNoteById(id: string): NoteDefinition {
  const found = NOTES_BY_ID[id];
  if (!found) {
    throw new Error(`Unknown note ID: ${id}`);
  }
  return found;
}

/**
 * Format a pitch class (letter + accidental) for display according to user's chosen notation system.
 * International: B = "B", Bb = "Bb"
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
  // Natural note: if key signature alters this letter, we MUST display ♮!
  if (keyIsSharp || keyIsFlat || forceNatural) {
    return 'n';
  }
  return '';
}

/** Map a staffStep + key signature to the natural/key-altered note ID */
const LETTERS_CYCLE: NoteDefinition['letter'][] = ['E', 'F', 'G', 'A', 'B', 'C', 'D'];

export function staffStepToLetterAndOctave(staffStep: number): {
  letter: NoteDefinition['letter'];
  octave: number;
} {
  // E4 is step 0 -> diatonic index from C0: C4=28, D4=29, E4=30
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
