import { Project, ProjectGroup } from '../interfaces/project';

/** Sections of /projects, in display order. */
export const PROJECT_GROUPS: { id: ProjectGroup; label: string }[] = [
  { id: 'product', label: 'Product case studies' },
  { id: 'thesis', label: 'Thesis projects' },
  { id: 'hackathon', label: 'Hackathon prototypes' },
];

/** In display order: the first three are also on the home page. */
export const PROJECTS: Project[] = [
  {
    id: 'dosememo',
    title: 'DoseMemo',
    type: 'Product Case Study · In Progress',
    group: 'product',
    description:
      "An offline-first, privacy-first medication app for treatment plans that don't fit a simple daily reminder. From problem discovery and market analysis to a composable schedule rule engine and native reminders, in daily use on Android, with a live web demo while it waits for Google Play.",
    techStack: ['Angular 21', 'Signals', 'Ionic', 'Capacitor', 'Product Discovery'],
    imageUrl: 'dosememo/preview.webp',
    caseStudyUrl: '/projects/dosememo',
    liveUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev',
  },
  {
    id: 'knownstate',
    title: 'Knownstate',
    type: 'Product Idea · Status Hub',
    group: 'product',
    description:
      'One place to see where 18 parallel projects stand: releases, tickets, pull requests, environments and blockers. It replaced an Obsidian vault and the summaries I wrote whenever someone asked about a project, and lets leads and managers follow the same work.',
    techStack: ['Product Thinking', 'Angular 21', 'Signals', 'Node.js', 'GitHub and Jira APIs'],
    imageUrl: 'knownstate/home.webp',
    caseStudyUrl: '/projects/knownstate',
    liveUrl: 'https://knownstate-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'healthapp',
    title: 'HealthApp',
    type: 'Personal Product · Health Record',
    group: 'product',
    description:
      'A personal health record that brings consultations, lab results and medical documents from every clinic into one place: each value over time with its own lab\'s range, one search, and the check-ups that are due. Local-first: online, the data stays in the browser tab and leaves only as a file I download.',
    techStack: ['Angular 21', 'Signals', 'IndexedDB', 'Local-first', 'Accessibility'],
    imageUrl: 'healthapp/home.webp',
    caseStudyUrl: '/projects/healthapp',
    liveUrl: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'university-rating',
    title: 'UniversityRating',
    type: "Master's Thesis · 2020",
    group: 'thesis',
    description:
      'A platform for comparing Romanian universities, faculties and study programmes, with three roles: students, verified university representatives and administrators. Every review goes through sentiment analysis in Azure Text Analytics before it is published, and negative ones wait for an administrator.',
    techStack: ['Angular', 'TypeScript', 'Azure Text Analytics (AI)', 'Firestore', 'Google Maps API'],
    imageUrl: 'university-rating.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/UniversityRating',
    caseStudyUrl: '/projects/university-rating',
  },
  {
    id: 'waffic',
    title: 'Waffic',
    type: "Bachelor's Thesis · 2018",
    group: 'thesis',
    description:
      'Weather and traffic in one web app: a driving route on the map with live weather at the start and the destination, a travel history, paid map pins for businesses with nearby alerts, and an admin area with statistics. Real-time state kept in sync with Firebase.',
    techStack: ['Vue.js', 'Vuex', 'Firebase', 'Google Maps API', 'AccuWeather API'],
    imageUrl: 'waffic-preview.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/Waffic',
    caseStudyUrl: '/projects/waffic',
  },
  {
    id: 'hackathons',
    title: 'Award-Winning Prototypes',
    type: 'DevHacks & Rau-DevHack (1st & 2nd Place)',
    group: 'hackathon',
    description:
      'Rapidly engineered, high-performance prototypes developed under extreme time constraints. Projects like RapJobs, PhotoBooking, and SmileSharing demonstrate the ability to quickly bootstrap robust UI architectures, integrate external services, and deliver polished UX/UI within 24-48 hours.',
    techStack: ['Angular', 'Rapid Prototyping', 'UX/UI Architecture', 'Third-party APIs'],
    imageUrl: 'hackathons.webp',
    githubUrl:
      'https://github.com/madalinaeleonorag?tab=repositories&q=hackathon&type=&language=&sort=',
  },
];
