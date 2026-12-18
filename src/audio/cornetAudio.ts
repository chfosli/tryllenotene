import type { SoundTransposition } from '../types/game';
import { getNoteById } from '../data/notes';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
 * Play a warm, mellow Bb-cornet brass tone using rich sawtooth + triangle blend
 * and an expressive brass low-pass filter envelope (gentle lip-buzz bloom).
 */
export function playCornetNote(
  noteId: string,
  transposition: SoundTransposition = 'bb_cornet',
  durationSec = 0.72,
  delaySec = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const note = getNoteById(noteId);
  const soundingMidi = transposition === 'bb_cornet' ? note.writtenMidi - 2 : note.writtenMidi;
  const freq = midiToFrequency(soundingMidi);

  const now = ctx.currentTime + delaySec;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.24, now + 0.042);
  masterGain.gain.exponentialRampToValueAtTime(0.19, now + Math.max(0.12, durationSec * 0.68));
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  // Characteristic warm brass filter bloom (opens quickly on tongued attack, settles mellow like a cornet)
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  const baseCutoff = Math.min(2400, freq * 3.8);
  const peakCutoff = Math.min(4200, freq * 6.8);
  filter.frequency.setValueAtTime(Math.max(400, freq * 1.6), now);
  filter.frequency.exponentialRampToValueAtTime(peakCutoff, now + 0.065);
  filter.frequency.exponentialRampToValueAtTime(baseCutoff, now + Math.min(0.28, durationSec * 0.55));
  filter.Q.setValueAtTime(1.4, now);

  // Warm brass body resonance around 1.1 kHz
  const formant = ctx.createBiquadFilter();
  formant.type = 'peaking';
  formant.frequency.setValueAtTime(1150, now);
  formant.Q.setValueAtTime(1.2, now);
  formant.gain.setValueAtTime(3.5, now);

  // Subtle cornet vibrato after onset
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(5.1, now);
  lfoGain.gain.setValueAtTime(0.0001, now);
  lfoGain.gain.linearRampToValueAtTime(freq * 0.0045, now + 0.25);
  lfo.connect(lfoGain);

  // Sawtooth (rich brass overtones) + slightly detuned triangle (mellow conical cornet warmth)
  const sawOsc = ctx.createOscillator();
  const sawGain = ctx.createGain();
  sawOsc.type = 'sawtooth';
  sawOsc.frequency.setValueAtTime(freq, now);
  lfoGain.connect(sawOsc.frequency);
  sawGain.gain.setValueAtTime(0.55, now);

  const triOsc = ctx.createOscillator();
  const triGain = ctx.createGain();
  triOsc.type = 'triangle';
  triOsc.frequency.setValueAtTime(freq * 1.0012, now);
  lfoGain.connect(triOsc.frequency);
  triGain.gain.setValueAtTime(0.45, now);

  sawOsc.connect(sawGain);
  triOsc.connect(triGain);
  sawGain.connect(filter);
  triGain.connect(filter);
  filter.connect(formant);
  formant.connect(masterGain);
  masterGain.connect(ctx.destination);

  lfo.start(now);
  sawOsc.start(now);
  triOsc.start(now);

  const stopAt = now + durationSec + 0.05;
  lfo.stop(stopAt);
  sawOsc.stop(stopAt);
  triOsc.stop(stopAt);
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

/** Soft, encouraging tap when wrong (never a harsh buzzer) */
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

/** Play a sequence of melody notes smoothly on the cornet */
export function playMelodySequence(
  notes: { noteId: string; durationBeats?: number }[],
  transposition: SoundTransposition = 'bb_cornet',
  tempoBpm = 112,
): void {
  const beatSec = 60 / tempoBpm;
  let offset = 0;
  for (const item of notes) {
    const dur = (item.durationBeats ?? 1) * beatSec;
    playCornetNote(item.noteId, transposition, Math.max(0.28, dur * 0.92), offset);
    offset += dur;
  }
}
