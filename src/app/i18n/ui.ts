// Interface texts in English. The Romanian build replaces this file with ui.ro.ts (see
// `fileReplacements` in angular.json), so both files must export the same names and keys;
// i18n/translations.spec.ts checks that. Long page content is in database/ and database/ro/.

export type Language = 'en' | 'ro';

/** Language of this build. English is served at `/`, Romanian at `/ro/`. */
export const LANGUAGE = 'en' as Language;
/** Locale for Angular's pipes (dates). */
export const LOCALE: string = 'en-US';
/** `endDate` of work that is still going on, in database/experience.ts. */
export const PRESENT = 'Present';

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export const UI = {
  shell: {
    skip: 'Skip to content',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
  },
  language: {
    title: 'Language',
    button: 'Language: English. Change',
    tooltip: 'Language: English',
  },
  theme: {
    button: (name: string) => `Theme colour: ${name}. Change`,
    tooltip: (name: string) => `Theme: ${name}`,
    title: 'Theme colour',
    subtitle: 'Pantone Color of the Year',
    signatureName: 'Signature Burgundy',
    signatureCode: 'Portfolio default',
  },
  viewer: {
    label: 'Image viewer',
    close: 'Close image',
    previous: 'Previous image',
    next: 'Next image',
    open: (alt: string) => `Open image: ${alt}`,
  },
  tabs: { label: 'Sections' },
  home: {
    navLabel: 'Page sections',
    sections: [
      { id: 'hero', label: 'Home', short: 'Home', icon: 'home' },
      { id: 'expertise', label: 'Expertise', short: 'Expertise', icon: 'build' },
      { id: 'experience', label: 'Work Experience', short: 'Work', icon: 'work' },
      { id: 'projects', label: 'Projects & Case Studies', short: 'Projects', icon: 'folder' },
      { id: 'reviews', label: 'Reviews', short: 'Reviews', icon: 'star' },
      {
        id: 'credentials',
        label: 'Education & Credentials',
        short: 'Credentials',
        icon: 'certificate',
      },
    ],
    eyebrow: 'Frontend Depth, Product & Delivery Ownership',
    greeting: "Hi, I'm",
    name: 'Madalina-Eleonora',
    role: 'UI Engineer · Product & Delivery',
    intro:
      'I build complex enterprise web applications in Angular and TypeScript, and I make sure they ship: understanding exactly what is needed, shaping how it should work for the person using it, and keeping the work moving across teams. My focus is on design systems, clear requirements and release readiness across products.',
    focusLabel: 'Focus areas',
    focus: ['Design Systems', 'Product Thinking', 'Release Readiness', 'UX & Accessibility'],
    caseStudies: 'See my case studies',
    downloadCv: 'Download CV',
    alsoAvailable: 'Also available:',
    fullCv: 'full CV',
    recommendations: 'recommendations',
    fileNote: '(PDF)',
    scroll: 'Scroll to Areas of Expertise',
    expertiseTitle: 'Areas of Expertise',
    skills: (title: string) => `${title} skills`,
    experienceTitle: 'Work Experience',
    experienceIntro: 'A brief look at my professional journey.',
    projectsTitle: 'Projects & Case Studies',
    projectsIntro: 'Recent product work and my master’s thesis. The full list is one click away.',
    reviewsTitle: 'Recommendations & Reviews',
    reviewsIntro: 'What colleagues and clients say about working with me.',
    credentialsTitle: 'Education & Credentials',
    credentialsIntro: 'Academic foundation and technical certifications.',
    allExperience: 'Explore full experience & reviews',
    allProjects: 'See all projects and case studies',
    allReviews: 'Read all reviews',
    logo: (issuer: string) => `${issuer} logo`,
    grade: 'Grade:',
    verify: 'Verify',
    verifyWhat: (title: string) => `the ${title} certificate`,
  },
  experience: {
    title: 'Work experience',
    intro: (roles: number) =>
      `${roles} roles, newest first. Open one to see the projects, technologies and recommendations.`,
    current: 'Current',
    projects: (count: number) => plural(count, 'project', 'projects'),
    reviews: (count: number) => plural(count, 'review', 'reviews'),
    role: (index: number, total: number) => `Role ${index} of ${total}`,
    assignment: (index: number) => `Assignment ${index}`,
    technologies: 'Technologies',
    impact: 'Impact',
    allReviews: 'View all reviews',
    featured: 'Featured recommendations',
    otherRoles: 'Other roles',
    previous: 'Previous job',
    next: 'Next job',
    allRoles: 'All roles',
  },
  reviews: {
    title: 'Recommendations & Reviews',
    /** Shown where reviews appear in translation; empty in the original language. */
    translated: '',
    showingFor: 'Showing reviews for',
    showAll: 'Show all reviews',
    filterLabel: 'Filter reviews',
    search: 'Search',
    searchHint: 'Name or words in the review',
    domain: 'Domain',
    allDomains: 'All domains',
    company: 'Company',
    allCompanies: 'All companies',
    from: 'From',
    to: 'To',
    anyYear: 'Any year',
    count: (shown: number, total: number) =>
      `Showing ${shown} of ${plural(total, 'review', 'reviews')}`,
    clear: 'Clear filters',
    empty: 'No reviews match these filters.',
  },
  projects: {
    title: 'Projects & case studies',
    intro:
      'Product work, my two thesis projects and hackathon prototypes. The case studies cover the problem, the decisions and the architecture.',
    github: 'Explore the sandbox on GitHub (30+ repos)',
    preview: (title: string) => `${title} preview`,
    technologies: (title: string) => `${title} technologies`,
    caseStudy: 'Read case study',
    repository: 'View repository',
    demo: 'Live demo',
    site: 'Product site',
  },
  notFound: {
    title: 'This page doesn’t exist',
    text: 'The link may be old, or the address may have a typo.',
    home: 'Go to the home page',
    caseStudy: 'See the DoseMemo case study',
  },
  legal: {
    terms: 'Terms of use',
    privacy: 'Privacy policy',
    caseStudy: 'DoseMemo case study',
  },
  /** Titles, descriptions and breadcrumbs of the pages (app.routes.ts). */
  routes: {
    previewAlt: 'Mădălina-Eleonora Gheorghe portfolio preview',
    home: {
      title: 'Mădălina-Eleonora Gheorghe | UI Engineer · Product & Delivery',
      description:
        'Portfolio of Mădălina-Eleonora Gheorghe, a UI engineer with 7+ years in enterprise Angular, working across design systems, product thinking and delivery.',
    },
    experience: {
      title: 'Work Experience | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Work Experience',
      description:
        'Roles and assignments at SS&C Technologies, Cognizant, Deloitte Digital, IBM and Renault Group: what I built, the technologies and the impact.',
    },
    job: {
      title: (role: string, company: string) => `${role} at ${company} | Mădălina-Eleonora Gheorghe`,
      description: (
        role: string,
        company: string,
        start: string,
        end: string,
        projects: number,
        tech: string,
      ) =>
        `${role} at ${company}, ${start} – ${end}: ${plural(projects, 'project', 'projects')}, built with ${tech}.`,
    },
    reviews: {
      title: 'Reviews | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Reviews',
      description:
        'Recommendations from tech leads, managers and clients, searchable by company, domain and year.',
    },
    projects: {
      title: 'Projects & Case Studies | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Projects',
      description:
        'Product case studies, thesis projects and hackathon prototypes by Mădălina-Eleonora Gheorghe: the problems, decisions and architecture.',
    },
    dosememo: {
      title: 'DoseMemo: medication scheduling for complex treatment plans',
      description:
        'DoseMemo is an offline-first, privacy-first medication app for treatment plans that a simple daily reminder cannot handle. Product case study and architecture.',
    },
    knownstate: {
      title: 'Knownstate: one place to follow many projects',
      description:
        'Knownstate is a status hub for following many projects at once: releases, tickets, pull requests, environments and blockers in one place.',
    },
    handful: {
      title: 'Handful: a few yearly goals at a time',
      description:
        'Handful is a yearly goal and focus tracker for the web, installable on a phone: many ideas, three to five active goals, a calendar, no streaks, no account, offline. Case study and live demo.',
    },
    healthapp: {
      title: 'HealthApp: a personal health record from every clinic',
      description:
        'HealthApp is a local-first personal health record: consultations, lab results over time and medical documents from every clinic, in one place. Case study and live demo.',
    },
    waffic: {
      title: 'Waffic: weather and traffic in one web app | Bachelor’s thesis',
      description:
        'Waffic, my bachelor’s thesis (2018): a Vue.js web app showing a driving route with live weather at the start and destination.',
    },
    universityRating: {
      title: 'UniversityRating: university reviews with AI moderation | Master’s thesis',
      description:
        'UniversityRating, my master’s thesis (2020): an Angular platform for comparing Romanian universities, with reviews moderated by sentiment analysis.',
    },
    privacy: {
      title: 'DoseMemo privacy policy',
      description: 'Privacy policy of the DoseMemo medication app.',
    },
    terms: {
      title: 'DoseMemo terms of use',
      description: 'Terms of use of the DoseMemo medication app.',
    },
    notFound: {
      title: 'Page not found | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Page not found',
    },
  },
};
