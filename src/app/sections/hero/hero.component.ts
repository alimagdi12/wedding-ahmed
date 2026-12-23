import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { WEDDING } from '../../config/wedding.config';
import { AppStateService } from '../../core/app-state.service';
import { MotionService } from '../../core/motion.service';
import { SmoothScrollService } from '../../core/smooth-scroll.service';
import { GoldParticlesComponent } from '../../shared/gold-particles.component';
import { OrnamentComponent } from '../../shared/ornament.component';

@Component({
  selector: 'app-hero',
  imports: [GoldParticlesComponent, OrnamentComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  readonly cfg = WEDDING;
  readonly copy = WEDDING.copy;

  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly media = viewChild.required<ElementRef<HTMLElement>>('media');
  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');

  private readonly motion = inject(MotionService);
  private readonly state = inject(AppStateService);
  private readonly scroll = inject(SmoothScrollService);

  private entrance?: gsap.core.Timeline;
  private kenBurns?: gsap.core.Tween;
  private parallax: ScrollTriggerType[] = [];
  private played = false;

  constructor() {
    effect(() => {
      if (this.state.revealed() && !this.played) {
        this.played = true;
        this.playEntrance();
      }
    });
  }

  ngAfterViewInit(): void {
    const gsap = this.motion.gsap;
    const items = this.content().nativeElement.querySelectorAll<HTMLElement>('[data-hero]');
    if (this.motion.reduced()) {
      gsap.set(items, { opacity: 1 });
      return;
    }
    gsap.set(items, { opacity: 0, y: 30 });
    gsap.set(this.media().nativeElement, { scale: 1.18 });

    // Parallax: photo drifts slower than the page, content lifts and fades.
    const mediaTween = gsap.to(this.media().nativeElement, {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: { trigger: this.section().nativeElement, start: 'top top', end: 'bottom top', scrub: true },
    });
    const contentTween = gsap.to(this.content().nativeElement, {
      yPercent: -22,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: this.section().nativeElement, start: 'top top', end: '70% top', scrub: true },
    });
    this.parallax = [mediaTween.scrollTrigger!, contentTween.scrollTrigger!];
  }

  private playEntrance(): void {
    const gsap = this.motion.gsap;
    const items = this.content().nativeElement.querySelectorAll<HTMLElement>('[data-hero]');
    if (this.motion.reduced()) return;

    this.entrance = gsap
      .timeline({ delay: 0.5, defaults: { ease: 'power3.out' } })
      .to(this.media().nativeElement, { scale: 1, duration: 3.2, ease: 'power2.out' }, 0)
      .to(items, { opacity: 1, y: 0, duration: 1.3, stagger: 0.16 }, 0.9)
      .add(() => {
        // Endless slow cinematic drift once the entrance finished.
        this.kenBurns = gsap.to(this.media().nativeElement, {
          scale: 1.09,
          duration: 22,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      });
  }

  scrollDown(): void {
    this.scroll.scrollTo('#invitation', -8);
  }

  ngOnDestroy(): void {
    this.entrance?.kill();
    this.kenBurns?.kill();
    this.parallax.forEach((t) => t.kill());
  }
}
