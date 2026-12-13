# hpafonso.github.io

Portfolio and interactive resume of **Rui Rodrigues**, QA Analyst (Porto, Portugal).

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

Other scripts:

| Script | What it does |
|---|---|
| `npm run typecheck` | TypeScript check with no output files |

## Deploys

`.github/workflows/deploy.yml` runs on every push and pull request to `main`:
install → type check → build. On `main` it then deploys `./out` to GitHub Pages
(Settings → Pages → Source: **GitHub Actions**).

## Project layout

| Path | What's there |
|---|---|
| `app/` | Next.js App Router pages |
| `public/` | Static assets (logo, mascot sprites) |
| `docs/mockups/` | Approved design mockups (reference only, not shipped) |
| `CLAUDE.md` | Project brief and decisions |
