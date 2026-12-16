// Short case study, told as a general idea that is not tied to any company. Never add company,
// product, client, colleague or environment names, or screenshots of the
// internal tool. Screenshots come from the demo mode of ../status-hub.

export const PLATFORM_HUB = {
  eyebrow: 'Product idea · Status hub',
  title: 'Platform Hub',
  slogan: '18 projects, one place to see where each of them stands.',
  tagline:
    'A status hub for anyone who manages many projects with overlapping releases. I use the idea for my personal projects, and it has also been turned into an internal company tool.',
  problem: [
    'The idea started when I was working on 18 projects at the same time, each with its own environments, Jira board and developers, and all of them with releases to prepare. Some were already live, some were being migrated from other sources, and some were starting from zero, without even an environment.',
    'I kept all of this in an Obsidian vault. Every time someone asked how a project was doing, I had to go through my notes and write a summary. Keeping up with what had happened each day and what was left to do took too long, even with AI.',
    'The work had arrived all at once, with deadlines, and the full picture existed only in my notes. I needed a place where anyone could find the answer without asking me.',
  ],
  pages: [
    {
      title: 'Home',
      text: 'The current release stage and upcoming public holidays, then a card per project with its tickets, pull requests, environments and a short note on what changed. Shared libraries and projects owned by other teams have their own lists.',
    },
    {
      title: 'Estate',
      text: 'Every project in one table: tickets to do, in progress and in testing, the state of each environment, and where the project stands. Opening a row shows its blockers and links to Jira and the project page. Testing has its own column because, with few testers, that is where tickets piled up.',
    },
    {
      title: 'Project details',
      text: 'Everything about one project: status, pull requests, links for each environment, tickets, release notes, quality scorecard, backend details, release steps and my team notes. User guides written by a non-technical colleague sit next to technical guides taken from each repository.',
    },
    {
      title: 'Environments',
      text: 'For DevOps and backend colleagues who only need to know what is up in each environment, with direct links to the source.',
    },
    {
      title: 'Releases',
      text: 'The active release, the next two and the past ones. Each release opens its notes per application: what is new, which bugs were fixed, the Jira ticket for each change and a link to every ticket in that version. A calendar shows the release periods and the days off in each country involved, and a table gives the exact dates.',
    },
    {
      title: 'Guides',
      text: 'How we work, in one place: useful links, the UI rules I wrote (colour palettes, spacing, flows for specific situations), application architecture, the front-end PR review rules I proposed and the lead approved without changes, how we build, test and release, and which environment calls which. A list of front-end follow-ups by person helps people who forget they have tasks assigned.',
    },
    {
      title: 'User guides',
      text: 'The non-technical documentation, with search and a card per project that shows what is new or recently updated.',
    },
    {
      title: 'Search and look',
      text: 'One search covers the whole hub. The design is futuristic, in a hacker style, with a dark and a light mode.',
    },
  ],
  freshness:
    'Some of the information is refreshed by scheduled GitHub Actions and some is checked live, on click, so the hub is generally up to date. The short status notes are the exception: the hub has no built-in AI, so I prepare them with AI and add them myself. The Obsidian vault is gone: knowledge now lives either in the hub or in the repository of each project, where the rule is to update it with every change.',
  audience: [
    {
      title: 'Me',
      text: 'I develop on most of these projects. I never write summaries on request any more, only the short notes for the hub, and I used it to put the Jira boards in order: closing tickets or passing them on.',
    },
    {
      title: 'Leads and managers',
      text: 'They can check progress, blockers and releases across all the projects themselves.',
    },
    {
      title: 'DevOps and backend',
      text: 'They get the state of the environments without the rest of the project detail.',
    },
  ],
  personal: [
    'The personal version is a new app, built from scratch. It keeps the core of the idea: projects, environments, code, tickets, releases and guides. It runs on my computer only.',
    'The screenshots come from its demo mode, with invented projects and simulated checks.',
  ],
  hero: {
    image: 'platform-hub/home.webp',
    alt: 'Home page: the current release with its phases, the next days off, what needs attention, and a card per project',
    caption: 'Home in the personal version, with invented projects',
  },
  screens: [
    {
      image: 'platform-hub/estate.webp',
      alt: 'Table with a row per project: tickets, environments and status, with one row opened to show two blockers',
      caption: 'Estate: every project in one table. The open row shows what blocks it.',
    },
    {
      image: 'platform-hub/environments.webp',
      alt: 'Environments filtered to show only problems: a test environment with a slow API, with the recent checks of each link',
      caption: 'Environments, filtered to problems only. Each link shows its recent checks.',
    },
    {
      image: 'platform-hub/tickets.webp',
      alt: 'Tickets of a project in three columns: to do, in progress and testing; tickets without a person are marked',
      caption: 'Tickets of one project. The ones nobody is testing stand out.',
    },
    {
      image: 'platform-hub/releases.webp',
      alt: 'Month calendar with release phases as bars and days off marked',
      caption: 'The release calendar, with days off.',
    },
    {
      image: 'platform-hub/edit-status.webp',
      alt: 'Form for editing a project: name, state, a short status and one blocker per line',
      caption: 'Editing a project. The questions are in plain words, so it does not take a developer.',
    },
    {
      image: 'platform-hub/edit-environments.webp',
      alt: 'Form with the environments of a project and the address of the app, the API, its docs and its health check in each',
      caption: 'Environments are added, renamed and removed in the same form.',
    },
    {
      image: 'platform-hub/search.webp',
      alt: 'Search window over the page, with releases and guides in the results',
      caption: 'Search covers projects, tickets, releases and guides, from the keyboard.',
    },
    {
      image: 'platform-hub/home-light.webp',
      alt: 'The home page in the light theme',
      caption: 'The light theme.',
    },
  ],
  principles: [
    {
      title: 'Live where possible',
      text: 'Uptime, tickets and code come straight from their source. Only status notes, blockers and guides are written by hand, and each shows its date.',
    },
    {
      title: 'Say when something is unknown',
      text: 'A missing token, a failed request or an environment that does not exist yet is shown as exactly that, never as zero or as healthy.',
    },
    {
      title: 'Local and private',
      text: 'It runs on my computer only. Projects, releases and guides are saved as plain files, so every change can be reviewed.',
    },
  ],
  decisions: [
    {
      title: 'Unknown is never zero',
      why: 'If Jira does not answer, "0 tickets" would look like good news. The hub says that Jira is not connected, or shows the error.',
      tradeOff: 'Some cards show a message instead of neat numbers.',
    },
    {
      title: 'An environment that does not exist yet is not an error',
      why: 'New projects start without environments. Showing them in red would hide the ones that are really down.',
      tradeOff: 'One more state to explain, so each state has a sign and a word, not only a colour.',
    },
    {
      title: 'Status notes are written by hand and show their age',
      why: 'Numbers do not say why something is late. After 14 days a note is marked as old, so nobody trusts it by mistake.',
      tradeOff: 'Someone still has to write one sentence per project.',
    },
    {
      title: 'Two people cannot overwrite each other',
      why: 'A manager and a developer may edit the same project at once. The second one to save is told that it has changed.',
      tradeOff: 'The second person has to look at the new version and repeat the change.',
    },
    {
      title: 'Forms instead of files',
      why: 'Projects were first added by editing a file. The people who know the status best are often not developers.',
      tradeOff: 'Every field needs its own check and an explanation that anyone can understand.',
    },
    {
      title: 'A demo mode that uses the same app',
      why: 'I can show and test the hub without real projects, accounts or a network connection.',
      tradeOff: 'The demo data has to be kept in step with the app.',
    },
  ],
  architecture: {
    intro:
      'A small server checks every source on its own timer and pushes each change to the page, so one slow or broken source does not hold back the others.',
    techStack: ['Angular 21', 'Signals', 'TypeScript', 'Node.js', 'Server-Sent Events', 'GitHub GraphQL API', 'Jira REST API'],
    layers: [
      { name: 'Content', text: 'Projects, releases, guides and notes as JSON and Markdown files. Mistakes are listed together, each with its place, when the server starts.' },
      { name: 'Sources', text: 'HTTP checks, GitHub and Jira. The demo implements the same interface with invented data.' },
      { name: 'Editor', text: 'Checks what is typed in the forms, explains mistakes next to the field, and saves.' },
      { name: 'Hub', text: 'Keeps the current state of every project and can recheck a single environment.' },
      { name: 'Local API', text: 'Sends live updates. It answers only pages opened on the same computer, because the app has no login.' },
      { name: 'Web app', text: 'Shows the latest state. It connects only while its tab is visible, because a browser allows six connections to one address and more open tabs would freeze it.' },
    ],
  },
  // Move each state along as it happens; the source is docs/roadmap.md in the status-hub repo.
  roadmap: [
    { part: 'Home, Estate, project pages and Environments', state: 'Built' },
    { part: 'Releases, calendar and Guides', state: 'Built' },
    { part: 'Search, two themes, phone layout', state: 'Built' },
    { part: 'Forms for projects and environments', state: 'Built, tried with demo projects' },
    { part: 'Forms for releases, guides and notes', state: 'Planned' },
    { part: 'Link checks', state: 'Built, tried on my own projects' },
    { part: 'GitHub', state: 'Built, query checked on my own repositories' },
    { part: 'Jira', state: 'Built, not yet tried with a real account' },
    { part: 'Use by more people: hosting and sign-in', state: 'Not started' },
    { part: 'Quality scorecard and imported user guides', state: 'Only in the internal tool' },
  ],
};
