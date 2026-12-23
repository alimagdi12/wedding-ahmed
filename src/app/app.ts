import { AfterViewInit, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { WEDDING } from './config/wedding.config';
import { AppStateService } from './core/app-state.service';
import { MotionService } from './core/motion.service';
import { SmoothScrollService } from './core/smooth-scroll.service';
import { ClosingComponent } from './sections/closing/closing.component';
import { CountdownComponent } from './sections/countdown/countdown.component';
import { DetailsComponent } from './sections/details/details.component';
import { FilmComponent } from './sections/film/film.component';
import { GalleryComponent } from './sections/gallery/gallery.component';
import { HeroComponent } from './sections/hero/hero.component';
import { InterludeComponent } from './sections/interlude/interlude.component';
import { IntroComponent } from './sections/intro/intro.component';
import { InvitationComponent } from './sections/invitation/invitation.component';
import { BackToTopComponent } from './ui/back-to-top/back-to-top.component';
import { MusicControlComponent } from './ui/music-control/music-control.component';

@Component({
  selector: 'app-root',
  imports: [
    IntroComponent,
    HeroComponent,
    InvitationComponent,
    CountdownComponent,
    GalleryComponent,
    FilmComponent,
    InterludeComponent,
    DetailsComponent,
    ClosingComponent,
    MusicControlComponent,
    BackToTopComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements AfterViewInit {
  readonly cfg = WEDDING;
  readonly state = inject(AppStateService);
  readonly showFilm = WEDDING.media.film.enabled;

  private readonly scroll = inject(SmoothScrollService);
  private readonly motion = inject(MotionService);

  constructor() {
    const { groom, bride } = WEDDING.couple;
    inject(Title).setTitle(`${groom.en} & ${bride.en} · ${WEDDING.event.dateFull.en} — دعوة زفاف`);
    inject(Meta).updateTag({
      name: 'description',
      content: `${groom.en} & ${bride.en} invite you to their wedding — ${WEDDING.event.dateFull.en}, ${WEDDING.venue.name.en}. ${groom.ar} و ${bride.ar} يدعوانكم لمشاركتهما ليلة العمر.`,
    });
    if (!WEDDING.intro.enabled) this.state.intro.set('done');
  }

  ngAfterViewInit(): void {
    this.scroll.init();
    if (this.state.intro() !== 'done') {
      this.scroll.stop();
      window.scrollTo(0, 0);
    }
    // Fonts and images settle after first paint — re-measure scroll positions then.
    document.fonts?.ready.then(() => this.motion.refresh());
  }

  onIntroDone(): void {
    this.scroll.start();
    this.motion.refresh();
  }
}
