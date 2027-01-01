# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **personal portfolio website** built with **React 18 + TypeScript + Vite**, deployed via GitHub Actions to GitHub Pages at `https://dunlag.github.io/fernando`. It's a single-page, bilingual (ES/EN) site: a full-screen wall of 13 panels that flip to open a topic, with full-screen cards for projects and tools.

### Key Technologies

- **Framework**: React 18 + TypeScript (strict), bootstrapped with Vite 8 (Vitest 5 for tests)
- **Quality**: ESLint (typescript-eslint, react-hooks), Prettier, Vitest + Testing Library; CI runs them on every pull request (`.github/workflows/ci.yml`)
- **Styling**: Plain CSS in `src/styles/wall.css`, CSS custom properties for design tokens
- **Animation**: Web Animations (panel flips), canvas ASCII entrance and transition (`src/lib/ascii.ts`, loaded with `import()`)
- **i18n**: Hand-rolled — no library. All copy lives in one typed object keyed by language
- **State**: Zustand: `src/store.ts` (language, persisted) and `src/lib/demo.ts` (live demos)
- **Addresses**: `#/<topic>`, `#/trabajo/<project>`, `#/github/<tool>` with `hashchange`, no router (`src/mural/route.ts`)
- **Hosting**: GitHub Pages via `.github/workflows/deploy.yml` (`npm ci && npm run build`, deploys `dist/`)
- **Fonts**: Anton and Archivo served from `public/fonts/` with their OFL licences

## Project Structure

```
root/
  index.html           # Vite entry: meta, canonical, Open Graph, JSON-LD
  vite.config.ts       # base '/fernando/', Vitest, palette <script> in <head>, build-only CSP <meta> (hashes inline scripts)
  scripts/check-layout.mjs  # headless checks of the built site (needs a local Chrome)
  src/
    App.tsx            # wall + open view + tab title + entrance
    data/index.ts      # single source of truth for content and types: PROJECTS, PROJECT_COPY, AGENCY,
                       #   TOOLS, TOOL_COPY, EXPERIMENTS, FIGURES, PATH_YEARS, CONTACT, CV_URL, DATA.<lang>
    data/palettes.ts     # the colour palettes and applyPalette (also read by vite.config.ts)
    mural/             # geometry (grid, slots), route (hash), topics (blocks around each panel)
    components/        # Wall, Spread (open panel), Sheet (paged text), Ficha (card), demos, QrSticker, Symbol (three cats beside the name)
    lib/               # flip, ascii, intro, tape (Web Audio), fit (text), demo, useMedia, useTileFx (panel animations)
    styles/wall.css
  public/              # assets/ (screenshots, CV PDFs, favicon), fonts/, projects/marathon-concept/
  docs/                # README screenshot and historical migration notes
```

## Common Development Commands

```bash
npm install          # first time only
npm run dev           # Vite dev server → http://localhost:5173/fernando/
npm run build         # typecheck + production build → ./dist/
npm run typecheck     # tsc --noEmit
npm run lint          # ESLint
npm run format        # Prettier (format:check to verify only)
npm test              # Vitest, single run
npm run check:layout  # after build: layout, keyboard and animation checks in headless Chrome
npm run preview       # serve the built dist/ locally
```

## Content Model: Projects

Adding a project needs no component or CSS change; the wall counter, the paged index and the full-screen card come from the data.

1. Add an entry to `PROJECTS`: `{ id, year, url, repo, tags, shots }`. `year` is `'2027.03'` (or `'2027'`): the index is sorted newest first by it. `repo` is optional (no code link without it).
2. Add `{ title, desc, note? }` under that `id` in `PROJECT_COPY.es` and `.en` (a missing language is a compile error).
3. Put WebP screenshots in `public/assets/<project>/` and list them in `shots` as `A + "<project>/<file>.webp"`; the first one is the card screenshot. Convert PNGs with
   `npx sharp-cli -i "public/assets/<project>/*.png" -o "{dir}" -f webp -q 78 resize 1200 --withoutEnlargement`.

