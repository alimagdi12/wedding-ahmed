import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CalendarDays, Clock, LucideAngularModule, MapPin, Navigation, Sun } from 'lucide-angular';
import { WEDDING, formattedTime } from '../../config/wedding.config';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeadingComponent } from '../../shared/section-heading.component';

@Component({
  selector: 'app-details',
  imports: [SectionHeadingComponent, RevealDirective, LucideAngularModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailsComponent {
  readonly cfg = WEDDING;
  readonly copy = WEDDING.copy;
  readonly time = formattedTime();
  readonly icons = { Sun, CalendarDays, Clock, MapPin, Navigation };
  readonly mapUrl: SafeResourceUrl | null;

  constructor() {
    const sanitizer = inject(DomSanitizer);
    this.mapUrl = WEDDING.venue.showEmbeddedMap ? sanitizer.bypassSecurityTrustResourceUrl(WEDDING.venue.mapEmbedUrl) : null;
  }
}
