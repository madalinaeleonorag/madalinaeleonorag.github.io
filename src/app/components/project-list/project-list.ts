import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UI } from '../../i18n/ui';
import { Project } from '../../interfaces/project';
import { AssetPathPipe } from '../../pipes/asset-path-pipe';
import { Analytics } from '../../services/analytics';
import { Chip } from '../chip/chip';
import { Zoomable } from '../image-viewer/zoomable';

/**
 * Project cards, used on the home page and on /projects. A project with a case study gives its
 * image the view-transition-name `project-<id>`; the case study hero uses the same name, so the
 * image moves into place when the case study opens. Show each project only once per page.
 */
@Component({
  selector: 'app-project-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Chip, Zoomable, AssetPathPipe],
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
})
export class ProjectList {
  readonly projects = input.required<Project[]>();
  protected readonly t = UI.projects;
  private readonly analytics = inject(Analytics);

  trackOutbound(url: string) {
    this.analytics.trackEvent('outbound-link', url);
  }
}
