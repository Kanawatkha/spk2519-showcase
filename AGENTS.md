# AGENTS.md

Instructions for any AI coding agent working in this repository. Humans can read it too.

## Overview

**SPK2519 Showcase** is a 100% static-first, Light-Mode-only editorial web portal (ready for **GitHub Pages** and local Vite preview) that catalogs, previews, and lets users interactively run all 12 public GitHub repositories from `spk2519-debug` (Sompoy Pittayakhom School / โรงเรียนส้มป่อยพิทยาคม, Sisaket, Thailand — authored by Teacher Nattaphol Buaphan / ครูณัฐพล บัวพันธ์).

The 12 repositories live in `repos/` as normal tracked directories (no nested `.git` submodules). Every adapted block inside `repos/` carries clear English `// [SHOWCASE DEMO] ...` (or `<!-- [SHOWCASE DEMO] ... -->`) comments so every app runs cleanly as a self-contained **Interactive Demo** without real webcam prompts, blocking `window.prompt()` calls, or live school backend requests.

## Tech stack

- Node.js 24 (`.nvmrc`), npm with committed `package-lock.json`
- Vite (`base: './'`), React 19, TypeScript (strict), React Router (`HashRouter`)
- Tailwind CSS v4 with Light-Mode tokens derived strictly from `DESIGN-anthropic.md`
- **100% Static-First:** `scripts/sync-catalog` stages `repos/` into `public/repos/` (git-ignored) and emits `src/catalog/generated/catalog.json`; Vite builds a complete static `dist/` deployable directly to GitHub Pages (zero custom Node server, zero Windows `.bat` launcher)
- **No animation or syntax-highlighting libraries:** Pure CSS `@keyframes`, `cubic-bezier(0.16, 1, 0.3, 1)` expo-out curves, CSS `linear()` spring curves, minimal `IntersectionObserver` scroll-reveal, and a lightweight pure-TS editorial syntax highlighter; full `prefers-reduced-motion` support
- Vitest + Testing Library, axe-core, ESLint + Prettier
- Self-hosted open fonts via `@fontsource` (Inter, Source Serif 4, JetBrains Mono, IBM Plex Sans Thai; all SIL OFL)
- No database, no backend server, no analytics, no secrets

## Commands

```bash
npm ci                 # install dependencies from lockfile
npm run catalog        # scan repos/ + repo-history.json -> catalog.json & stage public/repos/
npm run dev            # catalog + Vite dev server (http://127.0.0.1:5173)
npm run typecheck      # tsc --noEmit
npm run lint           # ESLint (including architecture import rules)
npm run format:check   # Prettier
npm run test           # catalog first (pretest), then Vitest (demo-safety, static build, tokens, UI, a11y)
npm run build          # catalog + typecheck + Vite static build into dist/
npm run preview        # preview built dist/ locally via Vite (http://127.0.0.1:4173)
```

Before reporting any task as done: `catalog`, `typecheck`, `lint`, `format:check`, `test`, and `build` must pass.

## Repository layout (v3.0 target, see `ARCHITECTURE.md`)

```text
D:\Test\spk2519-debug\                   SINGLE GITHUB-READY REPO ROOT
├─ .github/workflows/deploy-pages.yml    GitHub Actions CI + Pages deploy
├─ .claude/skills/                       add-component/, sync-catalog/, verify-showcase/
├─ DESIGN-anthropic.md                   Design standard (NEVER EDIT)
├─ AGENTS.md  CLAUDE.md  README.md  PRD.md  PLAN.md
├─ ARCHITECTURE.md  CATALOG-SCHEMA.md  UI-SPEC.md  TESTING.md  RUNTIME.md
├─ repos/                                12 demo-adapted repos (normal folders, no nested .git)
├─ catalog/                              catalog.overrides.json + repo-history.json
├─ scripts/sync-catalog/                 scanner, validator, static asset stager
├─ public/                               .nojekyll, favicon.svg, repos/ (git-ignored staging)
├─ src/                                  React app (app, pages, features, components, catalog, hooks, lib, styles, config)
└─ tests/                                demo-integrity, catalog, static-build, design-tokens, ui + a11y
```

