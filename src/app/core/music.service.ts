import { Injectable, signal } from '@angular/core';
import { gsap } from 'gsap';
import { WEDDING } from '../config/wedding.config';

/**
 * Background music. Never autoplays: `play()` is only ever called from a
 * user gesture (the intro button or the floating control).
 */
@Injectable({ providedIn: 'root' })
export class MusicService {
  private readonly audio = new Audio();
  private readonly baseVolume = WEDDING.music.volume;
  private ducked = false;

  readonly playing = signal(false);
  /** true once the guest has interacted with the music at least once */
  readonly touched = signal(false);
  readonly available = signal(!!WEDDING.music.src);

  constructor() {
    this.audio.src = WEDDING.music.src;
    this.audio.loop = true;
    this.audio.preload = 'none';
    this.audio.volume = 0;
    this.audio.addEventListener('error', () => {
      this.available.set(false);
      this.playing.set(false);
    });
    this.audio.addEventListener('pause', () => this.playing.set(false));
    this.audio.addEventListener('play', () => this.playing.set(true));
  }

  async play(): Promise<void> {
    if (!this.available()) return;
    this.touched.set(true);
    try {
      await this.audio.play();
      this.fadeTo(this.targetVolume(), 1.8);
    } catch {
      // Autoplay policies or a missing file — stay silent, keep the control usable.
      this.playing.set(false);
    }
  }

  pause(): void {
    this.touched.set(true);
    this.fadeTo(0, 0.6, () => this.audio.pause());
  }

  toggle(): void {
    this.playing() ? this.pause() : void this.play();
  }

  /** Lower the music while the film plays, restore afterwards. */
  duck(on: boolean): void {
    this.ducked = on;
    if (this.playing()) this.fadeTo(this.targetVolume(), 0.8);
  }

  private targetVolume(): number {
    return this.ducked ? this.baseVolume * 0.12 : this.baseVolume;
  }

  private fadeTo(volume: number, duration: number, onComplete?: () => void): void {
    gsap.killTweensOf(this.audio);
    gsap.to(this.audio, { volume, duration, ease: 'sine.inOut', onComplete });
  }
}
