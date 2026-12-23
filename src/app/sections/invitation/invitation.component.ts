import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING, formattedTime, initials } from '../../config/wedding.config';
import { OrnamentComponent } from '../../shared/ornament.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-invitation',
  imports: [OrnamentComponent, RevealDirective],
  templateUrl: './invitation.component.html',
  styleUrl: './invitation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvitationComponent {
  readonly cfg = WEDDING;
  readonly copy = WEDDING.copy;
  readonly initials = initials();
  readonly time = formattedTime();
}