Tools work the same way: `TOOLS` (`id, stack, repo, repoPublic, url?, shot?, soon?`) plus `TOOL_COPY` (`title, problem, link?, note?`). The code link only shows when `repoPublic`; `url` needs a `link` label. Without `shot` the card shows a placeholder. `GITHUB_PICKS` chooses the repos on the GitHub panel.

Agency sites go in `AGENCY` (leave `url` out if the site is offline). Personal figures that go stale live only in `FIGURES`.

`note` carries credits and sample-data notices: keep it whenever its screenshot is reused.

## Design

Colours are the tokens `--ink`, `--paper` and `--accent-1` to `--accent-4`, defined only in `data/palettes.ts`: an inline script in `<head>` draws a palette on every load (never the previous one) and also writes `theme-color`. No colour is written by hand elsewhere (except the static `favicon.svg`); a test keeps every palette at 4.5:1. One exception: signal colours on photographs (VU meters, ball, REC light and frame, focus frame and flash) carry a meaning, so they are fixed `--signal-*` variables declared only in the `:root` block of `wall.css` (a test checks it). To add a palette: append `{ id, colors }` with the six tokens to `PALETTES` (`ink` is the text on `paper` and on every accent), add its id to the list in `data/palettes.test.ts`, and after `npm run build` read the QR sticker with `zbarimg` under it. The wall has two layouts, split at `max-aspect-ratio: 11/10`; nothing scrolls the page. Around an open panel only a few cells are free (6 at worst): blocks marked essential in `mural/topics.ts` (contact, CV, links, demo controls) are never dropped, so keep them at five or fewer per topic (a test checks it).

## Working Rule: Leave Nothing Behind

Keep the code and the repo as clean as possible, always. This is a general rule, not a per-task preference.

- **Code**: delete dead code, unused variants, props, CSS rules and data fields in the same change that makes them unused. No commented-out blocks, no "just in case" leftovers, no duplicated values — one source of truth (`src/data/index.ts`).
- **Assets**: when an image or file is replaced, remove the old one. No placeholder content left in the shipped site.
- **Git**: once a PR is merged, delete its branch locally and on GitHub in the same step, without being asked. Don't leave untracked files lying around — commit them or remove them.
- **Docs**: when a change makes this file or `README.md` inaccurate (stack, scripts, structure, how to add a project), update it in the same change.
- Only clean up what the current work created or made obsolete. Anything else that looks stale (old branches, files of unknown origin) gets flagged, not deleted.

## Notes for Future Work

- **Shared state**: components read copy with `useT()` and the language with `useLang()`.
- **No CMS, no markdown content files** — text is in `src/data/index.ts`, both languages together.
- **Asset paths**: never hardcode `/fernando/`; use `import.meta.env.BASE_URL` (the `A` prefix).
- **Testing**: `npm run lint`, `format:check`, `test` and `build` must pass (CI). After visual changes run `npm run build && npm run check:layout`.
- **Motion**: the ASCII entrance plays on every load of the wall (not on a direct link), survives window resizes and is skipped by a key or tap. Each panel has its own animation (`lib/useTileFx.ts` + the `fx-` rules in `wall.css`): the tile gets `.play` on mouse or keyboard focus, or by turns without a mouse until the first touch; never during the entrance or transition or under an open panel. A new one needs its duration in `FX` and its `.play` rules; decorative pieces are `<i class="fx" aria-hidden>`. With `prefers-reduced-motion` there is no panel animation, flip, entrance or transition, and the ASCII chunk is not downloaded.
- **CSP**: production builds ship a strict policy (`vite.config.ts`); new origins must be added there.
- **No `any`**, no `@ts-` comments.
- **Deployment**: pushing to `main` publishes through `.github/workflows/deploy.yml`.
