import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Bilingual } from '../config/wedding.config';
import { OrnamentComponent } from './ornament.component';
import { RevealDirective } from './reveal.directive';

/** Bilingual section title: English serif + Arabic calligraphic display, with ornament. */
@Component({
  selector: 'app-section-heading',
  imports: [OrnamentComponent, RevealDirective],
  template: `
    <header class="heading" [class.heading--light]="tone() === 'light'" appReveal="stagger" [revealStagger]="0.14">
      @if (eyebrow()) {
        <p class="eyebrow">{{ eyebrow() }}</p>
      }
      <h2 class="heading__en en">{{ title().en }}</h2>
      <h2 class="heading__ar ar ar-display" dir="rtl" lang="ar">{{ title().ar }}</h2>
      <app-ornament [width]="200" />
      @if (subtitle(); as sub) {
        <p class="heading__sub en">{{ sub.en }}</p>
        <p class="heading__sub ar" dir="rtl" lang="ar">{{ sub.ar }}</p>
      }
    </header>
  `,
  styles: [
    `
      .heading {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.35rem;
        margin-bottom: clamp(2.5rem, 6vw, 4rem);
        color: var(--ink);
      }
      .heading--light { color: var(--ivory); }
      .eyebrow { margin-bottom: 0.6rem; }
      .heading__en {
        margin: 0;
        font-weight: 300;
        font-size: clamp(2.2rem, 6vw, 3.6rem);
        letter-spacing: 0.04em;
        line-height: 1.1;
      }
      .heading__ar {
        margin: 0 0 0.6rem;
        font-weight: 400;
        font-size: clamp(1.7rem, 4.6vw, 2.6rem);
        line-height: 1.5;
        color: var(--gold-deep);
      }
      .heading--light .heading__ar { color: var(--champagne); }
      .heading__sub {
        margin: 0;
        max-width: 38rem;
        opacity: 0.8;
        font-size: 1.05rem;
      }
      .heading__sub.en { margin-top: 1rem; font-style: italic; }
      app-ornament { margin-block: 0.2rem 0.4rem; }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeadingComponent {
  readonly title = input.required<Bilingual>();
  readonly subtitle = input<Bilingual | null>(null);
  readonly eyebrow = input('');
  readonly tone = input<'dark' | 'light'>('dark');
}
