import { getInstrumentConfig } from '../data/instruments';
import { getNoteById } from '../data/notes';
import type { InstrumentId, SoundTransposition } from '../types/game';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Play a warm, authentic brass tone tailored to the player's chosen instrument:
 * - Cornet (Bb, -2): bright-warm conical brass
 * - Althorn (Eb, -9): soft, mellow mid-range brass horn
 * - Trombone (Bb, -14): rich, punchy cylindrical brass
 * - Baritone (Bb, -14): warm, singing conical low-mid brass
 * - Tuba (Eb, -21): deep, round fundamental bass brass (safe and clear on tablet speakers)
 */
export function playBrassNote(
  noteId: string,
  instrument: InstrumentId = 'cornet',
  transposition: SoundTransposition = 'instrument_native',
  durationSec = 0.72,
  delaySec = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const note = getNoteById(noteId);
  const inst = getInstrumentConfig(instrument);
  const semitoneShift = transposition === 'concert_c' ? 0 : inst.semitoneOffset;
  const soundingMidi = Math.max(28, note.writtenMidi + semitoneShift);
  const freq = midiToFrequency(soundingMidi);

  const now = ctx.currentTime + delaySec;

  // Instrument-specific acoustic parameters
  const profiles: Record<
    InstrumentId,
    {
      sawAmp: number;
      triAmp: number;
      subSineAmp: number;
      baseMult: number;
      peakMult: number;
      maxCutoff: number;
      formantHz: number;
      attack: number;
      gain: number;
    }
  > = {
    cornet: {
      sawAmp: 0.54,
      triAmp: 0.46,
      subSineAmp: 0.0,
      baseMult: 3.8,
      peakMult: 6.6,
      maxCutoff: 4000,
      formantHz: 1150,
      attack: 0.04,
      gain: 0.24,
    },
    althorn: {
      sawAmp: 0.36,
      triAmp: 0.56,
      subSineAmp: 0.14,
      baseMult: 2.7,
      peakMult: 4.5,
      maxCutoff: 2600,
      formantHz: 780,
      attack: 0.055,
      gain: 0.26,
    },
    trombone: {
      sawAmp: 0.68,
      triAmp: 0.32,
      subSineAmp: 0.08,
      baseMult: 4.2,
      peakMult: 7.4,
      maxCutoff: 3400,
      formantHz: 620,
      attack: 0.038,
      gain: 0.26,
    },
    baritone: {
      sawAmp: 0.42,
      triAmp: 0.48,
      subSineAmp: 0.22,
      baseMult: 3.0,
      peakMult: 4.9,
      maxCutoff: 2400,
      formantHz: 540,
      attack: 0.055,
      gain: 0.27,
    },
    tuba: {
      sawAmp: 0.32,
      triAmp: 0.46,
      subSineAmp: 0.42,
      baseMult: 2.6,
      peakMult: 4.2,
      maxCutoff: 1400,
      formantHz: 320,
      attack: 0.068,
      gain: 0.32,
    },
  };

  const p = profiles[instrument] ?? profiles.cornet;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(p.gain, now + p.attack);
  masterGain.gain.exponentialRampToValueAtTime(
    p.gain * 0.78,
    now + Math.max(0.14, durationSec * 0.68),
  );
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  const baseCutoff = Math.min(p.maxCutoff, Math.max(260, freq * p.baseMult));
  const peakCutoff = Math.min(p.maxCutoff, Math.max(420, freq * p.peakMult));
  filter.frequency.setValueAtTime(Math.max(220, freq * 1.5), now);
  filter.frequency.exponentialRampToValueAtTime(peakCutoff, now + p.attack + 0.03);
  filter.frequency.exponentialRampToValueAtTime(
    baseCutoff,
    now + Math.min(0.3, durationSec * 0.55),
  );
  filter.Q.setValueAtTime(1.3, now);

  const formant = ctx.createBiquadFilter();
  formant.type = 'peaking';
  formant.frequency.setValueAtTime(p.formantHz, now);
  formant.Q.setValueAtTime(1.1, now);
  formant.gain.setValueAtTime(3.2, now);

  // Subtle brass vibrato
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(4.9, now);
  lfoGain.gain.setValueAtTime(0.0001, now);
  lfoGain.gain.linearRampToValueAtTime(freq * 0.004, now + 0.25);
  lfo.connect(lfoGain);

  const oscs: OscillatorNode[] = [];

  const sawOsc = ctx.createOscillator();
  const sawGain = ctx.createGain();
  sawOsc.type = 'sawtooth';
  sawOsc.frequency.setValueAtTime(freq, now);
  lfoGain.connect(sawOsc.frequency);
  sawGain.gain.setValueAtTime(p.sawAmp, now);
  sawOsc.connect(sawGain);
  sawGain.connect(filter);
  oscs.push(sawOsc);

  const triOsc = ctx.createOscillator();
  const triGain = ctx.createGain();
  triOsc.type = 'triangle';
  triOsc.frequency.setValueAtTime(freq * 1.0012, now);
  lfoGain.connect(triOsc.frequency);
  triGain.gain.setValueAtTime(p.triAmp, now);
  triOsc.connect(triGain);
  triGain.connect(filter);
  oscs.push(triOsc);

  // Extra warm sine fundamental (and subtle 2nd harmonic clarity on very low tuba notes for tablet speakers)
  if (p.subSineAmp > 0) {
    const sineOsc = ctx.createOscillator();
    const sineGain = ctx.createGain();
    sineOsc.type = 'sine';
    sineOsc.frequency.setValueAtTime(freq, now);
    sineGain.gain.setValueAtTime(p.subSineAmp, now);
    sineOsc.connect(sineGain);
    sineGain.connect(filter);
    oscs.push(sineOsc);
  }

  filter.connect(formant);
  formant.connect(masterGain);
  masterGain.connect(ctx.destination);

  lfo.start(now);
  oscs.forEach((o) => o.start(now));

  const stopAt = now + durationSec + 0.05;
  lfo.stop(stopAt);
  oscs.forEach((o) => o.stop(stopAt));
}