## Code style

- TypeScript strict. No `any`; use `unknown` and narrow. `type` for data shapes; `interface` for props only when extending.
- Function components and hooks only. One component per file, file name equals component name. Hooks `useX.ts`. Utilities `camelCase.ts`.
- Feature-first folders (`src/features/<feature>/`). Shared primitives in `src/components/`.
- Import with the `@/` alias. No deep relative imports across features.
- Tailwind utilities referencing `@theme` design tokens from `DESIGN-anthropic.md`. No inline hex literals, no drop shadows, no dark mode toggle.
- Always resolve repo/static asset URLs through `resolveAssetUrl()` (`import.meta.env.BASE_URL` + relative `repos/<id>/<path>`) — never hard-code leading `/repos/` or `/api/`.
- Keep components small, calm, and responsive across Desktop (`1440px`/`1024px`), Tablet (`768px`), and Mobile (`390px`).
- No dead code, no commented-out code, no `console.log` in committed code.
- Accessibility is part of done: semantic elements, labels, focus order, `aria-expanded` / `aria-pressed`, visible focus ring, comfortable mobile touch targets (`size-9` `< lg`), `prefers-reduced-motion` respected.

## Rules for `repos/` (Demo Mode & GitHub Hygiene)

- **Preserve the original author's visual identity and purpose** in each repo — only patch broken external dependencies, blocking prompts, webcam requests, and live production endpoints.
- **English comments required:** Every modified or added section inside `repos/` MUST include clear English comments prefixed with `// [SHOWCASE DEMO]` (or `<!-- [SHOWCASE DEMO] ... -->` in HTML).
- **Zero live production hits:** No demo repo may trigger `window.prompt()`, request live `navigator.mediaDevices.getUserMedia()`, or send requests to real school `script.google.com` URLs.
- **No nested `.git` folders:** Keep `repos/*/` free of nested `.git` directories (historical commit metadata lives in `catalog/repo-history.json`). Keep `repos/knplive/.gitkeep` so the empty directory commits cleanly.

## Testing

- `tests/` and `*.test.ts(x)` next to code. Required checks in `TESTING.md`: demo-safety integrity across all 12 repos, catalog schema validation, static build/staging & zero nested `.git` checks, Light-Mode design token & WCAG AA contrast checks, UI/responsive/syntax-highlight/matrix interactions, and `axe-core` accessibility.

## Git and PR rules

- Small, focused commits. Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`).
- Never commit `node_modules/`, `dist/`, `public/repos/`, `src/catalog/generated/`, or `CLAUDE.md`.
- **Do not run any git command that changes any repository (init, add, commit, push, mv, rm, branch) unless the user asks in that message.**

## Security and licensing

- No secrets in the repo. No external credentials.
- Fonts are SIL OFL and self-hosted.
- `DESIGN-anthropic.md` is an analysis of another company's design language. Use its tokens and structural grammar only. Never copy Anthropic or Claude names, logos, copy, photography, or collage art.
- Ask before adding a dependency not listed above. Prefer MIT/Apache/BSD packages.

## Boundaries for agents

- Always: keep changes within the current phase of `PLAN.md`, document every patch inside `repos/` with English `[SHOWCASE DEMO]` comments, update relevant docs when behavior changes.
- Ask first: new dependencies, changing `DESIGN-anthropic.md`, changing `CATALOG-SCHEMA.md`, adding a new top-level route, anything requiring a paid or external service.
- Never: edit `DESIGN-anthropic.md`, edit generated catalog files or `public/repos/` by hand, add Anthropic or Claude branding, submit live data to external school Google Apps Script endpoints, run mutating git commands without being asked.
