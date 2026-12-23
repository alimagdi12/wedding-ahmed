import { ChangeDetectionStrategy, Component, DestroyRef, NgZone, computed, inject, signal } from '@angular/core';
import { WEDDING, weddingDateTime } from '../../config/wedding.config';
import { GoldParticlesComponent } from '../../shared/gold-particles.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeadingComponent } from '../../shared/section-heading.component';

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function remaining(target: Date): Remaining {
  const total = Math.max(0, target.getTime() - Date.now());
  const s = Math.floor(total / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    total,
  };
}

@Component({
  selector: 'app-countdown',
  imports: [SectionHeadingComponent, RevealDirective, GoldParticlesComponent],
  templateUrl: './countdown.component.html',
  styleUrl: './countdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountdownComponent {
  readonly copy = WEDDING.copy;
  readonly cfg = WEDDING;
  private readonly target = weddingDateTime();
  private readonly zone = inject(NgZone);

  readonly left = signal<Remaining>(remaining(this.target));
  readonly finished = computed(() => this.left().total <= 0);

  readonly units = computed(() => {
    const l = this.left();
    return [
      { key: 'days', value: l.days, digits: this.pad(l.days, l.days > 99 ? 3 : 2), label: this.copy.labels.days },
      { key: 'hours', value: l.hours, digits: this.pad(l.hours, 2), label: this.copy.labels.hours },
      { key: 'minutes', value: l.minutes, digits: this.pad(l.minutes, 2), label: this.copy.labels.minutes },
      { key: 'seconds', value: l.seconds, digits: this.pad(l.seconds, 2), label: this.copy.labels.seconds },
    ];
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    // Tick outside Angular, re-enter only to update the signal once per second.
    this.zone.runOutsideAngular(() => {
      const id = window.setInterval(() => {
        const next = remaining(this.target);
        this.zone.run(() => this.left.set(next));
        if (next.total <= 0) window.clearInterval(id);
      }, 1000);
      destroyRef.onDestroy(() => window.clearInterval(id));
    });
  }

  private pad(n: number, width: number): string[] {
    return n.toString().padStart(width, '0').split('');
  }
}
