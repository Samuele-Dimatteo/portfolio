# Brief: portfolio

Level: L1 (showcase). Public repository: content published on the site may be stored here. No passwords,
API keys, .env files or other data not meant for the site.

## Interview

- Owner: personal project. Project name `portfolio`; wordmark "Samuele Dimatteo".
- Goal: on any device, a visitor understands who I am and what I do, sees my projects and can send me a message.
- Audience: anyone, including clients, on desktop, laptop, tablet and phone.
- Assets: none at the start. Texts, photo, experience and projects come later; use realistic samples until then.
  Samples carry no visible note on the site and must all be replaced before delivery.
- Hosting: own server, domain `www.samueledimatteo.site`; server details at deploy time.
- Deadline: as soon as possible, no fixed date.
- Languages: Italian (default) and English.
- Analytics: daily visits with history.

## Design

Approved on 2026-12-30: Figma page "Componenti", both themes, both languages, desktop 1440 and mobile 390.
Figma is the reference for layout, copy and states. Hidden layers are discarded proposals.

- Colors: blue `#24447F`, accent `#E29D65` (text on it `#1F1F1F`), snow `#FFFAFF`, ink `#1F1F1F`,
  night `#22324F`, mist `#E8EFFC`, ink soft `#2A2A2A`, accent text `#9A5A24`, error `#B3261E`,
  error soft `#F2B8B5`. Logo dots: `#3F8A82` light, `#8FD0C8` dark.
- Type: Figtree for text; JetBrains Mono for page titles and terminal content; the wordmark is a dotted vector
  drawn from Schibsted Grotesk.
- Layout: content width 1280 px at most on desktop, 350 px reference on mobile, gap 16 px, radius 24 px
  (buttons 16 px).
- Motion: ease `cubic-bezier(0.16, 1, 0.3, 1)`; header fold 550 ms `cubic-bezier(0.7, 0, 0.2, 1)`;
  language switch 350 ms, theme switch 450 ms. No motion with reduced motion. Logo dots and the floating button
  follow the approved HTML prototypes (kept outside the repository).

### Navigation

- From 900 px up: a top bar with wordmark (home), About, Projects, Services, "Contact me", IT/EN and theme
  switches.
- After 80 px of scroll the bar folds into a round floating button that opens a 400 px drawer on the right:
  About, Projects, Services, Contact, then language and theme. Rows have a hover state (accent fill, arrow).
- Below 900 px: a fixed bottom bar with the wordmark and one button that opens a single menu upwards with the
  same entries. Rows have a pressed state.
- The open drawer or menu keeps focus inside, closes with Escape and returns focus to its button.

## Pages

| Page | Sections |
|---|---|
| Landing | Hero terminal window (motto and five-step workflow), About, Projects (3), Services, "Got an idea?", footer |
| About | Presentation with photo, scroll-driven timeline (3 steps), skills, footer |
| Projects | Intro, project list, contact block, footer |
| Services | Intro, three services, "How I work", contact block, footer |
| Contact | Intro, contact form, footer |
| Privacy | Intro, text, footer |
| 404 | Terminal message and link to home, footer |

| Italian (default) | English |
|---|---|
| `/` | `/en/` |
| `/chi-sono` | `/en/about` |
| `/progetti` | `/en/projects` |
| `/servizi` | `/en/services` |
| `/contatti` | `/en/contact` |
| `/privacy` | `/en/privacy` |

## Architecture

Stack: TypeScript (strict), Astro 7 (Node >= 22.23.4), React, Tailwind CSS, Tabler Icons.

- Astro with `@astrojs/node` (standalone). All pages are prerendered except the 404 page, which the server renders in the language of the URL; `/api/contact` also runs
  on the server.
  Rejected: full server rendering (more load, no benefit) and static only with an external form service
  (third-party data, free tier limits).
- React only for interactive parts: site menu, contact form. Everything else in `.astro` components with small
  scripts.
- Tailwind CSS through `@tailwindcss/vite`. Fonts self-hosted.
- No CMS, blog, login, project detail pages or site database.
- Interface texts in `src/i18n/it.ts` and `en.ts` with a shared type. The language switch links to the
  equivalent page. No automatic redirect.
- The theme follows the system; a manual choice is stored in `localStorage` and applied before first paint.
- Projects: content collection, one file per project: `title`, `description`, `features`, `imageAlt` as
  `{ it, en }`; `tags`; `image`; optional `url`; `order`; `featured`.
- Contact form: name, email, message, privacy acknowledgement; JSON `POST /api/contact`; requires JavaScript.
  Server validation with length limits, hidden honeypot, per-IP rate limit in memory. Sent with `nodemailer`
  using `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`; changing provider changes only these.
  The visitor address goes in `Reply-To`. Messages are not stored.
