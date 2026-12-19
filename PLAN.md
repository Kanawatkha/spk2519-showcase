# PLAN: Delivery plan

Phases run in order. Each phase ends with exit criteria and a **gate**: the user reviews and says "go" before the next phase starts. Update checkboxes as work completes.

Legend: `[ ]` todo, `[x]` done.

## Decisions

Decided by the user (v1.0.0):

| # | Decision |
|---|---|
| D1 | *(Superseded by D18 in v2.0)* Initially read-only originals; in v2.0 the user authorized patching the 12 repos for clean interactive demo execution with English comments |
| D2 | *(Superseded by D23 in v3.0)* v1–v2 used `repos/` + `showcase/`; in v3.0 consolidate into a single GitHub-ready root repository (`package.json` + `src/` + `repos/` at root) |
| D3 | Layout A: Workspace with categorized left Sidebar and live right-hand `<iframe>` Preview stage |
| D4 | Core features: Viewport switcher (Desktop/Tablet/Mobile on desktop screens), Project info bar, Fullscreen / New tab, Read-only Code Viewer |
| D5 | *(Superseded by D23–D24 in v3.0)* v1–v2 ran on local Node HTTP server (`127.0.0.1:4173`); v3.0 is 100% static-first for GitHub Pages and standard `vite dev` / `vite preview` |
| D6 | Design standard: `DESIGN-anthropic.md`, used as-is and never edited |
| D7 | Documentation, code, and comments language: English; UI labels & user chat: Thai |
| D8 | Tech stack: Node.js 24 + Vite + React + TypeScript (strict) + Tailwind CSS v4 + Vitest |
| D9 | Git operations only when explicitly ordered by the user in that message |

Decided by the agent (v1.0.0):

| # | Decision | Alternative |
|---|---|---|
| D10 | Fonts: Inter, Source Serif 4, JetBrains Mono, IBM Plex Sans Thai self-hosted via `@fontsource` | Google Fonts CDN |
| D11 | *(Retired in v3.0)* Local Node HTTP server (`server/`) replaced by Vite static serving + `public/repos/` | Keep custom Node server |
| D12 | *(Retired in v3.0)* `/repos-git/` route retired once nested `.git` directories are stripped for GitHub push; clean non-colliding demo files (`booking.html`, `admin-gas.html`) serve statically | Git submodules |
| D13 | Default startup view: Overview (`#/overview`) | Auto-open first repo |
| D14 | `CLAUDE.md` is git-ignored; `AGENTS.md` is committed | Commit `CLAUDE.md` |

Decided for **v2.0** (completed & verified):

| # | Decision |
|---|---|
| D15 | **Light Mode Only:** Remove Dark Mode and ThemeToggle completely; embrace `DESIGN-anthropic.md` warm ivory (`#faf9f5`), oat (`#f5f4ed`/`#e8e6dc`), ink (`#141413`), and a dark closing footer band on Overview |
| D16 | **Editorial Minimalism & Visual De-cluttering:** Asymmetric hero with thin-line geometric SVG illustration, de-cluttered Release Rows, clean oat Sidebar, custom thin scrollbar (`6px`) |
| D17 | **Pure CSS Motion & UX Craft:** `expo-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) and CSS `linear()` spring curves (zero animation libraries), staggered entrance, Count-Up stats, sliding segmented thumbs, smooth sidebar collapse & info accordion, viewport morph + top loading progress line, `Ctrl+K` Command Palette, Prev/Next (`[`/`]`) exhibition navigation, editorial Toast |
| D18 | **Interactive Demo Adaptation of `repos/`:** Patch all runnable repos so every page works cleanly without `window.prompt()`, without real webcam `getUserMedia` popups (replaced with Simulated Camera Canvas), and without live `script.google.com` calls (replaced with local Mock GAS engines). Every modification MUST carry English `// [SHOWCASE DEMO]` comments |
| D19 | **Windows Case-Collision Resolution:** Clean non-colliding demo files `repos/spk-50th-table-booking/booking.html` and `repos/knp/admin-gas.html` |
| D20 | **`knplive` (empty repo):** Keep as authentic empty repository (`0 commits`) with an editorial Empty State card in Showcase |
| D21 | **`spk-photo-share`:** Keep its 6 configured `photos.app.goo.gl` album links opening in a new tab |
| D22 | **Demo-Safety Integrity Testing:** `tests/demo-integrity.test.ts` verifying zero blocking `prompt()`, zero live `getUserMedia`, zero active `script.google.com` requests, presence of `[SHOWCASE DEMO]` English comments, and untouched `DESIGN-anthropic.md` |

