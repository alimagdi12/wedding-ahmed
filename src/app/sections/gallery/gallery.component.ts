import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal } from '@angular/core';
import { ChevronLeft, ChevronRight, LucideAngularModule, X } from 'lucide-angular';
import { Photo, WEDDING } from '../../config/wedding.config';
import { SmoothScrollService } from '../../core/smooth-scroll.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeadingComponent } from '../../shared/section-heading.component';

@Component({
  selector: 'app-gallery',
  imports: [SectionHeadingComponent, RevealDirective, LucideAngularModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryComponent {
  readonly copy = WEDDING.copy;
  readonly photos: readonly Photo[] = WEDDING.media.gallery;
  readonly icons = { X, ChevronLeft, ChevronRight };

  readonly index = signal<number | null>(null);
  readonly current = computed(() => {
    const i = this.index();
    return i === null ? null : this.photos[i];
  });
  readonly hasMany = this.photos.length > 1;

  private readonly scroll = inject(SmoothScrollService);
  private touchX = 0;

  open(i: number): void {
    this.index.set(i);
    this.scroll.stop();
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.index.set(null);
    this.scroll.start();
    document.body.style.overflow = '';
  }

  next(step = 1): void {
    const i = this.index();
    if (i === null || !this.hasMany) return;
    this.index.set((i + step + this.photos.length) % this.photos.length);
  }

  onTouchStart(e: TouchEvent): void {
    this.touchX = e.touches[0]?.clientX ?? 0;
  }

  onTouchEnd(e: TouchEvent): void {
    const dx = (e.changedTouches[0]?.clientX ?? 0) - this.touchX;
    if (Math.abs(dx) > 48) this.next(dx < 0 ? 1 : -1);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (this.index() === null) return;
    if (e.key === 'Escape') this.close();
    if (e.key === 'ArrowRight') this.next(1);
    if (e.key === 'ArrowLeft') this.next(-1);
  }
}
