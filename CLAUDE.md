# Portfolio: madalinaeleonorag.github.io

Personal portfolio of Madalina Eleonora Gheorghe, used for job applications including product design internships. Angular 22, zoneless, prerendered to static HTML (`outputMode: static`) with incremental hydration. Dark theme with its own colour tokens (no Angular Material), SCSS, Inter font self-hosted from `@fontsource-variable/inter`.

## Commands

```bash
npm start         # English dev server at http://localhost:4200
npm run start:ro  # Romanian dev server at http://localhost:4201/ro/
npm test          # Vitest
npm run build     # English to docs/, Romanian to docs/ro/, then docs/404.html
```

Deployment: GitHub Pages serves `docs/` from `master`. The workflow in `.github/workflows` builds on every push and auto-commits `docs/` ("chore: auto-build output"). Do not commit a local `docs/` build by hand; to verify a build locally, use `npx ng build --output-path <temp dir>` (add `--configuration production,ro` for Romanian).

On Windows, run `npm test` from a path with an uppercase drive letter (`C:\...`). From `c:\...` (how VS Code may open the folder) Vitest loads its modules twice and every test file fails with "Vitest failed to access its internal state".

## Structure

- `src/app/pages/`: `home` (single long page; its sections below the fold are components in `home/sections/`, loaded with `@defer (on viewport; hydrate on viewport)` so their code and data stay out of the first bundle), `work-experience` (overview of the roles; each role has its own page, `work-experience/job`, at `/work-experience/<company slug>` with previous and next links in time order: left is the older job, right the newer one. `work-experience/jobs.ts` prepares the data; route resolvers set the page title, description and breadcrumb, and `app.routes.server.ts` prerenders one page per role), `reviews`, `projects` (all projects at `/projects`, in sections by `group`; the home page shows the first three in `database/projects.ts`), `dosememo` (case study), `knownstate`, `healthapp` and `handful` (short case studies), `project-case-study` (thesis projects), `not-found`.
- `src/app/database/`: all content as typed TypeScript data. Change text here, not in templates.
- `src/app/interfaces/`: types for that content.
- `src/app/components/`: `chip`, `review-card`, `project-list` (project cards, on home and `/projects`), `svg-icon` (inline UI icons; company logos are files in `public/assets/logos/`, mapped by name in `svg-icon.ts`), `tab-bar` (accessible tabs for the case studies), `image-viewer`, `theme-picker` and `language-picker` (the two round buttons at the top right).
- Routes in `src/app/app.routes.ts`; every subpage sets `data: { breadcrumb: '...' }` for the back-link bar in `app.html`, and `data: { description: '...' }`, which `services/seo.ts` turns into the description, canonical and social tags of the prerendered page. A project page also sets `data.previewImage` (a 1200 x 630 PNG in `public/assets/previews/`) for its own LinkedIn/social preview; when an image changes, bump `PREVIEW_VERSION` in `seo.ts` so LinkedIn fetches it again. A page can also set `data.breadcrumbParent: { label, link }` for a middle level. Add new pages to `public/sitemap.xml` (including a new role), in both languages.
- Images go in `public/assets/` and are referenced with the `assetPath` pipe (`'name.webp'` → `/assets/name.webp`). Keep them close to their largest display size (about 1200 px wide for screenshots, 600 px for logos).
- In-page links on the home page call `scrollTo()` instead of relying on `href="#id"`: with `<base href="/">` a bare `#id` resolves to `/#id`.

## Languages

The site is in English at `/` and in Romanian under `/ro/`. Romanian is a second build of the same app: the `ro` configuration in `angular.json` swaps the English text files for Romanian ones (`fileReplacements`), so each language ships only its own text. The address alone decides the language; nothing is saved or redirected.

