# Retaj Alrasheed — Cultural Portfolio · "Long Exposure" (v4)

An English-only, static, art-directed portfolio. 16 pages: Home, the **Cultural Programme Lab**, the Work register, 10 case studies (each with its own visual world), Approach, About and Archive, plus a 404 page.

## The concept, in one line

*Heritage is light still arriving.* Each work is presented as an exposure, running from a **source** (what it draws on) to what was **made** of it now. Type weight stands for time: distant sources are set thin, present work is set heavy. Signal orange is light that has arrived. Every project's status is drawn as a state of light (● delivered, ◐ competition concept, ◉ prototype, ○ independent concept, dashed ○ proposed, ◒ venture).

## Run locally

```bash
node -v            # 18 or newer; no packages to install
npm run dev        # builds to ./dist and serves http://localhost:3000
npm run build      # production build only
npm run build:preview   # explicit index.html links, for file/preview hosting
```

## Publishing — one permanent URL

**Live site:** https://retajziad.github.io/cultural-portfolio/

The site is published by GitHub Pages from this repository (`retajziad/cultural-portfolio`). The workflow in `.github/workflows/deploy.yml` builds the site from `main` and publishes it to the `gh-pages` branch, which GitHub Pages serves. The live version is replaced **in place** every time `main` changes, so the URL never changes. Never edit `gh-pages` by hand.

To publish an update:
1. Edit the content (`content/…`) or add files (for example, PDFs in `public/docs/<project>/`).
2. Check locally: `npm run build:preview && npm test`. All checks must pass.
3. Commit and push to `main`. A deployment starts automatically and is live within 1–2 minutes. You can follow it in the repository's **Actions** tab.
4. To roll back, revert the commit and push again. It deploys to the same URL.

Work in progress belongs on a separate branch. Only `main` is published.

This site is independent of retajalrasheed.com and does not change it.

**Canonical domain:** none is hard-coded. For production, set `SITE_URL=https://your-domain`, either as a Vercel environment variable or on the command line (`SITE_URL=… node build.mjs`). Canonical and OG tags and `sitemap.xml` are only emitted when it is set.

## Tests

```bash
pip install playwright        # plus a Chrome/Chromium binary (CHROME=/path/to/chrome)
npm run build:preview && npm test     # → tests/results.json
```

99 checks, covering:
- **Build output:** links and anchors, page count, no Arabic/RTL/hreflang/language switcher left in the build, the current UNESCO Al Sadu record, ten distinct case-study worlds, no placeholder frames.
- **Home:** the Lab entrance and the delivered proof sit in the first viewport at 1440 and 390 px; the index has ten entries; the three Lab rooms are linked.
- **Work register:** filters.
- **Lab (full interaction suite):** tabs and keyboard, shared state, threads, the busy-day toggle, pilot status, the Verify filters, accessible names, reduced motion, the mobile menu and the no-JS fallback.
- **Hirfatna (V5), Saudi Fashion Workshop (V6), Sadu in Motion (V7):** status and authorship wording, banned claims, PDF downloads (200, byte-identical, true page count and size), keyboard focus, and 375/768/1440 px layout and reading order.
- **Sweep:** all 16 pages × 4 widths for overflow, console errors, lang/direction and third-party requests.

## Type

Fonts are self-hosted from `public/fonts/` (SIL Open Font License; the licence files sit next to them), so no third-party requests are made:
- **Roboto variable** (wght 100–900, wdth 75–100) for display and UI;
- **Lora** for reading;
- **Anonymous Pro** for record labels;
- **Anton** for the Sadu world only.

## Deploy to Vercel

1. Push this folder to a **new** GitHub repository (do not reuse the retajalrasheed.com project).
2. In Vercel, import the repo. `vercel.json` sets the build (`node build.mjs`, output `dist`). It also permanently redirects any old `/ar/…` link to its English page.
3. Optionally add a subdomain once you decide on one. Nothing here touches the existing domain or DNS.

## Editing content

| What | Where |
|---|---|
| Project text, metadata, status, role, team, sections | `content/projects/<project>.mjs` |
| Source → made lines, exposure numbers, which world a project uses | `content/worlds.mjs` |
| Per-world hero compositions and index plates (SVG) | `lib/worlds.mjs` |
| Per-world styling | `assets/worlds.css` |
| Home, Approach, About, Archive, UI labels | `content/site.mjs` |
| The Lab | `content/lab.mjs`, `lib/lab.mjs`, `assets/lab.js`, `assets/lab.css` |

Every value is a plain English string. Section blocks are `p`, `lead`, `list`, `note`, `cards`, `steps`, `figure`, `gallery`, `facts`, `ledger`, `sources`, `cta` and `module`. Status must be one of `delivered`, `competition`, `prototype`, `independent`, `proposed` or `venture`; never promote it in copy without evidence.

## Images

Add `name.webp` (about 1600 px wide) and `name-800.webp` to `public/img/`, and record the large file's width and height in `content/images.json`. All project imagery comes from the original decks and is captioned as such. New drawings (star map, route, warp, season wall, trails) are portfolio artwork and are labelled that way where they could be mistaken for evidence.
