// Short case study, told as a general idea that is not tied to any company. Never add company,
// product, client, colleague or environment names, or screenshots of the
// internal tool. Screenshots come from the demo mode of ../status-hub.

export const KNOWNSTATE = {
  eyebrow: 'Product idea · Status hub',
  title: 'Knownstate',
  slogan: '18 projects, one place to see where each of them stands.',
  tagline:
    'A status hub for anyone who manages many projects with overlapping releases. I use the idea for my personal projects, and it has also been turned into an internal company tool.',
  demo: {
    url: 'https://knownstate-demo.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Open Knownstate',
    note: 'Its product page, with the demo one click away. Invented projects and my own test tickets, read only. You can also try it on a public GitHub repository of yours. Nothing to install. The third link is the same hub on a small server that reads Jira and GitHub live; it may take about a minute to wake up.',
    direct: { url: 'https://knownstate-demo.madalinaeleonora-gheorghe.workers.dev/week', label: 'Straight to the demo' },
    live: { url: 'https://knownstate-showcase.onrender.com/', label: 'With live data' },
  },
  problem: [
    'The idea started when I was working on 18 projects at the same time, each with its own environments, Jira board and developers, and all of them with releases to prepare. Some were already live, some were being migrated from other sources, and some were starting from zero, without even an environment.',
    'I kept all of this in an Obsidian vault. Every time someone asked how a project was doing, I had to go through my notes and write a summary. Keeping up with what had happened each day and what was left to do took too long, even with AI.',
    'The work had arrived all at once, with deadlines, and the full picture existed only in my notes. I needed a place where anyone could find the answer without asking me.',
  ],
  pages: [
    {
      title: 'Home',
      text: 'Starts with what changed since your last visit, then the projects that need someone, the most serious first, with the reason and the person who has it. Old blockers and notes ask "still true?", and one click answers. Next to them, the phase each release is in today, days off this week and the coming dates. Healthy projects take one line each.',
    },
    {
      title: 'This week',
      text: 'What needs help, what changed and what comes next, ready to copy, to save as a PDF with the company logo, or to be sent to a Slack or Teams channel. It is put together from recorded changes, so every line can be traced back. Each week is kept, compared with the one before and added up by month.',
    },
    {
      title: 'Projects',
      text: 'Every project in one table: owner, tickets to do, in progress and in testing, the state of each environment, and where the project stands. Opening a row shows its blockers. Testing has its own column, because that is where tickets pile up when there are few testers.',
    },
    {
      title: 'Teams',
      text: 'Who owns which projects, who is in each team and their role, and how to reach them. Every project shows its team, and the project table can be filtered by it.',
    },
    {
      title: 'Project details',
      text: 'Everything about one project. A Start here tab gathers what someone new needs in the first half hour: who to ask, what is open, where it runs, the code and its documents. Then status and blockers, pull requests and builds, the latest tag, what is merged into one branch and still waits for the next, who was active on the code in the last 90 days (and a warning, without names, when one person reviewed everything), the README and docs folder of the repository, the links of each environment, tickets with filters and what is left for each version, release notes, notes for the team, and a history of who changed what.',
    },
    {
      title: 'Environments',
      text: 'What is up, slow or down in each environment, which version is deployed there, when its HTTPS certificate expires, direct links and a button to check again. When an environment goes down soon after a deploy, it says so, with the version. One filter leaves only the problems.',
    },
    {
      title: 'Releases',
      text: 'Past, current and next releases. Each one answers "ready to release?" per project, from blockers, tickets of the version, builds, changes still waiting and environments. Then notes per project and the tickets of each version, new work apart from fixes. A calendar shows the phases and the days off in each country, and the dates can be added to Outlook, Google or Apple Calendar. One button turns all of it into a readiness report: the build on each environment, where environments drift apart, blockers and the decisions they ask for, each with the person who owns it, who signs the release off, how to go back if it fails and how fresh each source is, ready to copy or save as a PDF. An agency can also send a client a link to a page with only their projects, without the internal side.',
    },
    {
      title: 'Guides',
      text: 'How the team works, written once and easy to find, next to the projects it is about.',
    },
    {
      title: 'Forms and import',
      text: 'Projects, releases, days off and guides are changed in forms with plain questions. Many projects can be added at once, from the Jira projects and repositories that the connected accounts can see. Each client can have its own Jira and GitHub account, and a short first setup on Home ticks itself off.',
    },
    {
      title: 'Customize',
      text: 'Each company makes the hub its own: logo and colour, what projects and releases are called, states, extra fields such as the end of a contract, the order of the pages, and what should ask for attention. Changes show at once and reach the others only after saving.',
    },
    {
      title: 'Settings',
      text: 'Connects GitHub and Jira, tests each account before saving it, and says what each Jira status counts as. Also the weekly summary, the addresses that may be checked, and the role of each person.',
    },
    {
      title: 'Search and look',
      text: 'One search covers projects, teams, tickets, releases, guides and the documents of each repository. The design borrows from terminals and code editors, with a dark and a light theme.',
    },
  ],
  freshness:
    'Environments, code and tickets are checked on a timer, and an environment can be checked again on click. Status notes, releases and guides are written by people, and each status note shows its date, so an old one is easy to spot.',
  audience: [
    {
      title: 'Whoever looks after the projects',
      text: 'They keep one short note per project up to date, instead of writing a summary every time someone asks.',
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
    'The personal version is a new app, built from scratch. It keeps the core of the idea: projects, environments, code, tickets, releases and guides. It runs on my computer, and I am preparing it so that a company can install its own copy. The first companies I have in mind are software agencies, which run many client projects at once.',
    'The screenshots come from its demo mode, with invented projects and simulated checks. The same demo is online, read only, at the link at the top of this page. That address opens on a product page for tech leads and delivery managers, in English or Romanian; the demo itself starts on This week, and you can type a public GitHub repository of your own to see it as a project.',
  ],
  hero: {
    image: 'knownstate/home.webp',
    alt: 'Home page: how many projects are blocked and environments are down, which projects to look at first, why and who has them, and the next dates of every release',
    caption: 'Home in the personal version, with invented projects',
  },
  screens: [
    {
      image: 'knownstate/landing.webp',
      alt: 'The product page: the title Know where every project stands, without asking anyone, buttons for the demo and for trying it on a repository, and the readiness report of a release',
      caption: 'The product page at the address of the demo: what Knownstate does and for whom, the 60-second clip and the demo one click away, in English or Romanian.',
    },
    {
      image: 'knownstate/week.webp',
      alt: 'This week: what needs help, known issues, what was solved, new problems, status changes, finished tickets and the next dates',
      caption: 'This week: the report that managers ask for, built from what was recorded, compared with the week before.',
    },
    {
      image: 'knownstate/projects.webp',
      alt: 'Table with a row per project: owner, tickets, environments and status, with one row opened to show its blockers',
      caption: 'Projects: every project in one table. The open row shows what blocks it.',
    },
    {
      image: 'knownstate/ready.webp',
      alt: 'Ready to release? for one release: per project, blockers, tickets of the version, builds and changes still waiting, each with a tick, a cross or a question mark',
      caption: 'Ready to release? Each line is a fact, and what cannot be read is "not known", never a yes.',
    },
    {
      image: 'knownstate/start.webp',
      alt: 'Start here tab of one project: who to ask, what is open now, where it runs with its links, the repository with its documents, and the notes and guides to read first',
      caption: 'Start here: what someone new needs in the first half hour, from what the hub already knows.',
    },
    {
      image: 'knownstate/teams.webp',
      alt: 'Teams page: three teams, each with its people and roles, how to reach them, and its projects with their state and environments',
      caption: 'Teams: who owns what, who is in it, and how to reach them.',
    },
    {
      image: 'knownstate/code.webp',
      alt: 'The code of one project: last commit, latest release and tag, checks, open pull requests, changes waiting to move from develop to main, and the people active in the last 90 days',
      caption: 'The code of one project, with what still waits to move from develop to main.',
    },
    {
      image: 'knownstate/environments.webp',
      alt: 'Environments filtered to show only problems: a test environment with a slow API, with the deployed version and the recent checks of each link',
      caption: 'Environments, filtered to problems only. Each link shows its recent checks.',
    },
    {
      image: 'knownstate/tickets.webp',
      alt: 'What is left in each version of a project, then its tickets in columns: to do, in progress and testing; blocked tickets come first and are marked',
      caption: 'Tickets of one project: what is left for each version, and what is blocked.',
    },
    {
      image: 'knownstate/releases.webp',
      alt: 'Month calendar with release phases as bars and days off marked',
      caption: 'The release calendar, with days off.',
    },
    {
      image: 'knownstate/edit-status.webp',
      alt: 'Form for editing a project: name, state, owner, technical contact and a short status',
      caption: 'Editing a project. The questions are in plain words, so it does not take a developer.',
    },
    {
      image: 'knownstate/edit-environments.webp',
      alt: 'Form with the environments of a project and the address of the app, the API, its docs and its health check in each',
      caption: 'Environments are added, renamed and removed in the same form.',
    },
    {
      image: 'knownstate/customize.webp',
      alt: 'Customize page: three examples to start from, then name and logo, and a colour chosen from six or typed in',
      caption: 'Customize: start from an example, then change what does not fit.',
    },
    {
      image: 'knownstate/customized.webp',
      alt: 'The same home page in violet, where projects are called services',
      caption: 'The same app, set up for an IT department: another colour, and services instead of projects.',
    },
    {
      image: 'knownstate/search.webp',
      alt: 'Search window over the page, with releases, guides and projects in the results',
      caption: 'Search covers projects, teams, tickets, releases, guides and repository documents, from the keyboard.',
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
      title: 'Private',
      text: 'It runs where the data already is: on one computer, or on a company\'s own server. Without sign-in it answers only its own computer. Access to Jira and GitHub is read-only, and the tokens are stored encrypted.',
    },
  ],
  decisions: [
    {
      title: 'Home starts with problems, not with a list',
      why: 'People open a status page to find out what is wrong. The first thing they see is which project needs help, the reason and the person who has it. A problem that is expected can be set aside until a date.',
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
      title: 'Forms and a small database instead of files',
      why: 'Projects were first added by editing a file. The people who know the status best are often not developers, and several of them may edit at once.',
      tradeOff: 'Every field needs its own check and an explanation that anyone can understand, and changes can no longer be reviewed in git. The app keeps its own history instead.',
    },
    {
      title: 'Names are free, meanings are fixed',
      why: 'Every company has its own words for states and tickets. They can rename, recolour and add, but each state still means live, in progress, blocked or on hold, so the numbers and warnings stay right.',
      tradeOff: 'Nobody can add a fifth meaning, or hide something that is down.',
    },
    {
      title: 'One copy per company, not one shared service',
      why: 'Companies will not hand project data and access tokens to a small maker. With their own copy, nothing leaves their network.',
      tradeOff: 'Each company needs someone technical to install it and to update it.',
    },
    {
      title: 'The weekly summary is built from facts, without AI',
      why: 'A manager has to be able to trust every line and to see where it comes from.',
      tradeOff: 'It says what happened, not why. That stays in the status note.',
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
    techStack: ['Angular 22', 'Signals', 'TypeScript', 'Node.js', 'SQLite', 'OpenID Connect', 'Server-Sent Events', 'GitHub GraphQL API', 'Jira REST API'],
    layers: [
      { name: 'Store', text: 'One SQLite file with the projects, releases, guides, history, people and encrypted tokens. It is copied every day.' },
      { name: 'Sources', text: 'HTTP checks, GitHub and Jira. The demo implements the same interface with invented data.' },
      { name: 'Editor', text: 'Checks what is typed in the forms, explains mistakes next to the field, saves, and records who changed what.' },
      { name: 'Hub', text: 'Keeps the current state of every project and can recheck a single environment.' },
      { name: 'Sign-in', text: 'Uses the company account through OpenID Connect, with three roles: viewer, editor and admin. The server checks the role on every request.' },
      { name: 'Link checks', text: 'The server opens addresses that people type in, so it refuses internal ones unless an admin allows them, also after a redirect.' },
      { name: 'API', text: 'Sends live updates. Until sign-in is set up, it answers only pages opened on the same computer.' },
      { name: 'Web app', text: 'Shows the latest state. It connects only while its tab is visible, because a browser allows six connections to one address and more open tabs would freeze it.' },
    ],
  },
  accessibility: [
    'I checked the public demo with axe-core 4.14, against WCAG 2.2 AA and its best-practice rules: 20 pages, in the dark and the light theme. It found one problem: in the release calendar, the days of the next month were faded as a whole, so their phase names dropped to about 2.2:1. Now only the date and the bar are fainter and the text keeps its contrast, and the run finds nothing.',
    'Every health and state has a sign and a word, not only a colour. A full pass with the keyboard and a screen reader is still to do.',
  ],
  learned: [
    'Unknown is not zero. The hardest rule to keep everywhere was showing "could not check" instead of a green light, because a wrong green is worse than a gap.',
    'Free names need fixed meanings. A company can rename every state, but the rules look only at what a state means, so customizing never changes what needs attention.',
    'A demo that implements the same interface as the real sources keeps the app honest: the screenshots and the recording come from the code people would run.',
    'The weekly summary is its own product: the same facts, written as what changed, what needs someone and who has it.',
  ],
  // Move each state along as it happens; the source is docs/roadmap.md in the status-hub repo.
  roadmap: [
    { part: 'Home, This week, Projects, project pages and Environments', state: 'Built' },
    { part: 'Releases, calendar and Guides', state: 'Built' },
    { part: 'Search, two themes, phone layout, one card per project on a phone', state: 'Built' },
    { part: 'Forms for projects, releases, days off, guides and notes', state: 'Built, tried with demo projects' },
    { part: 'Link checks', state: 'Built, tried on my own projects' },
    { part: 'GitHub', state: 'Built, tried on my own repositories' },
    { part: 'Jira', state: 'Built, tried on my own Jira site with test tickets' },
    { part: 'Import of projects', state: 'Built, tried with invented accounts' },
    { part: 'Sign-in, roles and history', state: 'Built, sign-in tried only with a test provider' },
    { part: 'Weekly summary to Slack or Teams', state: 'Built, not yet sent to a real channel' },
    { part: 'Customize: look, names, states, own fields and layout', state: 'Built; can be tried in the online demo' },
    { part: 'Teams, repository documents, changes waiting between branches, tickets per version', state: 'Built, the GitHub parts tried on my own repositories' },
    { part: 'Still true?, ready to release, since your last visit, certificates, calendar file, PDF report, weeks by month, Start here', state: 'Built, tried with demo projects' },
    { part: 'Readiness report of a release; in the online demo, try it on your own repository', state: 'Built, published in the demo' },
    { part: 'Product page at the address of the demo, in English and Romanian', state: 'Built and published' },
    { part: 'The same hub on a small server, reading Jira and GitHub live', state: 'Published' },
    { part: 'Container that a company can install', state: 'Built automatically at every change, not yet installed' },
    { part: 'Several Jira and GitHub accounts, one per client; client links; first setup', state: 'Built, tried against a test server' },
  ],
};
