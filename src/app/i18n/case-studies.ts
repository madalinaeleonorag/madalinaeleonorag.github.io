// Headings and labels of the case study pages, in English. The Romanian build replaces this file
// with case-studies.ro.ts; keep the same keys in both. The content itself is in database/.

/** Shared by all case study pages. */
export const CASE_STUDY = {
  tabsLabel: 'Case study sections',
  placeholder: 'Screenshot placeholder',
  placeholderAlt: (alt: string) => `${alt} (placeholder)`,
  zoomHint: 'Tap any screen to open it full size.',
  moreScreens: 'More screens',
  previousScreens: 'Previous screens',
  nextScreens: 'Next screens',
  galleryLabel: (title: string) => `More ${title} screens, scroll sideways`,
  overview: 'Overview',
  problem: 'The problem',
  whatItDoes: 'What it does',
  principles: 'Principles',
  tradeOff: 'Trade-off',
  systemOverview: 'System overview',
  layers: 'Layers',
  accessibility: 'Accessibility check',
  learned: 'What I learned',
};

export const DOSEMEMO_PAGE = {
  tabs: [
    { id: 'app', label: 'The App' },
    { id: 'product', label: 'Product' },
    { id: 'architecture', label: 'Architecture & Development' },
  ],
  store: { getItOn: 'Get it on', soon: 'Coming soon to', soonLabel: 'Coming soon to Google Play', tryDemo: 'Try the web demo', android: 'Download for Android', androidNote: 'APK file', ios: 'iPhone: coming later', install: 'How to install or update', downloads: '{count}+ downloads', site: 'Open the DoseMemo site' },
  formerly: 'Formerly',
  comingNext: 'Coming next',
  rightForYou: 'Is DoseMemo right for you?',
  goodFit: 'A good fit if',
  notYet: 'Not for you yet if',
  howItWorks: 'How it works',
  yourData: 'Your data stays yours',
  questions: 'Questions',
  get: 'Get DoseMemo',
  getText: 'Free on Android, with no account and no ads.',
  disclaimer:
    'DoseMemo is a reminder and logging tool. It does not diagnose, recommend doses or replace advice from your doctor or pharmacist.',
  privacyPolicy: 'Privacy policy',
  terms: 'Terms of use',

  productEyebrow: 'Product case study',
  problemIntro:
    'Most medication apps are built for one or two pills a day at fixed times. Once a plan becomes asymmetric, they fall short.',
  users: "Who it's for",
  stressTest: 'The stress test: a real regimen',
  stressTestIntro:
    'Each row must be expressible without special-casing in the UI or the notification code. Names are placeholders.',
  medication: 'Medication',
  pattern: 'Pattern',
  blocks: 'Rule building blocks',
  research: 'Research',
  researchIntro:
    'What I looked at before and while building, and what each source changed in the app.',
  market: 'Market analysis',
  marketIntro:
    'I reviewed many existing apps. They fall into three groups, each with a different gap.',
  doesWell: 'Does well',
  gap: 'Gap',
  willNotDo: 'What DoseMemo will not do',
  decisions: 'Decisions and why',
  decisionsIntro: 'The choices that shaped DoseMemo, the reason for each one, and what it costs.',
  why: 'Why',
  keyScreens: 'Key screens',
  goingLive: 'Going live',
  goingLiveIntro: 'The path to Google Play, and where each step stands.',
  /** The `status` values in database/dosememo.ts that highlight a card. */
  statusNext: 'Next',
  statusInProgress: 'In progress',
  roadmap: 'Roadmap',

  diagramLabel: 'Container diagram: all data stays on the device',
  patient: { title: 'Patient', text: 'Manages and follows a treatment plan' },
  device: 'DoseMemo mobile app · all data on the device',
  spa: {
    title: 'Angular 22 + Ionic SPA',
    text: 'Today view, forms, Signals state. Rule engine runs here, fully offline.',
  },
  callsPlugins: 'calls plugins',
  bridge: { title: 'Capacitor native bridge', text: 'Notifications, storage, biometrics' },
  readsWrites: 'reads and writes',
  database: {
    title: 'Encrypted SQLite',
    text: 'Medications, regimens, dose history, settings. Source of truth.',
  },
  osNotifications: {
    title: 'OS notifications',
    text: 'Show reminders, return Taken / Snooze / Skip',
  },
  ema: { title: 'EMA API (later)', text: 'Optional lookup; search term only' },
  layersIntro:
    'Everything the app decides lives in the domain layer, so it can be tested without a device.',
  ruleEngine: 'Rule engine',
  /** Our own HTML, shown with innerHTML. */
  ruleEngineIntro:
    'The engine separates <strong>what</strong> is taken (the medication) from <strong>when</strong> it may or should be taken (the regimen). A regimen is built from composable parts, not one rule type per case.',
  lifecycle: 'Dose lifecycle',
  lifecycleText:
    'Missed is set automatically after the tolerance window. Taken can be undone, which also restores stock. Before a PRN dose is logged, the engine checks the daily maximum and minimum gap and warns instead of silently allowing an overdose.',
  replan: 'Events that force a re-plan',
  notifications: 'Designing for unreliable notifications',
  notificationsIntro:
    'OS alarms are far more dependable than background JavaScript, but not guaranteed on every device. The design assumes failure modes and tests for them.',
  privacy: 'Privacy and security',
  codeToday: 'Where the code is today',
  release: 'Release and validation',
  playPath: 'Google Play path',
  validated: 'How it is validated',
  risks: 'Risks and how I plan for them',
  risk: 'Risk',
  plan: 'Plan',
};

export const KNOWNSTATE_PAGE = {
  upToDate: 'How it stays up to date',
  whoItHelps: 'Who it helps',
  personalVersion: 'The personal version',
  decisions: 'Decisions',
  howItIsBuilt: 'How it is built',
  today: 'Where it is today',
  part: 'Part',
  state: 'State',
};

export const HANDFUL_PAGE = {
  screens: 'Screens',
  decisions: 'Decisions',
  howItIsBuilt: 'How it is built',
  today: 'Where it is today',
  part: 'Part',
  state: 'State',
};

export const HEALTHAPP_PAGE = {
  whereDataLives: 'Where the data lives',
  screens: 'Screens',
  decisions: 'Decisions',
  howItIsBuilt: 'How it is built',
  today: 'Where it is today',
  part: 'Part',
  state: 'State',
};

/** Waffic and UniversityRating (pages/project-case-study). */
export const THESIS_PAGE = {
  tabs: { product: 'Product', architecture: 'Architecture & Development', thesis: 'Thesis' },
  idea: 'The idea',
  whoUsesIt: 'Who uses it',
  readsWrites: 'reads, writes and listens',
  fromBrowser: 'Called from the browser',
  dataModel: 'Data model',
  collection: 'Collection',
  holds: 'Holds',
  flows: 'Key flows',
  lookingBack: 'Looking back',
  lookingBackIntro:
    'Built as a student project, it worked and was graded, but it was never hardened for real users. This is what I would change today.',
  then: 'Then',
  today: 'Today',
};
