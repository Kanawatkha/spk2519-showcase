# PRD: SPK2519 Showcase (v3.0)

Product requirements for **SPK2519 Showcase** — a static-first, Light-Mode editorial web portal deployable directly to **GitHub Pages** and runnable locally via Vite. Status: v1.0.0 & v2.0.0 delivered; **v3.0 plan updated** for Static GitHub Pages Architecture, Anti-AI-Slop Editorial Craft, Purposeful Motion, and Multi-Device Responsive Polish. Decisions are tracked in `PLAN.md`.

## 1. Purpose

Provide a calm, publication-grade web workspace (live on **GitHub Pages** and locally via Vite) where anyone on **Desktop, Tablet, or Mobile** can browse, inspect source code, and **interactively test** all **12 repositories** from `github.com/spk2519-debug` (Sompoy Pittayakhom School / โรงเรียนส้มป่อยพิทยาคม, Sisaket — Teacher Nattaphol Buaphan / ครูณัฐพล บัวพันธ์) without hitting real school production backends, blocking `prompt()` dialogs, or live webcam permission popups.

## 2. Users and context

- **Primary users:** Reviewers, educators, and visitors opening the showcase via a public GitHub Pages URL (or local Vite preview) from desktop browsers, tablets, or smartphones.
- **Context:** Several original repositories were written as Google Apps Script templates (`google.script.run`), required manual GAS Web App URL entry via `window.prompt()` / setup modals, or requested live webcam access via `getUserMedia`. All 10 runnable apps needing adaptation carry clean English `// [SHOWCASE DEMO]` comments so every screen works out-of-the-box as a safe, self-contained interactive demo.
- **Language:** UI labels and repository descriptions in Thai (with English technical terms). Project documents, code, and all demo-patch comments in English.

## 3. Repository inventory & Demo Adaptation Scope

| Category | Repo ID | Original Blocker(s) | Demo Adaptation |
|---|---|---|---|
| `events-50th` | `spk-photo-share` | None (6 real `photos.app.goo.gl` links) | Verified banner & all 6 category cards with zero console errors; external Google Photos links open in new tab |
| `events-50th` | `spk-50th-table-booking` | `index.html` links to live GAS; `Index.html` collides with `index.html` on NTFS | Non-colliding `booking.html` with Mock `google.script.run` + interactive banquet table map; `index.html` CTA links to `./booking.html` |
| `media-knp` | `knp` | Live `script.google.com` JSONP/`fetch`; `admin.html` requires live GAS key; `Admin.html` NTFS collision | Mock visitor stats, live queue, interactive quote form in `index.html`; auto-open Demo Dashboard in `admin.html`; non-colliding `admin-gas.html` with Mock `google.script.run` |
| `media-knp` | `knplive` | Empty repository (`0 commits`) | Authentic empty repository (`0` user files, `.gitkeep` for Git directory retention) with editorial Empty State card |
| `attendance` | `scan`, `scan68` | Fullscreen GAS setup modal; live `getUserMedia` webcam prompt | Bypassed setup modal with seeded students & charts; Simulated Camera Canvas + interactive "Simulate Face Scan" |
| `attendance` | `scanchkv4`, `spkchk-v4`, `spkchk-v55`, `spkchk-v5`, `facechk68` | Blocking `window.prompt()`; live `getUserMedia` in check-in & registration | Removed `prompt()`, seeded full Mock Attendance API (subjects, students, dashboard, reports, SheetJS Excel export), Simulated Face Scanner canvas; `facechk68` PNG assets preserved |
| `student-life` | `pratan` | GAS template (`google.script.run`, `<base target="_top">`) crashes outside GAS | Removed `<base target="_top">`, injected Mock `google.script.run` with 4 sample candidates, live Chart.js dashboard, interactive voting, and admin CRUD |

## 4. Goals (v3.0)

1. **100% Static-First GitHub Pages Deployment:** Single root repository ready to push to GitHub, with automated GitHub Actions CI/CD (`.github/workflows/deploy-pages.yml`), zero custom Node server (`server/` removed), zero Windows-only `.bat` launcher, zero nested `.git` submodules, and relative asset paths working under any GitHub Pages sub-path.
2. **True Anti-AI-Slop Editorial Craft:** Light Mode only (`#faf9f5` ivory, `#f5f4ed` oat, `#e8e6dc` strong oat, `#141413` ink) with an interactive 12-Project Archive Matrix in the Hero (functional artifact, not passive decoration), stronger editorial type scale (`clamp()`), restrained hairline hover states, and editorial syntax highlighting with `[SHOWCASE DEMO]` callouts in the Code Viewer.
3. **Motion with Purpose:** Pure CSS transitions + minimal `IntersectionObserver` scroll-reveal (zero animation libraries), fixing spatial consistency on `MobileDrawer` (left slide), adding a `1px` Overview reading progress hairline, and subtle cross-fade/morph polish.
4. **Effortless Multi-Device Responsiveness (Desktop / Tablet / Mobile):** First-class usability on phones (`390px`), tablets (`768px`), compact laptops (`1024px–1279px`), and wide desktops (`1440px+`) — zero horizontal overflow, proper touch targets, adaptive toolbars, and safe-area support.

## 5. Non-goals

- **No Dark Mode / No theme toggle** (Light Mode Only; `#141413` appears solely as the closing editorial footer band, primary controls, and editorial toasts per `DESIGN-anthropic.md`).
- No backend database, server runtime, authentication, or secrets (100% static bundle).
- No third-party animation or heavy syntax-highlighting libraries.
- No Anthropic or Claude branding, logos, or copy.