- File pairs: `src/app/i18n/ui.ts` / `ui.ro.ts` (labels, page titles, descriptions), `i18n/case-studies.ts` / `case-studies.ro.ts` (headings of the case study pages), `database/<name>.ts` / `database/ro/<name>.ts` (content). Import the English file; the build does the rest. A new content file also needs a line in `fileReplacements` (both `ro` and `ro-dev`) and in `i18n/translations.spec.ts`.
- **Change both languages in the same commit.** `translations.spec.ts` fails when a field is missing, a number differs or a sentence is still in English, but it cannot see a changed sentence with the same numbers.
- Never write visible text in a template or component: add it to `ui.ts` and `ui.ro.ts`.
- Romanian style: natural and plain, gender-neutral in the first person, diacritics with a comma below (ș, ț). DoseMemo terms follow the app's own Romanian (Am luat, Amână, Sari peste, Sertar). Reviews are translations and the page says so. CV and recommendation PDFs exist only in English.
- `services/seo.ts` sets `lang`, canonical and `hreflang` links. GitHub Pages has one 404 page, so `scripts/copy-404.mjs` adds a script that sends missing `/ro/...` addresses to the Romanian one.
- The language links are plain links (full page load), not `routerLink`. On the dev servers they do not work, because each server has one language; check them on a full build.

## Styling

- Colours: `--md-sys-color-primary` is a light tint that is readable as text on the dark background; the brand colour is `--md-sys-color-primary-container` (fills, with `--md-sys-color-on-primary-container` text). Do not use the brand colour for text. Never hard-code colours in components: use the tokens: `rgb(var(--tint-rgb) / alpha)` for translucent backgrounds behind text (it never gets pale, even with near-white themes), `rgb(var(--brand-rgb) / alpha)` only for borders and glows, and `color-mix()` with a token for translucent surfaces.
- Themes: the theme button (top right, `components/theme-picker`) switches between Signature Burgundy and the Pantone Colors of the Year in `database/pantone.ts`; add each new year at the top of that list in December. Visitors who have not chosen a theme get the Pantone colour of the current year (`activeYearColor()` in `theme/theme.ts`; the newest earlier one if the year is missing); this default is applied but not saved, so it changes by itself in January. Burgundy stays in the stylesheet as the fallback before the script runs. `theme/palette.ts` generates every colour token from the chosen colour in OKLCH, and `theme/palette.spec.ts` checks the contrast of every theme, so a new colour that fails is caught by `npm test`. `theme/theme.ts` applies the tokens on `<html>` and saves them in localStorage; an inline script in `index.html` re-applies them before the first paint.
- The theme and language buttons share `src/styles/_picker.scss`. Their size and distance from the edge are the tokens `--rail-width`, `--rail-right` and `--controls-top`, also used by the home page menu, so they stay aligned: change the tokens, not the components.
- HDR headings: add `class="hdr-text"` to a white heading to make it brighter than white on HDR screens (Chrome 137+, Safari 26). CSS colours cannot exceed SDR white, so the rule in `styles.scss` paints the text with `public/assets/hdr-white.jpg`, a white JPEG with a gain map (up to 4x), through `background-clip: text`, inside `@media (dynamic-range: high)`. Other screens keep the normal colour. Use it on page titles only, not body text or coloured text.
- Shapes: `--radius-full` (pills) for anything you press: buttons, chips, fields, nav indicators. `--border-radius` (`--radius-lg`, 24px) for cards and panels; elements inside a card use `--radius-md`.
- Buttons: `<button>` for actions, `<a class="btn btn-primary|btn-secondary">` for navigation and downloads. Labels in sentence case.
- Motion: `.glass-card`, `.block` and `.reveal` fade in on scroll (CSS scroll-driven animations); project images share a `view-transition-name` with their case study hero. Everything respects `prefers-reduced-motion`.

## Analytics

`src/app/services/analytics.ts` uses GoatCounter (cookieless, no consent banner). It counts a page view on every route change and custom events through `Analytics.trackEvent()` (CV downloads, outbound links). It is off when `GOATCOUNTER_CODE` is empty and on localhost. Do not add Google Analytics or other cookie-based tracking without also adding a consent banner (EU visitors).

## Conventions

