import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectList } from '../../../components/project-list/project-list';
import { PROJECTS } from '../../../database/projects';

/** The featured projects only; the full list is on /projects. */
@Component({
  selector: 'app-home-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProjectList],
  template: `
    <app-project-list [projects]="featured" />
    <a class="btn btn-secondary" routerLink="/projects">See all projects and case studies →</a>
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
  readonly featured = PROJECTS.filter((project) => project.featured);
}
