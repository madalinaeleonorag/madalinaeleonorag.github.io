import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Chip } from '../../components/chip/chip';
import { Zoomable } from '../../components/image-viewer/zoomable';
import { HEALTHAPP } from '../../database/healthapp';
import { CASE_STUDY, HEALTHAPP_PAGE } from '../../i18n/case-studies';
import { AssetPathPipe } from '../../pipes/asset-path-pipe';

/** Short case study without tabs, like Knownstate. Screenshots come from the public demo. */
@Component({
  selector: 'app-healthapp',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, Chip, Zoomable, AssetPathPipe],
  templateUrl: './healthapp.html',
  styleUrl: './healthapp.scss',
})
export class Healthapp {
  protected readonly t = HEALTHAPP_PAGE;
  protected readonly common = CASE_STUDY;
  readonly project = HEALTHAPP;
}
