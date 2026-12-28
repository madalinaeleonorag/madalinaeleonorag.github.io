// Short case study of Handful (working name), a yearly goal and focus tracker. Screenshots come from the public
// demo, whose goals and history are invented (../handful, npm run build:demo). The repo is private: no link to it.

export const HANDFUL = {
  eyebrow: 'Personal product · Goals and focus',
  title: 'Handful',
  slogan: 'A few goals at a time.',
  tagline:
    'A yearly goal tracker that keeps every idea but lets you work on only three to five at once. It starts simple, and levels, quests and a map of the year can be turned on. It is a web app for the computer that also installs on a phone. No streaks to break, no account, and it works offline. Handful is a working name.',
  demo: {
    url: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Open the Handful site',
    note: 'Its product page, with a demo full of invented goals one click away. Nothing to install.',
    direct: { url: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/demo/', label: 'Straight to the demo' },
  },
  app: {
    url: 'https://handful.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Use the app',
    note: 'On a computer it opens in the browser. On a phone it can be added to the home screen.',
  },
  problem: [
    'It started from a list of 60 small goals for the new year with the advice to pick three. Most trackers skip that second part: they accept 25 habits on the first day and then send 25 reminders.',
    'Many of them also count streaks. One day with a fever takes a 20-day streak back to zero, and the app now shows failure to someone who did the thing 20 times out of 21.',
    'And a yearly list mixes different things: a walk every day, cooking three times a week, twelve books in a year, one medical check-up. Forced into the same daily checkbox, most of them do not fit.',
  ],
  pages: [
    {
      title: 'Now',
      text: 'Only the goals in a slot, each with one big button. On a computer, today’s plan and the week stand beside them. At the top is a wheel of eight parts of life, stronger in colour where more happened lately, with the word of the year in the middle. The simple version shows a hand with one finger per slot instead.',
    },
    {
      title: 'Calendar',
      text: 'A month with what was done and what is planned on each day, and a year of twelve small months. A click on a day opens it: tick a goal that was forgotten, add a plan or make it a day off. It works with the arrow keys too.',
    },
    {
      title: 'Steps and today’s plan',
      text: 'Optional. A big goal can have small steps, with or without a day. Those for today come together in one short list on Now, next to things that belong to no goal.',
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
    alt: 'Now on a laptop: the date beside a wheel with eight parts of life, goal cards below, and a column with today’s plan and this week',
    caption: 'Now, with the invented goals of the demo',
  },
  screens: [
    {
      image: 'handful/calendar.webp',
      alt: 'Calendar: December with coloured labels for each day, and beside it the chosen day with its goals and plans',
      caption: 'The month: filled labels are done, outlined ones are planned.',
    },
    {
      image: 'handful/year.webp',
      alt: 'The year in the calendar: twelve small months, darker on the days when more was done',
      caption: 'The year, darker where more happened.',
    },
    {
      image: 'handful/ideas.webp',
      alt: 'Ideas in two columns, with tabs for waiting, by month, paused and done, a search box and category filters',
      caption: 'Ideas wait here until a slot is free.',
    },
    {
      image: 'handful/goal.webp',
      alt: 'One goal: cooking at home three times a week, its percentage, its small steps and a month with the days it was done',
      caption: 'A goal with its steps. A forgotten day can be corrected.',
    },
    {
      image: 'handful/map.webp',
      alt: 'Year map: 2027 in the middle and eight blocks of eight ideas around it',
      caption: 'The year on one page: eight parts of life, eight ideas in each.',
    },
    {
      image: 'handful/level.webp',
      alt: 'Level 7 with a progress ring, three quests for the week and a chart of the parts of life',
      caption: 'The game part: levels, quests, badges and parts of life.',
    },
    {
      image: 'handful/wins.webp',
      alt: 'Wins: totals for the year, a square for each week, then the finished goals and written wins',
      caption: 'The year so far, as a list of wins.',
    },
    {
      image: 'handful/customize.webp',
      alt: 'Make it yours: a choice between simple and full, and a switch for each part of the app',
      caption: 'Simple or full, then each part on or off.',
    },
  ],
  phones: [
    {
      image: 'handful/phone-now.webp',
      alt: 'Now on a phone: the date, the year wheel and a daily walk already done',
      caption: 'The same app, installed on a phone.',
    },
    {
      image: 'handful/phone-calendar.webp',
      alt: 'The calendar on a phone: a dot for each thing done or planned, and the chosen day below',
      caption: 'On a phone the labels become dots.',
    },
    {
      image: 'handful/phone-questions.webp',
      alt: 'The first of ten questions, in large serif letters with the key words highlighted, above an empty text box',
      caption: 'Ten questions to close the year with.',
    },
    {
      image: 'handful/phone-dark.webp',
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
    { title: 'No guilt', text: 'No red, no broken streaks, no list of what was missed, and no notifications.' },
    { title: 'Yours, on your device', text: 'No account needed and no analytics in the app. Goals stay in the browser, a backup file moves them, and sync is a choice, off from the start.' },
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
      title: 'Web first, without a store app',
      why: 'The first versions also had an Android app, whose only extra was a daily reminder. Planning a year is easier on a large screen, so the work went there. One web app now covers the computer and any phone, iPhone included.',
      tradeOff: 'There is no reminder. Moving between a computer and a phone takes a backup file, or sync.',
    },
    {
      title: 'Sync that joins, not overwrites',
      why: 'With sync on, each device remembers what it and the cloud last had in common. From that, changes made on two devices without internet are put together, goal by goal and day by day, instead of the last one winning.',
      tradeOff: 'It means a Google account and a copy of the goals in a Firebase database, and goals can say a lot about a person. So it is optional, can be deleted from the app at any time, and is open only to invited accounts for now.',
    },
    {
      title: 'A calendar without empty red days',
      why: 'The calendar shows what was done and what is planned. A day with nothing on it is simply blank, and a plan left from an earlier day waits under “From before”.',
      tradeOff: 'Patterns of missed days are harder to spot. The percentage on each goal covers that.',
    },
  ],
  architecture: {
    intro: 'One Ionic and Angular app, built two ways from the same code: the web app that works offline and the public demo with invented goals.',
    techStack: ['Angular 22', 'Signals', 'Ionic 9', 'PWA', 'Firebase', 'TypeScript', 'Vitest', 'axe-core', 'Cloudflare'],
    layers: [
      { name: 'Domain', text: 'Plain TypeScript with unit tests: periods, percentages, slots, months, the calendar, the year map, levels and the backup file. Points are always worked out from the history and never stored, so Undo and corrected days stay right.' },
      { name: 'Changes', text: 'Every change returns new data and leaves the old one as it was, so Undo only puts the old one back.' },
      { name: 'Store', text: 'Goals and history in memory as signals, written to the browser’s storage after each change. A second tab with the app open follows along, so neither overwrites the other.' },
      { name: 'Offline', text: 'A service worker keeps the web app on the device, so it opens with no connection.' },
      { name: 'Sync', text: 'Optional. Google sign-in and one document per person in Firestore, in the EU, with rules that let each account reach only its own. The Firebase code loads only for people who use it.' },
    ],
  },
  accessibility: [
    'A script walks through the app like a person would, then checks every screen with axe-core, at phone and computer width, against WCAG 2.2 AA and its best-practice rules, in the light and the dark theme, and the main ones in all eight colour sets. The first run found nested page landmarks and menu text that could not be read in the dark theme. Both are fixed, and the run now finds none. axe-core cannot measure text on a gradient, so the script also checks the contrast against every colour the gradients are made of.',
    'Category colours never carry meaning alone: each comes with an icon and a name. In the calendar the arrow keys move between days and Page Up and Page Down between months. Real screen readers are still to try.',
  ],
  // Keep in step with ../handful/docs/status.md.
  roadmap: [
    { part: 'Slots, ideas, percentages, “not today” and rest days', state: 'Built' },
    { part: 'Calendar by month and by year, steps and today’s plan', state: 'Built' },
    { part: 'Ideas by month, wins and the year in numbers', state: 'Built' },
    { part: 'Year wheel, year map with 64 places', state: 'Built' },
    { part: 'Ten questions for the turn of the year', state: 'Built' },
    { part: 'Simple and full version, levels, quests and badges', state: 'Built' },
    { part: 'English and Romanian, eight colour sets, light and dark theme', state: 'Built' },
    { part: 'Web app for computer and phone, installable and offline', state: 'Built, online since December 2026' },
    { part: 'Product page in English and Romanian, with the demo one click away', state: 'Built and published' },
    { part: 'Changes from daily use in 2027', state: 'Next' },
    { part: 'Android app with a daily reminder', state: 'Built once, set aside; only if people ask for it' },
    { part: 'Optional sync between devices, with Google sign-in', state: 'Built, by invitation' },
    { part: 'Sync for everyone', state: 'Later; needs a privacy policy first' },
  ],
};
