// Short case study of HealthApp (working name), the author's personal health record. Never add anything
// from the author's own health or record: the screenshots come from the public demo, whose person,
// clinics and values are invented (../health-app, npm run build:demo). The repo is private: no link to it.

export const HEALTHAPP = {
  eyebrow: 'Personal product · Health record',
  title: 'HealthApp',
  slogan: 'Every clinic, one record.',
  tagline:
    'A personal health record that brings consultations, lab results and medical documents from every clinic into one place, searchable and shown over time. I built it for myself first. HealthApp is a working name.',
  demo: {
    url: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Open HealthApp',
    note: 'Its product page, with the demo one click away. An invented person, clinics and values. Nothing to install.',
    direct: { url: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/demo/', label: 'Straight to the demo' },
  },
  problem: [
    'Care in Romania is split between state services and several private networks. Each has its own portal, login and PDF format, and none of them holds the whole picture.',
    'Comparing one test over the years means opening many files. The same test has different names at different labs, sometimes different units, and the reference range depends on the lab and the year, so "normal" belongs to the report, not to the test.',
    'Letters, discharge papers and imaging reports end up in emails, downloads folders and paper. When a doctor asks for a check in six months, nothing reminds you, and "when did I last do this test, and what was it?" has no quick answer.',
  ],
  pages: [
    {
      title: 'Home',
      text: 'The last consultation, whether the latest lab report has values outside its range, check-ups that are overdue, and counts of everything in the record.',
    },
    {
      title: 'Lab results over time',
      text: 'Every test with its history: a chart with the band of the reference range, a table with the change from the result before, and the report each value came from. Tables sort and export to CSV.',
    },
    {
      title: 'Consultations and hospital stays',
      text: 'Diagnoses, findings, recommendations and treatment as the doctor wrote them, with the documents of each visit next to them. Lists filter by specialty, doctor, clinic and period.',
    },
    {
      title: 'Documents',
      text: 'PDFs and photos open inside the app. Their text is searchable, and each one can be attached to a consultation or a lab report.',
    },
    {
      title: 'Recommendations and check-ups',
      text: 'What doctors recommended, the check-ups that come next or are overdue, and the current treatment, each linked to the visit it came from.',
    },
    {
      title: 'Timeline and search',
      text: 'Everything in date order, and one search box with suggestions that reaches tests, documents, doctors and diagnoses.',
    },
    {
      title: 'Add',
      text: 'A lab report from a PDF or a photo: the app reads it in the browser and suggests the results, which I confirm one by one. Or a document, a consultation or a single result, in forms with plain questions. A result shows how it will appear, with its status, before it is saved. What I add can be edited and deleted.',
    },
    {
      title: 'Clinical summary',
      text: 'One page with the profile, diagnoses, treatment and latest values, ready to print or to show a new doctor.',
    },
  ],
  privacy: [
    'Health data is the most private data there is, so it stays with me. The personal version reads my record from a folder on my computer and keeps what I add in the browser. Nothing is sent anywhere: no account, no analytics, and no outside service reads the documents.',
    'The online version keeps nothing at all. I open my HealthApp file, the record lives only in the memory of that tab, and at the end I download it again, named with the date and time. If I try to close the tab with changes not downloaded, the browser asks first. The page itself is not allowed to contact any other site.',
  ],
  hero: {
    image: 'healthapp/home.webp',
    alt: 'Home page of the demo: last consultation, latest lab report, an overdue check-up, counts of consultations, lab reports, investigations and documents, and the latest visits and reports',
    caption: 'Home, with the invented record of the demo',
  },
  screens: [
    {
      image: 'healthapp/landing.webp',
      alt: 'The product page: the title Your health record, in one place, on your own device, the line Nothing leaves your browser, buttons for the demo and for opening your own record, and the home page of the demo',
      caption: 'The product page at the address of the demo, in English and Romanian: what HealthApp is for and why nothing leaves the browser, with the demo one click away. It is the link I share.',
    },
    {
      image: 'healthapp/evolution.webp',
      alt: 'History of one test: a line chart over two years with the reference range of each report as a band, the first value below it in red and the rest inside',
      caption: 'One test over two years. Behind each point, the band is the range printed on that report.',
    },
    {
      image: 'healthapp/labs.webp',
      alt: 'Lab results: filters, then a card per test with its category, latest value, status in words, number of results and the change since the result before',
      caption: 'Every test with its latest value. The status is written in words, not only shown in colour.',
    },
    {
      image: 'healthapp/visit.webp',
      alt: 'One consultation: specialty, date, doctor and clinic, then diagnosis, findings and recommendations, and its document on the right',
      caption: 'A consultation with its document, as the doctor wrote it.',
    },
    {
      image: 'healthapp/viewer.webp',
      alt: 'A lab report PDF open in a window inside the app, with buttons to show its text, download it or close it',
      caption: 'Documents open inside the app, from memory.',
    },
    {
      image: 'healthapp/recommendations.webp',
      alt: 'Recommendations page with tabs for recommendations, check-ups and treatment, filters, and a recommendation linked to its consultation',
      caption: 'Recommendations, check-ups and treatment, each linked to its visit.',
    },
    {
      image: 'healthapp/add-result.webp',
      alt: 'Form for adding a lab result: test, date, clinic, value, unit and reference range, with a preview that shows the value and the status Inside the range',
      caption: 'Adding a result shows how it will appear before it is saved.',
    },
    {
      image: 'healthapp/timeline.webp',
      alt: 'Timeline: filters by kind with their counts, then lab reports and consultations in date order, grouped by year',
      caption: 'Everything in date order.',
    },
    {
      image: 'healthapp/data.webp',
      alt: 'Data page of the online version: the record lives only in this tab, and a button downloads the HealthApp file, named with the date and time',
      caption: 'In the online version, the data leaves the tab only as a file I download.',
    },
    {
      image: 'healthapp/home-dark.webp',
      alt: 'The home page in the dark theme',
      caption: 'The dark theme, which follows the system or is picked from the top bar.',
    },
  ],
  principles: [
    {
      title: 'Everything findable',
      text: 'One search reaches tests, documents, doctors and diagnoses, and every result points back to the document it came from.',
    },
    {
      title: 'Calm and factual',
      text: 'Every flag is explained ("outside this lab\'s range"), colours always come with a word, and the app never diagnoses or advises.',
    },
    {
      title: 'The data belongs to its owner',
      text: 'Local by default, nothing sent anywhere, and the whole record, documents included, can leave as one file at any time.',
    },
  ],
  decisions: [
    {
      title: 'Each result keeps the range printed on its own report',
      why: 'Labs use different ranges, and they change over the years. Judging every value against one global range would mark some as wrong that the lab called normal.',
      tradeOff: 'A chart can show only one band, so it shows the range of the latest report and says so.',
    },
    {
      title: 'The record comes from the documents',
      why: 'An import script reads the PDFs and photos on my computer, with local text recognition for scans, matches test names across labs and keeps a link to the source of every value.',
      tradeOff: 'Values read from scans are marked, and some need checking by hand.',
    },
    {
      title: 'What I add sits on top of the imported record',
      why: 'A new import replaces the record, so what I add in the app is kept apart and laid over it. Importing again never erases it.',
      tradeOff: 'Two layers to keep in step: deleting an item also has to remove what depends on it.',
    },
    {
      title: 'Online, without storing anything',
      why: 'I wanted to reach the record from any computer without putting health data on a server or leaving it in a browser.',
      tradeOff: 'I have to download the file before closing the tab. The app reminds me and the browser asks.',
    },
    {
      title: 'A ZIP instead of one JSON file',
      why: 'The documents of a real record add up to hundreds of megabytes. As text inside JSON they would grow by a third and come close to what a browser can read at once.',
      tradeOff: 'The file cannot be read as plain text, but inside it is a JSON file and the documents as they were.',
    },
    {
      title: 'No outside service reads the documents',
      why: 'Sending medical documents to an AI or OCR service would mean they leave my computer.',
      tradeOff: 'The text of a report is read inside the browser tab. A scan takes a few seconds, and every value is shown for checking before it is saved.',
    },
    {
      title: 'Accessible forms',
      why: 'When something is missing, a summary at the top links to each field, the message sits under the field and focus moves to the first one. A script checks every colour pair against WCAG AA in both themes.',
      tradeOff: 'Each form needs more markup and tests than a plain one.',
    },
  ],
  architecture: {
    intro:
      'One Angular app with lazy routes, built in three versions from the same code: the personal one, the online one that keeps nothing, and the public demo with an invented record.',
    techStack: ['Angular 22', 'Signals', 'TypeScript', 'IndexedDB (Dexie)', 'pdf.js', 'Tesseract', 'Node.js', 'Vitest', 'Cloudflare'],
    layers: [
      { name: 'Import', text: 'A script that reads a folder of documents into one record file: text from PDFs, local OCR for scans, test names matched across labs.' },
      { name: 'Record', text: 'The imported record, read only, with a storage key for every document so the files can move to cloud storage later.' },
      { name: 'Additions', text: 'Everything added in the app, laid over the record, with what goes together when an item is deleted.' },
      { name: 'Domain', text: 'Plain TypeScript with unit tests: reference ranges, test names and units, check-ups, search.' },
      { name: 'Store', text: 'The record in memory as signals, so every screen updates when something is added.' },
      { name: 'File', text: 'Export and restore of the whole record as one ZIP, with a preview before anything is replaced.' },
      { name: 'Versions', text: 'The personal version keeps data in IndexedDB; the online version and the demo keep it in memory only, behind a strict Content Security Policy.' },
    ],
  },
  accessibility: [
    'I checked the public demo with axe-core 4.14, against WCAG 2.2 AA and its best-practice rules: 21 pages, in English and Romanian, in the dark and the light theme. The first run found five kinds of problems: button names that did not contain their visible text, a label on an element that cannot carry one, two landmarks with the same name, a skipped heading level and grey text at 3.5:1 in the light theme. All are fixed, and the run now finds none.',
    'By hand: the main pages work with the keyboard alone, with a skip link and a visible focus ring, and at 320 pixels wide nothing scrolls sideways. A real screen reader is still to try.',
  ],
  learned: [
    'Real documents are messier than any example. The same test has a different name at every lab, and a range can be printed in many ways. The parser became reliable only once I compared its whole output on my own record before and after every change, so a fix in one place could not quietly break another.',
    'Privacy shaped the architecture more than any library. Keeping health data off every server led to an online version that stores nothing, to text recognition that runs in the tab, and to a security policy that lets the page contact no other site.',
    'Automated checks find what can be measured, not everything. Axe found the contrast and naming problems in minutes; the order of the keyboard and the wording still needed a person going through every screen.',
    'Building for myself first keeps the scope honest: every screen has to answer a question I really ask.',
  ],
  // Keep in step with ../health-app/docs/development-plan.md.
  roadmap: [
    { part: 'Home, consultations, hospital stays, investigations, documents', state: 'Built, used with my own record' },
    { part: 'Lab results over time, table and CSV', state: 'Built' },
    { part: 'Search, timeline, recommendations and check-ups, clinics, clinical summary', state: 'Built' },
    { part: 'Adding, editing and deleting documents, consultations and results', state: 'Built' },
    { part: 'Backup file and restore; online version without storage', state: 'Built, online since December 2026' },
    { part: 'Import from documents, with local OCR', state: 'Built, run on my own record' },
    { part: 'A whole lab report from a PDF or a photo, read in the browser', state: 'Built' },
    { part: 'Several tests on one chart', state: 'Built' },
    { part: 'English and Romanian, with a language button', state: 'Built' },
    { part: 'Password for the backup file, saved back into the same file', state: 'Built' },
    { part: 'Tests with a screen reader and with real people', state: 'Next' },
    { part: 'Installable app (PWA) that opens without internet', state: 'Built, published in the demo' },
    { part: 'Product page at the address of the demo, in English and Romanian', state: 'Built and published' },
    { part: 'Light design in the apricot gold of the app icon, also on the product page', state: 'Built and published' },
    { part: 'Family profiles: one record per person', state: 'Built' },
    { part: 'General info for the 40 most common tests, with their source; print or save as PDF', state: 'Built' },
    { part: 'Accounts and sync across devices, after a privacy review', state: 'Later' },
  ],
};
