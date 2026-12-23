import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, inject, viewChild } from '@angular/core';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { WEDDING } from '../../config/wedding.config';
import { MotionService } from '../../core/motion.service';
import { OrnamentComponent } from '../../shared/ornament.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** Full-bleed parallax band between the memories and the details. */
@Component({
  selector: 'app-interlude',
  imports: [OrnamentComponent, RevealDirective],
  template: `
    <section class="interlude" #section aria-label="Interlude">
      <div class="interlude__media" #media>
        <picture>
          <source type="image/webp" [srcset]="image + '.webp'" />
          <img [src]="image + '.jpg'" [alt]="hero.alt.en" loading="lazy" decoding="async" />
        </picture>
      </div>
      <div class="interlude__overlay" aria-hidden="true"></div>
      <div class="hairline-frame" aria-hidden="true"></div>
      <div class="interlude__content" appReveal="stagger" [revealStagger]="0.18">
        <app-ornament [width]="180" />
        <p class="interlude__en en">{{ copy.interlude.en }}</p>
        <p class="interlude__ar ar ar-display" dir="rtl" lang="ar">{{ copy.interlude.ar }}</p>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .interlude {
        position: relative;
        min-height: clamp(26rem, 60vh, 40rem);
        display: grid;
        place-items: center;
        overflow: hidden;
        background: var(--espresso);
        color: var(--ivory);
        isolation: isolate;
      }
      .interlude__media { position: absolute; inset: -22% 0; z-index: 0; will-change: transform; }
      .interlude__media picture, .interlude__media img { width: 100%; height: 100%; }
      .interlude__media img { object-fit: cover; object-position: 50% 50%; }
      .interlude__overlay {
        position: absolute; inset: 0; z-index: 1;
        background: linear-gradient(180deg, rgba(20,12,9,.72), rgba(20,12,9,.45) 50%, rgba(20,12,9,.78));
      }
      .hairline-frame { z-index: 2; }
      .interlude__content {
        position: relative; z-index: 3; text-align: center; padding: 3rem 1.5rem;
        display: flex; flex-direction: column; align-items: center; gap: .4rem;
      }
      .interlude__en { margin: 1rem 0 0; font-size: clamp(1.7rem, 5vw, 3rem); font-weight: 300; font-style: italic; letter-spacing: .04em; text-shadow: 0 10px 40px rgba(0,0,0,.6); }
      .interlude__ar { margin: 0; font-size: clamp(1.5rem, 4.4vw, 2.5rem); color: var(--champagne); text-shadow: 0 10px 40px rgba(0,0,0,.6); }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InterludeComponent implements AfterViewInit, OnDestroy {
  readonly copy = WEDDING.copy;
  readonly hero = WEDDING.media.hero;
  readonly image = WEDDING.media.interlude;

  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly media = viewChild.required<ElementRef<HTMLElement>>('media');
  private readonly motion = inject(MotionService);
  private trigger?: ScrollTriggerType;

  ngAfterViewInit(): void {
    if (this.motion.reduced()) return;
    const tween = this.motion.gsap.fromTo(
      this.media().nativeElement,
      { yPercent: -12 },
      {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: this.section().nativeElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
    this.trigger = tween.scrollTrigger;
  }

  ngOnDestroy(): void {
    this.trigger?.kill();
  }
}
