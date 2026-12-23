import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Gilded divider: hairlines, a central diamond and two small leaf curls. */
@Component({
  selector: 'app-ornament',
  template: `
    <svg [attr.width]="width()" viewBox="0 0 240 28" fill="none" aria-hidden="true" class="ornament">
      <path d="M0 14h86" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" opacity="0.8" />
      <path d="M154 14h86" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" opacity="0.8" />
      <path d="M96 14c6-7 14-7 20 0-6 7-14 7-20 0z" stroke="currentColor" stroke-width="0.8" />
      <path d="M124 14c6-7 14-7 20 0-6 7-14 7-20 0z" stroke="currentColor" stroke-width="0.8" />
      <path d="M120 6l6 8-6 8-6-8z" fill="currentColor" />
      <circle cx="90" cy="14" r="1.6" fill="currentColor" />
      <circle cx="150" cy="14" r="1.6" fill="currentColor" />
    </svg>
  `,
  styles: [
    `
      :host { display: inline-flex; justify-content: center; color: var(--gold); line-height: 0; }
      .ornament { max-width: 100%; height: auto; }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrnamentComponent {
  readonly width = input(240);
}
