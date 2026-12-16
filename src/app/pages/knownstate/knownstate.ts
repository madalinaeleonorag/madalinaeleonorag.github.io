import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Chip } from '../../components/chip/chip';
import { Zoomable } from '../../components/image-viewer/zoomable';
import { KNOWNSTATE } from '../../database/knownstate';
import { AssetPathPipe } from '../../pipes/asset-path-pipe';

/** Single-page case study, without tabs. */
@Component({
  selector: 'app-knownstate',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, Chip, Zoomable, AssetPathPipe],
  templateUrl: './knownstate.html',
  styleUrl: './knownstate.scss',
})
export class Knownstate {
  readonly project = KNOWNSTATE;
}
