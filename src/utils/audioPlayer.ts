import type { BuiltInTrack } from '../types/album';

// Gentle Web Audio procedural synth for built-in holiday tracks
class AmbientTrackSynth {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private step = 0;
  private timbre: BuiltInTrack['timbre'] = 'acoustic';

  private readonly progressions: Record<BuiltInTrack['timbre'], number[][]> = {
    acoustic: [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 349.23], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G6
    ],
    piano: [
      [293.66, 349.23, 440.0, 523.25], // Dm7
      [196.0, 246.94, 293.66, 349.23], // G7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 440.0],  // Am
    ],
    guitar: [
      [196.0, 246.94, 293.66, 392.0],  // G
      [164.81, 196.0, 246.94, 329.63], // Em
      [261.63, 329.63, 392.0, 523.25], // C
      [293.66, 369.99, 440.0, 587.33], // D
    ],
  };

  start(timbre: BuiltInTrack['timbre']) {
    this.stop();
    this.timbre = timbre;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    this.playStep();
    const intervalMs = timbre === 'piano' ? 750 : 620;
    this.timerId = window.setInterval(() => this.playStep(), intervalMs);
  }

  private playStep() {
    if (!this.ctx) return;
    const chords = this.progressions[this.timbre];
    const chordIndex = Math.floor(this.step / 4) % chords.length;
    const noteIndex = this.step % 4;
    const freq = chords[chordIndex][noteIndex];
    this.step += 1;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = this.timbre === 'piano' ? 'sine' : this.timbre === 'guitar' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(this.timbre === 'guitar' ? 1400 : 1800, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.35);
  }

  stop() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

export const ambientSynth = new AmbientTrackSynth();

export function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
