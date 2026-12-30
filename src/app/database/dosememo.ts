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
  status: 'In daily use on my Android phone. Try the web demo or install the Android app while it waits for Google Play',
  techStack: ['Angular 22', 'Signals', 'Ionic', 'Capacitor 9', 'TypeScript', 'SQLCipher', 'Vitest', 'Playwright'],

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
    availability: 'Web demo and Android download · coming to Google Play',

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

    // "What it does": at most 3 features per group, each group with its own screenshots.
    featureGroups: [
      {
        title: "Your day at a glance",
        text: "Open the app and see what to take now.",
        shots: [
          { image: 'dosememo/today.webp', alt: "Today view: “Next: 13:00 · Ferrous sulfate, Vitamin D3”, the week, and the lunch doses with “0 of 3 taken” and “Mark 13:00 as taken (2)”", caption: "Today: the next dose first" },
          { image: 'dosememo/why.webp', alt: "“Why is this dose here?” sheet for Ferrous sulfate: every day at 13:00, 1 tablet, next dose tomorrow, kept 4 hours apart from Levothyroxine, runs out around 20 December", caption: "Tap a name to see why" },
        ],
        features: [
          { title: "What comes next", text: "The next dose is under the date, before any scrolling. Only the doses due next have a filled button, and one tap marks those due at the same time." },
          { title: "Why this dose?", text: "Tap a name for the plan in words, the next dose and when the box runs out." },
          { title: "Catch up after a break", text: "Were you away for a day? Answer all the open doses in one list, at the times you really took them." },
        ],
      },
      {
        title: "Taken, skipped or later",
        text: "Real days do not always follow the plan, so the record can say what really happened.",
        shots: [
          { image: 'dosememo/reasons.webp', alt: "A list asking why a dose is skipped: doctor’s advice, side effects, feeling unwell, ran out, away from home, other", caption: "A reason, if you want one" },
          { image: 'dosememo/appointments.webp', alt: "Today view with a dentist appointment at 16:30 above the doses, and “Shift times” in the Up next heading", caption: "Today’s appointment first, and Shift times" },
        ],
        features: [
          { title: "One tap, with undo", text: "Record a dose now or at the time you took it. A mistake can be undone." },
          { title: "Skipped, with a reason if you like", text: "One tap to skip, or add why: side effects, ran out, doctor’s advice. Useful to know at the next visit." },
          { title: "Move today’s doses", text: "A late start or a fasting blood test? Move the remaining doses one to three hours later, reminders included." },
        ],
      },
      {
        title: "Reminders you can answer",
        text: "They arrive even when the app is closed.",
        shots: [
          { image: 'dosememo/reminders.webp', alt: "Last slide of the welcome tour: reminders with Taken, Snooze and Skip", caption: "Taken, Snooze or Skip" },
        ],
        features: [
          { title: "Answer from the notification", text: "The medication’s name is the title, so a glance says what to take. Taken, Snooze and Skip work without opening the app, and names can be hidden on the lock screen." },
          { title: "It waits for you", text: "Doses at the same time come as one group with one sound. An unanswered one stays on screen and, if you like, rings again every 5 minutes." },
          { title: "Reminder check", text: "One page finds the Android settings that can delay reminders and helps you fix each one." },
        ],
      },
      {
        title: "Schedules that fit real treatment plans",
        text: "Most apps assume one pill a day. DoseMemo follows the plan your doctor wrote.",
        shots: [
          { image: 'dosememo/editor.webp', alt: "Medication editor: name, strength, amount per dose, how often and the times", caption: "What and when, nothing else first" },
          { image: 'dosememo/editor-when.webp', alt: "Month preview for a 7-day antibiotic course: 10 to 16 December are marked and the next doses are listed", caption: "Live preview of the plan" },
          { image: 'dosememo/editor-more.webp', alt: "More options in the editor: seven closed rows, each showing what is set, such as “With food” or “Levothyroxine (4 h)”", caption: "The rest is optional" },
        ],
        features: [
          { title: "Flexible schedules", text: "Every day, weekdays, days of the month, every few hours, days on and off, seasonal, once or only when needed." },
          { title: "Amounts that change", text: "Half a tablet on some days, a whole one on others, or a dose that steps down over weeks." },
          { title: "Easy to set up", text: "Name, amount, times and stock are enough. Names are suggested from the European Medicines Agency list, searched on the phone, and a month preview shows the plan before you save." },
        ],
      },
      {
        title: "Plans that change",
        text: "A new dose, a trip or a break should not rewrite what already happened.",
        shots: [
          { image: 'dosememo/move-course.webp', alt: "“Manage this medication” in the editor: pause it between two dates, move this month’s course to another day, stop or delete it", caption: "Pause, or move this month’s course" },
        ],
        features: [
          { title: "The past stays as it was", text: "Change a dose from today or from a chosen date. A timeline shows what changed and when." },
          { title: "Pause and move", text: "Pause a treatment, or start this month’s course on another day. Next month returns to the usual days." },
          { title: "Times that follow your routine", text: "Tie a dose to waking up or a meal, such as 30 minutes before breakfast." },
        ],
      },
      {
        title: "Courses and your cycle",
        text: "For treatments that do not follow the calendar.",
        shots: [
          { image: 'dosememo/calendar.webp', alt: "Month calendar: a full green, half orange or hollow red bar under each past day, predicted period days in pink and appointment markers, with a legend", caption: "The month in colour" },
          { image: 'dosememo/periods.webp', alt: "Period dates page: four logged starts with their cycle lengths, each with Edit and Remove, and an average cycle of 29 days", caption: "Correct a logged date" },
        ],
        features: [
          { title: "Courses that follow your cycle", text: "On day 1 of your period, tap “Start course this day”. Nothing starts on its own: the next period is only an estimate, and logged dates can be corrected on their own page." },
          { title: "Courses you start yourself", text: "Antibiotics or a flare-up: tap “Start course today” and it runs for its days." },
          { title: "The month in colour", text: "Green when every dose was taken, orange when some were, red when none were, explained in words too." },
        ],
      },
      {
        title: "Safe as-needed doses",
        text: "Clear limits before you tap, using the rules your doctor or the leaflet gave you.",
        shots: [
          { image: 'dosememo/as-needed.webp', alt: "As-needed medications on Today: Ibuprofen with at most 3 a day, 6 hours apart, marked “0 of 3 today · Within limit”, and Dimenhydrinate for flying", caption: "The count and the limit, before you tap" },
        ],
        features: [
          { title: "Daily maximum and minimum gap", text: "“1 of 3 today · Within limit”, or when the next dose is possible. It asks before you log one too many." },
          { title: "Keep two medications apart", text: "Iron two hours away from calcium? Today shows “Wait until 14:30”. DoseMemo keeps your rules; it does not check interactions." },
          { title: "Your own notes", text: "With food, empty stomach, swallow whole, keep in the fridge: shown on the dose and in the reminder." },
        ],
      },
      {
        title: "Stock and refills",
        text: "Know what is in the drawer before it runs out.",
        shots: [
          { image: 'dosememo/drawer.webp', alt: "Medication drawer: Ferrous sulfate under “Refill soon” with Low, 1 refill left, 6 days left, the count and a Restock button", caption: "What runs out first, at the top" },
          { image: 'dosememo/boxes.webp', alt: "Ferrous sulfate in two boxes: 6 tablets in use, expiring in March 2027, and 30 expiring in June 2028, with the Restock form open", caption: "Two boxes, two expiry dates" },
        ],
        features: [
          { title: "Stock that counts itself", text: "Every dose is subtracted and undo puts it back. Dropped a pill? Type what is really in the box." },
          { title: "Runs out around…", text: "The date each medication runs out, plus days left for daily ones, with a notification when the count gets low." },
          { title: "Refills and expiry", text: "Keep several boxes, each with its own expiry date: the one that expires first is used first. Track refills, and see when a box or prescription ends too soon." },
        ],
      },
      {
        title: "Trips and appointments",
        text: "Life does not stop for a treatment plan, so DoseMemo plans around it.",
        shots: [
          { image: 'dosememo/trip.webp', alt: "Trip planner: leaving and coming back dates, extra days, the destination time zone and situations such as Flying", caption: "Plan a trip" },
          { image: 'dosememo/appointment-form.webp', alt: "Appointment form: Cardiology check-up on 16 December at 10:30, City Clinic, room 12, with a note", caption: "Appointments with reminders" },
        ],
        features: [
          { title: "What to pack", text: "How much of each medication to take with you, and whether you have enough, flights included." },
          { title: "Time zones", text: "Keep home time, switch to local time, or move gradually, one hour a day." },
          { title: "Appointments", text: "Doctor visits and tests, shown above that day’s doses, with reminders the evening before and two hours before." },
        ],
      },
      {
        title: "Your history",
        text: "Facts instead of memory, without tracking anything else.",
        shots: [
          { image: 'dosememo/history.webp', alt: "History: a Patterns card (13:00 doses at weekends often missed), 94% taken over 7 days and a bar per medication", caption: "History, with patterns" },
          { image: 'dosememo/correct.webp', alt: "Correcting a past dose: change the time it was taken, it was skipped, or remove the record", caption: "Correct a past record" },
        ],
        features: [
          { title: "Taken, skipped and missed", text: "Over 7 or 30 days, per medication and day by day." },
          { title: "Patterns, without AI", text: "Plain facts such as “14:00 doses at weekends: 5 of 11 missed”. No judgment and no advice." },
          { title: "Corrections", text: "Fix a dose that was recorded wrong. The stock follows the change, and the row keeps what it said before." },
        ],
      },
      {
        title: "For your doctor and emergencies",
        text: "The right information on paper or on the lock screen, only when you share it.",
        shots: [
          { image: 'dosememo/summary.webp', alt: "Medication list for a doctor visit: each medication with its plan in words, doses taken in the last 4 weeks and stock", caption: "A list for the doctor" },
          { image: 'dosememo/emergency.webp', alt: "Emergency card page: a warning that anyone can read the lock screen, and the medications chosen for the card", caption: "Emergency card" },
        ],
        features: [
          { title: "List for your doctor", text: "Your medications in words and, if you like, the doses taken in the last four weeks. Print it, save it as a PDF or share it." },
          { title: "Emergency card", text: "An image for your lock screen or wallet, with only the medications you choose, readable without unlocking the phone." },
        ],
      },
      {
        title: "Comfortable for everyone",
        text: "Large, clear and calm, with words on every main button.",
        shots: [
          { image: 'dosememo/simple.webp', alt: "Today with larger text and larger buttons, and labelled tabs at the bottom", caption: "Larger text and buttons" },
          { image: 'dosememo/dark.webp', alt: "Today in the dark Burgundy theme", caption: "Dark mode" },
          { image: 'dosememo/tour.webp', alt: "First welcome slide: your data stays on the phone, the app gives no medical advice, and a choice of six languages, four of them marked Beta", caption: "Six languages" },
        ],
        features: [
          { title: "Your look, your size", text: "Color themes or your own color, light and dark, and text that follows your phone’s size." },
          { title: "Easy to find your way", text: "Labelled tabs at the bottom, a short welcome tour and a color and shape for each medication." },
          { title: "Six languages", text: "Romanian and English, plus French, German, Italian and Spanish in beta until native speakers have checked them." },
        ],
      },
      {
        title: "Private and secure",
        text: "Health information belongs to you, so it never leaves your phone unless you send it.",
        shots: [
          { image: 'dosememo/lock.webp', alt: "Lock screen with a large number pad and a link for a forgotten PIN", caption: "Optional PIN lock" },
          { image: 'dosememo/backup.webp', alt: "Backup settings: export a backup, restore from a file, and the date of the last backup saved off the phone", caption: "Backups you keep yourself" },
        ],
        features: [
          { title: "Encrypted on your phone", text: "An encrypted database, left out of cloud backups. No account, no ads, no tracking." },
          { title: "PIN and fingerprint lock", text: "Optional. If you forget the PIN, the phone’s own screen lock lets you back in." },
          { title: "Backups you control", text: "Save everything to a file, emergency card details included, with a password if you like. An automatic copy (weekly by default) also stays on the phone." },
        ],
      },
    ],

    comingNext: [
      { title: 'Home-screen widgets', text: 'The next dose and the cycle estimate without opening the app.' },
      { title: 'Timing warnings from leaflets', text: 'When two medications should not be taken close together, with the official source shown.' },
      { title: 'iPhone', text: 'After the Android release.' },
    ],

    // Shown under the title. Set live to true once the app is published.
    playStore: {
      url: 'https://play.google.com/store/apps/details?id=io.github.madalinaeleonorag.dosememo',
      live: false,
    },

    // Until the app is on Google Play: a web demo with invented medications, and the Android file published next to it.
    tryIt: {
      siteUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/',
      demoUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/demo/',
      androidUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/download/DoseMemo.apk',
      installUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/android',
      countUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/downloads.json',
    },

    // The product site at the root of the demo address (since 28 December 2026).
    site: {
      title: 'The DoseMemo site',
      text: 'A one-page introduction for people who might use the app: what it handles, what stays private and how to get it, in English and Romanian, with answers to common questions and a second page that lists every feature. The web demo and the Android download start from there, so it is the link to share until the app is on Google Play.',
      shot: {
        image: 'dosememo/site.webp',
        alt: 'The DoseMemo site: the page title, buttons to try the demo or install on Android, and three phone screens',
        caption: 'The page to share before Google Play',
      } as CaseStudyImage,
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
      { q: 'How can I try it?', a: 'Open the web demo on this page: it starts with invented medications, keeps your changes only in your browser and cannot ring reminders. To use it for real, download the Android app (an APK file; Android asks you to allow installing it). It will also come to Google Play, and to iPhone later.' },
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
      text: 'Exact alarms, notification permission on Android 13+, battery saving that delays alarms on some brands, and reminders lost after a restart, including a dose that comes due before the phone is first unlocked. Each became a design input: a Reminder check page, re-planning on launch and restart, and buttons that work from the notification.',
    },
    {
      title: 'Official sources and store rules',
      text: 'The European Medicines Agency’s medicine list for name suggestions (bundled in the app, so nothing typed leaves the phone), GDPR for health data, and Google Play’s rules for health apps and new developer accounts, which shaped the release plan.',
    },
    {
      title: 'Daily use since the first build',
      text: 'I have used DoseMemo every day on my own phone since the first build. The changes that came from that use are in a changelog, most with the reason for them, and several are among the decisions below.',
    },
    {
      title: 'Design reviews from AI assistants',
      text: 'In December 2026 I gave several AI assistants the same description and screenshots and asked what was unclear. I kept what fits the principles (a shorter editor, quieter buttons, safer bulk actions) and left out what does not. They do not replace tests with real people, which are still to come.',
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
      decision: 'The editor asks for the minimum; the rest is closed rows',
      why: 'An outside review pointed out that someone adding one daily pill saw nine sections and could think all of them were required. Now only the name, amount, times, preview and stock are open, and each closed row says what is set inside.',
      tradeoff: 'Optional settings are one tap further away.',
    },
    {
      decision: '“Mark as taken” covers one time, not a whole part of the day',
      why: 'The old button marked every lunch dose, so a 14:00 dose could be recorded at 13:00. Now it names the time and the number of doses, and marking a whole absence as taken asks first.',
      tradeoff: 'One more tap when two doses are an hour apart.',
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
      tradeoff: 'Costs are the author’s. There is no donation button in the app.',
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
    { step: 'Web demo and Android download', status: 'Done', text: 'Since 27 December 2026 anyone can try DoseMemo in the browser, with a plan and two months of history that follow the visitor’s calendar, or install the signed Android app from the same place. The code stays private.' },
    { step: 'Play Console', status: 'Next', text: 'An organization developer account: Google Play support confirmed that medical apps need one, and medication reminders are listed under Medical. It will be a sole trader (PFA) with a D-U-N-S number. Then the store listing in English and Romanian (drafted), the data safety form (“no data collected”) and the health apps declaration.' },
    { step: 'Closed test', status: 'Next', text: 'Google’s rule of 12 testers for 14 days is written for personal accounts, so it should not apply to an organization one. A short test with friends and former colleagues is still useful to check battery settings on other phone brands.' },
    { step: 'Production access', status: 'Later', text: 'Release to production once the account is verified. Anyone who tested the app keeps it and gets updates.' },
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
    { image: 'dosememo/calendar.webp', alt: "Month calendar with full green, half orange and hollow red day marks, predicted period days and appointments", caption: "Calendar: the month at a glance" },
    { image: 'dosememo/editor.webp', alt: "Medication editor with name, strength, amount per dose and times", caption: "Medication editor" },
    { image: 'dosememo/drawer.webp', alt: "Medication drawer grouped into Refill soon and Stocked", caption: "Drawer: stock and “runs out around”" },
    { image: 'dosememo/history.webp', alt: "History with a Patterns card and a bar per medication", caption: "History and patterns" },
    { image: 'dosememo/trip.webp', alt: "Trip planner with dates, time zone and situations", caption: "Trip planner" },
    { image: 'dosememo/dark.webp', alt: "Today view in the dark Burgundy theme", caption: "Dark mode" },
    { image: 'dosememo/simple.webp', alt: "Today view with labelled tabs and larger text", caption: "Labelled tabs, larger text" },
  ] as CaseStudyImage[],

  // "More screens" carousel at the end of The App tab.
  gallery: [
    { image: 'dosememo/today.webp', alt: "Today view with the next doses", caption: "Today" },
    { image: 'dosememo/appointments.webp', alt: "Today view with an appointment above the doses", caption: "An appointment on Today" },
    { image: 'dosememo/examples.webp', alt: "Today with invented example medications, a notice that says so and a Clear example data button", caption: "Trying it with example data" },
    { image: 'dosememo/why.webp', alt: "Why is this dose here? sheet", caption: "Why this dose" },
    { image: 'dosememo/editor.webp', alt: "Medication editor: name, strength, amount and times", caption: "Adding a medication" },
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
        'Automatic copies on the phone (weekly by default), sealed with an Android Keystore key (done early)',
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
    'Some manufacturers suppress alarms to save battery, so a Reminder check page finds those settings and links to each fix.',
    'Reminders do not survive a reboot or time zone change on their own, so the app re-plans on boot, launch and time zone change.',
    'Actions are idempotent: tapping Taken twice records one dose and decrements stock once.',
    'Users can hide medication names on the lock screen.',
  ],

  privacy: [
    { title: 'No server', text: 'No account, no analytics. Medication data never leaves the device.' },
    { title: 'Encrypted storage', text: 'SQLCipher database with its key in the Android Keystore. Loaded into Signals at startup and written through. The move from the old storage reads the data back before deleting the original.' },
    { title: 'User-owned backup', text: 'JSON export and import, optionally password-encrypted (AES-GCM, PBKDF2); a weekly automatic copy in app storage (daily or monthly by choice, the last 3 kept), sealed with an AES key from the Android Keystore that works only while the phone is unlocked. Android cloud backup and device transfer excluded.' },
    { title: 'App lock', text: 'Optional PIN stored only as a salted PBKDF2 hash, with fingerprint or face unlock and a growing wait after wrong tries. A forgotten PIN is recovered with the phone’s own screen lock, so older users are never locked out of their data.' },
    { title: 'GDPR-ready path', text: 'Health data is a special category (Art. 9); cloud features need consent and a security review.' },
  ],

  currentState: [
    {
      label: 'Built',
      text: 'A pure TypeScript rule engine tested against the reference regimen; Signals state; taken, skipped and missed doses; PRN safety checks and keep-apart rules between medications; native reminders with Taken, Snooze and Skip actions; encrypted SQLite storage and no internet permission at all; PIN and biometric lock; pause, retroactive logging, supply estimate, adherence history, trip planner with per-trip situations, appointments with reminders; time zones; six languages; light and dark themes with fixed status colors, contrast-tested, and text that scales with the phone; a reminder check, automatic backups (weekly by default) and medicine name suggestions from the EMA list; an emergency card image drawn on the phone; history corrections that keep what a record said before, a restore preview and moving a monthly course for one month; several boxes per medication with their own expiry dates, grouped notifications for doses at the same time, a page to correct period dates, and an editor with optional parts folded; the phone’s or browser’s language until another is chosen; a web demo build with its own invented plan and history. Over 300 unit tests and Playwright browser tests of the main flows (taking and undoing a dose, a cycle plan, a history correction, backup and restore), plus scripted browser checks during development for clock changes, short months, protected and damaged backups, time zones and a name for every control for screen readers.',
    },
    { label: 'Not yet', text: 'A medication keeps its earlier plans with their dates rather than separate Regimen tables, a full TalkBack check on a phone is still to do, and there are no home-screen widgets. Next: publishing on Google Play.' },
  ],

  release: [
    'Build the Android App Bundle with Android Studio and Capacitor.',
    'Complete the Play Console data safety form and publish a privacy policy.',
    'Publish from an organization developer account, which Google requires for medical apps; for a personal account the rule would be a closed test with at least 12 testers for 14 days.',
    'Answer the production-access questions from the changelog of changes made from real use.',
  ],

  betaGoals: [
    'Used every day on my own phone since the first build, with my real medication plan and history.',
    'Reminders checked on a Pixel and on an Android emulator: notification buttons with the app closed, exact alarms, battery saving and restarts.',
    'The signed release version tested with the phone locked and restarted. It showed that a dose due before the first unlock was never announced; now it rings right after unlocking, and doses already answered stay silent.',
    'Every change that came from that use is written down in a changelog, with the reason for it.',
    'After launch: the in-app feedback (after 3 and 10 days, every few months, and any time from Settings), sent by the user’s own email app.',
  ],

  risks: [
    { risk: 'Notifications fail on some devices', plan: 'A reminder check page for battery and exact alarm settings, reschedule on boot' },
    {
      risk: 'Rule builder too complex for non-technical users',
      plan: 'Only the essentials open by default, a live month preview, and a plain-language summary of each rule ("Every day from October to March at lunch, with food")',
    },
    { risk: 'Google Play requires an organization account for medical apps', plan: 'A sole trader (PFA) with a D-U-N-S number, set up before the account is opened' },
    { risk: 'Scope creep', plan: 'Anti-feature list; MVP 0 and MVP 1 split' },
    { risk: 'Medical-information liability', plan: 'Official sources only, no advice, clear disclaimers' },
  ],
};
