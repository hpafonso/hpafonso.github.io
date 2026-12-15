# hpafonso.github.io

Portfolio and interactive resume of **Afonso Rodrigues**, QA Analyst (Porto, Portugal).

Live at **https://hpafonso.github.io**

Built with Next.js (static export) and Claude Code, hosted on GitHub Pages.
I own the product decisions, QA and test strategy.

## Run it locally

You need [Node.js](https://nodejs.org/) 24 or newer.

```bash
npm install        # install dependencies
npm run dev        # dev server with hot reload at http://localhost:3000
```

To check the production build exactly as GitHub Pages serves it:

```bash
npm run build      # static export into ./out
npm start          # serves ./out at http://localhost:3000
```

## Tests

End-to-end tests use [Playwright](https://playwright.dev/) and run against the
static build in `./out`, at a desktop and a mobile (Pixel 7) viewport.

```bash
npx playwright install chromium   # first time only
npm run build                     # tests need a fresh ./out
npm test                          # run the suite
npm run test:report               # open the HTML report
```

| Script | What it does |
|---|---|
| `npm test` | Playwright suite (serves `./out` on port 4173 automatically) |
| `npm run test:report` | Open the last Playwright HTML report |
| `npm run typecheck` | TypeScript check with no output files |
| `npm run quality:summary` | After `npm test`: write `out/quality/results.json` from the last run, to preview the Quality Log locally (copy `playwright-report/` to `out/report/` for the report link) |
| `node scripts/capture-og-image.mjs` | Re-render the social card `public/og-image.png` (1200×630) |
| `node scripts/capture-screenshots.mjs` | Retake the project screenshots in `public/projects/` (albergue public pages + this site served on :4173) |

## CI and deploys

`.github/workflows/deploy.yml` runs on every push and pull request to `main`:

1. **Build**: install → type check → static export.
2. **Playwright tests**: the suite runs against that exact build. The HTML
   report is uploaded as the `playwright-report` workflow artifact. When every
   test passes, `scripts/quality-summary.mjs` turns the JSON reporter's output
   into the Quality Log summary (`quality-results` artifact).
3. **Deploy** (only on `main`): takes the tested build, adds the summary at
   `/quality/results.json` and the HTML report at `/report/` (nothing is
   rebuilt), and publishes it to GitHub Pages. It **only runs if the build and
   every test passed**.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/resume/` | Resume |
| `/projects/` | Projects |
| `/projects/albergue/` | Albergue das Veigas case study |
| `/quality/` | Quality Log |
| `/contact/` | Contact |
| `/pt/`, `/pt/resume/`, … | The same pages in European Portuguese |
| `/quality/results.json`, `/report/` | Latest test summary and full Playwright report (added by CI at deploy) |
| `/sitemap.xml`, `/robots.txt` | Generated at build |
| anything else | 404 page ("Level not found", `out/404.html`) |

## Project layout

| Path | What's there |
|---|---|
| `app/` | Next.js App Router routes: `(en)/` and `(pt)/pt/`, each with its own root layout, plus `global-not-found.tsx` (404), `globals.css` (design tokens and shared styles), `icon.png` (favicon) |
| `views/` | The pages themselves, shared by both languages, with their CSS modules |
| `content/` | All page copy, in English and Portuguese (`i18n.ts` has the language helpers), and `site.ts` (page metadata helper) |
| `components/` | Shared layout and design-system components (nav, footer, pixel sprite, speech bubble) |
| `tests/` | Playwright specs, including `accessibility.spec.ts` (axe, keyboard, touch targets, 320px) and `meta.spec.ts` (titles, Open Graph, 404) |
| `public/` | Static assets (logo, mascot sprites, CV, project screenshots, `og-image.png` social card) |
| `scripts/` | Screenshot and social-card capture, the mascot layer builder, and the Quality Log summary |
| `docs/mockups/` | Approved design mockups (reference only, not shipped) |
| `CLAUDE.md` | Project brief and decisions |