- SEO: title and description per page, one `h1`, real links, `hreflang`, sitemap, `robots.txt`.
- Analytics: self-hosted Umami proposed (no cookies, no banner); confirmed at deploy time, then added to the
  privacy notice.

Dependencies: `astro`, `@astrojs/node`, `@astrojs/react`, `@astrojs/sitemap`, `react`, `react-dom`,
`tailwindcss`, `@tailwindcss/vite`, `@tabler/icons-react`, `nodemailer`, `typescript@^6`, `@astrojs/check`,
`@types/node`, `@types/react`, `@types/react-dom`, `@types/nodemailer`.

## Decisions

- Astro instead of Next for this L1 site.
- One public repository holds code and published content.
- The terminal window replaced the isometric laptop; `@lucasmarkes/hairline` is no longer used.
- Contact is its own page; the landing ends with a call to action.
- `overrides` in `package.json` pins patched `css-select`, `css-what` and `domutils` under `svgo`; remove
  it once `svgo` requires those versions.
- All site copy uses the first person singular; the plural wording in the Figma hero is rewritten in code.
- Landing order: hero, About, Projects, Services, "Got an idea?", footer.
- No cookie policy: the site uses no cookies.

## Work plan

Version 2.2: rebuilt on the approved design (history of 1.x in git). Status values: to do, in progress, blocked,
awaiting approval, done.

| ID | Major task | Done when | Depends on | Status |
|---|---|---|---|---|
| D | Design (P1) | Figma approved | - | done |
| M1 | Foundation | `check` and `build` pass, both languages and themes work | D | done |
| M2 | Header, menu, footer | navigation matches Figma with mouse, touch and keyboard | M1 | awaiting approval |
| M3 | Landing | landing matches Figma in all variants | M2 | awaiting approval |
| M4 | Inner pages | About, Projects, Services, Privacy, 404 match Figma | M3 | awaiting approval |
| M5 | Contact | a real message arrives and every form state works | M2 | blocked |
| M6 | SEO | metadata, `hreflang`, sitemap and robots verified | M4, M5 | awaiting approval |
| Q1 | Final QA (P3) | Definition of Done met, results in `docs/QA.md` | M1-M6 | to do |
| R1 | Deploy (P4) | delivery accepted | Q1, server details, real content | to do |

Sub-tasks of M2 to M6 are "awaiting approval", M5 is blocked on SMTP credentials, Q1 and R1 are "to do". Every UI sub-task is checked against Figma at 1440, 768 and 390, in both
themes and languages.

### Rules for all development sub-tasks

- SMTP variables are read at runtime from `process.env`, never from `import.meta.env`.
- `.env` is not loaded into `process.env` automatically: `astro.config.mjs` calls `process.loadEnvFile()` in
  development (ignoring a missing file); the built server starts with `node --env-file=.env` or service variables.
- Files imported by tests use only `import type` from `astro:*`; relative imports carry the `.ts` extension.
- No dependency outside the list without approval.
- Check the current official documentation before using an Astro or Tailwind API.

### M1 Foundation

#### T1.1 Project setup
- Goal: Astro with Node adapter, React, Tailwind, sitemap; `.env.example` with names only; professional README.
- Depends: D. Tech: Astro, Tailwind, React.
- Accept: `npm run check && npm run build` pass; a `.env` value is readable in an endpoint.
- Test: same commands and a temporary variable check. Risk: recent API changes.

#### T1.2 Tokens, fonts, theme
- Goal: Figma variables as CSS tokens, self-hosted fonts, light and dark without flash.
- Depends: T1.1. Tech: Tailwind, Astro fonts.
- Accept: theme follows the system, manual choice persists, no errors with storage blocked.
- Test: manual, including blocked storage. Risk: theme flash.

#### T1.3 Languages and base layout
- Goal: IT/EN routes, `t(lang)`, `<Base lang route? title description>`; without `route` (404) the language
  switch goes home and there is no `hreflang`.
- Depends: T1.1. Tech: Astro i18n.
- Accept: each route exists in both languages and the switch reaches its equivalent.
- Test: `node --test` on the route map; manual. Risk: missing translation, caught by the shared type.

### M2 Header, menu, footer

#### T2.1 Desktop header, floating button, drawer
- Goal: navigation from 900 px up as described above, dotted wordmark and floating button.
- Depends: M1. Tech: Astro, React, Tabler Icons, canvas or SVG.
- Accept: fold and reverse at 80 px; focus trap, Escape, focus return; static with reduced motion.
- Test: mouse, keyboard, reduced motion. Risk: cost of the dot animation on weak devices.

