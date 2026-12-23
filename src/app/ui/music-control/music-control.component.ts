import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideAngularModule, Music, Pause } from 'lucide-angular';
import { WEDDING } from '../../config/wedding.config';
import { AppStateService } from '../../core/app-state.service';
import { MusicService } from '../../core/music.service';

/** Floating gold music toggle with a tiny equaliser while playing. */
@Component({
  selector: 'app-music-control',
  imports: [LucideAngularModule],
  template: `
    @if (music.available() && state.intro() === 'done') {
      <button
        type="button"
        class="control"
        [class.control--playing]="music.playing()"
        (click)="music.toggle()"
        [attr.aria-pressed]="music.playing()"
        [attr.aria-label]="label().en + ' · ' + label().ar"
        [title]="label().en + ' · ' + label().ar"
      >
        <span class="control__ring" aria-hidden="true"></span>
        @if (music.playing()) {
          <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        } @else {
          <lucide-icon [img]="icons.Music" [size]="18" [strokeWidth]="1.5" />
        }
      </button>
    }
  `,
  styles: [
    `
      :host { position: fixed; right: max(1rem, env(safe-area-inset-right)); bottom: max(1.1rem, env(safe-area-inset-bottom)); z-index: 80; }
      .control {
        position: relative; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%;
        color: var(--gold-light); background: rgba(20, 12, 9, 0.75); border: 1px solid rgba(217, 190, 140, 0.5);
        backdrop-filter: blur(10px); box-shadow: 0 10px 30px -10px rgba(0,0,0,.7);
        transition: transform .5s var(--ease-out), border-color .3s; animation: fade-in .8s ease both;
      }
      .control:hover { transform: translateY(-2px); border-color: var(--gold); }
      .control__ring { position: absolute; inset: -5px; border-radius: 50%; border: 1px solid rgba(217,190,140,.45); opacity: 0; }
      .control--playing .control__ring { animation: ring 2.8s ease-out infinite; }
      @keyframes ring { 0% { transform: scale(.9); opacity: .8; } 100% { transform: scale(1.5); opacity: 0; } }
      .eq { display: flex; align-items: flex-end; gap: 3px; height: 18px; }
      .eq i { width: 3px; background: linear-gradient(180deg, var(--gold-light), var(--gold)); border-radius: 2px; animation: eq 1.1s ease-in-out infinite; }
      .eq i:nth-child(1) { height: 60%; animation-delay: 0s; }
      .eq i:nth-child(2) { height: 100%; animation-delay: .25s; }
      .eq i:nth-child(3) { height: 45%; animation-delay: .5s; }
      .eq i:nth-child(4) { height: 80%; animation-delay: .15s; }
      @keyframes eq { 0%, 100% { transform: scaleY(.35); } 50% { transform: scaleY(1); } }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MusicControlComponent {
  readonly music = inject(MusicService);
  readonly state = inject(AppStateService);
  readonly icons = { Music, Pause };
  readonly label = () => (this.music.playing() ? WEDDING.copy.musicOn : WEDDING.copy.musicOff);
}
