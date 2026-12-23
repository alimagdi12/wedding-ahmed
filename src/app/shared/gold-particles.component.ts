import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { MotionService } from '../core/motion.service';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  alpha: number;
}

/** Slow-drifting golden dust rendered on a canvas; pauses when off-screen. */
@Component({
  selector: 'app-gold-particles',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: [
    `
      :host { position: absolute; inset: 0; display: block; pointer-events: none; overflow: hidden; }
      canvas { width: 100%; height: 100%; display: block; }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoldParticlesComponent implements AfterViewInit, OnDestroy {
  readonly count = input(50);
  readonly opacity = input(0.9);
  readonly color = input('217, 190, 140');

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly motion = inject(MotionService);

  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];
  private raf = 0;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private visible = true;
  private resizeObserver?: ResizeObserver;
  private intersection?: IntersectionObserver;

  ngAfterViewInit(): void {
    const canvas = this.canvasRef().nativeElement;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.host.nativeElement);
    this.resize();

    this.intersection = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.loop();
    });
    this.intersection.observe(this.host.nativeElement);

    this.zone.runOutsideAngular(() => this.loop());
  }

  private resize(): void {
    const canvas = this.canvasRef().nativeElement;
    const rect = this.host.nativeElement.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    canvas.width = this.width * this.dpr;
    canvas.height = this.height * this.dpr;
    this.ctx?.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.seed();
    if (this.motion.reduced()) this.draw(0);
  }

  private seed(): void {
    const n = Math.round(this.count() * Math.min(1, (this.width * this.height) / (1280 * 720) + 0.35));
    this.particles = Array.from({ length: n }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: 0.6 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(0.05 + Math.random() * 0.18),
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.8,
      alpha: 0.25 + Math.random() * 0.6,
    }));
  }

  private loop = (): void => {
    cancelAnimationFrame(this.raf);
    if (!this.visible || this.motion.reduced()) return;
    const step = (t: number) => {
      this.draw(t / 1000);
      if (this.visible) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  };

  private draw(t: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, this.width, this.height);
    const color = this.color();
    const base = this.opacity();
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -4) { p.y = this.height + 4; p.x = Math.random() * this.width; }
      if (p.x < -4) p.x = this.width + 4;
      if (p.x > this.width + 4) p.x = -4;
      const twinkle = 0.55 + 0.45 * Math.sin(t * p.speed + p.phase);
      const a = p.alpha * twinkle * base;
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      glow.addColorStop(0, `rgba(${color}, ${a})`);
      glow.addColorStop(0.4, `rgba(${color}, ${a * 0.35})`);
      glow.addColorStop(1, `rgba(${color}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.resizeObserver?.disconnect();
    this.intersection?.disconnect();
  }
}