Decided for **v3.0** (approved by user — GitHub Pages, Anti-AI-Slop Craft & Multi-Device Responsive):

| # | Decision |
|---|---|
| D23 | **GitHub-Ready Root Consolidation & Cleanup:** Consolidate Showcase project files (`package.json`, `src/`, `public/`, `scripts/`, `catalog/`, `tests/`, `.github/`, docs) to the root of `D:\Test\spk2519-debug\` alongside `repos/`. Persist historical `commitCount` and `lastUpdated` in `catalog/repo-history.json`, remove nested `repos/*/.git` folders (preventing broken empty Git submodules on GitHub), and remove Windows-only `start-showcase.bat` and custom `server/` |
| D24 | **100% Static-First Serving (GitHub Pages Compatible):** `scripts/sync-catalog` copies runnable/tracked files from `repos/<id>/` into `public/repos/<id>/` (git-ignored build staging) and emits relative `serveUrl` (`repos/<id>/<path>`). Vite builds with `base: './'` (or `VITE_BASE_PATH`) and `HashRouter`. `useRepoSource` fetches text/image assets directly from `${BASE_URL}repos/<id>/<path>` without any `/api/source` backend |
| D25 | **Anti-AI-Slop Editorial Craft Upgrades:** Transform `EditorialIllustration` into an interactive 12-Project Archive Matrix (hover reveals project name/category; click navigates to the repo); refine Hero typography with `clamp(1.85rem, 3.8vw, 3rem)` and web-ready copy (removing "Localhost-only" wording); refine `RepoRow` hover to restrained hairline/index/arrow editorial craft; add Lightweight Editorial Syntax Highlighting in `CodeBlock` with oat-tinted `[SHOWCASE DEMO]` line highlights and a quick jump-to-demo-patch control |
| D26 | **Motion with Purpose Refinements:** Fix `MobileDrawer` spatial consistency (slide from left `translateX(-100%) -> 0` + backdrop fade); add `1px` reading scroll-progress hairline at the top of Overview; add `IntersectionObserver` scroll-reveal per category section; add subtle cross-fade on `Preview ↔ Code` switching and `Copy → Check` icon morph — zero animation libraries, full `prefers-reduced-motion` compliance |
| D27 | **Multi-Device Responsive Showcase Shell (Desktop / Tablet / Mobile):** Fix all real responsive friction across `390px` (Mobile), `768px` (Tablet), `1024px–1279px` (Compact Desktop), and `1440px+`: hide `ViewportToggle` below `lg` (`1024px`), guard Fullscreen button with `document.fullscreenEnabled`, enlarge touch targets (`size-9` below `lg`), replace `CTRL K` badge with `"ค้นหา"` on touch/narrow viewports, compact Hero illustration on narrow screens, mobile-friendly `CommandPalette` (`pt-4`, hide keyboard legend `< sm`), cap `ProjectInfoBar` height on narrow viewports (`max-h-[42dvh] overflow-y-auto`), tighten `CodeBlock` gutter/header on mobile, truncate long repo/entry names in `PreviewToolbar`, and add `env(safe-area-inset-bottom)` |
| D28 | **Automated GitHub Pages CI/CD:** Add `.github/workflows/deploy-pages.yml` (runs `npm ci`, `typecheck`, `lint`, `format:check`, `test`, `build`, and deploys `dist/` via `actions/upload-pages-artifact` + `actions/deploy-pages`) and `public/.nojekyll` |

---

## Completed Phases (Phases 0–9: v1.0.0 & v2.0.0)

- [x] **Phases 0–5 (v1.0.0):** Workspace scaffold, local server, catalog pipeline, `DESIGN-anthropic.md` tokens, Overview, Preview stage, Code Viewer, and initial 46-test verification
- [x] **Phase 6 (v2.0.0):** Light-Mode editorial redesign, Dark Mode removal, asymmetric Overview, clean `260px` oat Sidebar, streamlined `PreviewToolbar`, dark closing Overview footer
- [x] **Phase 7 (v2.0.0):** Pure CSS motion system (`motion.css`), `CountUp`, `EditorialIllustration`, `SegmentedControl`, `ToastHost`, `CommandPalette`, Prev/Next navigation, accordion `ProjectInfoBar`
- [x] **Phase 8 (v2.0.0):** Interactive Demo Adaptation across all 12 repos (`repos/`) with English `[SHOWCASE DEMO]` comments, Simulated Camera Canvas, Mock GAS engines, `booking.html`, `admin-gas.html`
- [x] **Phase 9 (v2.0.0):** Catalog resync, `demo-integrity.test.ts` (5 test files / 43 tests), production build, and verified live browser audit

---

## v3.0 Improvement Plan (Phases 10–13: GitHub Pages, Editorial Craft & Responsive)

### Phase 10 - Static-First Architecture, Root Consolidation & GitHub Pages Pipeline
Goal: transform the workspace into a clean, single-root, 100% static-first repository ready to push to GitHub and deploy automatically to GitHub Pages.

- [x] Capture historical `commitCount` and `lastUpdated` from `repos/*/.git` into `catalog/repo-history.json` before removing nested `.git` directories
- [x] Consolidate `showcase/*` files cleanly to the root of `D:\Test\spk2519-debug\` (preserving `repos/` at root, keeping `DESIGN-anthropic.md` untouched), remove empty `showcase/` wrapper, remove Windows-only `start-showcase.bat`, and remove custom `server/` + `scripts/dev.ts`
- [x] Remove nested `repos/*/.git` directories so all 12 demo folders commit as normal tracked files on GitHub (not empty broken submodules); place a `.gitkeep` inside `repos/knplive/` so the empty repository folder survives Git push (while keeping `knplive` cataloged as `isEmpty: true` with `0` user files)
- [x] Update `scripts/sync-catalog/` (`scan.ts`, `merge.ts`, `validate.ts`, `run.ts`) to read `repos/` + `catalog/repo-history.json`, emit relative `serveUrl` (`repos/<id>/<path>`), and stage static files into `public/repos/<id>/` (git-ignored)
- [x] Update `vite.config.ts` (`base: './'`, remove `/repos` & `/api` proxy), `package.json` (`dev` -> `npm run catalog && vite`, `preview` -> `vite preview`), and `.gitignore` (ignore `public/repos/`, `src/catalog/generated/`, `dist/`, `node_modules/`, `CLAUDE.md`)
- [x] Update `src/lib/urls.ts` (`resolveAssetUrl()` using `import.meta.env.BASE_URL`) and `src/hooks/useRepoSource.ts` to fetch static files directly from `${BASE_URL}repos/<id>/<path>` (computing `lineCount`/`sizeBytes` client-side for text and returning direct URLs for images)
- [x] Add `public/.nojekyll` and `.github/workflows/deploy-pages.yml` (CI quality gates + GitHub Pages deploy)
- [x] Exit: `npm run build` produces a self-contained `dist/` (including `dist/repos/*` and `dist/.nojekyll`) that works identically via `vite preview` and under a GitHub Pages sub-path
- **Gate** — Verified (v3.0.0)

### Phase 11 - Anti-AI-Slop Editorial Craft & Pure-CSS Motion Upgrades
Goal: elevate visual craft from clean template to genuine editorial design engineering with purposeful, spatially consistent motion.

- [x] Upgrade `src/features/overview/EditorialIllustration.tsx` into an **Interactive 12-Project Archive Matrix**: each of the 12 blocks maps to a real repo from `catalog.repos` (styled by status: empty dashed / attendance / demo / primary), lifts subtly on hover (`-2px` spring), reveals the repo title + category caption below the artwork, and navigates directly on click (keyboard accessible with `aria-label`)
- [x] Refine `OverviewHero.tsx` & `OverviewPage.tsx`: stronger editorial type scale (`clamp(1.65rem, 3.1vw, 2.5rem)` with intact Thai word breaks), generous section breathing room, and web-ready Thai copy (replace "Localhost-only" wording so it fits GitHub Pages & local equally)
- [x] Refine `RepoRow.tsx`: remove SaaS rounded-box hover fill in favor of editorial hover (sharpened top hairline, index `01–12` darkens to `ink`, subtle arrow spring shift)
- [x] Upgrade `CodeBlock.tsx` with **Lightweight Editorial Syntax Highlighting** (pure TS tokenizer, zero heavy syntax libraries — warm monochrome/charcoal/muted ink palette matching `DESIGN-anthropic.md`), subtle oat tint on lines containing `[SHOWCASE DEMO]`, and a quick **"ไปยังจุดปรับ Demo"** jump button when demo annotations exist
- [x] Upgrade `src/styles/motion.css` and components for purposeful motion:
  - Fix `MobileDrawer.tsx` to slide horizontally from the left edge (`translateX(-100%) -> 0`) with smooth backdrop fade
  - Add a `1px` scroll-linked reading progress hairline at the top of `OverviewPage`
  - Add `useInViewReveal.ts` (`IntersectionObserver` once-reveal, graceful fallback in jsdom/reduced-motion) so `CategoryTable` sections reveal as the user scrolls
  - Add subtle `160ms` cross-fade when switching `Preview ↔ Code` or stepping repos, plus tactile `Copy → Check` icon morph in `CodeBlock`
- [x] Exit: zero animation libraries, zero inline hex colors, zero shadows, full `prefers-reduced-motion` compliance
- **Gate** — Verified (v3.0.0)

### Phase 12 - Multi-Device Responsive Polish (Desktop, Tablet & Mobile)
Goal: make the Showcase shell itself effortless to use on real phones (`390px`), tablets (`768px`), compact laptops (`1024px–1279px`), and wide desktops (`1440px+`).

- [x] Refine `PreviewToolbar.tsx` & `ViewportToggle.tsx`:
  - Hide `ViewportToggle` below `lg` (`1024px`) where simulated viewport widths are redundant
  - Guard Fullscreen button using `document.fullscreenEnabled` so unsupported mobile browsers (e.g. iOS Safari) never show a broken button
  - Organize mobile/tablet toolbar cleanly (no awkward 3–4 row wrapping), enforce `truncate max-w` on repo ID and `EntrySelector`, and use comfortable touch targets (`size-9` below `lg`, `size-7` on `lg+`)
- [x] Refine `WorkspaceLayout.tsx` & `SidebarSearch.tsx`: replace `CTRL K` chip with `"ค้นหา"` on `< lg` screens; add `pb-[env(safe-area-inset-bottom)]` for mobile browser bars
- [x] Refine `OverviewHero.tsx` on mobile (`< 640px`): scale/compact the Interactive Matrix so the user reaches the project list quickly without excessive scrolling
- [x] Refine `CommandPalette.tsx` on mobile: use `pt-4 sm:pt-[12vh]`, `max-h-[70dvh]`, and hide desktop keyboard shortcut legend (`↑↓ / ENTER / SHIFT+ENTER / ESC`) below `sm`
- [x] Refine `ProjectInfoBar.tsx` & `CodeBlock.tsx` on mobile: cap `ProjectInfoBar` height (`max-h-[42dvh] overflow-y-auto md:max-h-none`) so it never starves the preview stage; tighten `CodeBlock` line-number gutter (`w-9 px-2 sm:w-12 sm:px-3`) and header row on small screens
- [x] Exit: zero horizontal overflow and clean single/compact controls across `390px`, `768px`, `1024px`, `1280px`, and `1440px`
- **Gate** — Verified (v3.0.0)

### Phase 13 - Static Verification Suite, Multi-Viewport Browser Audit & Release Readiness
Goal: verify the GitHub-Pages-ready v3.0 build across automated tests and real Desktop/Tablet/Mobile viewports.

- [x] Replace `tests/server.test.ts` with `tests/static-build.test.ts` verifying `public/repos/` staging, relative `serveUrl` formatting, `.nojekyll`, `repo-history.json`, and zero nested `.git` directories inside `repos/`
- [x] Update `tests/demo-integrity.test.ts`, `tests/catalog.test.ts`, `tests/design-tokens.test.ts`, and `tests/ui.test.tsx` (covering Interactive 12-Project Matrix navigation, static `useRepoSource` fetch, editorial syntax highlighting + `[SHOWCASE DEMO]` jump, responsive toolbar visibility, and `axe-core`)
- [x] Run all 6 quality gates (`catalog`, `typecheck`, `lint`, `format:check`, `test`, `build`)
- [x] Run live browser audit against `npm run preview` across **3 real viewports** — Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`) — testing Overview, Interactive Matrix, Mobile Drawer slide, `CommandPalette`, Preview (`pratan` & `facechk68`), and Code Viewer with zero console errors and zero horizontal overflow
- [x] Update `PLAN.md`, `CLAUDE.md`, and `README.md` status to `v3.0.0` (GitHub Pages ready)
- **Gate** — Complete (`v3.0.0` built, verified, and GitHub Pages ready)

### Phase 14 (v3.1) - Mobile & Tablet Native-Feel Redesign
Goal: eliminate left-aligned wrapped mobile/tablet toolbars and deliver a balanced, thumb-zone-first experience on phones (`390px`) and tablets (`768px`).

- [x] Build reusable `src/components/ui/BottomSheet.tsx` (slide-up animation, `useFocusTrap`, drag handle, touch swipe-down-to-dismiss)
- [x] Redesign `PreviewToolbar.tsx` into 3 clean tiers: Mobile `48px` single-row App Bar (`< 768px`), Tablet `52px` guaranteed single-row balanced bar (`768px–1023px`), Desktop `52px` full 3-zone toolbar (`>= 1024px`)
- [x] Build `MobileBottomDock.tsx` (thumb-zone `<` / `[แสดงผลเว็บ | โค้ดต้นฉบับ]` / `>` + `safe-area-inset-bottom`), `SubpagePillStrip.tsx` (1-tap sub-page pills on `< md`), and `RepoActionSheet.tsx` (overflow actions + project info/demo notes in Bottom Sheet)
- [x] Fix Mobile/Tablet Overview & Shell: full-width 4×3 Matrix on mobile + 2-column Hero on Tablet (`md:grid-cols-12`), brand header on mobile Overview, explicit `✕` close + swipe-left + `44px` touch targets in `MobileDrawer`/`SidebarItem`, 1-row compact `FileTreeList` + `CodeBlock` header + `sticky left-0` line numbers, and `ToastHost` centered above Bottom Dock on `< md`
- [x] Verify all 6 quality gates (5 test files / 45 tests) and live Mobile (`390×844`) & Tablet (`768×1024`) browser screenshots with zero overflow and zero console errors
- **Gate** — Complete (`v3.1.0` verified)

### Phase 15 (v3.2) - Native Gesture Physics, Exit Transitions & Mobile Back-Button Stack
Goal: fix CSS animation transform-lock on draggable overlays, add full enter/exit transitions on all overlays/toasts, and integrate mobile hardware/gesture Back navigation.

- [x] Create `useAnimatedPresence.ts` (interruptible enter/exit lifecycle) and `useOverlayBackHandler.ts` (`history.pushState` / `popstate` overlay stack without mutating HashRouter URL)
- [x] Upgrade `BottomSheet.tsx` & `MobileDrawer.tsx`: replace `@keyframes ... both` with CSS `transition` so live drag transforms track 1:1 at 60fps; add Pointer/Touch drag up (expand snap point) + drag down / swipe left (velocity-aware close) + live backdrop fade + scroll-top pull-down + background scroll lock
- [x] Add smooth enter/exit transitions to `CommandPalette.tsx` and `ToastHost.tsx`, auto-center active pill in `SubpagePillStrip.tsx`, directional Prev/Next slide (`±14px`), and `overscroll-behavior-y: none` + `-webkit-tap-highlight-color: transparent` in `index.css`
- [x] Verify via Vitest (`45/45` tests including real drag & `popstate` assertions) and real Chromium `390×844` drag-up/drag-down + `page.goBack()` audit
- **Gate** — Complete (`v3.2.0` verified)
