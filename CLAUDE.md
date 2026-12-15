# Portfolio site — project brief for Claude Code

Living document from the planning sessions. It records every decision made so far.
Treat it as the source of truth; ask before deviating from it.

_Last updated: 2026-12-15 (#29: phone design)_

---

## 1. What we're building

A personal portfolio + interactive resume for **Afonso Rodrigues**, QA Analyst (Porto, Portugal).

- Showcases the products Afonso builds with Claude Code, starting with the **Albergue das Veigas** site.
- Doubles as a QA showcase: the site itself is tested with **Playwright** in CI and only deploys when the tests pass. The test results are shown on the site.
- **Name:** the site always says **Afonso** / **Afonso Rodrigues**, never "Rui" (his decision, 2026-12-15). The mockups in `docs/mockups/` still show the old name; ignore it there. Only the email address, the LinkedIn URL and the CV's own text (full name) keep "Rui". `tests/meta.spec.ts` checks this.
- Audience: recruiters and hiring managers for QA Tester / QA Analyst roles.
- Languages: English (default) and European Portuguese, switched in the header (#11; see §5, Languages).

### Tone rules
- Use game-UI wording for the theme only (PRESS START, level select, save data, CONTINUE?).
- **Do not** say Afonso is a gamer, and do not mention any games or franchises by name. No Pokémon, Crash Bandicoot, Spyro or similar.
- **No third-party characters, logos or game art anywhere**, including sprites, icons, backgrounds and easter eggs. All art is original.
- Be honest about AI assistance: "Built with Claude Code. I own the product decisions, QA and test strategy."

---

## 2. Hosting & stack

| Decision | Value |
|---|---|
| Framework | **Next.js** with static export (`output: 'export'`, `images: { unoptimized: true }`) |
| Hosting | **GitHub Pages**, user site |
| GitHub account | `hpafonso` (it also holds the albergue project) |
| Repo name | `hpafonso.github.io`, so no `basePath` is needed |
| URL | `https://hpafonso.github.io` |
| Custom domain | **None for now** (may be added later) |
| Tests | Playwright (TypeScript) |
| CI/CD | GitHub Actions: install → build → Playwright tests → deploy to Pages **only if all tests pass** |

### CI details
- Run the Playwright suite against the static build, for example `npx serve out` or Playwright's `webServer`.
- Generate the Playwright HTML report, and publish the pass/fail summary on the site's Quality Log page. Real numbers fill the placeholders: tests, duration, last run, commit. Linking the full HTML report is a bonus.
- Test at desktop and mobile widths.

### Privacy / security
- The **albergue repo stays private**: it holds API keys, Supabase config and possibly guest data. On the portfolio, show it only through screenshots and the live link.
- Never commit secrets to the portfolio repo.

---

## 3. Visual design — "Arcade Night" (Design A, chosen)

**The approved mockups are in the repo at `docs/mockups/`**: one standalone HTML page per page of the site (`home.html`, `resume.html`, `projects.html`, `albergue.html`, `quality.html`, `contact.html`). Open them in a browser to see them; they link to each other, the resume level select works, and the contact countdown runs. They load images from `../../public/`.

- **They are the visual source of truth.** Match their layout, spacing, colours, type sizes, borders, shadows and copy. Before building a page, read its mockup's HTML for the exact values.
- **They are a reference, not code to ship.** Rebuild each page as Next.js components with the shared design tokens from Phase 3. Don't copy the files into the app, and don't keep their inline styles.
- If a mockup and the text in §5 disagree, ask Afonso.
- The original design canvas (Afonso's Claude account only): https://claude.ai/artifact/UDFk3SbC3a3vjgbKxtogSJ, page "Design A · Arcade Night".
Design B ("Pocket Console", light lilac) was **not chosen**. Only its Contact layout was reused (see §5).

### Colour tokens (taken from Afonso's logo)
| Token | Hex | Use |
|---|---|---|
| `night` | `#2C0734` | Page background |
| `ink` | `#1A0420` | Nav/footer background, outlines, borders |
| `shadow` | `#12021A` | Hard pixel drop shadows |
| `panel` | `#4A0B57` | Cards / panels (passes contrast with lilac labels) |
| `deep` | `#5B0E6B` | Background dot grid, hover states |
| `mid` | `#3E0A49` | Map panel background |
| `signature` | `#912D9B` | Buttons, active nav, highlights |
| `lilac` | `#D975DB` | Kickers, labels, links, accents |
| `text` | `#F4E8F5` / `#EBD9EE` | Body text on dark |
| `white` | `#FFFFFF` | Headings, button text |
| `pass` | `#7CF29A` | PASS chips, the "bug" colour |
| `gold` | `#F2C14E` | Mascot eyes / net hoop only |

### Typography
- Headings, labels, buttons and nav: **Press Start 2P** (Google Fonts).
- Body text: **Inter** (400/500/600/700). Never set paragraphs in the pixel font.

### Visual language
- Background: `#2C0734` with a radial dot grid (`#5B0E6B`, 1.5px dots every 24px).
- Panels: `panel` fill, 4px `ink` border, `8px 8px 0 #12021A` hard shadow, no border radius.
- Buttons: chunky, 4px border, hard shadow. On hover they shift down-right by 3px and the shadow shrinks.
- Cards lift on hover (translate -3px, bigger shadow).
- Animations use `steps()` timing for an 8-bit feel: the mascot bobs, cursors and countdowns blink.
- Nav: `ink` bar with a 4px `signature` bottom border. The logo sits at 48px with a lilac border, then "AFONSO RODRIGUES / QA ANALYST". The active link is filled `signature` and starts with "▶ ".
- Footer: "© 2026 AFONSO RODRIGUES · HPAFONSO.GITHUB.IO" and "Built with Next.js & Claude Code · Tested with Playwright on every deploy".

### Phone design (#29)
The mockups only show desktop, so these rules are the reference at 640px and below. Wider screens follow the mockups.
- **Header:** one row with the logo, the name on two lines, the EN / PT switch and a menu button. The links open in an `ink` panel over the page; Escape, a tap outside, tabbing out or choosing a link closes it. Without JavaScript the links are always visible. Below 360px the name is hidden.
- **Resume levels** (whenever the cards stack, 900px and below): the details open right under the selected card. The tapped card keeps its place on screen, and the page scrolls only if the details would open off screen.
- **Ghost tips:** 2x ghost with its bubble beside it (they stack below 360px).
- **Buttons** fill their column, with room for a second line. Pixel-font text that can wrap needs a line height of at least 1.4.
- **Case study:** compact spacing, step text at full width, and the Playwright report's numbers as text instead of the image (`report` in `content/projects.ts`; keep it in step with the image).

### Logo
- Afonso's own logo (purple, made by a friend for his Twitch). File: `logo_hpafonso.png`.
- Used **only small**: in the nav brand and as the favicon. It is **not** used large in the home hero; the mascot is there instead.

---

## 4. Mascot — the hooded ghost

Original character: a small hooded spirit in a purple cloak, with glowing gold eyes in a dark hood and a curled hood tip. Small mitten hands float beside the body, and the cloak's hem crumbles into drifting pixels.
- **Name:** none. Afonso decided the mascot stays unnamed.
- Not based on any existing character. Keep it that way in any redraw.

### Sprites (pixel art, 1x source files)
| Pose | File | Size (px) | Used on |
|---|---|---|---|
| Mischievous | `ghost-mischievous.png` | 48×54 | Home tip section, Resume |
| Happy | `ghost-happy.png` | 48×54 | Quality Log (all green) |
| Curious | `ghost-curious.png` | 48×54 | Projects, Contact |
| With bug net | `ghost-net.png` | 68×54 | Home hero (large), Albergue case study |

Rendering rules:
- Always scale by **whole numbers** with `image-rendering: pixelated`. 3× is the normal page size (144×162; net 204×162), 2× on phones. 6× is the home hero size (net 408×324). Below 1080px the hero ghost sits beside the bio instead of under the buttons, at 3× (204×162), and at 2× (136×108) on phones.
- Decorative instances get `alt=""` when a speech bubble next to them carries the meaning. The hero gets `alt="Hooded ghost mascot holding a bug net"`.
- Speech bubbles: white box, 4px `ink` border, hard shadow, Press Start 2P at 10px, `#2C0734` text.

### Animation (layers, #10)
- `node scripts/build-mascot-layers.mjs` splits each still sprite into layers (body, hands or net, eyes, crumbling cloak pixels) and writes one strip per pose, `public/ghost-<pose>-layers.png`. Cell order is in `components/mascot-layers.json`. Nothing is redrawn: the resting layers must add up to the still sprite exactly. Run it again whenever a still sprite changes.
- `PixelSprite` stacks the layers over the still `<img>`, which keeps the alt text. The keyframes are in `globals.css` ("Mascot"): always `steps()`, and always whole sprite pixels (`--px`). To resize a sprite at a breakpoint, set `--scale` to a whole number, not a width and height.
- All poses: cloak pixels fall and restart. All but happy: blinks and eye glances. Mischievous and curious: hands bob out of sync; mischievous waves now and then; curious's "?" bobs. Happy (Quality Log, all green): cheers. Net: both hands move with the net, which swings every 5 seconds, and continuously on hover.
- With `prefers-reduced-motion`, only the still sprite shows.

---

## 5. Pages & content

Placeholders in `[brackets]` are things Afonso still has to provide. Never invent them. A test (`tests/meta.spec.ts`) fails if one appears on any page.

### Languages (EN / PT, #11)
- English is at the root; Portuguese has the same paths under `/pt/`. Each language is static HTML with its own root layout (`app/(en)`, `app/(pt)`), `<html lang>`, canonical URL and `hreflang` links. Pages live once in `views/` and take a `lang`.
- All copy is in `content/`, once per language, so a missing translation fails the type check. **Every copy change goes into both languages.**
- Portuguese is always **pt-PT**, never Brazilian, in a neutral-formal voice ("Escolha", "Veja"). Job titles and QA terms stay in English where that's how the trade says them (QA Analyst, smoke, test plans, deploy).
- The EN / PT switch sits beside the logo and opens the same page in the other language. There is no automatic redirect by browser language.
- English only: the CV PDF (its Portuguese buttons say so), the Playwright report, the social card and the screenshots.
- GitHub Pages serves a single `404.html`, so the 404 is in English and switches to Portuguese in the browser under `/pt/`.
- New page or route: add it in both `app/` groups, `app/sitemap.ts` and `tests/routes.ts`. The accessibility, 320px, metadata and placeholder tests run on both languages.

The copy below is the English one.

### Home
- Hero, left: kicker "PLAYER 1 · PORTO, PORTUGAL _" (blinking cursor), then H1 "Hi, I'm Afonso. / I find bugs / before users do." with "I find bugs" in lilac. Intro: "QA Analyst since 2020. I test web and retail systems for a living, and I build my own products with AI-assisted development, then test them properly." Buttons: "▶ PRESS START" goes to Projects; "VIEW RESUME" goes to Resume.
- Hero, right: the **ghost with the bug net** at 6×, bobbing over a small oval shadow, with the speech bubble "Bugs, beware."
- Stat strip with 3 panels: "6+ YRS" (hands-on QA experience), "E2E · BDD" (regression, acceptance, smoke & Gherkin scenarios), "CI ✓" (this site runs Playwright tests before every deploy).
- Featured project card: Albergue das Veigas, with a screenshot, short blurb, stack chips and "PLAY CASE STUDY ▶".
- Mascot tip (mischievous): "Psst… every page on this site is covered by automated tests. Check the Quality Log ▶".

### Resume ("World map · level select")
- **Interactive:** clicking a level card updates the RPG dialog box below it. The default selection is LV 02.
  - LV 01 · QAValue · QA Analyst · Sep 2020 – Oct 2024 · "CLEARED ✓". Details (from the CV): manual testing of a web application for an international client, in direct contact with the client; test cases, BDD scenarios in Gherkin and defect reports in Cucumber Studio; automated tests for an internal e-commerce web app with Selenium and PHP; Agile (Scrum) and Kanban teams, tasks in Trello.
  - LV 02 · Noesis · QA Consultant, client MC Digital · Jan 2025 – present · "IN PROGRESS". Details (from the CV): regression, acceptance, E2E and smoke testing of in-store checkout on the POS systems of a major electronics retailer, mostly manual with some automation; release certification of new POS versions; test cases organised in Xray (test plans, sets, executions); POS contingency scenarios (sales and returns when the main tool is down); defect follow-up with developers; API testing with Postman and Bruno, SQL in DBeaver; Agile (Scrum).
  - **Don't name the end retailer** (say "a major electronics retailer"), and don't show the client end date (Dec 2026).
  - LV ?? · "???" · Next level · "LOCKED" · "This level unlocks soon." Don't reveal the 2027 job change publicly.
- The dialog box has a blinking ▼, with the mischievous ghost beside it.
- "Inventory · Skills" panel with chip groups:
  - Testing: Regression, Acceptance, E2E, Smoke, Functional, API testing, Release certification
  - Methods: BDD/Gherkin, Test case design, Test batteries, Agile (Scrum, Kanban)
  - Tools: JIRA, Xray, Cucumber Studio, Postman, Bruno, Selenium, PHP, Playwright, SQL (DBeaver), Trello, Git & GitHub, Claude Code
  - I build with: Next.js, Supabase, Vercel
- Languages (CEFR levels from the CV): Portuguese · native; English · C1 proficient; Spanish · B2 listening & reading · B1 speaking · A2 writing.
- Education: Bachelor's Degree in Computer Engineering, Universidade Fernando Pessoa, started 2018 (on hold).
- Button: "⬇ DOWNLOAD CV (PDF)" downloads `public/cv-afonso-rodrigues.pdf`, a public web copy of the CV with no phone number, date of birth, email or client end date. Afonso's private CV files in `docs/cv/` are git-ignored and must never be committed. Before replacing the public copy, check the new file (visible text, text layer and metadata) for those details.
- The page H1 is "Career · level select" (kicker "WORLD MAP"), as in the mockup. Resume text lives in `content/resume.ts`.
- No self-rated skill bars and no invented stats.

### Projects ("Select a cartridge")
- Intro: "Products I built with Claude Code. I own the product decisions, the QA and the test strategy for each one."
- Three cartridge cards (screenshot, status chip, title, blurb, tags), content in `content/projects.ts`:
  1. Albergue das Veigas: LIVE, links to the case study.
  2. This portfolio: LIVE, links to the Quality Log.
  3. "Next project": "LOADING…" / coming soon (Afonso's decision: keep it that way until a real project exists). Not a link until then.
- Curious ghost: "Pick a cartridge to open its case study."

### Albergue das Veigas case study
- Route: `/projects/albergue/`. The nav shows PROJECTS as active on it. Content in `content/projects.ts`.
- **Source:** a copy of the albergue repo's CLAUDE.md is in `docs/albergue-docs/` (git-ignored: it describes the private repo's security design). Describe the product only at a high level: never its security internals (access rules, how codes are signed, test bypasses), never the back office's screens or data.
- Back link, kicker "CASE STUDY · WORLD 1", title and summary: a booking website for the family's albergue on the Camino de Santiago; guests request a bed or a guided walk and confirm with an emailed code; the family runs it from a phone-first back office.
- Buttons: "▶ VISIT LIVE SITE" (https://albergue-das-veigas.vercel.app, opens in a new tab; will move to its own domain, alberguedasveigas.com per the albergue docs, via Cloudflare) and "SEE TEST RESULTS" (Quality Log).
- Main screenshot. Info panels: My role (product owner, QA and test strategy; code written with Claude Code), Status (live on Vercel, the family already runs the albergue from its back office, moving to its own domain), Timeline "Sep 2026 – ongoing".
- The brief, from Afonso's own notes: his mother ran bookings by phone, WhatsApp and a paper diary; the site makes her life easier and tested his Claude Code skills; she and her business partner needed the same up-to-date information in real time. Don't name either of them. What I built: Next.js + Supabase; landing page and booking flow in EN/PT/ES with email one-time codes via Resend; phone-first back office (stays, bookings, availability, guests, statistics, roles, privacy tools); SMS codes planned (Twilio).
- Stack chips: Next.js, Supabase, Resend, Tailwind, Vitest, Playwright, Vercel, Twilio (planned), Cloudflare (planned).
- "How I tested it", in 4 numbered steps: (1) one command runs lint, Vitest with coverage minimums, the build, Playwright (desktop + phone) and read-only database checks; (2) hand-written Playwright tests against the live deploy; (3) end-to-end checks of the email-code flows, roles and access, refused double bookings, the language switch; (4) exploratory testing: in the early phases, walking the normal flows around each change by hand on the local server, on top of the unit and Playwright tests.
- Two extra screenshot slots: mobile and the Playwright report (both real; the report is its summary bar only).
- Ghost with net: "WORLD 1 CLEAR! I got much better at instructing Claude efficiently.".
- **Screenshots** are in `public/projects/`, taken from the albergue's **public pages only** (never `/admin`) and from this site, by `node scripts/capture-screenshots.mjs`.

### Quality Log ("Save data")
- Intro: every push runs the Playwright suite in GitHub Actions and only deploys if everything passes.
- Four tiles: RESULT ("ALL GREEN"), TESTS, DURATION, LAST RUN. CI fills in the real values.
- A table of suites (a real `<table>`): Suite / Spec file / Tests / Status (green PASS chip). **One row per real spec file** (home, navigation, resume, projects, contact, quality, design-system, mascot, i18n, accessibility, meta), named in `content/quality.ts`. The mockup's `nav.spec.ts` and `mobile.spec.ts` don't exist: every spec runs at desktop and phone width, which a note under the table says, with links to the Actions run and the commit.
- **How the numbers get there:** the deploy ships the exact build that was tested, plus `/quality/results.json` (written by `scripts/quality-summary.mjs` from Playwright's JSON reporter) and the full HTML report at `/report/`. The page loads the JSON when it opens, and shows a "NO DATA" state when the file is missing (local builds, PR builds).
- Happy ghost: "All green! Deploy unlocked." Button: "OPEN FULL REPORT ▶".

### Contact (uses Design B's layout in Arcade Night styling)
- Top row: kicker "GAME OVER? NOT YET.", H1 "CONTINUE? N" with a live **countdown**: N goes 9 → 0 once per second and loops back to 9, and the digit also blinks (1s `steps(1)` opacity blink, in sync with the tick). Mark it `aria-hidden` or `aria-live="off"` so screen readers don't announce every tick. With `prefers-reduced-motion`, show a static 9. On the right: "Looking for a QA Analyst who also understands how products get built? Let's talk."
- Left column: "SEND A MESSAGE" form card with Your name, Your email and Message fields, and a "SEND MESSAGE ▶" button.
  - Validation runs in the browser (name required; a valid email; message of at least 10 characters), with the error under each field, `aria-invalid`, and focus moved to the first invalid field.
  - GitHub Pages can't send email, so the form posts to **Formspree** (decided). The form ID is set in `content/contact.ts`. A hidden `_gotcha` field traps spam bots. If sending fails, the form shows an "email me instead" message.
- Right column: link rows for Email (ruiafonsor@outlook.com; Afonso chose to publish it), LinkedIn (the profile linked from the CV), GitHub (hpafonso), and CV (Download PDF ⬇). Content is in `content/contact.ts`. Below them, the curious ghost: "I'll float your message straight to Afonso's inbox."

---

## 6. Quality bar
- Accessibility: semantic HTML, real `<button>`, `<a>`, `<label>` and `<table>` elements, visible focus states, 4.5:1 text contrast, 44px touch targets, and `aria-label`s where needed.
- Responsive down to phone width: the nav becomes a menu, grids stack.
- `prefers-reduced-motion` turns off the bobbing and blinking.
- Playwright tests cover navigation, the resume level select, external links, the contact form validation, the contact countdown (ticks down and loops; use Playwright's clock API) and the mobile layout (`tests/menu.ts` opens the phone menu).
- **Automated accessibility checks** (`tests/accessibility.spec.ts`): axe (WCAG 2.2 A/AA plus best practices) on every page and in each page state (form errors, failed send, Quality Log with and without data, each resume level); a keyboard walk of every page that checks each control shows a focus ring and is at least 44×44px (links inside sentences are exempt); and no sideways scrolling at 320px.
- **Label in Name (WCAG 2.5.3):** don't put an `aria-label` on a link or button that hides its visible text. Clickable cards use the "stretched link" pattern (`.stretched-link` in `globals.css`): the link is the card's visible title or call to action, and its `::after` covers the card.
- **Metadata:** every page builds its title, description, canonical URL and Open Graph / Twitter tags with `pageMetadata()` from `content/site.ts`. The shared social card is `public/og-image.png` (1200×630, made by `node scripts/capture-og-image.mjs` from original art only). `sitemap.xml` and `robots.txt` are generated; `/report/` is kept out of search. Unknown paths get the 404 page ("Level not found").

---

## 7. Workflow — every phase is a GitHub issue

**Setup:** Claude handles all git and GitHub work end to end. Afonso doesn't run git commands himself.

**Rule: Claude does everything up to the merge; the merge is Afonso's call.**
- Claude creates the branch, commits, pushes, opens the PR and updates the issue.
- **Claude never merges a PR.** When the PR is ready and CI is green, stop and tell Afonso. Wait for his explicit "merge" call, then merge (squash) and clean up.
- **Commit and push only when every local check passes:** type check, build, unit tests (when any exist) and, from Phase 2 on, the full Playwright suite. If anything fails, fix it first. Never commit or push red work, and never skip or weaken a test to get to green.
- Never force-push, rewrite published history or push directly to `main`.
- **`main` is protected** (set up in Phase 2): changes land only through a PR, the `Build` and `Playwright tests` checks must pass before merging, force-pushes and deletion are blocked, and the rules apply to admins too.

**Rule: no work happens without an issue.** Each phase in §8 is exactly **one GitHub issue** in `hpafonso/hpafonso.github.io`. Follow this flow:

1. **Create the issues first.** At the start of the project, create one issue per phase using the titles, descriptions and acceptance criteria in §8 (`gh issue create`). Add the label `phase` and number the titles, e.g. `Phase 3 — Design system & layout`. Post-launch items get the label `backlog`. *(Done: phases are #1–#9, backlog is #10–#13.)*
2. **One phase at a time, in order.** Don't start a phase until the previous phase's PR is merged. Don't pull work from a later phase into the current one. If something comes up that belongs elsewhere, comment on the right issue or open a new `backlog` issue.
3. **Branch per issue** (Claude creates it from an up-to-date `main`), named `phase-<n>-<short-name>` (e.g. `phase-3-design-system`).
4. **Small commits**, each referencing the issue (`#<issue>`), made only when the local checks pass.
5. **Pull request** (Claude opens it): the description says `Closes #<issue>`, summarises what changed, and ticks off each acceptance criterion.
6. **Merge only when CI is green and Afonso says so.** Claude reports the PR link and CI status, then waits. After Afonso's call: squash-merge, delete the branch, pull `main`.
7. Every phase from Phase 4 onward **adds or updates Playwright tests** for what it builds. A phase isn't done without its tests.
8. When a decision changes, update this CLAUDE.md in the same PR.

---

## 8. Phases

### Phase 1 — Project skeleton & deploy pipeline
- Scaffold Next.js + TypeScript in the repo root, configured for static export (`output: 'export'`, `images.unoptimized`), with no `basePath`.
- GitHub Actions workflow that builds and deploys to GitHub Pages on every push to `main` (Pages source: GitHub Actions).
- A placeholder home page.
- **Done when:** the placeholder page is live at https://hpafonso.github.io, and the README explains how to run the site locally.

### Phase 2 — Playwright setup & CI test gate
- Install Playwright (TypeScript) with desktop Chromium and a mobile viewport project.
- First smoke test: the home page loads with no console errors.
- The workflow runs the tests against the static build on every push and PR; **deploy only runs if the tests pass**. Upload the HTML report as a workflow artifact.
- **Done when:** a deliberately failing test blocks the deploy (show this in the PR), and the passing suite lets it through.

### Phase 3 — Design system & shared layout
- Colour tokens, fonts (Press Start 2P + Inter), dot-grid background, panels, buttons, chips, speech bubble, a pixel-sprite image component (integer scaling, `pixelated`), and `bob`/`blink` animations with `prefers-reduced-motion` support.
- Shared nav (logo, name, active state, wraps on mobile), footer and favicon from the logo.
- Empty routes for every page so the nav works.
- **Done when:** every route renders with nav + footer, and tests cover nav links and the active state at desktop and mobile widths.

### Phase 4 — Home page
- Hero with the netted ghost and "Bugs, beware." bubble, the stat strip, the featured project card and the mascot tip, as in §5.
- **Done when:** it matches `docs/mockups/home.html`, works at phone width, and tests cover the hero buttons and the featured card link.

### Phase 5 — Resume page
- The interactive level select with the RPG dialog box, plus the skills inventory, languages, education and CV button, as in §5.
- **Done when:** it matches `docs/mockups/resume.html`, clicking each level updates the dialog, it works by keyboard, and tests cover level switching.

### Phase 6 — Projects page & Albergue case study
- The cartridge grid and the full Albergue case study, as in §5. Screenshots are placeholders until Afonso provides real ones.
- **Done when:** both pages match `docs/mockups/projects.html` and `albergue.html`, every card links correctly, the external link to the live site works, and tests cover them.

### Phase 7 — Contact page
- Two-column layout, form with validation, link rows, the looping countdown and the curious ghost, as in §5.
- Wire the form to the chosen form service (confirm with Afonso first; Formspree is the likely pick).
- **Done when:** it matches `docs/mockups/contact.html`, form validation and the countdown are tested (use Playwright's clock API), and a real test submission arrives.

### Phase 8 — Quality Log with real results
- CI writes a JSON summary of the Playwright run (tests, passed, failed, duration, date, commit) into the build. The Quality Log page renders it. Link to the full report.
- **Done when:** it matches `docs/mockups/quality.html`, shows the numbers from the latest real run and updates on each deploy.

### Phase 9 — Polish & launch
- Accessibility pass (contrast, focus states, labels, alt text), responsive check, page titles and meta/Open Graph tags, a 404 page, Lighthouse check.
- Fill in Afonso's real content and remove every `[placeholder]`.
- **Done when:** no placeholders remain, the accessibility checks pass, and Afonso signs off. *(Afonso moved the albergue case-study text, the last placeholders, to #25 and signed off on the rest.)*

### Backlog (after launch, one `backlog` issue each)
- Layered mascot animation (body, hands and net animated independently; see §4). *(Done: #10.)*
- PT/EN language toggle. *(Done: #11.)*
- Design changes, mainly for mobile. *(Done: #29.)*
- Custom domain for the portfolio.
- More projects as they're built.

---

## 9. Open items / TBD
- [x] Mascot name: stays unnamed
- [x] QAValue experience details (from the CV)
- [x] Email, LinkedIn URL
- [x] Web copy of the CV PDF (`public/cv-afonso-rodrigues.pdf`)
- [x] Albergue brief, exploratory testing, what I learned: done in #25, from Afonso's notes (timeline and site screenshots done in Phase 6; the report screenshot done in Phase 9 as the summary bar only, by Afonso's choice, since the full report lists the back office's access rules)
- [x] Contact form service: Formspree
- [x] Mascot layered animation: done in #10
- [x] PT/EN toggle: done in #11
- [ ] Custom domain for the portfolio (later, optional)