#### T2.2 Mobile bar and menu
- Goal: bottom bar and single upward menu below 900 px.
- Depends: M1. Tech: React.
- Accept: 44 px targets, safe area respected, content and footer never hidden behind the bar.
- Test: 390 and 360 px, keyboard, one real phone. Risk: browser toolbars covering the bar.

#### T2.3 Footer
- Goal: copyright and privacy link.
- Depends: M1. Tech: Astro. Accept: matches Figma. Test: visual. Risk: none significant.

### M3 Landing

#### T3.1 Hero terminal
- Goal: terminal window with motto (the page `h1`) and five-step workflow.
- Depends: M2. Tech: Astro, CSS, small script for typing and cursor.
- Accept: text present without JavaScript and for screen readers; static with reduced motion.
- Test: no JavaScript, reduced motion, screen reader. Risk: large motto overflowing on narrow screens.

#### T3.2 Project data
- Goal: collection with sample projects, `sortByOrder`, `pickFeatured`.
- Depends: M1. Tech: content collections, `astro:assets`.
- Accept: the landing gets the first 3 featured by `order`; missing links are not shown.
- Test: `pickFeatured` with unordered input returns orders 1, 2, 3. Risk: heavy images.

#### T3.3 Landing sections
- Goal: About, Projects, Services, "Got an idea?".
- Depends: T3.2. Tech: Astro, Tailwind.
- Accept: section order as in "Pages"; links reach the right pages.
- Test: visual and link check. Risk: placeholders left in place.

### M4 Inner pages

#### T4.1 About
- Goal: presentation, scroll-driven timeline, skills.
- Depends: M3. Tech: Astro, CSS sticky, small script.
- Accept: the timeline never traps page scroll; all steps visible without JavaScript and with reduced motion.
- Test: wheel, touch, keyboard, reduced motion. Risk: uneven behaviour across browsers.

#### T4.2 Projects and Services
- Goal: project list, services, "How I work", contact block.
- Depends: T3.2. Tech: Astro. Accept: all projects in order. Test: visual and link check.
- Risk: none significant.

#### T4.3 Privacy and 404
- Goal: privacy draft IT/EN (not legal advice), terminal 404.
- Depends: M2. Tech: Astro. Accept: unknown URLs return status 404. Test: build and request.
- Risk: owner data still missing in the privacy text.

### M5 Contact

#### T5.1 Contact API
- Goal: `POST /api/contact` with validation, spam protection and delivery.
- Depends: T1.1. Tech: Zod (`astro/zod`), nodemailer.
- Requirements: `name` 1-100 without line breaks, `email` valid up to 254, `message` 10-5000,
  `privacy: true`, honeypot `website` (filled: 200, nothing sent); 5 sends per 10 minutes per IP;
  port 465 uses implicit TLS; invalid JSON reaches the handler as `null`.
- Accept and test (`npm test`): valid data 200 and one send; invalid body 400 and no send; honeypot 200 and
  no send; sixth send 429, then 200 after the window; failing send or missing variables 502.
- Risk: behind a proxy visitors may share one IP (handled in R1).

#### T5.2 Contact page and form
- Goal: states from Figma: empty, errors, filled, sending, sent, send failed.
- Depends: T5.1, M2. Tech: React, `fetch`.
- Accept: button disabled while sending; text kept on failure; messages announced to screen readers; notice
  when JavaScript is off.
- Test: every state, double click, network off. Risk: real delivery needs an SMTP app password.

### M6 SEO

#### T6.1 Metadata
- Goal: titles, descriptions, `hreflang`, sitemap, `robots.txt`.
- Depends: M4, M5. Tech: `@astrojs/sitemap`. Accept: present on every page, `hreflang` except 404.
- Test: inspect the built HTML. Risk: domain unknown; provisional `site` value until R1.

### Q1 Final QA
- Goal: the Definition of Done. Depends: M1-M6. Tech: Lighthouse, `npm audit`, browsers.
- Accept: at least 90% of criteria, no critical issue, Lighthouse 90+.
- Test: Chrome, Firefox, Safari where available, mobile; one real email. Risk: app password missing.

### R1 Deploy and handoff
- Goal: preview, then production with persistent process, proxy, HTTPS, variables, analytics, real content,
  instructions.
- Depends: Q1, server and domain, real content. Tech: decided with the server.
- Accept: online over HTTPS, email received, rate limit uses the real IP, no sample content.
- Test: from the public domain. Risk: server without a suitable Node version.

## Open questions

- Real email delivery (M5) is deferred until after the site adjustments.
- Release `0.1.0` is the first coded version; M2 to M6 are still open to adjustments.
- Real texts, photo, experience, skills and projects.
- Privacy data: date, address, retention period, providers.
- Server details and DNS.
- Umami confirmation and server resources.
