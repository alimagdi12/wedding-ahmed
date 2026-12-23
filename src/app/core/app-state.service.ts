import { Injectable, computed, signal } from '@angular/core';

export type IntroState = 'playing' | 'opening' | 'done';

/** Tiny shared state: where the cinematic intro currently is. */
@Injectable({ providedIn: 'root' })
export class AppStateService {
  readonly intro = signal<IntroState>('playing');
  /** true as soon as the doors start opening — the hero starts its entrance then */
  readonly revealed = computed(() => this.intro() !== 'playing');
}
