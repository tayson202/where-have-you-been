/**
 * Lightweight Web Audio API sound effects synthesizer.
 * Sound is strictly opt-in (disabled by default) and requires zero external audio files.
 */

type SoundEffect =
  | "click"
  | "stamp"
  | "blip"
  | "verdict"
  | "celebrate"
  | "caseClosed";

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (enabled && typeof window !== "undefined") {
      this.ensureContext();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  play(effect: SoundEffect) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (effect) {
      case "click": {
        this.tone(ctx, 640, 420, now, 0.055, "triangle", 0.12);
        break;
      }
      case "blip": {
        this.tone(ctx, 880, 960, now, 0.045, "sine", 0.08);
        break;
      }
      case "stamp": {
        // Low thud + crisp snap like a rubber stamp hitting paper
        this.tone(ctx, 160, 52, now, 0.12, "triangle", 0.25);
        this.tone(ctx, 520, 220, now + 0.015, 0.05, "square", 0.06);
        break;
      }
      case "verdict": {
        // Classic dramatic two-hit courtroom chime
        this.tone(ctx, 146.83, 146.83, now, 0.18, "sawtooth", 0.12);
        this.tone(ctx, 110.0, 98.0, now + 0.22, 0.42, "sawtooth", 0.14);
        break;
      }
      case "celebrate": {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          this.tone(
            ctx,
            freq,
            freq,
            now + idx * 0.075,
            0.22,
            "triangle",
            0.14
          );
        });
        break;
      }
      case "caseClosed": {
        const notes = [392.0, 369.99, 349.23, 311.13];
        notes.forEach((freq, idx) => {
          const duration = idx === notes.length - 1 ? 0.45 : 0.18;
          this.tone(
            ctx,
            freq,
            idx === notes.length - 1 ? 290 : freq,
            now + idx * 0.19,
            duration,
            "triangle",
            0.12
          );
        });
        break;
      }
    }
  }

  private tone(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    volume: number
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        startTime + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}

export const soundEngine = new SoundEngine();
