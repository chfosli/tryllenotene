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
 * Play a warm, woodwind Bb-clarinet tone using additive odd harmonics + gentle lowpass filter.
 * A cylindrical closed-pipe clarinet emphasizes 1st, 3rd, and 5th harmonics.
 */
export function playClarinetNote(
  noteId: string,
  transposition: SoundTransposition = 'bb_clarinet',
  durationSec = 0.72,
  delaySec = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const note = getNoteById(noteId);
  const soundingMidi = transposition === 'bb_clarinet' ? note.writtenMidi - 2 : note.writtenMidi;
  const freq = midiToFrequency(soundingMidi);

  const now = ctx.currentTime + delaySec;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.24, now + 0.045);
  masterGain.gain.exponentialRampToValueAtTime(0.18, now + Math.max(0.12, durationSec * 0.65));
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  // Warm woodwind low-pass filter
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(3400, freq * 5.2), now);
  filter.Q.setValueAtTime(1.1, now);

  // Gentle vibrato for expressive clarinet warmth
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(4.8, now);
  lfoGain.gain.setValueAtTime(freq * 0.004, now);
  lfo.connect(lfoGain);

  // Odd harmonics characteristic of clarinet (1st, 3rd, 5th + subtle 2nd)
  const harmonics: [number, number, OscillatorType][] = [
    [1, 0.72, 'triangle'],
    [3, 0.24, 'sine'],
    [5, 0.09, 'sine'],
    [2, 0.05, 'sine'],
  ];

  const oscs: OscillatorNode[] = [];
  for (const [mult, amp, type] of harmonics) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq * mult, now);
    if (mult === 1) {
      lfoGain.connect(osc.frequency);
    }
    g.gain.setValueAtTime(amp, now);
    osc.connect(g);
    g.connect(filter);
    oscs.push(osc);
  }

  filter.connect(masterGain);
  masterGain.connect(ctx.destination);

  lfo.start(now);
  oscs.forEach((o) => o.start(now));

  const stopAt = now + durationSec + 0.04;
  lfo.stop(stopAt);
  oscs.forEach((o) => o.stop(stopAt));
}

/** Magical celesta sparkle chime for correct answers */
export function playSparkleSuccess(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const chimeNotes = [76, 81, 88]; // E5, A5, E6 sparkly fifth/octave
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

/** Soft, encouraging wooden tap when wrong (never a harsh buzzer) */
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

/** Magical wizarding celesta fanfare when finishing a level */
export function playLevelFanfare(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Enchanted celesta arpeggio inspired by magical owl themes (original motif)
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

/** Play a sequence of melody notes smoothly */
export function playMelodySequence(
  notes: { noteId: string; durationBeats?: number }[],
  transposition: SoundTransposition = 'bb_clarinet',
  tempoBpm = 112,
): void {
  const beatSec = 60 / tempoBpm;
  let offset = 0;
  for (const item of notes) {
    const dur = (item.durationBeats ?? 1) * beatSec;
    playClarinetNote(item.noteId, transposition, Math.max(0.28, dur * 0.92), offset);
    offset += dur;
  }
}
