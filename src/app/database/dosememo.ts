// Content for the DoseMemo case study page.
// To replace a placeholder, put the image in public/assets/dosememo/ and set `image`
// (for example `image: 'dosememo/today.webp'`). Empty `image` renders a placeholder box.

export interface CaseStudyImage {
  image: string;
  alt: string;
  caption: string;
}

export const DOSEMEMO = {
  title: 'DoseMemo',
  /** Renamed from DoseSync on 14 December 2026. The old /projects/dosesync addresses redirect here. */
  formerName: 'DoseSync',
  slogan: "Medication scheduling for treatment plans that don't fit a simple daily reminder.",
  tagline: 'Offline-first · Privacy-first · Android (iOS later)',
  status: 'In daily use on my Android phone and ready for Google Play',
  techStack: ['Angular 21', 'Signals', 'Ionic', 'Capacitor', 'TypeScript', 'SQLCipher', 'Vitest'],
  githubUrl: 'https://github.com/madalinaeleonorag/DoseMemo',

  // Screenshots use made-up demo medications, never real health data.
  hero: {
    image: 'dosememo/today.webp',
    alt: 'DoseMemo Today view: the date, a "Next: 13:00" line, this week, and the lunch doses with Taken and Skip and a low-stock badge',
    caption: 'Today: what comes next, before any scrolling',
  } as CaseStudyImage,

  // "The App" tab: written for people who might use DoseMemo, not for recruiters
  app: {
    headline: 'Your medication plan, the way your doctor actually wrote it.',
    intro:
      'Most reminder apps assume one pill, every day, at the same time. DoseMemo handles the rest: pills only on certain days of the month, a supplement only in winter, a 10-day course that follows your cycle, or a medicine you take only when you need it. It reminds you on time, keeps count of what is left, and keeps a clear record for your doctor.',
    availability: 'Ready · coming to Google Play (Android)',
    betaUrl: 'mailto:madalinaeleonora.gheorghe@gmail.com?subject=DoseMemo%20beta',

    goodFit: [
      'You take several medicines or supplements on different schedules.',
      'Some of them follow the calendar: days 1 to 15 of the month, or October to March.',
      'Some treatments follow your menstrual cycle.',
      'You take some medicines only when needed and want a safe daily limit.',
      'You want your health data to stay on your phone, with no account.',
      'You are tired of subscriptions for basic features.',
    ],
    notYet: [
      'You need an iPhone app (Android comes first).',
      'You want to track symptoms, mood or sleep. DoseMemo only records what you took.',
      'You need a family member to see your doses remotely (planned for later).',
    ],

    steps: [
      { title: 'Add your medicine', text: 'Name, dose, how many you have, and when to take it, in plain words.' },
      { title: 'Get a reminder', text: 'Your phone reminds you at the right time, even when the app is closed.' },
      { title: 'Tap Taken', text: 'DoseMemo logs the time and updates how many are left. Made a mistake? Undo it.' },
    ],

    // "What it does", grouped so each category can show its own screenshots. The last group has no screenshots.
    featureGroups: [
      {
        title: 'Your day at a glance',
        text: 'Open the app and see what to take now. One tap records it; skipping asks why, so you and your doctor know.',
        shots: [
          { image: 'dosememo/today.webp', alt: "Today view: “Next: 13:00 · Ferrous sulfate, Vitamin D3”, the week, and the lunch doses with “0 of 3 taken” and Mark all taken", caption: "Today: the next dose first" },
          { image: 'dosememo/why.webp', alt: "“Why is this dose here?” sheet for Ferrous sulfate: every day at 13:00, 1 tablet, since 15 November, next dose tomorrow, kept 4 hours apart from Levothyroxine, runs out around 20 December", caption: "Tap a name: why this dose is here" },
          { image: 'dosememo/reasons.webp', alt: "A list asking why a dose is skipped: doctor’s advice, side effects, feeling unwell, ran out, away from home, other", caption: "Skipping asks for a reason" },
        ],
        features: [
          { title: 'Today at a glance', text: 'The date, then what comes next (“Next: 14:00 · two medications”) before any scrolling. Doses grouped by morning, lunch, evening and night, each with “1 of 4 taken” and one tap to mark them all. Tap a name to see why the dose is there: the plan in words, the next dose and when the box runs out.', ready: true },
          { title: 'Taken, or skipped with a reason', text: 'Record a dose in one tap, or say why you skipped it. Undo is always there for five seconds.', ready: true },
          { title: 'Taken earlier…', text: 'Forgot to tap? Record the dose at the time you actually took it.', ready: true },
          { title: 'While you were away', text: 'After a night out or a hospital stay, answer all the doses you missed in one list, or mark them taken at their times.', ready: true },
          { title: 'Your own notes', text: 'With food, empty stomach, swallow whole, keep in the fridge: shown on the dose and in the reminder.', ready: true },
          { title: 'Reminders that work from the notification', text: 'Taken, Snooze and Skip right from the reminder, with names hidden on the lock screen if you like. An unanswered reminder stays on screen until you answer, and can ring again every 5 minutes.', ready: true },
        ],
      },
      {
        title: 'Schedules that fit real treatment plans',
        text: 'Most apps assume one pill a day. DoseMemo follows the plan your doctor actually wrote.',
        shots: [
          { image: 'dosememo/editor-when.webp', alt: "Medication editor for a 7-day antibiotic course: the month preview marks 10 to 16 December and lists the next doses at 08:00, 14:00 and 20:00", caption: "A course three times a day, previewed" },
          { image: 'dosememo/calendar.webp', alt: "Month calendar: a green, orange or red bar under each past day, predicted period days in pink and appointment markers, with a legend", caption: "The month in colour, with a cycle estimate" },
        ],
        features: [
          { title: 'Flexible schedules', text: 'Every day, chosen weekdays, days of the month, every few hours, days on and days off, seasonal, once, or only when needed.', ready: true },
          { title: 'Amounts that change', text: 'Half a tablet on some days and a whole one on others, or a dose that steps down over weeks. Stock counts each day’s amount, in tablets, capsules, ml, drops, puffs, injections or sachets, halves and quarters included.', ready: true },
          { title: 'Plan changes that keep the past', text: 'Change a dose or time from today or from a chosen date. Earlier days keep the plan they had, and a short timeline shows what changed when.', ready: true },
          { title: 'Name suggestions', text: 'Type two letters and pick the medicine from the European Medicines Agency list, with its active substance. The list is inside the app, so nothing you type leaves the phone.', ready: true },
          { title: 'Live preview', text: 'While you set up a medication, a month view marks the dose days and lists the next five doses.', ready: true },
          { title: 'Times that follow your routine', text: 'Tie a dose to waking up or a meal, such as 30 minutes before breakfast, with later weekend times and a “running late this morning?” button. A late start or a fasting blood test? Move all of today’s remaining doses one to three hours later, reminders included.', ready: true },
          { title: 'Courses you start yourself', text: 'Antibiotics, a flare-up, after a procedure: the medication waits until you tap “Start course today”, runs for its days, then waits for the next time.', ready: true },
          { title: 'Courses that follow your cycle', text: 'Mark day 1 of your period and a 10-day course starts from it. Periods can also be logged on their own. The next start is estimated, never assumed.', ready: true },
          { title: 'Pause without losing history', text: 'Stop a treatment for a while and resume it later. Past records stay as they were.', ready: true },
          { title: 'Move this month’s course', text: 'Back from a trip and starting a days 1–10 course on the 9th? Move this month’s course to any day, with all its days or only the ones not taken yet. Next month goes back to the usual days, and the plan history shows the move.', ready: true },
          { title: 'Safe as-needed doses', text: 'A daily maximum and a minimum gap, with a clear warning before you log one too many.', ready: true },
          { title: 'Keep apart from other medications', text: 'Iron two hours away from calcium? Enter the gap your doctor or the leaflet gave you. Today shows “Wait until 14:30” and asks before you record a dose too soon. The app keeps your rules; it does not check interactions.', ready: true },
        ],
      },
      {
        title: 'Stock and refills',
        text: 'Know what is in the drawer before it runs out.',
        shots: [{ image: 'dosememo/drawer.webp', alt: "Medication drawer: Ferrous sulfate under “Refill soon” with Low, 1 refill left, 6 days left and a Restock button, then the stocked medications", caption: "Drawer: what runs out first, at the top" }],
        features: [
          { title: 'Stock that counts itself', text: 'Every dose you take is subtracted, and undo puts it back. Count off after a dropped pill? Tap the number and type what is really in the box; the dose history stays as it is.', ready: true },
          { title: 'Runs out around…', text: 'Days left and an estimated date for each medication, grouped into “Refill soon” and “Stocked”, the one that runs out first at the top, including courses that follow your cycle. A low-stock badge on Today opens the right medication.', ready: true },
          { title: 'Low-stock reminder', text: 'A notification when a count reaches the level you chose.', ready: true },
          { title: 'Restock in one tap', text: 'Add a whole box at once. The amount is remembered, so the next refill is one tap.', ready: true },
          { title: 'Expiry and prescription dates', text: 'A warning when a box expires before you finish it, or when the prescription ends before your stock does. Track the refills left on a prescription, and the low-stock warning says when the next box needs a new one.', ready: true },
        ],
      },
      {
        title: 'Trips and appointments',
        text: 'Life does not stop for a treatment plan, so DoseMemo plans around it.',
        shots: [
          { image: 'dosememo/trip.webp', alt: "Trip planner: leaving and coming back dates, extra days, the destination time zone and situations such as Flying", caption: "Plan a trip, including flights" },
          { image: 'dosememo/appointment-form.webp', alt: "Appointment form: Cardiology check-up on 16 December at 10:30, City Clinic, room 12, with a note", caption: "Appointments with reminders" },
        ],
        features: [
          { title: 'Plan a trip', text: 'How much of each medication to pack, and whether you have enough. Tick “flying” and the medication you take for flights is packed too.', ready: true },
          { title: 'Appointments', text: 'Doctor visits and tests on Today and in the calendar, with reminders the evening before and two hours before.', ready: true },
          { title: 'Time zones', text: 'Abroad, keep taking doses at home time, move them to local time, or move them gradually, one hour a day. Choose it when you plan the trip and the app does not need to ask when you land.', ready: true },
        ],
      },
      {
        title: 'A record for you and your doctor',
        text: 'Facts instead of memory, without tracking anything else.',
        shots: [
          { image: 'dosememo/history.webp', alt: "History: a Patterns card (13:00 doses at weekends often missed), 94% taken over 7 days and a bar per medication", caption: "History, with patterns" },
          { image: 'dosememo/correct.webp', alt: "Correcting a past dose from History: change the time it was taken, it was skipped, or remove the record", caption: "Correct a past record" },
          { image: 'dosememo/summary.webp', alt: "Medication list for a doctor visit: each medication with its plan in words, doses taken in the last 4 weeks and stock, with Print or save as PDF and Share", caption: "A list for the doctor" },
          { image: 'dosememo/emergency.webp', alt: "Emergency card page: a warning that the lock screen is visible to anyone, and the medications chosen for the card", caption: "Emergency card" },
        ],
        features: [
          { title: 'History', text: 'Taken, skipped and missed over 7 or 30 days, per medication and day by day. A dose recorded wrong can be corrected there, with a question before anything changes.', ready: true },
          { title: 'The month in colour', text: 'The calendar marks each past day: green when every dose was taken, orange when some were, red when none were, with the same said in words.', ready: true },
          { title: 'Patterns, without AI', text: 'After two weeks, plain facts from your own record, such as “14:00 doses at weekends: 5 of 11 missed”. Worked out on the phone, with no judgment and no advice.', ready: true },
          { title: 'List for your doctor', text: 'Your current and paused medications in words, your stock and, if you like, the doses taken over the last four weeks. Print it, save it as a PDF, or send it from your phone’s share menu.', ready: true },
          { title: 'Emergency card', text: 'An image for your lock screen or wallet with only the medications you choose, and your name or allergies if you like, so paramedics can read it without unlocking your phone. Made on the phone; it leaves only when you save or share it.', ready: true },
        ],
      },
      {
        title: 'Comfortable for everyone',
        text: 'Large, clear and calm, whether you love modern apps or prefer words on every button.',
        shots: [
          { image: 'dosememo/simple.webp', alt: "Today with larger text and larger buttons, and labelled tabs at the bottom", caption: "Labelled tabs, larger text" },
          { image: 'dosememo/dark.webp', alt: "Today in the dark Burgundy theme", caption: "Dark mode" },
          { image: 'dosememo/tour.webp', alt: "First welcome slide: your data stays on the phone, the app gives no medical advice, and a choice of six languages", caption: "A short welcome tour" },
        ],
        features: [
          { title: 'Your look, your size', text: 'Five color themes or your own color, light and dark, text that follows your phone, and larger buttons.', ready: true },
          { title: 'Labelled tabs', text: 'One layout for everyone: tabs with words at the bottom (Today, Calendar, Drawer, History, Settings) and words on the main buttons, easy to scan at any text size. Settings is a short list of categories, and Today stays calm: the progress circle and the streak are optional.', ready: true },
          { title: 'Six languages', text: 'Romanian, English, French, German, Italian and Spanish across the whole app, including reminders. It starts in your phone’s language.', ready: true },
          { title: 'Welcome tour', text: 'Three slides on first launch (private, flexible, reminders), then a short tip the first time each screen opens.', ready: true },
        ],
      },
      {
        title: 'Private and secure',
        text: 'Health information belongs to you, so it never leaves your phone unless you send it.',
        shots: [
          { image: 'dosememo/lock.webp', alt: "Lock screen with a large number pad and a link for a forgotten PIN", caption: "Optional PIN lock" },
          { image: 'dosememo/backup.webp', alt: "Backup settings: export a backup, restore from a file, and the date of the last backup saved off the phone", caption: "Backups you keep yourself" },
        ],
        features: [
          { title: 'Encrypted on your phone', text: 'An encrypted database, left out of cloud backups. No account, no ads, no tracking.', ready: true },
          { title: 'PIN and fingerprint lock', text: 'Optional, for phones with a screen lock. Forgot the PIN? The phone’s own screen lock lets you back in.', ready: true },
          { title: 'Reminder check', text: 'One list of the Android settings that can delay reminders (notifications, exact times, battery saving), each with a button to fix it.', ready: true },
          { title: 'Backups you control', text: 'Save everything to a file, protected with a password if you like, and restore it on a new phone, after seeing its date and what it holds. Automatic daily copies stay on the phone, and once a month Today reminds you to keep one somewhere else.', ready: true },
          { title: 'A copy every day', text: 'One automatic copy a day stays on the phone, locked with your screen lock, so a mistake can be undone.', ready: true },
        ],
      },
      {
        title: 'Others',
        text: '',
        shots: [],
        features: [
          { title: 'About and honest feedback', text: 'Why the app exists, and a one-tap way to send a review, good or bad.', ready: true },
          { title: 'Feedback any time', text: 'A few short questions after 3 and 10 days, a short form every few months, and one in Settings whenever you like. Sent from your own email app, with optional technical details (phone model, reminder settings, never medication data) shown before sending.', ready: true },
          { title: 'Color and shape for each medication', text: 'Recognise each one at a glance, next to its name.', ready: true },
          { title: 'Home-screen widgets', text: 'Next dose and cycle estimate without opening the app. Planned for a later update.', ready: false },
          { title: 'Interaction and timing warnings', text: 'A gentle warning when two medications should not be taken close together.', ready: false },
        ],
      },
    ],

    // Shown under the title. Set live to true once the app is published.
    playStore: {
      url: 'https://play.google.com/store/apps/details?id=io.github.madalinaeleonorag.dosememo',
      live: false,
    },

    privacy: [
      'No account and no sign-up.',
      'Your data stays on your phone, encrypted. Nothing is sent to a server.',
      'An optional PIN or fingerprint keeps others out of the app.',
      'No ads, no tracking, no selling of data.',
      'Back up and restore your data yourself, whenever you want.',
    ],

    faq: [
      { q: 'Is it free?', a: 'Yes. Core features will stay free, with no limit on the number of medicines.' },
      { q: 'Do I need an account?', a: 'No. Open the app and start adding your medicines.' },
      { q: 'Will it tell me what dose to take?', a: 'No. DoseMemo follows the plan you enter from your prescription. It does not give medical advice or change your treatment.' },
      { q: 'What if I change phones?', a: 'Export your data to a file in Settings and restore it on the new phone. DoseMemo is left out of Android backups on purpose, so your health data never goes to the cloud.' },
      { q: 'What if I forget my PIN?', a: 'Open DoseMemo with the PIN, pattern or password you use to unlock your phone, then choose a new PIN. That is why the PIN can be turned on only on a phone with a screen lock.' },
      { q: 'How can I try it?', a: 'DoseMemo is coming to Google Play, first as a short closed test. Write to me if you would like to be one of the testers, or to hear when it is out.' },
    ],
  },

  // Product tab
  summary: [
    'DoseMemo is a free, privacy-first app for planning and logging medication and supplements. It started as a personal need: no app I tried could represent my own regimen without paywalls, item limits or rigid scheduling.',
    'Its core is a schedule rule engine that can express what other apps handle badly: specific days of the month, seasonal windows, fixed-length courses, schedules anchored to a menstrual cycle, and as-needed (PRN) doses with safety limits.',
  ],

  problems: [
    'No way to pick specific days of the month for a medication.',
    'No way to anchor a course to a biological event such as a menstrual cycle.',
    'Plans that change often (one pill now, two next week) are awkward to model.',
    'Multiple profiles, caregiver sharing, PDF reports and refill alerts sit behind subscriptions.',
    'Free apps often monetize through data partnerships or interruptive ads.',
  ],

  users: [
    {
      title: 'People with complex regimens',
      text: 'Asymmetric plans mixing daily, monthly, seasonal, cycle-based and on-demand doses. My own regimen is the reference test suite.',
    },
    {
      title: 'Long-term patients and the people who support them',
      text: 'A factual log of what was taken, when, and what was skipped gives patient and doctor a shared, objective basis for conversation. DoseMemo records adherence, not symptoms.',
    },
  ],

  regimen: [
    { medication: 'Medication 1', pattern: 'Daily, morning', blocks: 'Daily recurrence, named time slot' },
    { medication: 'Medication 2', pattern: 'Days 1 to 15 of every month', blocks: 'Day-of-month range' },
    { medication: 'Medication 3', pattern: 'On demand, at night', blocks: 'PRN' },
    {
      medication: 'Medication 4',
      pattern: 'Daily at lunch with food, October to March',
      blocks: 'Daily recurrence, yearly window, instruction text',
    },
    {
      medication: 'Medication 5',
      pattern: '10 days per month, tied to the menstrual cycle',
      blocks: 'Cycle anchor with offset, course length',
    },
    {
      medication: 'Medications 6 and 7',
      pattern: 'On demand, triggered by events (long flights, immobility)',
      blocks: 'PRN with context label and daily maximum',
    },
    { medication: 'Medication 8', pattern: '3 months, 3 times a day', blocks: 'Course length, multiple times per day' },
  ],

  market: [
    {
      type: 'Feature-rich health ecosystems',
      strengths: 'Detailed reports, stock tracking, symptom logging, caregiver sharing.',
      gap: 'Dense interfaces; scheduling limited to fixed intervals, no calendar days, no cycle-based treatments.',
    },
    {
      type: 'Apps with subscription tiers',
      strengths: 'Interaction checks, caregiver alerts, polished interfaces.',
      gap: 'Profiles, sharing, refill alerts and reports are paid; medication databases often limited to one region.',
    },
    {
      type: 'Minimalist, privacy-first utilities',
      strengths: 'No account, local data, actionable notifications, PRN safeguards.',
      gap: 'Limited support for irregular, event-based or cycle-based treatments.',
    },
  ],

  // How the research was done, shown before the market analysis.
  research: [
    {
      title: 'My own regimen as the test',
      text: 'Eight real medications with daily, monthly, seasonal, cycle-based, course and as-needed plans became the table above. Every row had to work without special cases, and it is still the first unit test suite.',
    },
    {
      title: 'Reviewing the existing apps',
      text: 'I compared existing medication apps against that regimen, looked at where they fall short (calendar days, cycles, plans that change, paywalls) and grouped them into the three types below. They are not named on purpose.',
    },
    {
      title: 'Android’s rules for reminders',
      text: 'Exact alarms, notification permission on Android 13+, battery saving that delays alarms on some brands, and reminders lost after a restart. Each became a design input: a Reminder check page, re-planning on launch and restart, and buttons that work from the notification.',
    },
    {
      title: 'Official sources and store rules',
      text: 'The European Medicines Agency’s medicine list for name suggestions (bundled in the app, so nothing typed leaves the phone), GDPR for health data, and Google Play’s rules for health apps and new developer accounts, which shaped the release plan.',
    },
    {
      title: 'Daily use since the first build',
      text: 'I have used DoseMemo every day on my own phone since the first build. The changes that came from that use are in a changelog, most with the reason for them, and several are among the decisions below.',
    },
  ],

  // Decisions and why: taken from the app's product vision, release notes and changelog.
  decisions: [
    {
      decision: 'Data stays on the phone, with no account and no server',
      why: 'Medication lists are health data. Without a server there is no central copy to leak or sell, and nobody has to sign up to start.',
      tradeoff: 'No sync between devices and no caregiver sharing yet. Backups are files the user keeps.',
    },
    {
      decision: 'A rule engine in plain TypeScript, separate from the screens',
      why: 'The schedule is the riskiest part. Pure functions can be tested against the real regimen without a phone, and the reminders and the Today view use the same answers.',
      tradeoff: 'More design work up front than a list of fixed times.',
    },
    {
      decision: 'Plan changes keep the past',
      why: 'When a dose changes from next Monday, earlier days must keep the plan they had, or History and the stock count would be rewritten.',
      tradeoff: 'Each medication keeps a list of earlier plans with dates.',
    },
    {
      decision: 'One layout with labelled tabs',
      why: 'Two navigation systems doubled the screens to build and test, and tabs with words are easier to scan, especially for older users and with large text.',
      tradeoff: 'The more compact layout is gone, so the tabs always take some space.',
    },
    {
      decision: 'A calm Today: the next dose first, the streak off',
      why: 'A line under the date answers “what now?” before any scrolling. A broken streak can feel like failing, so the streak and the progress circle are optional and off by default.',
      tradeoff: 'Less “gamification”, on purpose.',
    },
    {
      decision: 'No recovery question for a forgotten PIN',
      why: 'The people most likely to know someone’s medications are the ones a PIN keeps out. The phone’s own screen lock is the way back in instead, so the PIN needs one.',
      tradeoff: 'Phones without a screen lock cannot use the PIN.',
    },
    {
      decision: 'Keep-apart rules from the user, not interaction checks',
      why: 'Without an official, sourced interaction database, warnings would be guesses. DoseMemo keeps the gaps the doctor or leaflet gave and never suggests its own.',
      tradeoff: 'People enter the rules themselves.',
    },
    {
      decision: 'Patterns as plain facts, without AI',
      why: '“14:00 doses at weekends: 5 of 11 missed” helps people fit the plan to real life. It is worked out on the phone and gives no advice.',
      tradeoff: 'No “smart” suggestions.',
    },
    {
      decision: 'Free, with no ads and no in-app purchases',
      why: 'The gaps found in the research were paywalls and data deals. Google Play does not let a free app become paid later, which fits.',
      tradeoff: 'Costs are the author’s; donations may come later.',
    },
    {
      decision: 'Renamed from DoseSync to DoseMemo',
      why: 'A name that says what the app does (it remembers doses) and a final package ID before the first upload, which can never change afterwards. Saved data moves to the new names by itself.',
      tradeoff: 'Brand and trademark work is postponed until after the first release.',
    },
  ],

  // Going live: the steps to Google Play and where each one stands.
  launch: [
    { step: 'Built and used daily', status: 'Done', text: 'Used every day on my own Android phone since November 2026, with my real plan. Declared ready for production on 14 December 2026.' },
    { step: 'Release build', status: 'Done', text: 'Signed Android App Bundle, app icon, store graphics, privacy policy and terms published on this site. Builds run by hand in GitHub Actions.' },
    { step: 'Play Console', status: 'Next', text: 'Developer account, store listing in English and Romanian, the data safety form (“no data collected”) and the health apps declaration.' },
    { step: 'Closed test', status: 'Next', text: 'Google requires new personal accounts to keep 12 testers opted in for 14 days. I will invite 20 to 25 people (friends, former colleagues, privacy and chronic-illness communities) so that 12 stay; they only need to install the app and keep it.' },
    { step: 'Production access', status: 'Later', text: 'Apply after the 14 days, answering “what did you learn?” from the changelog. Testers keep the same app and get updates.' },
    { step: 'Public on Google Play', status: 'Later', text: 'Then home-screen widgets, iOS, and, after a privacy review, optional cloud backup and caregiver sharing.' },
  ],

  principles: [
    { title: 'Predictable and calm', text: 'Large buttons, one clear next action, instructions shown next to the dose.' },
    { title: "The user's data belongs to the user", text: 'Local-only in the first release. No account, no tracking, no selling of data.' },
    { title: 'Safety before convenience', text: 'PRN limits, tolerance windows and clear missed-dose handling.' },
    { title: 'Small and focused', text: 'A medication execution tool, not a health record or a social network.' },
  ],

  antiFeatures: [
    'No social or community features (risk of medical misinformation).',
    'No AI medical chatbot: information must be structured, sourced and unambiguous.',
    'No lifestyle micro-tracking; Health Connect and Apple Health already cover it.',
    'No paywall on core features and no limit on the number of medications.',
    'No full health record; that belongs in a separate app.',
  ],

  screens: [
    { image: 'dosememo/today.webp', alt: "Today view: the next doses grouped by time of day", caption: "Today: one clear next step" },
    { image: 'dosememo/calendar.webp', alt: "Month calendar with green, orange and red day marks, predicted period days and appointments", caption: "Calendar: the month at a glance" },
    { image: 'dosememo/editor.webp', alt: "Medication editor with name, strength, amount per dose, notes and quick notes", caption: "Medication editor" },
    { image: 'dosememo/drawer.webp', alt: "Medication drawer grouped into Refill soon and Stocked", caption: "Drawer: stock and “runs out around”" },
    { image: 'dosememo/history.webp', alt: "History with a Patterns card and a bar per medication", caption: "History and patterns" },
    { image: 'dosememo/trip.webp', alt: "Trip planner with dates, time zone and situations", caption: "Trip planner" },
    { image: 'dosememo/dark.webp', alt: "Today view in the dark Burgundy theme", caption: "Dark mode" },
    { image: 'dosememo/simple.webp', alt: "Today view with labelled tabs and larger text", caption: "Labelled tabs, larger text" },
  ] as CaseStudyImage[],

  // "More screens" carousel at the end of The App tab.
  gallery: [
    { image: 'dosememo/today.webp', alt: "Today view with the next doses", caption: "Today" },
    { image: 'dosememo/appointments.webp', alt: "Today view scrolled to the as-needed medications and the upcoming appointments", caption: "As needed and appointments on Today" },
    { image: 'dosememo/why.webp', alt: "Why is this dose here? sheet", caption: "Why this dose" },
    { image: 'dosememo/editor.webp', alt: "Medication editor: name, strength, amount and notes", caption: "Adding a medication" },
    { image: 'dosememo/settings.webp', alt: "Settings as a list of seven categories", caption: "Settings in seven categories" },
    { image: 'dosememo/about.webp', alt: "About screen: why the app exists and how to send an honest review", caption: "About and feedback" },
    { image: 'dosememo/reasons.webp', alt: "Skip reasons list", caption: "Why a dose was skipped" },
    { image: 'dosememo/calendar.webp', alt: "Month calendar with coloured day marks and a cycle estimate", caption: "Calendar" },
    { image: 'dosememo/drawer.webp', alt: "Medication drawer", caption: "Drawer" },
    { image: 'dosememo/correct.webp', alt: "Correcting a past record in History", caption: "Correcting History" },
    { image: 'dosememo/summary.webp', alt: "Medication list for a doctor visit", caption: "List for the doctor" },
    { image: 'dosememo/trip.webp', alt: "Trip planner", caption: "Trip planner" },
    { image: 'dosememo/dark.webp', alt: "Dark mode", caption: "Dark mode" },
    { image: 'dosememo/lock.webp', alt: "Lock screen", caption: "Lock screen" },
  ] as CaseStudyImage[],

  roadmap: [
    {
      phase: 'MVP 0',
      title: 'Works for me',
      status: 'Done',
      items: [
        'Rule engine: daily, weekdays, day-of-month, interval, seasonal, cycle and PRN',
        'Today view, calendar and medication drawer',
        'Native reminders with Taken, Snooze and Skip actions',
        'Stock counter with low-stock notification; undo restores stock',
        'Taken, skipped and missed states; PRN daily maximum and minimum gap',
        'Encrypted storage (SQLCipher) and JSON backup',
        'Romanian, English, French, German, Italian and Spanish from the first screen',
      ],
    },
    {
      phase: 'MVP 1',
      title: 'Google Play release',
      status: 'Done',
      items: [
        'Cycle tracking with next-start estimate',
        'Tolerance windows and missed-dose handling',
        'Pause without altering history; retroactive logging',
        'Time zone handling when traveling',
        'Depletion estimate and daily adherence timeline',
        'Optional PIN or biometric lock',
        'Color and shape per medication; themes, light and dark mode, text size and labelled tabs',
        'Ready for production on 14 December 2026, after daily use since the first build',
      ],
    },
    {
      phase: 'Phase 2',
      title: 'For the doctor',
      status: 'Later',
      items: [
        'Medication list for doctor visits (done early, shared as text or printed as a PDF)',
        'Plan changes that keep history (done early)',
        'Automatic daily copies on the phone, sealed with an Android Keystore key (done early)',
        'Travel pack quantity calculator (done early, with situations such as flying)',
        'Home-screen widgets (next update)',
        'Optional cloud backup and caregiver sharing, after a privacy review',
      ],
    },
    {
      phase: 'Phase 3',
      title: 'Official information',
      status: 'Later',
      items: [
        'Strength and form in the medicine lookup from Romania’s ANMDMR register (name suggestions from the EMA list are done)',
        'Prescriptions and pharmacies (simple appointments were done early)',
        'Food and medication warnings from leaflet text, with source shown',
      ],
    },
  ],

  // Architecture & development tab
  architectureIntro:
    'A hybrid app: an Angular single-page application inside a native shell provided by Capacitor. Business logic lives in plain TypeScript and works without a network. Anything that needs the operating system goes through Capacitor plugins. The first release has no server.',

  layers: [
    { name: 'Presentation', text: 'Angular standalone components with Ionic UI components. Today view, forms, timeline.' },
    { name: 'State', text: 'Angular Signals, so the Today view updates consistently.' },
    {
      name: 'Domain',
      text: 'Rule engine, dose lifecycle, stock and history. Plain TypeScript with no Angular or Capacitor imports, unit tested alone.',
      highlight: true,
    },
    { name: 'Integration', text: 'Capacitor plugins: local notifications, encrypted SQLite, biometrics, preferences.' },
    { name: 'Native OS', text: 'Android SDK and iOS SDK.' },
  ],

  regimenModel: `interface Regimen {
  id: string;
  medicationId: string;
  recurrence?: Recurrence;        // absent = PRN only
  activeWindow?: ActiveWindow;    // date range, or yearly window (Oct to Mar)
  course?: { length: number; unit: 'day' | 'week' | 'month' };
  anchor?: { type: 'cycleStart' | 'fixedDate' | 'firstDose'; offsetDays: number };
  times: DoseTime[];              // clock time or named slot
  prn?: { maxPerDay?: number; minGapHours?: number; contexts?: string[] };
  tolerance: { onTimeMinutes: number; lateMinutes: number };
  pauses: { from: string; to?: string }[];
  instructions?: string;          // for example: with food
}

type Recurrence =
  | { kind: 'daily' }
  | { kind: 'everyNDays'; n: number }
  | { kind: 'weekdays'; days: number[] }
  | { kind: 'dayOfMonthRange'; from: number; to: number };`,

  engineFunctions: [
    {
      name: 'dosesForDate(regimen, date, context)',
      text: 'Pure and deterministic: returns the doses due on one day. Powers the Today view and the unit tests; the reference regimen above is the first test suite.',
    },
    {
      name: 'projectDoses(regimens, from, days)',
      text: 'Produces the next 14 to 30 days of doses. The notification scheduler uses it, because reminders must be planned ahead.',
    },
  ],

  replanEvents: [
    'A regimen is added, edited, paused or resumed',
    'A cycle start is logged or the estimate changes',
    'Time zone or system clock changes',
    'The device restarts or the app is updated',
  ],

  lifecycle: ['Scheduled', 'Taken', 'Skipped', 'Missed'],

  notifications: [
    'Scheduled through the OS alarm mechanism, so reminders fire when the app is closed.',
    'Android 13+ needs runtime notification permission; Android 12+ restricts exact alarms.',
    'Some manufacturers suppress alarms to save battery, so onboarding includes an exemption guide.',
    'Reminders do not survive a reboot or time zone change on their own, so the app re-plans on boot, launch and time zone change.',
    'Actions are idempotent: tapping Taken twice records one dose and decrements stock once.',
    'Users can hide medication names on the lock screen.',
  ],

  privacy: [
    { title: 'No server', text: 'No account, no analytics. Medication data never leaves the device.' },
    { title: 'Encrypted storage', text: 'SQLCipher database with its key in the Android Keystore. Loaded into Signals at startup and written through. The move from the old storage reads the data back before deleting the original.' },
    { title: 'User-owned backup', text: 'JSON export and import, optionally password-encrypted (AES-GCM, PBKDF2); a daily automatic copy in app storage, sealed with an AES key from the Android Keystore that works only while the phone is unlocked. Android cloud backup and device transfer excluded.' },
    { title: 'App lock', text: 'Optional PIN stored only as a salted PBKDF2 hash, with fingerprint or face unlock and a growing wait after wrong tries. A forgotten PIN is recovered with the phone’s own screen lock, so older users are never locked out of their data.' },
    { title: 'GDPR-ready path', text: 'Health data is a special category (Art. 9); cloud features need consent and a security review.' },
  ],

  currentState: [
    {
      label: 'Built',
      text: 'A pure TypeScript rule engine tested against the reference regimen; Signals state; taken, skipped and missed doses; PRN safety checks and keep-apart rules between medications; native reminders with Taken, Snooze and Skip actions; encrypted SQLite storage; PIN and biometric lock; pause, retroactive logging, supply estimate, adherence history, trip planner with per-trip situations, appointments with reminders; time zones; six languages; light and dark themes with fixed status colors, contrast-tested, and text that scales with the phone; a reminder check, automatic daily backups and medicine name suggestions from the EMA list; an emergency card image drawn on the phone; history corrections, a restore preview and moving a monthly course for one month. 269 unit tests.',
    },
    { label: 'Not yet', text: 'A medication keeps its earlier plans with their dates rather than separate Regimen tables, the period length is not in backups yet, and there are no home-screen widgets. Next: publishing on Google Play.' },
  ],

  release: [
    'Build the Android App Bundle with Android Studio and Capacitor.',
    'Complete the Play Console data safety form and publish a privacy policy.',
    'Meet Google Play’s production rules: for a personal developer account, a closed test with at least 12 testers for 14 days.',
    'Answer the production-access questions from the changelog of changes made from real use.',
  ],

  betaGoals: [
    'Used every day on my own phone since the first build, with my real medication plan and history.',
    'Reminders checked on a Pixel: notification buttons, exact alarms, battery saving and restarts.',
    'Every change that came from that use is written down in a changelog, with the reason for it.',
    'After launch: the in-app feedback (after 3 and 10 days, every few months, and any time from Settings), sent by the user’s own email app.',
  ],

  risks: [
    { risk: 'Notifications fail on some devices', plan: 'A reminder check page for battery and exact alarm settings, reschedule on boot' },
    {
      risk: 'Rule builder too complex for non-technical users',
      plan: 'Plain-language summary of each rule ("Every day from October to March at lunch, with food")',
    },
    { risk: 'Google Play’s 12-tester rule for personal accounts', plan: 'A short closed test with people who keep the app installed for 14 days, or an organization account' },
    { risk: 'Scope creep', plan: 'Anti-feature list; MVP 0 and MVP 1 split' },
    { risk: 'Medical-information liability', plan: 'Official sources only, no advice, clear disclaimers' },
  ],
};
