// Short case study, told as a general idea that is not tied to any company. Never add company,
// product, client, colleague or environment names, or real screenshots. Text only for now.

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
  next: 'I am building the personal version from scratch. This is the plan, and the state of each part.',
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
      text: 'It runs on my computer only. Projects, releases and guides are plain files, so every change can be reviewed.',
    },
  ],
  // Move each state along as it happens; the source is docs/roadmap.md in the status-hub repo.
  roadmap: [
    { part: 'Live checks for apps, GitHub and Jira', state: 'First version built' },
    { part: 'Projects, with a demo mode on invented data', state: 'Planned' },
    { part: 'Home and Estate', state: 'Planned' },
    { part: 'Project page and Environments', state: 'Planned' },
    { part: 'Releases and Guides', state: 'Planned' },
    { part: 'Search, keyboard access and small screens', state: 'Planned' },
  ],
};
