import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PLATFORM_HUB } from '../../database/platform-hub';

/** Short, single-page case study of an internal tool (no tabs, text only). */
@Component({
  selector: 'app-platform-hub',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './platform-hub.html',
  styleUrl: './platform-hub.scss',
})
export class PlatformHub {
  readonly project = PLATFORM_HUB;
}
