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
    techStack: ['Angular 22', 'Signals', 'Ionic', 'Capacitor', 'Product Discovery'],
    imageUrl: 'dosememo/preview.webp',
    caseStudyUrl: '/projects/dosememo',
    liveUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/',
    liveIsSite: true,
  },
  {
    id: 'knownstate',
    title: 'Knownstate',
    type: 'Product Idea · Status Hub',
    group: 'product',
    description:
      'One place to see where 18 parallel projects stand: releases, tickets, pull requests, environments and blockers. It replaced an Obsidian vault and the summaries I wrote whenever someone asked about a project, and lets leads and managers follow the same work.',
    techStack: ['Product Thinking', 'Angular 22', 'Signals', 'Node.js', 'GitHub and Jira APIs'],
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
      "A personal health record that brings consultations, lab results and medical documents from every clinic into one place: each value over time with its own lab's range, one search, and the check-ups that are due. Local-first: online, the data stays in the browser tab and leaves only as a file I download.",
    techStack: ['Angular 22', 'Signals', 'IndexedDB', 'Local-first', 'Accessibility'],
    imageUrl: 'healthapp/home.webp',
    caseStudyUrl: '/projects/healthapp',
    liveUrl: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'handful',
    title: 'Handful',
    type: 'Personal Product · Web App',
    group: 'product',
    description:
      'A yearly goal tracker that keeps every idea but lets you work on only three to five at once. A calendar of the month and the year, and levels and quests for those who want them. No streaks to lose. It runs on a computer, installs on a phone, works offline and needs no account.',
    techStack: ['Angular 22', 'Signals', 'Ionic', 'PWA', 'Firebase'],
    imageUrl: 'handful/preview.webp',
    caseStudyUrl: '/projects/handful',
    liveUrl: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'university-rating',
    title: 'UniversityRating',
    type: "Master's Thesis · 2020",
    group: 'thesis',
    description:
      'A platform for comparing Romanian universities, faculties and study programmes, with three roles: students, verified university representatives and administrators. Every review goes through sentiment analysis in Azure Text Analytics before it is published, and negative ones wait for an administrator.',
    techStack: [
      'Angular',
      'TypeScript',
      'Azure Text Analytics (AI)',
      'Firestore',
      'Google Maps API',
    ],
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
    id: 'rapjobs',
    title: 'RapJobs',
    type: 'Hackathon · DevHacks 2018 · 1st place',
    group: 'hackathon',
    description:
      "A job search app that matches candidates with employers through a personality test. Search jobs and companies by location, industry, benefits and job type, read each employer's page, and use your profile as your CV, so applying takes one step.",
    techStack: ['Vue.js', 'Vuex', 'Vuetify', 'Firebase'],
    imageUrl: 'hackathons/rapjobs.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/RapJobs-Hipo-DevHack-Hackathon',
  },
  {
    id: 'photobooking',
    title: 'PhotoBooking',
    type: 'Hackathon · RAU-DevHack 2019 · 2nd place',
    group: 'hackathon',
    description:
      "Recommends a photographer for an event from the customer's visual preferences, budget and dates, through a short test. Customers and photographers each have their own account, profile and list of requests with their status.",
    techStack: ['Vue.js', 'Vuex', 'Vuetify', 'Firebase'],
    imageUrl: 'hackathons/photobooking.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/PhotoBooking-URA-RauDevHack-Hackathon',
  },
  {
    id: 'learningleague',
    title: 'LearningLeague',
    type: 'Hackathon · DevHacks 2020',
    group: 'hackathon',
    description:
      'An e-learning platform for teachers and students: shared resources with privacy settings, classrooms with chat, voice and video calls and screen sharing, courses and tests. Students see only what a teacher shares with them.',
    techStack: ['Vue.js', 'Vuex', 'Vuetify', 'Firebase', 'CometChat'],
    imageUrl: 'hackathons/learningleague.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/LearningLeague-Hipo-DevHack-Hackathon',
  },
  {
    id: 'smilesharing',
    title: 'SmileSharing',
    type: 'Hackathon · Do IT Girls!, powered by Microsoft',
    group: 'hackathon',
    description:
      'A ride-sharing app: browse rides filtered by departure, destination or car, see the recommended route on the map, book a seat, or offer a ride of your own. Each profile lists the rides as driver and as passenger.',
    techStack: ['Vue.js', 'Vuetify', 'Google Maps API', 'Firebase'],
    imageUrl: 'hackathons/smilesharing.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/SmileSharingApp-Microsoft-DoITGirls-Hackathon',
  },
];
