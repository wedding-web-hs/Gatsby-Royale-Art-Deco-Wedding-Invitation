export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  tempoBpm: number;
  timeSignature: 3 | 4;
  chords: number[][];
  melody: number[];
}

export const BALLROOM_TRACKS: MusicTrack[] = [
  {
    id: 'midnight-waltz',
    title: 'Midnight Waltz in Gold',
    subtitle: 'Felt Piano & Brushed Brass Quartet · 3/4',
    tempoBpm: 72,
    timeSignature: 3,
    chords: [
      [146.83, 220.0, 261.63, 329.63, 392.0], // Dm9
      [196.0, 246.94, 293.66, 349.23, 440.0], // G13
      [130.81, 196.0, 246.94, 329.63, 392.0], // Cmaj9
      [110.0, 164.81, 207.65, 261.63, 329.63], // Am9 / A7alt warmth
    ],
    melody: [523.25, 587.33, 659.25, 587.33, 493.88, 440.0, 392.0, 440.0, 523.25, 493.88, 440.0, 329.63],
  },
  {
    id: 'emerald-nocturne',
    title: 'Emerald Lounge Nocturne',
    subtitle: 'Velvet Noir Ballad · 4/4',
    tempoBpm: 62,
    timeSignature: 4,
    chords: [
      [155.56, 233.08, 293.66, 349.23, 466.16], // Ebmaj9
      [130.81, 196.0, 233.08, 293.66, 392.0],  // Cm9
      [174.61, 207.65, 261.63, 311.13, 392.0], // Fm9
      [116.54, 174.61, 220.0, 261.63, 349.23], // Bb13
    ],
    melody: [466.16, 523.25, 587.33, 466.16, 392.0, 349.23, 311.13, 349.23, 392.0, 466.16, 440.0, 349.23],
  },
  {
    id: 'champagne-reverie',
    title: 'Champagne Reverie',
    subtitle: 'Celesta & Ballroom Harp · 3/4',
    tempoBpm: 80,
    timeSignature: 3,
    chords: [
      [196.0, 246.94, 293.66, 369.99, 440.0], // Gmaj9
      [164.81, 246.94, 293.66, 369.99, 493.88], // Em9
      [130.81, 196.0, 246.94, 329.63, 440.0], // Cmaj13
      [146.83, 220.0, 261.63, 329.63, 369.99], // D9sus4
    ],
    melody: [587.33, 659.25, 739.99, 783.99, 739.99, 659.25, 587.33, 493.88, 440.0, 493.88, 587.33, 440.0],
  },
];

/**
 * Pure Web Audio API 1920s Ballroom Synthesizer.
 * Generates warm felt piano chords, soft brushed rhythm, upright bass, and vintage vinyl ambience
 * without requiring external audio file downloads.
 */
