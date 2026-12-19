# TESTING (v3.0)

What is verified, how, and when. Every quality gate must pass before reporting a phase complete and runs automatically inside GitHub Actions before deploying to GitHub Pages.

## 1. Test layers

| Layer | Tool | Runs | Fails build/CI |
|---|---|---|---|
| Demo-safety integrity | Vitest (`tests/demo-integrity.test.ts`) | `npm run test` | yes |
| Catalog pipeline & schema | Vitest (`tests/catalog.test.ts`) | `npm run test` | yes |
| Static build & GitHub hygiene | Vitest (`tests/static-build.test.ts`) | `npm run test` | yes |
| Light-Mode design tokens & contrast | Vitest (`tests/design-tokens.test.ts`) | `npm run test` | yes |
| UI, editorial craft, responsive & a11y | Vitest + Testing Library + `axe-core` (`tests/ui.test.tsx`) | `npm run test` | yes |
| Types, lint, format | `tsc`, ESLint, Prettier | `typecheck`, `lint`, `format:check` | yes |
| Multi-viewport live browser audit | `vite preview` + Browser screenshots (`1440`, `768`, `390`) | Phase 13 | manual gate |

## 2. Demo-safety integrity test (`tests/demo-integrity.test.ts`)

1. Verifies all 12 expected directories exist under `repos/`.
2. Asserts `DESIGN-anthropic.md` exists and has not been altered.
3. Scans every HTML entry point across all 10 demo-adapted repositories (`scan`, `scan68`, `scanchkv4`, `spkchk-v4`, `spkchk-v55`, `spkchk-v5`, `facechk68`, `pratan`, `spk-50th-table-booking`, `knp`) and asserts:
   - Contains English `[SHOWCASE DEMO]` comments documenting the patches.
   - Zero active `window.prompt(` or bare `prompt(` calls.
   - Zero active live `navigator.mediaDevices.getUserMedia(` calls.
   - Zero active live `script.google.com/macros/s/` network calls.
   - Non-colliding Windows files exist: `spk-50th-table-booking/booking.html` and `knp/admin-gas.html`.
4. Asserts `knplive` remains empty (`0` user files outside `.gitkeep`).

## 3. Catalog pipeline checks (`tests/catalog.test.ts`)

1. All 12 repositories are present (`totalRepos === 12`, `runnableRepos === 11`, `totalCommits === 57`, 4 categories).
2. `knplive` has `isEmpty: true`, `commitCount: 0`, `entries: []`, `files: []`.
3. `knp` exposes 3 clean entries (`index.html`, `admin.html`, `admin-gas.html`); `spk-50th-table-booking` exposes 2 clean entries (`index.html`, `booking.html`).
4. Every `entry.serveUrl` and `file.serveUrl` is relative (`repos/<id>/...`, zero leading `/`) so GitHub Pages sub-paths resolve cleanly.
5. All 10 demo-adapted repos have `demoPatched: true` and non-empty `demoNotesTh`; all 7 attendance repos have `simulatedCamera: true`.
6. Thai filenames in `facechk68` (`ปลัดอ๋อง.png`, `โลโก้ส้มป่อยคัพ.png`) are properly indexed.

## 4. Static build & GitHub Pages hygiene (`tests/static-build.test.ts`)

Replaces v2.0's `server.test.ts` once the custom Node server is retired:
1. Confirms zero nested `.git` directories exist inside `repos/*/` (preventing broken empty Git submodules on GitHub).
2. Confirms `catalog/repo-history.json` covers all 12 repositories with valid commit counts and dates.
3. Confirms `public/.nojekyll` exists and `public/repos/` contains staged static files matching `catalog.json` (including `spk-50th-table-booking/booking.html`, `knp/admin-gas.html`, `pratan/index.html`, and `facechk68` Thai PNGs).
4. Confirms `.github/workflows/deploy-pages.yml` exists and runs quality gates before upload/deploy.
5. Confirms `resolveAssetUrl()` handles root (`/`), relative (`./`), and GitHub Pages sub-paths (`/spk2519-showcase/`) accurately including URI-encoded Thai filenames.

## 5. Design tokens & UI tests (`tests/design-tokens.test.ts`, `tests/ui.test.tsx`)

- **Light-Mode tokens:** Every color, radius, and spacing token in `src/styles/index.css` matches `DESIGN-anthropic.md`; no dark-mode toggle or `[data-theme='dark']` block exists; WCAG 2.2 AA contrast >= 4.5:1 on ivory (`#faf9f5`), oat (`#f5f4ed`, `#e8e6dc`), and the dark closing footer band (`#141413`).
- **Editorial Craft & Overview:** Renders asymmetric hero with Interactive 12-Project Archive Matrix (clicking a block navigates to that repo; hovering updates caption), count-up stats, 12 clean Release Rows, and dark closing footer; passes `axe-core` with zero serious/critical violations.
- **Navigation, Static Code Viewer & Responsive UX:**
  - Sidebar live search filters repos.
  - `Ctrl+K` opens Command Palette; typing filters results; `Enter` navigates and closes dialog immediately; `Esc` closes and restores focus.
  - Prev / Next buttons and `[` / `]` shortcuts step sequentially across repos.
  - Static `useRepoSource` fetches text directly from `resolveAssetUrl(file.serveUrl)`, renders lightweight editorial syntax highlighting, marks `[SHOWCASE DEMO]` lines, and supports the Demo-patch jump button + Copy toast.
  - `ProjectInfoBar` accordion toggles open/closed; `knplive` renders `EmptyRepoState`.

## 6. Multi-viewport live browser verification checklist (Phase 13)

Start `npm run preview` (`http://127.0.0.1:4173`) and audit across **3 viewports** with zero console/page errors and zero horizontal overflow (`scrollWidth <= clientWidth`):

1. **Desktop (`1440x900`) & Compact Desktop (`1024x768`):**
   - Overview Light Mode: top `1px` scroll hairline, fluid Hero + Interactive 12-Project Matrix hover/click, editorial `RepoRow` hover, balanced two-column dark footer (`max-w-md` = `448px`).
   - Command Palette (`max-w-lg` = `512px`): search + `Enter` navigates and closes cleanly.
   - Repo Workspace (`pratan`, `facechk68`, `knp`): clean toolbar without awkward wrapping, interactive demos work with zero prompts/webcam popups, Code Viewer renders static source with `[SHOWCASE DEMO]` highlight & jump.
2. **Tablet (`768x1024`):**
   - Sidebar opens cleanly via left-sliding `MobileDrawer`, `ViewportToggle` is hidden, toolbar stays clean and tappable, Preview and Code Viewer both fit cleanly without horizontal scroll.
3. **Mobile (`390x844`):**
   - Overview top bar shows `"ค้นหา"` (not `"CTRL K"`), Hero Matrix is compact, left-sliding `MobileDrawer` works smoothly, `PreviewToolbar` stays compact with comfortable touch targets, `CommandPalette` sits near top without keyboard legend clutter, `CodeBlock` gutter is compact, and zero horizontal overflow occurs on Overview, Preview, or Code views.
