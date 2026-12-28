import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Chip } from '../../components/chip/chip';
import { Zoomable } from '../../components/image-viewer/zoomable';
import { HANDFUL } from '../../database/handful';
import { CASE_STUDY, HANDFUL_PAGE } from '../../i18n/case-studies';
import { AssetPathPipe } from '../../pipes/asset-path-pipe';

/** Short case study without tabs. Phone screenshots come from the public demo. */
@Component({
  selector: 'app-handful',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, Chip, Zoomable, AssetPathPipe],
  templateUrl: './handful.html',
  styleUrl: './handful.scss',
})
export class Handful {
  protected readonly t = HANDFUL_PAGE;
  protected readonly common = CASE_STUDY;
  readonly project = HANDFUL;
}
