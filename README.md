# SPK2519 Showcase

A 100% static-first, Light-Mode editorial web portal — ready for **GitHub Pages** and responsive across **Desktop, Tablet, and Mobile** — that catalogs, previews, and lets you interactively test all **12 public repositories** from [`github.com/spk2519-debug`](https://github.com/spk2519-debug) (Sompoy Pittayakhom School / โรงเรียนส้มป่อยพิทยาคม, Sisaket, Thailand).

Status: v3.0.0 complete — 100% static-first, GitHub Pages ready, editorial craft & pure-CSS motion upgraded, and verified across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`).

## Repository structure (v3.0)

```text
D:\Test\spk2519-debug\
├─ .github/workflows/deploy-pages.yml   Automated CI + GitHub Pages deployment
├─ repos/                               12 spk2519-debug repositories (adapted for safe interactive demos with English comments)
├─ catalog/                             Curated Thai overrides + preserved commit history metadata
├─ scripts/sync-catalog/                Catalog generator & static asset stager (-> public/repos/)
├─ src/                                 React 19 + TypeScript + Tailwind v4 editorial workspace
├─ public/                              .nojekyll, favicon.svg (plus git-ignored staged repos/)
└─ tests/                               Demo-safety, catalog, static-build, tokens, UI & a11y tests
```

## Included repositories (12)

| Category | Repositories | Interactive Demo Adaptation |
|---|---|---|
| 50th Anniversary Events (งานครบรอบ 50 ปี) | `spk-photo-share`, `spk-50th-table-booking` | Live Google Photos links verified; banquet table booking mocked locally (`booking.html`) |
| Educational Media & Online Requests (KNP / ครูณัฐพล) | `knp`, `knplive` *(empty)* | Mock visitor stats, queue, request form & 1-click demo admin (`admin.html`, `admin-gas.html`) |
| Smart Face-Recognition Attendance (ระบบเช็คชื่อด้วยใบหน้า) | `facechk68`, `spkchk-v5`, `spkchk-v55`, `spkchk-v4`, `scanchkv4`, `scan68`, `scan` | Blocking GAS `prompt()`/modal removed; real webcam replaced by Simulated Face Scanner canvas + sample student data & working Excel export |
| Student Activities (กิจกรรมนักเรียน) | `pratan` | Mock `google.script.run` engine with sample candidates, live voting chart & admin CRUD |

## Highlights (v3.0)

- **Static-First & GitHub Pages Ready:** Runs with zero backend server via Vite (`base: './'`) + `HashRouter` + automated GitHub Actions deployment.
- **Anti-AI-Slop Editorial Light Mode (`DESIGN-anthropic.md`):** Ivory `#faf9f5` canvas, oat `#f5f4ed`/`#e8e6dc` surfaces, ink `#141413` typography and Overview footer band, `1px` hairlines, zero drop shadows, Interactive 12-Project Archive Matrix in the Hero, and editorial monochrome syntax highlighting with `[SHOWCASE DEMO]` jump controls in the Code Viewer.
- **Purposeful Pure-CSS Motion & Responsive UX:** Left-sliding Mobile Drawer, `1px` Overview reading scroll progress hairline, scroll-reveal sections, `Ctrl+K` Command Palette, Prev/Next (`[`/`]`) navigation, sliding controls, accordion info bar, editorial toasts, and responsive Desktop / Tablet / Mobile ergonomics.

## Commands

```bash
npm ci                 # install dependencies from lockfile (Node 24, see .nvmrc)
npm run catalog        # scan repos/ -> src/catalog/generated/catalog.json & public/repos/
npm run dev            # catalog + Vite dev server (http://127.0.0.1:5173)
npm run typecheck      # TypeScript strict check
npm run lint           # ESLint (including layer import rules)
npm run format:check   # Prettier check
npm run test           # Vitest (demo-safety, catalog, static-build, tokens, UI, a11y)
npm run build          # production static build into dist/
npm run preview        # preview static dist/ locally (http://127.0.0.1:4173)
```

## Documents

`PRD.md` (goals & v3.0 scope), `PLAN.md` (phases 0–13 & decisions), `ARCHITECTURE.md` (static-first layers & motion), `CATALOG-SCHEMA.md` (repo metadata & history schema), `UI-SPEC.md` (editorial craft, motion & multi-device responsive rules), `DESIGN-anthropic.md` (untouched design standard), `TESTING.md` (verification & multi-viewport audit), `RUNTIME.md` (GitHub Pages & Vite static runtime), `AGENTS.md` (agent rules).
