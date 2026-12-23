import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { WEDDING, initials } from '../../config/wedding.config';
import { AppStateService } from '../../core/app-state.service';
import { MotionService } from '../../core/motion.service';
import { MusicService } from '../../core/music.service';
import { GoldParticlesComponent } from '../../shared/gold-particles.component';

/**
 * Cinematic entrance: a dark gilded hall, two chocolate doors with gold trim,
 * a monogram medallion that draws itself, the names, then the doors swing
 * open to reveal the hero behind them.
 */
@Component({
  selector: 'app-intro',
  imports: [GoldParticlesComponent],
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntroComponent implements AfterViewInit, OnDestroy {
  readonly done = output<void>();

  readonly cfg = WEDDING;
  readonly copy = WEDDING.copy;
  readonly initials = initials();
  readonly opening = signal(false);

  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly doorLeft = viewChild.required<ElementRef<HTMLElement>>('doorLeft');
  private readonly doorRight = viewChild.required<ElementRef<HTMLElement>>('doorRight');
  private readonly glow = viewChild.required<ElementRef<HTMLElement>>('glow');
  private readonly bg = viewChild.required<ElementRef<HTMLElement>>('bg');
  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly medallion = viewChild.required<ElementRef<SVGElement>>('medallion');
  private readonly particles = viewChild.required<ElementRef<HTMLElement>>('particles');

  private readonly motion = inject(MotionService);
  private readonly music = inject(MusicService);
  private readonly state = inject(AppStateService);

  private entrance?: gsap.core.Timeline;
  private exit?: gsap.core.Timeline;

  ngAfterViewInit(): void {
    document.body.classList.add('intro-locked');
    const gsap = this.motion.gsap;
    const stage = this.stage().nativeElement;
    const med = this.medallion().nativeElement;
    const rings = med.querySelectorAll<SVGElement>('[data-ring]');
    const marks = med.querySelectorAll<SVGElement>('[data-mark]');
    const lines = stage.querySelectorAll<HTMLElement>('[data-stage]');
    const panels = [this.doorLeft().nativeElement, this.doorRight().nativeElement];

    if (this.motion.reduced()) {
      gsap.set(rings, { strokeDashoffset: 0 });
      gsap.set([marks, lines, this.particles().nativeElement], { opacity: 1 });
      gsap.set(panels, { '--trim': 1 });
      return;
    }

    this.entrance = gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .fromTo(this.particles().nativeElement, { opacity: 0 }, { opacity: 1, duration: 1.8 }, 0)
      .fromTo(panels, { opacity: 0, scale: 0.985 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0.15)
      .fromTo(panels, { '--trim': 0 }, { '--trim': 1, duration: 1.4, ease: 'power3.inOut' }, 0.6)
      .fromTo(med, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.2 }, 0.9)
      .fromTo(rings, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.7, ease: 'power2.inOut', stagger: 0.18 }, 1.0)
      .fromTo(marks, { opacity: 0, scale: 0.8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.9, stagger: 0.06 }, 1.9)
      .fromTo(lines, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.0, stagger: 0.14 }, 2.3);
  }

  /** Skip straight to the open state — no music. */
  skip(): void {
    this.entrance?.progress(1);
    this.open(false);
  }

  open(withMusic: boolean): void {
    if (this.opening()) return;
    this.opening.set(true);
    if (withMusic && WEDDING.music.startOnOpen) void this.music.play();
    this.entrance?.progress(1);
    this.state.intro.set('opening');

    const gsap = this.motion.gsap;
    const root = this.root().nativeElement;
    const finish = () => {
      document.body.classList.remove('intro-locked');
      this.state.intro.set('done');
      this.done.emit();
    };

    if (this.motion.reduced()) {
      gsap.to(root, { opacity: 0, duration: 0.3, onComplete: finish });
      return;
    }

    this.exit = gsap
      .timeline({ defaults: { ease: 'power3.inOut' }, onComplete: finish })
      .to(this.stage().nativeElement, { opacity: 0, scale: 0.94, duration: 0.6, ease: 'power2.in' }, 0)
      .fromTo(this.glow().nativeElement, { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.9 }, 0.25)
      .to(this.doorLeft().nativeElement, { rotateY: 88, xPercent: -6, duration: 1.9 }, 0.45)
      .to(this.doorRight().nativeElement, { rotateY: -88, xPercent: 6, duration: 1.9 }, 0.45)
      .to(this.bg().nativeElement, { opacity: 0, duration: 1.0, ease: 'power2.inOut' }, 0.55)
      .to(this.glow().nativeElement, { opacity: 0, duration: 0.8 }, 1.2)
      .to(this.particles().nativeElement, { opacity: 0, duration: 0.8 }, 1.0)
      .to(root, { opacity: 0, duration: 0.7, ease: 'power2.inOut' }, 1.75);
  }

  ngOnDestroy(): void {
    this.entrance?.kill();
    this.exit?.kill();
    document.body.classList.remove('intro-locked');
  }
}
