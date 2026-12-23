import { ChangeDetectionStrategy, Component, DestroyRef, NgZone, inject, signal } from '@angular/core';
import { ArrowUp, LucideAngularModule } from 'lucide-angular';
import { WEDDING } from '../../config/wedding.config';
import { AppStateService } from '../../core/app-state.service';
import { SmoothScrollService } from '../../core/smooth-scroll.service';

@Component({
  selector: 'app-back-to-top',
  imports: [LucideAngularModule],
  template: `
    @if (visible() && state.intro() === 'done') {
      <button type="button" class="top" (click)="scroll.scrollTo(0)" [attr.aria-label]="copy.backToTop.en + ' · ' + copy.backToTop.ar" [title]="copy.backToTop.en + ' · ' + copy.backToTop.ar">
        <lucide-icon [img]="icon" [size]="18" [strokeWidth]="1.5" />
      </button>
    }
  `,
  styles: [
    `
      :host { position: fixed; left: max(1rem, env(safe-area-inset-left)); bottom: max(1.1rem, env(safe-area-inset-bottom)); z-index: 80; }
      .top {
        display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%;
        color: var(--gold-light); background: rgba(20, 12, 9, 0.7); border: 1px solid rgba(217, 190, 140, 0.4);
        backdrop-filter: blur(10px); box-shadow: 0 10px 30px -10px rgba(0,0,0,.7);
        transition: transform .5s var(--ease-out), border-color .3s; animation: fade-in .5s ease both;
      }
      .top:hover { transform: translateY(-3px); border-color: var(--gold); }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackToTopComponent {
  readonly copy = WEDDING.copy;
  readonly icon = ArrowUp;
  readonly visible = signal(false);
  readonly scroll = inject(SmoothScrollService);
  readonly state = inject(AppStateService);

  constructor() {
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);
    zone.runOutsideAngular(() => {
      const onScroll = () => {
        const next = window.scrollY > window.innerHeight * 0.9;
        if (next !== this.visible()) zone.run(() => this.visible.set(next));
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }
}
