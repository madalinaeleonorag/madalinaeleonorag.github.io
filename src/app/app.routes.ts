import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, RedirectCommand, Router, Routes } from '@angular/router';
import { UI } from './i18n/ui';
import { Home } from './pages/home/home';

const { routes: t } = UI;

// Each page sets `title` and `data.description`; services/seo.ts turns them into the
// description, canonical and social preview tags of the prerendered HTML.
export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: t.home.title,
    data: {
      description: t.home.description,
    },
  },
  {
    path: 'work-experience',
    loadComponent: () =>
      import('./pages/work-experience/work-experience').then((m) => m.WorkExperience),
    title: t.experience.title,
    data: {
      breadcrumb: t.experience.breadcrumb,
      description: t.experience.description,
    },
  },
  {
    // One page per role. The resolvers load the role data only when this page opens; an
    // unknown company goes back to the overview. Prerendered for every role
    // (app.routes.server.ts).
    path: 'work-experience/:company',
    loadComponent: () => import('./pages/work-experience/job/job').then((m) => m.Job),
    title: async (route) => {
      const job = (await import('./pages/work-experience/jobs')).findJob(route.params['company']);
      return job ? t.job.title(job.role, job.company) : '';
    },
    resolve: {
      breadcrumb: async (route: ActivatedRouteSnapshot) => {
        const router = inject(Router);
        const job = (await import('./pages/work-experience/jobs')).findJob(
          route.params['company'],
        );
        return job?.company ?? new RedirectCommand(router.parseUrl('/work-experience'));
      },
      description: async (route: ActivatedRouteSnapshot) => {
        const job = (await import('./pages/work-experience/jobs')).findJob(
          route.params['company'],
        );
        if (!job) {
          return '';
        }
        return t.job.description(
          job.role,
          job.company,
          job.start,
          job.end,
          job.assignments.length,
          job.techStack.slice(0, 5).join(', '),
        );
      },
    },
    data: { breadcrumbParent: { label: t.experience.breadcrumb, link: '/work-experience' } },
  },
  {
    path: 'reviews',
    loadComponent: () => import('./pages/reviews/reviews').then((m) => m.Reviews),
    title: t.reviews.title,
    data: {
      breadcrumb: t.reviews.breadcrumb,
      description: t.reviews.description,
    },
  },
  {
    path: 'projects',
    loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects),
    title: t.projects.title,
    data: {
      breadcrumb: t.projects.breadcrumb,
      description: t.projects.description,
    },
  },
  {
    path: 'projects/dosememo',
    loadComponent: () => import('./pages/dosememo/dosememo').then((m) => m.DoseMemo),
    title: t.dosememo.title,
    data: {
      breadcrumb: 'DoseMemo',
      breadcrumbParent: { label: t.projects.breadcrumb, link: '/projects' },
      description: t.dosememo.description,
      previewImage: 'previews/dosememo.png',
    },
  },
  {
    path: 'projects/knownstate',
    loadComponent: () => import('./pages/knownstate/knownstate').then((m) => m.Knownstate),
    title: t.knownstate.title,
    data: {
      breadcrumb: 'Knownstate',
      noEmployer: true,
      breadcrumbParent: { label: t.projects.breadcrumb, link: '/projects' },
      description: t.knownstate.description,
      previewImage: 'previews/knownstate.png',
    },
  },
  {
    path: 'projects/healthapp',
    loadComponent: () => import('./pages/healthapp/healthapp').then((m) => m.Healthapp),
    title: t.healthapp.title,
    data: {
      breadcrumb: 'HealthApp',
      breadcrumbParent: { label: t.projects.breadcrumb, link: '/projects' },
      description: t.healthapp.description,
      previewImage: 'previews/healthapp.png',
    },
  },
  {
    path: 'projects/handful',
    loadComponent: () => import('./pages/handful/handful').then((m) => m.Handful),
    title: t.handful.title,
    data: {
      breadcrumb: 'Handful',
      breadcrumbParent: { label: t.projects.breadcrumb, link: '/projects' },
      description: t.handful.description,
      previewImage: 'previews/handful-web.png',
    },
  },
  // Addresses from before the renames (14 and 16 December 2026) keep working.
  { path: 'projects/platform-hub', redirectTo: '/projects/knownstate', pathMatch: 'full' },
  { path: 'projects/dosesync', redirectTo: '/projects/dosememo', pathMatch: 'full' },
  { path: 'projects/dosesync/privacy', redirectTo: '/projects/dosememo/privacy', pathMatch: 'full' },
  { path: 'projects/dosesync/terms', redirectTo: '/projects/dosememo/terms', pathMatch: 'full' },
  {
    path: 'projects/waffic',
    loadComponent: () =>
      import('./pages/project-case-study/project-case-study').then((m) => m.ProjectCaseStudy),
    title: t.waffic.title,
    data: {
      breadcrumb: 'Waffic',
      breadcrumbParent: { label: t.projects.breadcrumb, link: '/projects' },
      caseStudy: 'waffic',
      description: t.waffic.description,
      previewImage: 'previews/waffic.png',
    },
  },
  {
    path: 'projects/university-rating',
    loadComponent: () =>
      import('./pages/project-case-study/project-case-study').then((m) => m.ProjectCaseStudy),
    title: t.universityRating.title,
    data: {
      breadcrumb: 'UniversityRating',
      breadcrumbParent: { label: t.projects.breadcrumb, link: '/projects' },
      caseStudy: 'university-rating',
      description: t.universityRating.description,
      previewImage: 'previews/university-rating.png',
    },
  },
  {
    path: 'projects/dosememo/privacy',
    loadComponent: () =>
      import('./pages/dosememo-legal/dosememo-legal').then((m) => m.DoseMemoLegal),
    title: t.privacy.title,
    data: {
      breadcrumb: t.privacy.title,
      document: 'privacy',
      description: t.privacy.description,
    },
  },
  {
    path: 'projects/dosememo/terms',
    loadComponent: () =>
      import('./pages/dosememo-legal/dosememo-legal').then((m) => m.DoseMemoLegal),
    title: t.terms.title,
    data: {
      breadcrumb: t.terms.title,
      document: 'terms',
      description: t.terms.description,
    },
  },
  // `/404` is prerendered to 404/index.html and copied to 404.html (scripts/copy-404.mjs), which
  // GitHub Pages serves for any missing URL. `**` shows the same page for unknown in-app links.
  ...['404', '**'].map((path) => ({
    path,
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: t.notFound.title,
    data: { breadcrumb: t.notFound.breadcrumb, noindex: true },
  })),
];