export class BallroomAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private analyser: AnalyserNode | null = null;
  private vinylGain: GainNode | null = null;
  private vinylSource: AudioBufferSourceNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private trackIndex = 0;
  private step = 0;
  private volume = 0.55;
  private frequencyBins = new Uint8Array(32);

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.65;

      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = 'lowpass';
      this.warmFilter.frequency.value = 2400;
      this.warmFilter.Q.value = 0.6;

      // Subtle ballroom hall echo
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.28;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.32;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;
      this.frequencyBins = new Uint8Array(this.analyser.frequencyBinCount);

      this.warmFilter.connect(this.masterGain);
      this.warmFilter.connect(this.delayNode);
      this.delayNode.connect(delayFeedback);
      delayFeedback.connect(this.delayNode);
      this.delayNode.connect(delayWet);
      delayWet.connect(this.masterGain);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private startVinylAmbience(): void {
    if (!this.ctx || !this.masterGain || this.vinylSource) return;
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      // Very gentle warm analog hiss + occasional tiny dust crackle
      const crackle = Math.random() > 0.9985 ? (Math.random() - 0.5) * 0.14 : 0;
      data[i] = (Math.random() - 0.5) * 0.008 + crackle;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1350;
    filter.Q.value = 0.8;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.22;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    source.start();

    this.vinylSource = source;
    this.vinylGain = gain;
  }

  private stopVinylAmbience(): void {
    if (this.vinylSource) {
      try {
        this.vinylSource.stop();
        this.vinylSource.disconnect();
      } catch {
        // Ignore already stopped
      }
      this.vinylSource = null;
    }
    if (this.vinylGain) {
      this.vinylGain.disconnect();
      this.vinylGain = null;
    }
  }

  private playWarmNote(freq: number, startTime: number, duration: number, peakGain: number, timbre: 'piano' | 'bass' | 'bell'): void {
    if (!this.ctx || !this.warmFilter) return;

    const osc = this.ctx.createOscillator();
    const oscHarmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    if (timbre === 'bass') {
      osc.type = 'triangle';
      oscHarmonic.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);
    } else if (timbre === 'bell') {
      osc.type = 'sine';
      oscHarmonic.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      oscHarmonic.frequency.setValueAtTime(freq * 3, startTime);
    } else {
      osc.type = 'triangle';
      oscHarmonic.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);
    }

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.value = timbre === 'bell' ? 0.14 : timbre === 'bass' ? 0.18 : 0.22;

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(peakGain * 0.45, startTime + duration * 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(noteGain);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.warmFilter);

    osc.start(startTime);
    oscHarmonic.start(startTime);
    osc.stop(startTime + duration + 0.06);
    oscHarmonic.stop(startTime + duration + 0.06);
  }

  private playBrushedPulse(startTime: number, accent: boolean): void {
    if (!this.ctx || !this.warmFilter) return;
    const len = Math.floor(this.ctx.sampleRate * 0.09);
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.32));
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 3200;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.032 : 0.018, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.085);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.warmFilter);
    src.start(startTime);
  }

  private scheduleBeat(): void {
    if (!this.ctx || !this.isPlaying) return;
    const track = BALLROOM_TRACKS[this.trackIndex];
    const beatSec = 60 / track.tempoBpm;
    const barBeats = track.timeSignature;
    const chordIdx = Math.floor(this.step / barBeats) % track.chords.length;
    const beatInBar = this.step % barBeats;
    const now = this.ctx.currentTime + 0.04;
    const chord = track.chords[chordIdx];

    if (beatInBar === 0) {
      // Warm upright bass root + arpeggiated felt piano chord
      this.playWarmNote(chord[0] * 0.5, now, beatSec * barBeats * 0.9, 0.14, 'bass');
      chord.forEach((freq, idx) => {
        this.playWarmNote(freq, now + idx * 0.055, beatSec * (barBeats - 0.15), 0.065, 'piano');
      });
      this.playBrushedPulse(now, true);
    } else {
      // Gentle waltz/ballad accompaniment chord pulse + brush
      chord.slice(1, 4).forEach((freq, idx) => {
        this.playWarmNote(freq, now + idx * 0.025, beatSec * 0.85, 0.032, 'piano');
      });
      this.playBrushedPulse(now, false);
    }

    // Expressive melody line every beat or half-bar
    const melodyNote = track.melody[this.step % track.melody.length];
    if (beatInBar === 0 || beatInBar === 2 || (barBeats === 4 && beatInBar === 3)) {
      const timbre = track.id === 'champagne-reverie' ? 'bell' : 'piano';
      this.playWarmNote(melodyNote, now + 0.02, beatSec * 1.45, 0.072, timbre);
    }

    this.step += 1;
  }

  public async play(): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.startVinylAmbience();
    this.scheduleBeat();

    const track = BALLROOM_TRACKS[this.trackIndex];
    const intervalMs = (60 / track.tempoBpm) * 1000;
    this.timerId = window.setInterval(() => this.scheduleBeat(), intervalMs);
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.stopVinylAmbience();
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    await this.play();
    return true;
  }

  public setTrack(index: number): void {
    this.trackIndex = ((index % BALLROOM_TRACKS.length) + BALLROOM_TRACKS.length) % BALLROOM_TRACKS.length;
    this.step = 0;
    if (this.isPlaying) {
      this.pause();
      void this.play();
    }
  }

  public setVolume(val: number): void {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.65, this.ctx.currentTime, 0.05);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getTrackIndex(): number {
    return this.trackIndex;
  }

  public getVisualizerBars(barCount = 7): number[] {
    if (!this.isPlaying || !this.analyser) {
      return Array.from({ length: barCount }, () => 0.14);
    }
    this.analyser.getByteFrequencyData(this.frequencyBins);
    const out: number[] = [];
    for (let i = 0; i < barCount; i++) {
      const bin = this.frequencyBins[Math.min(i * 2 + 1, this.frequencyBins.length - 1)] || 0;
      out.push(Math.max(0.18, Math.min(1, bin / 185)));
    }
    return out;
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
