import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PROJECTS } from '../../database/projects';
import { HomeProjects } from '../home/sections/home-projects';
import { Projects } from './projects';

describe('Projects', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  const titles = (element: HTMLElement) =>
    [...element.querySelectorAll('.project-title')].map((title) => title.textContent?.trim());

  it('shows every project exactly once', async () => {
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    expect(titles(fixture.nativeElement).sort()).toEqual(PROJECTS.map((p) => p.title).sort());
  });

  it('shows only featured projects on the home page, with a link to the full list', async () => {
    const fixture = TestBed.createComponent(HomeProjects);
    await fixture.whenStable();
    const featured = PROJECTS.filter((p) => p.featured).map((p) => p.title);
    expect(featured.length).toBeGreaterThan(0);
    expect(titles(fixture.nativeElement)).toEqual(featured);
    expect(fixture.nativeElement.querySelector('a[href="/projects"]')).not.toBeNull();
  });
});
