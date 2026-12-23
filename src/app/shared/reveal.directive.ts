import { AfterViewInit, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { MotionService } from '../core/motion.service';

export type RevealKind = 'up' | 'fade' | 'clip' | 'clip-left' | 'scale' | 'stagger' | 'line' | 'draw';

/**
 * Scroll-triggered entrance animation.
 *
 *   <div appReveal>                      fade + rise
 *   <div appReveal="clip">               curtain reveal from the bottom
 *   <div appReveal="stagger">            children rise one after another
 *   <svg appReveal="draw">               strokes with [data-draw] draw themselves
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements AfterViewInit, OnDestroy {
  readonly appReveal = input<RevealKind | ''>('');
  readonly revealDelay = input(0);
  readonly revealStagger = input(0.1);
  readonly revealStart = input('top 86%');
  readonly revealDuration = input(1.2);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);
  private trigger?: ScrollTriggerType;
  private tween?: gsap.core.Tween;

  ngAfterViewInit(): void {
    const el = this.host.nativeElement;
    const kind: RevealKind = this.appReveal() || 'up';

    if (this.motion.reduced()) {
      el.style.visibility = 'visible';
      return;
    }

    const gsap = this.motion.gsap;
    const targets: gsap.TweenTarget =
      kind === 'stagger'
        ? Array.from(el.children)
        : kind === 'draw'
          ? Array.from(el.querySelectorAll<SVGElement>('[data-draw]'))
          : el;

    const from: gsap.TweenVars = {};
    const to: gsap.TweenVars = {
      duration: this.revealDuration(),
      ease: 'power3.out',
      delay: this.revealDelay(),
      overwrite: 'auto',
    };

    switch (kind) {
      case 'fade':
        from['opacity'] = 0;
        to['opacity'] = 1;
        break;
      case 'clip':
        from['clipPath'] = 'inset(100% 0 0 0)';
        to['clipPath'] = 'inset(0% 0 0 0)';
        to['ease'] = 'power4.inOut';
        to['duration'] = Math.max(this.revealDuration(), 1.3);
        break;
      case 'clip-left':
        from['clipPath'] = 'inset(0 100% 0 0)';
        to['clipPath'] = 'inset(0 0% 0 0)';
        to['ease'] = 'power4.inOut';
        to['duration'] = Math.max(this.revealDuration(), 1.3);
        break;
      case 'scale':
        from['opacity'] = 0;
        from['scale'] = 0.94;
        to['opacity'] = 1;
        to['scale'] = 1;
        break;
      case 'line':
        from['scaleX'] = 0;
        to['scaleX'] = 1;
        to['ease'] = 'power3.inOut';
        break;
      case 'draw':
        from['strokeDashoffset'] = 1;
        to['strokeDashoffset'] = 0;
        to['ease'] = 'power2.inOut';
        to['duration'] = Math.max(this.revealDuration(), 1.8);
        to['stagger'] = this.revealStagger();
        break;
      case 'stagger':
        from['opacity'] = 0;
        from['y'] = 28;
        to['opacity'] = 1;
        to['y'] = 0;
        to['stagger'] = this.revealStagger();
        break;
      default:
        from['opacity'] = 0;
        from['y'] = 36;
        to['opacity'] = 1;
        to['y'] = 0;
    }

    gsap.set(targets, from);
    el.style.visibility = 'visible';

    this.trigger = this.motion.ScrollTrigger.create({
      trigger: el,
      start: this.revealStart(),
      once: true,
      onEnter: () => {
        this.tween = gsap.to(targets, to);
      },
    });
  }

  ngOnDestroy(): void {
    this.trigger?.kill();
    this.tween?.kill();
  }
}
