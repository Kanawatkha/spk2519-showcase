# ARCHITECTURE (v3.0)

How the unified GitHub-Pages-ready repository, static catalog/staging pipeline, React application, and pure-CSS motion layer are organized. Rules marked **MUST** are enforced by ESLint, tests, or review.

## 1. Principles

1. **Static-first, zero custom server.** The entire Showcase (React app + all 12 demo repos + Code Viewer source loading) is 100% static so `npm run dev`, `npm run preview`, and **GitHub Pages** behave identically.
2. **Single-root GitHub repository.** All Showcase files (`package.json`, `src/`, `public/`, `scripts/`, `catalog/`, `tests/`, `.github/`, docs) live at the repository root (`D:\Test\spk2519-debug\`) alongside `repos/` (normal tracked folders with zero nested `.git` directories).
3. **One source of truth for metadata & static staging.** `scripts/sync-catalog` scans `repos/` + `catalog/repo-history.json` + `catalog/catalog.overrides.json`, emits `src/catalog/generated/catalog.json` + `report.txt`, and stages runnable/viewable repo files into `public/repos/` (git-ignored build staging).
4. **Feature-first frontend.** Code that changes together lives under `src/features/`. Shared primitives live in `src/components/`.
5. **Light Mode Only — Anti-AI-Slop Editorial Craft.** Tokens come strictly from `DESIGN-anthropic.md` (warm ivory `#faf9f5`, oat `#f5f4ed`/`#e8e6dc`, ink `#141413`). No dark-mode state or theme toggle.
6. **Pure CSS Motion + Minimal `IntersectionObserver`.** Curves and keyframes live in `src/styles/motion.css` (`--ease-expo-out` and CSS `linear()` spring). Zero third-party animation or syntax-highlighting libraries; full `prefers-reduced-motion` support.
7. **Explicit import boundaries.** Layers import downward only (Section 5).

## 2. System overview

```text
repos/* (12 Demo-Adapted School Apps)
  + catalog/repo-history.json (preserved Git commit counts & dates)
  + catalog/catalog.overrides.json (Thai titles, categories, entries, demoNotesTh)
                      |
            (scripts/sync-catalog)
                      |
       +--------------+-------------------------+
       |                                        |
       v                                        v
src/catalog/generated/catalog.json      public/repos/<id>/* (git-ignored staging)
       |                                        |
       +--------------+-------------------------+
                      |
                 (vite build, base: './')
                      v
         dist/ (100% Static Bundle -> GitHub Pages / vite preview)
           ├─ index.html + assets/*          React Showcase UI (HashRouter)
           ├─ .nojekyll                      Disable Jekyll filtering on Pages
           └─ repos/<id>/*                   Iframe Previews + Static Code Viewer fetches
```

Build order is always: `catalog`, then `typecheck`, then `vite build`.

## 3. Target folder structure (v3.0 — GitHub Root)

```text
D:\Test\spk2519-debug\                          SINGLE GITHUB-READY REPO ROOT
├─ .github/
│  └─ workflows/
│     └─ deploy-pages.yml                       CI gates + GitHub Pages deployment
├─ .claude/skills/                              add-component/, sync-catalog/, verify-showcase/
├─ DESIGN-anthropic.md                          Design standard (NEVER EDIT)
├─ AGENTS.md  CLAUDE.md  README.md  PRD.md  PLAN.md
├─ ARCHITECTURE.md  CATALOG-SCHEMA.md  UI-SPEC.md  TESTING.md  RUNTIME.md
├─ package.json  package-lock.json  vite.config.ts  tsconfig.json  eslint.config.js  .nvmrc
├─ index.html
├─ repos/                                       12 Demo-Adapted School Repos (no nested .git)
│  ├─ facechk68/  knp/ (index, admin, admin-gas)  knplive/ (.gitkeep)  pratan/  scan/  scan68/
│  └─ scanchkv4/  spk-50th-table-booking/ (index, booking)  spk-photo-share/  spkchk-v4/  spkchk-v5/  spkchk-v55/
├─ catalog/
│  ├─ catalog.overrides.json                    Curated Thai titles, categories, entries, demoNotesTh
│  └─ repo-history.json                         Preserved historical commitCount & lastUpdated
├─ scripts/
│  └─ sync-catalog/                             run.ts, scan.ts, merge.ts, validate.ts, stage.ts, report.ts
├─ public/
│  ├─ .nojekyll                                 GitHub Pages Jekyll bypass
│  ├─ favicon.svg
│  └─ repos/                                    STAGED OUTPUT, git-ignored (copied into dist/repos/)
├─ src/
│  ├─ main.tsx
│  ├─ app/                                      App.tsx (HashRouter + Ctrl+K + Toast), WorkspaceLayout.tsx
│  ├─ pages/                                    OverviewPage.tsx, RepoWorkspacePage.tsx, NotFoundPage.tsx
│  ├─ features/
│  │  ├─ sidebar/                               Sidebar, SidebarGroup, SidebarItem, SidebarSearch, MobileDrawer
│  │  ├─ command-palette/                       CommandPalette (Ctrl+K quick repo & mode switcher)
│  │  ├─ overview/                              OverviewHero, EditorialIllustration (Interactive Matrix), OverviewStats, CategoryTable, RepoRow, OverviewFooter
│  │  ├─ preview/                               PreviewToolbar, PreviewFrame, ViewportToggle, EntrySelector, EmptyRepoState
│  │  ├─ info/                                  ProjectInfoBar, TechStackList
│  │  └─ code-viewer/                           CodeViewer, FileTreeList, CodeBlock (Editorial Syntax Highlight), ImageAssetPreview
│  ├─ components/
│  │  ├─ ui/                                    Button, NavPill, Badge, CodeChip, SearchInput, IconButton, SegmentedControl, ToastHost, Logo
│  │  ├─ motion/                                CountUp, ScrollProgressBar
│  │  └─ layout/                                HairlineRule, EmptyState
│  ├─ catalog/
│  │  ├─ types.ts                               Shared TypeScript types
│  │  ├─ loaders.ts                             Loads generated/catalog.json
│  │  └─ generated/                             BUILD OUTPUT, git-ignored
│  ├─ hooks/                                    useMediaQuery, useFullscreen, useRepoSource, useFocusTrap, useToast, useKeyboardShortcuts, useInViewReveal
│  ├─ lib/                                      cn, format, urls (BASE_URL resolver), clipboard, syntaxHighlight
│  ├─ styles/                                   index.css (Tailwind v4 + Light tokens + thin scrollbar), fonts.css, motion.css
│  └─ config/                                   site.ts (SITE_NAME, GITHUB_USER, UI_TEXT)
└─ tests/                                       demo-integrity.test.ts, catalog.test.ts, static-build.test.ts, design-tokens.test.ts, ui.test.tsx
```

## 4. Data flow in detail

1. **Catalog generation & static staging (`npm run catalog`):**
   - Scans `repos/<id>/` (ignoring `.gitkeep` and any dot-files) and reads historical `commitCount` / `lastUpdated` from `catalog/repo-history.json`.
   - Merges `catalog/catalog.overrides.json`, validates all invariants in `CATALOG-SCHEMA.md`, emits `src/catalog/generated/catalog.json` + `report.txt` with relative `serveUrl` (`repos/<id>/<path>`), and syncs clean static copies into `public/repos/<id>/`.
2. **Preview rendering:**
   - `resolveAssetUrl(entry.serveUrl)` joins `import.meta.env.BASE_URL` with `repos/<id>/<entry-path>` (properly URI-encoding non-ASCII filenames like Thai PNGs).
   - Works identically on `http://127.0.0.1:5173/`, `http://127.0.0.1:4173/`, custom domains, and `https://<user>.github.io/<repo>/`.
3. **Static Code Viewer (`useRepoSource.ts`):**
   - For `kind === 'image'`, returns the resolved static `imageUrl` directly without an extra text fetch.
   - For text/code files, fetches `${BASE_URL}repos/<id>/<file>` directly via `fetch()`, reads `res.text()`, calculates `lineCount` and UTF-8 `sizeBytes` client-side, and renders through `syntaxHighlight.ts` in `CodeBlock.tsx`.

## 5. Layering and import rules (MUST)

```text
pages   ->  features  ->  components  ->  hooks / lib / catalog(types) / config
app     ->  pages, features(sidebar, command-palette), components, hooks, config
scripts ->  catalog(types) only (no React, no DOM)
```

- `features/*` **MUST NOT** import from other `features/*`. Shared pieces move to `components/` or `lib/`.
- `components/ui/*`, `components/motion/*`, and `components/layout/*` **MUST NOT** import from `features/` or `pages/`.
- `src/catalog/generated/*` is imported only by `src/catalog/loaders.ts`.
- Enforced via ESLint `no-restricted-imports`.

## 6. State management

- **URL Hash (`HashRouter`):** Active route (`#/overview` or `#/repo/<id>`), query params (`?view=preview|code`, `?entry=<file>`, `?file=<path>`). Safe on GitHub Pages without SPA fallback hacks.
- **Local UI state:** Viewport preset (`desktop` | `tablet` | `mobile` on `>= 1024px`), sidebar collapsed state, mobile drawer state, info accordion open state, Command Palette open state, active toast message.
- **No `localStorage` theme state** (Light Mode Only).
