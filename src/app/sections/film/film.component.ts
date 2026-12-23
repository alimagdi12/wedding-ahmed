import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { LucideAngularModule, Maximize2, Play } from 'lucide-angular';
import { WEDDING } from '../../config/wedding.config';
import { MusicService } from '../../core/music.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeadingComponent } from '../../shared/section-heading.component';

@Component({
  selector: 'app-film',
  imports: [SectionHeadingComponent, RevealDirective, LucideAngularModule],
  templateUrl: './film.component.html',
  styleUrl: './film.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilmComponent {
  readonly copy = WEDDING.copy;
  readonly film = WEDDING.media.film;
  readonly icons = { Play, Maximize2 };

  readonly started = signal(false);
  readonly playing = signal(false);

  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  private readonly frame = viewChild.required<ElementRef<HTMLElement>>('frame');
  private readonly music = inject(MusicService);

  async play(): Promise<void> {
    const v = this.video().nativeElement;
    this.started.set(true);
    try {
      await v.play();
    } catch {
      /* the native controls remain available */
    }
  }

  onPlay(): void {
    this.playing.set(true);
    this.music.duck(true);
  }

  onPause(): void {
    this.playing.set(false);
    this.music.duck(false);
  }

  onEnded(): void {
    this.playing.set(false);
    this.started.set(false);
    this.music.duck(false);
  }

  fullscreen(): void {
    const v = this.video().nativeElement as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    const frame = this.frame().nativeElement;
    if (frame.requestFullscreen) {
      void frame.requestFullscreen();
    } else if (v.webkitEnterFullscreen) {
      v.webkitEnterFullscreen();
    }
    if (!this.started()) void this.play();
  }
}
