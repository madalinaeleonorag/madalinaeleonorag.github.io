// Short case study, told as a general idea that is not tied to any company. Never add company,
// product, client, colleague or environment names, or screenshots of the
// internal tool. Screenshots come from the demo mode of ../status-hub.

export const KNOWNSTATE = {
  eyebrow: 'Product idea · Status hub',
  title: 'Knownstate',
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
      text: 'Starts with what needs attention: which projects are blocked or have an environment down, and why. Then the current release with the days left in its phase, the next days off, and a card per project.',
    },
    {
      title: 'Projects',
      text: 'Every project in one table: tickets to do, in progress and in testing, the state of each environment, and where the project stands. Opening a row shows its blockers. Testing has its own column, because that is where tickets pile up when there are few testers.',
    },
    {
      title: 'Project details',
      text: 'Everything about one project: status and blockers, pull requests and builds, the links of each environment, tickets, release notes, and notes for the team.',
    },
    {
      title: 'Environments',
      text: 'What is up, slow or down in each environment, with direct links and a button to check again. One filter leaves only the problems.',
    },
    {
      title: 'Releases',
      text: 'Past, current and next releases, with notes per project. A calendar shows the phases and the days off in each country, and a table gives the exact dates.',
    },
    {
      title: 'Guides',
      text: 'How the team works, written once and easy to find, next to the projects it is about.',
    },
    {
      title: 'Forms',
      text: 'Projects and environments are added and changed in forms with plain questions, so a manager can do it without a developer.',
    },
    {
      title: 'Search and look',
      text: 'One search covers projects, tickets, releases and guides. The design borrows from terminals and code editors, with a dark and a light theme.',
    },
  ],
  freshness:
    'Environments, code and tickets are checked on a timer, and an environment can be checked again on click. Status notes, releases and guides are written by people, and each status note shows its date, so an old one is easy to spot.',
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
    image: 'knownstate/home.webp',
    alt: 'Home page: how many projects are blocked and environments are down, which projects to look at first and why, the current release, and a card per project',
    caption: 'Home in the personal version, with invented projects',
  },
  screens: [
    {
      image: 'knownstate/projects.webp',
      alt: 'Table with a row per project: tickets, environments and status, with one row opened to show two blockers',
      caption: 'Projects: every project in one table. The open row shows what blocks it.',
    },
    {
      image: 'knownstate/environments.webp',
      alt: 'Environments filtered to show only problems: a test environment with a slow API, with the recent checks of each link',
      caption: 'Environments, filtered to problems only. Each link shows its recent checks.',
    },
    {
      image: 'knownstate/tickets.webp',
      alt: 'Tickets of a project in three columns: to do, in progress and testing; tickets without a person are marked',
      caption: 'Tickets of one project. The ones nobody is testing stand out.',
    },
    {
      image: 'knownstate/releases.webp',
      alt: 'Month calendar with release phases as bars and days off marked',
      caption: 'The release calendar, with days off.',
    },
    {
      image: 'knownstate/edit-status.webp',
      alt: 'Form for editing a project: name, state, a short status and one blocker per line',
      caption: 'Editing a project. The questions are in plain words, so it does not take a developer.',
    },
    {
      image: 'knownstate/edit-environments.webp',
      alt: 'Form with the environments of a project and the address of the app, the API, its docs and its health check in each',
      caption: 'Environments are added, renamed and removed in the same form.',
    },
    {
      image: 'knownstate/search.webp',
      alt: 'Search window over the page, with releases and guides in the results',
      caption: 'Search covers projects, tickets, releases and guides, from the keyboard.',
    },
    {
      image: 'knownstate/home-light.webp',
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
      title: 'Home starts with problems, not with a list',
      why: 'People open a status page to find out what is wrong. The first thing they see is which project needs them, and the reason.',
      tradeOff: 'On a quiet day the top of the page has little to say.',
    },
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
    { part: 'Home, Projects, project pages and Environments', state: 'Built' },
    { part: 'Releases, calendar and Guides', state: 'Built' },
    { part: 'Search, two themes, phone layout', state: 'Built' },
    { part: 'Forms for projects and environments', state: 'Built, tried with demo projects' },
    { part: 'Forms for releases, guides and notes', state: 'Planned' },
    { part: 'Link checks', state: 'Built, tried on my own projects' },
    { part: 'GitHub', state: 'Built, query checked on my own repositories' },
    { part: 'Jira', state: 'Built, not yet tried with a real account' },
    { part: 'Use by more people: hosting and sign-in', state: 'Not started' },
  ],
};
