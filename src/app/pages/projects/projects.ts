import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectList } from '../../components/project-list/project-list';
import { PROJECTS, PROJECT_GROUPS } from '../../database/projects';
import { UI } from '../../i18n/ui';
import { Analytics } from '../../services/analytics';

/** All projects, grouped by kind; each card opens its case study. */
@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectList],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  readonly groups = PROJECT_GROUPS.map((group) => ({
    ...group,
    projects: PROJECTS.filter((project) => project.group === group.id),
  })).filter((group) => group.projects.length);

  protected readonly t = UI.projects;
  private readonly analytics = inject(Analytics);

  trackOutbound(url: string) {
    this.analytics.trackEvent('outbound-link', url);
  }
}
