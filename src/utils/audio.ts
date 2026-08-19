"use client";

/**
 * Romantic Audio Controller
 * Handles /music/gucchi.mp3 playback with graceful fade-in, pause/resume,
 * error handling, and synthesized Web Audio fallback chords & romantic chimes.
 */

class RomanticAudioManager {
  private audio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private isSynthesizing = false;
  private synthInterval: any = null;
  private isPlaying = false;
  private volume = 0.65;
  private isMuted = false;
  private listeners: Set<(playing: boolean) => void> = new Set();
  private hasTriedMp3 = false;
  private mp3Available = false;

  constructor() {
    if (typeof window !== "undefined") {
      this.initAudio();
    }
  }

  private initAudio() {
    try {
      this.audio = new Audio("/music/gucchi.webm");
      this.audio.preload = "auto";
      this.audio.loop = true;
      this.audio.volume = 0; // starts at 0 for fade in

      this.audio.addEventListener("canplaythrough", () => {
        this.mp3Available = true;
      });

      this.audio.addEventListener("error", (e) => {
        // Try fallback mp3 if webm has issue
        if (this.audio && this.audio.src.endsWith(".webm")) {
          this.audio.src = "/music/gucchi.mp3";
          return;
        }
        console.warn(
          "Romantic Audio: Music file failed to load. Will use smooth romantic Web Audio synthesizer as backup.",
          e
        );
        this.mp3Available = false;
      });
    } catch (err) {
      console.warn("Audio initialization error:", err);
    }
  }

  public subscribe(listener: (playing: boolean) => void) {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  public async startMusic(): Promise<boolean> {
    if (this.isPlaying) return true;

    // First try HTML5 Audio with gucchi.mp3
    if (this.audio) {
      try {
        this.audio.currentTime = 0;
        this.audio.volume = 0;
        const playPromise = this.audio.play();
        if (playPromise !== undefined) {
          await playPromise;
          this.isPlaying = true;
          this.fadeInAudio();
          this.notify();
          return true;
        }
      } catch (err) {
        console.warn(
          "Could not play /music/gucchi.mp3 directly. Engaging romantic Web Audio melody engine.",
          err
        );
      }
    }

    // Fallback: Romantic Web Audio Melody
    try {
      this.startSynthesizedMelody();
      this.isPlaying = true;
      this.notify();
      return true;
    } catch (err) {
      console.warn("Web Audio fallback error:", err);
      return false;
    }
  }

  private fadeInAudio() {
    if (!this.audio) return;
    const targetVol = this.volume;
    let currentVol = 0;
    const step = 0.05;
    const interval = setInterval(() => {
      if (!this.audio || !this.isPlaying) {
        clearInterval(interval);
        return;
      }
      currentVol = Math.min(targetVol, currentVol + step);
      this.audio.volume = currentVol;
      if (currentVol >= targetVol) {
        clearInterval(interval);
      }
    }, 100);
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.resume();
    }
  }

  public pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    if (this.isSynthesizing) {
      this.stopSynthesizedMelody();
    }
    this.notify();
  }

  public resume() {
    if (this.isPlaying) return;
    if (this.audio && this.audio.src) {
      this.audio.volume = this.volume;
      this.audio
        .play()
        .then(() => {
          this.isPlaying = true;
          this.notify();
        })
        .catch(() => {
          this.startSynthesizedMelody();
          this.isPlaying = true;
          this.notify();
        });
    } else {
      this.startSynthesizedMelody();
      this.isPlaying = true;
      this.notify();
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  // --- Web Audio Romantic Chimes & SFX ---

  private getAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.audioCtx) {
      const AudioCtxClass =
        window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  /**
   * Generates a dreamy, romantic musical loop (C maj -> G maj -> Am -> F maj with harp/bell timbre)
   */
  private startSynthesizedMelody() {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    this.isSynthesizing = true;

    // Chord progression notes (Hz)
    const chords = [
      [261.63, 329.63, 392.0, 523.25], // C major (C4, E4, G4, C5)
      [196.0, 246.94, 293.66, 392.0],  // G major (G3, B3, D4, G4)
      [220.0, 261.63, 329.63, 440.0],  // A minor (A3, C4, E4, A4)
      [174.61, 220.0, 261.63, 349.23], // F major (F3, A3, C4, F4)
    ];

    let chordIdx = 0;
    let noteIdx = 0;

    const playNextNote = () => {
      if (!this.isSynthesizing) return;
      const currentChord = chords[chordIdx];
      const freq = currentChord[noteIdx % currentChord.length];

      this.playRomanticBell(freq, 1.2, 0.12 * this.volume);

      noteIdx++;
      if (noteIdx % 4 === 0) {
        chordIdx = (chordIdx + 1) % chords.length;
      }
    };

    playNextNote();
    this.synthInterval = setInterval(playNextNote, 420);
  }

  private stopSynthesizedMelody() {
    this.isSynthesizing = false;
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
  }

  private playRomanticBell(freq: number, duration: number, gainVal: number) {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(gainVal, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // ignore
    }
  }

  // --- Sound Effects ---

  /** Soft romantic harp chime for button click */
  public playHeartClick() {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playRomanticBell(freq, 0.8, 0.1);
      }, idx * 60);
    });
  }

  /** Heart cracking sound: soft descending tension clicks */
  public playCrackSound() {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // White noise burst + low crunch
      const bufferSize = ctx.sampleRate * 0.15;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(600, now);
      filter.Q.setValueAtTime(3, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(now);
    } catch (e) {
      // ignore
    }
  }

  /** Heart magical repair chime: ascending golden shimmer */
  public playRepairSound() {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51]; // A major arpeggio
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playRomanticBell(freq, 1.0, 0.08);
      }, idx * 70);
    });
  }

  /** Celebration sound: grand magical fanfare cascade */
  public playCelebrationSound() {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const chords = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    chords.forEach((freq, idx) => {
      setTimeout(() => {
        this.playRomanticBell(freq, 1.8, 0.15);
      }, idx * 50);
    });
  }
}

export const romanticAudio = new RomanticAudioManager();