/** Magical celesta sparkle chime for correct answers */
export function playSparkleSuccess(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const chimeNotes = [76, 81, 88];
  chimeNotes.forEach((midi, idx) => {
    const start = now + idx * 0.055;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFrequency(midi), start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.36);
  });
}

/** Soft, encouraging tap when wrong */
export function playGentleNudge(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(185, now + 0.18);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.24);
}

/** Magical wizarding fanfare when finishing a level */
export function playLevelFanfare(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const motif = [
    { midi: 71, t: 0.0, d: 0.28 },
    { midi: 76, t: 0.14, d: 0.3 },
    { midi: 79, t: 0.3, d: 0.22 },
    { midi: 78, t: 0.44, d: 0.24 },
    { midi: 83, t: 0.58, d: 0.55 },
  ];

  for (const step of motif) {
    const start = now + step.t;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    harmonic.type = 'triangle';
    osc.frequency.setValueAtTime(midiToFrequency(step.midi), start);
    harmonic.frequency.setValueAtTime(midiToFrequency(step.midi + 12), start);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + step.d + 0.2);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    harmonic.start(start);
    osc.stop(start + step.d + 0.25);
    harmonic.stop(start + step.d + 0.25);
  }
}

/** Play a sequence of melody notes smoothly on the player's instrument */
export function playMelodySequence(
  notes: { noteId: string; durationBeats?: number }[],
  instrument: InstrumentId = 'cornet',
  transposition: SoundTransposition = 'instrument_native',
  tempoBpm = 112,
): void {
  const beatSec = 60 / tempoBpm;
  let offset = 0;
  for (const item of notes) {
    const dur = (item.durationBeats ?? 1) * beatSec;
    playBrassNote(item.noteId, instrument, transposition, Math.max(0.28, dur * 0.92), offset);
    offset += dur;
  }
}
