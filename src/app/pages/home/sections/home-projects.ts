import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectList } from '../../../components/project-list/project-list';
import { PROJECTS } from '../../../database/projects';
import { UI } from '../../../i18n/ui';

/** The first three projects in the list; all of them are on /projects. */
@Component({
  selector: 'app-home-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProjectList],
  template: `
    <app-project-list [projects]="projects" />
    <a class="btn btn-secondary" routerLink="/projects">{{ label }} →</a>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-lg);
      width: 100%;
    }
  `,
})
export class HomeProjects {
  protected readonly label = UI.home.allProjects;
  readonly projects = PROJECTS.slice(0, 3);
}
