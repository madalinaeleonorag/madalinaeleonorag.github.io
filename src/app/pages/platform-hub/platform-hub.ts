import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Chip } from '../../components/chip/chip';
import { Zoomable } from '../../components/image-viewer/zoomable';
import { PLATFORM_HUB } from '../../database/platform-hub';
import { AssetPathPipe } from '../../pipes/asset-path-pipe';

/** Single-page case study, without tabs. */
@Component({
  selector: 'app-platform-hub',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, Chip, Zoomable, AssetPathPipe],
  templateUrl: './platform-hub.html',
  styleUrl: './platform-hub.scss',
})
export class PlatformHub {
  readonly project = PLATFORM_HUB;
}