- Standalone components, `ChangeDetectionStrategy.OnPush`, new control flow (`@if`, `@for`).
- Use the global tokens in `src/styles/styles.scss` (`--space-*`, `--page-gutter`, `--border-radius`, `--md-sys-color-*`) and breakpoints from `src/styles/breakpoints.scss`.
- Component style budget: warning at 10 kB, error at 15 kB.
- Content is plain and factual, in English and Romanian (see Languages).

## DoseMemo case study

`/projects/dosememo` presents the app in three tabs: **The App** (for potential users, replaces a product landing page), **Product** (design case study) and **Architecture & Development**. Tabs can be linked directly with `#app`, `#product`, `#architecture`.

- All content is in `src/app/database/dosememo.ts`. An empty `image` field renders a placeholder; real screenshots go in `public/assets/dosememo/`.
- The source of truth is `../DoseSync/docs/product-vision.md` (local folder still named DoseSync) plus the DoseMemo code. Keep the case study consistent with both, and keep the "Where the code is today" section honest about what is built vs. planned. The Product tab also has `research`, `decisions` (with why and trade-off) and `launch` (steps to Google Play: move each `status` along as it happens).
- Screenshots use invented medications (never the author's own), in English, light Sage unless the shot shows a theme.
- The DoseMemo repo is private, so the page does not link to it.

## Knownstate case study

(Called Platform Hub until 16 December 2026; `/projects/platform-hub` redirects.) `/projects/knownstate` is a short page without tabs, told as a general idea that is not tied to a company; content in `src/app/database/knownstate.ts`. Never add company, product, client, colleague or environment names, or screenshots of the internal tool; `noEmployer` on its route also drops the structured data that names the employer. Screenshots come from the demo mode of `../status-hub` (`npm run demo`), 1200 x 750, in `public/assets/knownstate/`. Keep the table "Where it is today" honest and in step with `../status-hub/docs/roadmap.md`. The personal version is the separate repo `../status-hub`.

## HealthApp case study

`/projects/healthapp` is a short page without tabs (same layout as Knownstate); content in `src/app/database/healthapp.ts`. The main button opens HealthApp's product page (the root of the demo site, built from `../health-app/demo-site/landing`), the second goes straight to the demo at `/demo/` (`npm run deploy:demo` in `../health-app` publishes both); it runs on its own origin with an invented record. The two links stay the same in both languages (the product page sends a Romanian browser to `/ro/` by itself). Screenshots come only from that demo, 1200 x 750, in `public/assets/healthapp/`. Never add anything about the author's own health (conditions, results, clinics, doctors), and do not link the repo (private). Keep the table "Where it is today" in step with `../health-app/docs/development-plan.md`.

## Handful case study

`/projects/handful` is a short page without tabs (same layout as Knownstate); content in `src/app/database/handful.ts`. Handful is a working name. Screenshots come only from its demo with invented goals: `npm run build:demo`, then `node scripts/portfolio.mjs` in `../handful`, which writes them to `public/assets/handful/`; `node scripts/site-portfolio.mjs` makes `site.webp`, the landing page. The main live link is the landing page (root of the demo address), the demo is at `/demo/`. The repo is private: do not link it. Keep the table "Where it is today" in step with `../handful/docs/status.md`.

## Thesis case studies

`/projects/waffic` (bachelor's, 2018) and `/projects/university-rating` (master's, 2020) share one data-driven page, `src/app/pages/project-case-study`, picked by `data.caseStudy` in the route. Tabs: **Product**, **Architecture & Development** and **Thesis** (shown only when `thesis` is set), linkable with `#product`, `#architecture`, `#thesis`.

- Content is in `src/app/database/waffic.ts` and `university-rating.ts`, typed by `src/app/interfaces/case-study.ts`. Screenshots are in `public/assets/waffic/` and `public/assets/university-rating/`.
- Sources: the public repos (Waffic is Vue 2 + Vuex, not Angular; UniversityRating is Angular 8, published as "UniView") and the thesis documents (both in Romanian). Keep "Looking back" honest about the weaknesses of the student code.
- Never publish screenshots that show real people's names, emails or birth dates (the admin messages, user search and profile screens).
- Layout shared with DoseMemo lives in `src/styles/_case-study.scss`; each page adds only its own rules.