## 6. Features

### F1 Responsive Editorial Workspace Shell & Clean Sidebar (Layout A)
- Collapsible `260px` left sidebar on oat surface (`#f5f4ed`) separated by a `1px` hairline (`#dedcd1`); left-sliding `MobileDrawer` below `1024px`.
- Clean single search bar (`Ctrl+K` hint on desktop, `"ค้นหา"` on touch/narrow viewports) + Overview link + 4 categorized sections with crisp 1-line repository names.
- Mobile top bar with comfortable touch targets and `env(safe-area-inset-bottom)` awareness.

### F2 Asymmetric Editorial Overview (`#/overview`)
- `1px` top scroll-progress hairline tracking vertical reading position.
- Split asymmetric Hero: `clamp(1.85rem, 3.8vw, 3rem)` bold sans lead flowing into editorial copy paired with an **Interactive 12-Project Archive Matrix** (each block represents a real repo, highlights name/category on hover, and navigates on click; compact on mobile).
- Uppercase mono count bar with `CountUp` numbers (`12 REPOSITORIES · 11 RUNNABLE · 1 EMPTY · 57 COMMITS`) and GitHub profile link.
- Broadsheet Release Rows (`RepoRow`) with scroll-reveal per category (`IntersectionObserver`) and restrained editorial hover (hairline + index darkening + spring arrow shift).
- Closing dark editorial footer band (`#141413` surface, `#faf9f5` / `#87867f` text) completing the *Light → Light → Dark* rhythm of `DESIGN-anthropic.md`.

### F3 Command Palette (`Ctrl+K`) & Sequential Browsing (`[` / `]`)
- Instant fuzzy search across all 12 repos + Overview with keyboard navigation (`↑`/`↓`/`Enter`/`Shift+Enter`/`Esc`) and mobile-adapted layout (`pt-4`, hidden desktop shortcut bar `< sm`).
- Prev / Next buttons in the preview toolbar (`[` and `]` shortcuts on desktop).

### F4 Live Interactive Preview Stage (`<iframe>`)
- Responsive `PreviewToolbar`:
  - Desktop (`>= 1024px`): clean 3-zone toolbar with repo ID, `DEMO` badge, `EntrySelector`, sliding `Preview/Code` switcher, sliding `ViewportToggle` (Desktop / Tablet `768px` / Mobile `390px`), Prev/Next, Info accordion toggle, Reload, Open in New Tab, and Fullscreen (when `document.fullscreenEnabled`).
  - Tablet & Mobile (`< 1024px`): hides redundant `ViewportToggle`, adapts touch targets (`size-9`), truncates long IDs/entry labels, and avoids multi-row clutter.
- Smooth viewport morphing (desktop) + `2px` ink top loading progress line + gentle iframe fade-in.
- Smooth CSS grid accordion `ProjectInfoBar` (`max-h-[42dvh] overflow-y-auto` on narrow screens).
- Editorial Empty State card for `knplive`.

### F5 Static Read-Only Code Viewer with Editorial Highlighting + Toast
- Fetches files directly from static assets (`${BASE_URL}repos/<id>/<path>`) — works identically locally and on GitHub Pages.
- Lightweight editorial syntax highlighting in warm monochrome/charcoal tones (`DESIGN-anthropic.md` compliant) with subtle oat highlight on `[SHOWCASE DEMO]` lines and a quick jump button to patched sections.
- Copy button with tactile `Copy → Check` icon morph and bottom-right editorial ink toast (`#141413`).

## 7. Non-functional requirements

| Area | Requirement |
|---|---|
| Deployment | 100% static build (`dist/`) deployable to GitHub Pages (sub-path safe via relative `BASE_URL` + `HashRouter` + `.nojekyll`) |
| Demo Safety | Zero `window.prompt()`, zero live `getUserMedia` calls, and zero active `script.google.com` fetches across all patched demos; every patch marked with `// [SHOWCASE DEMO]` |
| Responsiveness | Zero horizontal overflow and clean interaction across `390px` (Mobile), `768px` (Tablet), `1024px` (Compact Desktop), and `1440px` (Wide Desktop) |
| Performance | Zero animation/syntax libraries; GPU-only (`transform`/`opacity`) 60fps transitions; self-hosted `@fontsource` fonts |
| Accessibility | WCAG 2.2 AA contrast in Light Mode, keyboard operability, visible `2px` focus rings, `prefers-reduced-motion` honored, zero serious/critical `axe-core` violations |

## 8. Acceptance criteria (v3.0)

1. Root repository (`D:\Test\spk2519-debug\`) has `package.json`, `src/`, `repos/`, and `.github/workflows/deploy-pages.yml` cleanly structured with zero nested `repos/*/.git` folders, no `start-showcase.bat`, and no `server/` directory.
2. `npm run build` outputs a complete static `dist/` (including `dist/repos/*` and `dist/.nojekyll`) where both Preview iframes and Code Viewer work with zero backend APIs.
3. Interactive 12-Project Archive Matrix, refined editorial `RepoRow` hover, lightweight editorial syntax highlighting (`[SHOWCASE DEMO]` highlight + jump), left-sliding `MobileDrawer`, `1px` Overview scroll progress hairline, and section scroll-reveal all work cleanly and respect `prefers-reduced-motion`.
4. Live browser audit across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`) confirms zero horizontal overflow, clean responsive toolbars/touch targets, working demos (`pratan`, `facechk68`, etc.), and zero console errors.
5. `npm run catalog`, `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, and `npm run build` all pass with exit code `0`.
