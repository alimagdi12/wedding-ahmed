import { DestroyRef, Injectable, inject } from '@angular/core';
import Lenis from 'lenis';
import { MotionService } from './motion.service';

/** Lenis smooth scrolling wired into the GSAP ticker so ScrollTrigger stays in sync. */
@Injectable({ providedIn: 'root' })
export class SmoothScrollService {
  private readonly motion = inject(MotionService);
  private readonly destroyRef = inject(DestroyRef);
  private lenis: Lenis | null = null;
  private tick?: (time: number) => void;

  init(): void {
    if (this.lenis || this.motion.reduced()) return;
    this.lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, smoothWheel: true });
    this.lenis.on('scroll', this.motion.ScrollTrigger.update);
    this.tick = (time: number) => this.lenis?.raf(time * 1000);
    this.motion.gsap.ticker.add(this.tick);
    this.motion.gsap.ticker.lagSmoothing(0);
    this.destroyRef.onDestroy(() => this.destroy());
  }

  stop(): void {
    this.lenis?.stop();
  }

  start(): void {
    this.lenis?.start();
  }

  scrollTo(target: number | string | HTMLElement, offset = 0): void {
    if (this.lenis) {
      this.lenis.scrollTo(target, { offset, duration: 1.6 });
      return;
    }
    const top =
      typeof target === 'number'
        ? target
        : (typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target)?.getBoundingClientRect().top ??
          0;
    window.scrollTo({ top: typeof target === 'number' ? top : top + window.scrollY + offset, behavior: 'smooth' });
  }

  private destroy(): void {
    if (this.tick) this.motion.gsap.ticker.remove(this.tick);
    this.lenis?.destroy();
    this.lenis = null;
  }
}
