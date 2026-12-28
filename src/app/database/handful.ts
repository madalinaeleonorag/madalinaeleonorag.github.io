// Short case study of Handful (working name), a yearly goal and focus tracker. Screenshots come from the public
// demo, whose goals and history are invented (../handful, npm run build:demo). The repo is private: no link to it.

export const HANDFUL = {
  eyebrow: 'Personal product · Goals and focus',
  title: 'Handful',
  slogan: 'A few goals at a time.',
  tagline:
    'A yearly goal tracker that keeps every idea but lets you work on only three to five at once. It starts simple, and levels, quests and a map of the year can be turned on. No streaks to break, no account, and it works offline. Handful is a working name.',
  demo: {
    url: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Open the Handful site',
    note: 'Its product page, with a demo full of invented goals one click away. Nothing to install.',
    direct: { url: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/demo/', label: 'Straight to the demo' },
  },
  app: {
    url: 'https://handful.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Use the app',
    note: 'Install it on the home screen, or get the Android app from Settings.',
  },
  problem: [
    'It started from a list of 60 small goals for the new year with the advice to pick three. Most trackers skip that second part: they accept 25 habits on the first day and then send 25 reminders.',
    'Many of them also count streaks. One day with a fever takes a 20-day streak back to zero, and the app now shows failure to someone who did the thing 20 times out of 21.',
    'And a yearly list mixes different things: a walk every day, cooking three times a week, twelve books in a year, one medical check-up. Forced into the same daily checkbox, most of them do not fit.',
  ],
  pages: [
    {
      title: 'Now',
      text: 'Only the goals in a slot, each with one big button. At the top is a wheel of eight parts of life, stronger in colour where more happened lately, with the word of the year in the middle. The simple version shows a hand with one finger per slot instead.',
    },
    {
      title: 'Ideas',
      text: 'Everything else waits here, starting with 60 ready ideas in eight categories. When every slot is taken, starting a new goal asks which one makes room: paused, finished, or already a routine.',
    },
    {
      title: 'By month',
      text: 'An idea can wait for a month, such as a picnic in June. When the month comes, it shows up on the Now screen.',
    },
    {
      title: 'Year map',
      text: 'Optional. The year in the middle, eight parts of life around it and eight small ideas in each, after the 64-cell goal chart of the Japanese coach Takashi Harada.',
    },
    {
      title: 'Level',
      text: 'Optional. Points for what gets done, three small quests a week, twelve badges and a chart of the parts of life they come from.',
    },
    {
      title: 'Wins',
      text: 'The year in numbers, then month by month: what was done, what was finished, what became a routine, and wins written by hand. Small squares show the year week by week. It lists what happened, not what was missed.',
    },
    {
      title: 'Ten questions',
      text: 'Optional. A quiet page for the turn of the year: ten questions, one at a time, each of them easy to skip. The last screen asks for one small thing to start tomorrow, which can become an idea.',
    },
  ],
  hero: {
    image: 'handful/now.webp',
    alt: 'Now screen of the demo: the date, a wheel with eight parts of life around the word of the year, the level and quests, and a daily walk already done',
    caption: 'Now, with the invented goals of the demo',
  },
  screens: [
    {
      image: 'handful/ideas.webp',
      alt: 'Ideas: tabs for waiting, by month, paused and done, a search box, category filters and a list of ideas, each with a Start button',
      caption: 'Ideas wait here until a slot is free.',
    },
    {
      image: 'handful/months.webp',
      alt: 'Ideas by month: a card for each of the next twelve months, some with planned ideas and some free',
      caption: 'The year ahead, month by month.',
    },
    {
      image: 'handful/goal.webp',
      alt: 'One goal: cooking at home three times a week, its percentage for the last 5 weeks and a month calendar with the days it was done',
      caption: 'A forgotten day can be corrected.',
    },
    {
      image: 'handful/wins.webp',
      alt: 'Wins: totals for the year, a square for each week, then the finished goals, written wins and counts of December',
      caption: 'The year so far, as a list of wins.',
    },
    {
      image: 'handful/map.webp',
      alt: 'Year map: 2027 in the middle, eight blocks of eight ideas around it, and the eight ideas for health below',
      caption: 'The year on one page: eight parts of life, eight ideas in each.',
    },
    {
      image: 'handful/level.webp',
      alt: 'Level 7 with a progress ring, three quests for the week and a chart of the parts of life',
      caption: 'The game part: levels, quests, badges and parts of life.',
    },
    {
      image: 'handful/questions.webp',
      alt: 'The first of ten questions, in large serif letters with the key words highlighted, above an empty text box and a Skip button',
      caption: 'Ten questions to close the year with.',
    },
    {
      image: 'handful/customize.webp',
      alt: 'Make it yours: a choice between simple and full, and a switch for each part of the app',
      caption: 'Simple or full, then each part on or off.',
    },
    {
      image: 'handful/now-dark.webp',
      alt: 'The Now screen in the dark theme with the violet Lavender colours',
      caption: 'Dark theme, in one of eight colour sets.',
    },
  ],
  // The landing page at the root of the demo address (since 28 December 2026).
  site: {
    title: 'The Handful site',
    text: 'One page for people who might use the app. The year wheel gets its colours while the page scrolls, the only big movement on it, and with reduced motion it starts full. Then come real screens with invented goals, a short clip and what stays on the device. It opens in English or Romanian, after the language of the browser.',
    shot: {
      image: 'handful/site.webp',
      alt: 'The Handful site: the title Your year, a few goals at a time, buttons for the demo and the app, the line No account. Your goals stay on your device, and the year wheel in full colour',
      caption: 'The page to share, with the demo one click away',
    },
  },
  principles: [
    { title: 'Few at a time', text: 'Three slots by default, five at most. The limit is the main feature, not a setting to get around.' },
    { title: 'No guilt', text: 'No red, no broken streaks, no list of what was missed, and at most one reminder a day.' },
    { title: 'Yours, on your device', text: 'No account and no analytics in the app. Goals stay on the phone or in the browser, and a backup file moves them.' },
  ],
  decisions: [
    {
      title: 'A percentage instead of a streak',
      why: 'The last 30 days, 5 weeks or 3 months say more than an unbroken chain, and one missed day moves the number by a few points.',
      tradeOff: 'It is less exciting than a growing streak, so motivation has to come from the wins and, for those who want them, the levels.',
    },
    {
      title: 'What can still be done is not missed',
      why: 'On Monday, a goal of three times a week stands at zero. It lowers the percentage only once there are too few days left to reach it.',
      tradeOff: 'The calculation is harder to explain, so each case has a unit test.',
    },
    {
      title: '“Not today” is a normal answer',
      why: 'Ill, travelling or simply tired: the day is set aside for one goal or for all of them. If the goal gets done anyway, it counts.',
      tradeOff: 'It can be used to flatter the number. That is acceptable: nobody else sees it.',
    },
    {
      title: 'A routine leaves the list',
      why: 'After two steady months the app asks whether the goal happens by itself now. If it does, the slot goes to the next idea.',
      tradeOff: 'The app is used less for the goals that go best.',
    },
    {
      title: 'Simple first, full by choice',
      why: 'Some people want a short list, others want a game. The first screen asks, and later every part has its own switch. Hiding a part deletes nothing.',
      tradeOff: 'Every screen has to work with any mix of parts on or off.',
    },
    {
      title: 'A game that never takes anything away',
      why: 'Points come only from doing. Missed days cost nothing, unfinished quests simply change on Monday, and there is a badge for coming back after a break.',
      tradeOff: 'With nothing to lose, the game pulls people back less than a streak would. That is the intention.',
    },
    {
      title: 'One code, web and Android',
      why: 'The web app installs on the home screen of any phone, iPhone included. The Android app adds the daily reminder.',
      tradeOff: 'The two do not sync. Moving between them takes a backup file.',
    },
  ],
  architecture: {
    intro: 'One Ionic and Angular app, built three ways from the same code: the web app that works offline, the Android app and the public demo with invented goals.',
    techStack: ['Angular 22', 'Signals', 'Ionic 9', 'Capacitor 8', 'PWA', 'TypeScript', 'Vitest', 'axe-core', 'Cloudflare'],
    layers: [
      { name: 'Domain', text: 'Plain TypeScript with unit tests: periods, percentages, slots, months, the year map, levels and the backup file. Points are always worked out from the history and never stored, so Undo and corrected days stay right.' },
      { name: 'Changes', text: 'Every change returns new data and leaves the old one as it was, so Undo only puts the old one back.' },
      { name: 'Store', text: 'Goals and history in memory as signals, written to the device after each change.' },
      { name: 'Offline', text: 'A service worker keeps the web app on the device. The Android app carries its files with it.' },
    ],
  },
  accessibility: [
    'A script walks through the app like a person would, then checks every screen with axe-core against WCAG 2.2 AA and its best-practice rules, in the light and the dark theme, and the main ones in all eight colour sets. The first run found nested page landmarks and menu text that could not be read in the dark theme. Both are fixed, and the run now finds none. axe-core cannot measure text on a gradient, so the script also checks the contrast against every colour the gradients are made of.',
    'Category colours never carry meaning alone: each comes with an icon and a name. Real screen readers are still to try.',
  ],
  // Keep in step with ../handful/docs/status.md.
  roadmap: [
    { part: 'Slots, ideas, percentages, “not today” and rest days', state: 'Built' },
    { part: 'Ideas by month, wins and the year in numbers', state: 'Built' },
    { part: 'Year wheel, year map with 64 places', state: 'Built' },
    { part: 'Ten questions for the turn of the year', state: 'Built' },
    { part: 'Simple and full version, levels, quests and badges', state: 'Built' },
    { part: 'English and Romanian, eight colour sets, light and dark theme', state: 'Built' },
    { part: 'Installable web app that works offline', state: 'Built, online since December 2026' },
    { part: 'Android app with a daily reminder', state: 'Built, installed from the web page' },
    { part: 'Product page in English and Romanian, with the demo one click away', state: 'Built and published' },
    { part: 'Changes from daily use in 2027', state: 'Next' },
    { part: 'Optional sync between devices', state: 'Being considered' },
    { part: 'Home screen widget, final name, Google Play', state: 'Later' },
  ],
};
