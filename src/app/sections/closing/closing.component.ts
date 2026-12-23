import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING } from '../../config/wedding.config';
import { GoldParticlesComponent } from '../../shared/gold-particles.component';
import { OrnamentComponent } from '../../shared/ornament.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-closing',
  imports: [GoldParticlesComponent, OrnamentComponent, RevealDirective],
  templateUrl: './closing.component.html',
  styleUrl: './closing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClosingComponent {
  readonly cfg = WEDDING;
  readonly copy = WEDDING.copy;
  readonly year = new Date().getFullYear();
}
