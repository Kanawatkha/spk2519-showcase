# SPK2519 Showcase

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-141413?style=for-the-badge&logo=githubpages&logoColor=faf9f5)](https://kanawatkha.github.io/spk2519-showcase/)
[![Deploy GitHub Pages](https://github.com/Kanawatkha/spk2519-showcase/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Kanawatkha/spk2519-showcase/actions/workflows/deploy-pages.yml)
![Version](https://img.shields.io/badge/version-3.2.0-e8e6dc?labelColor=141413)

> **Open Live Showcase:** **[https://kanawatkha.github.io/spk2519-showcase/](https://kanawatkha.github.io/spk2519-showcase/)**  
> Interactive Light-Mode editorial web archive for all **12 public repositories** from [`github.com/spk2519-debug`](https://github.com/spk2519-debug) — Sompoy Pittayakhom School (โรงเรียนส้มป่อยพิทยาคม, อำเภอราษีไศล จังหวัดศรีสะเกษ), authored by Teacher Nattaphol Buaphan (ครูณัฐพล บัวพันธ์).

---

## Highlights (v3.2.0)

- **100% Static-First & GitHub Pages Ready:** Zero backend server — runs via Vite (`base: './'`) + `HashRouter` + automated GitHub Actions Pages CI/CD.
- **Editorial Light-Mode Design (`DESIGN-anthropic.md`):** Warm ivory `#faf9f5` canvas, oat `#f5f4ed` / `#e8e6dc` surfaces, ink `#141413` typography and dark closing footer, `1px` hairlines, zero drop shadows, **Interactive 12-Project Archive Matrix** in the Hero, and monochrome syntax highlighting with **`[SHOWCASE DEMO]` jump controls** in the Code Viewer.
- **Native-Feel Mobile & Tablet Ergonomics:** Single-row `48px` mobile Top App Bar, thumb-zone Bottom Action Dock (`<` / `Preview | Code` / `>`), real 60fps draggable BottomSheet (drag up to expand, drag down/flick to dismiss with smooth exit transitions), swipe-left Drawer (`44px` touch targets), mobile hardware/gesture Back-button overlay priority, 1-tap auto-centering sub-page pills, sticky code line numbers, and balanced single-row Tablet headers (`768×1024`).
- **Safe Interactive Demos:** Every runnable repository works directly in the browser with zero `window.prompt()`, zero real webcam popups (Simulated Face Scanner canvas), and zero live Google Apps Script submissions — every patch is documented with English `// [SHOWCASE DEMO]` comments.

---

## Included Repositories (12)

| Category | Repositories | Interactive Demo Adaptation |
|---|---|---|
| **50th Anniversary Events**<br/>งานครบรอบ 50 ปีโรงเรียน | `spk-photo-share`, `spk-50th-table-booking` | Verified Google Photos album portal; interactive banquet table booking (`booking.html`) with Mock `google.script.run` |
| **KNP Educational Media**<br/>สื่อออนไลน์ KNP LIVE | `knp`, `knplive` *(empty)* | Mock visitor stats, live service queue, interactive request form & 1-click Demo Admin (`admin.html`, `admin-gas.html`) |
| **Face Attendance Systems**<br/>ระบบเช็คชื่อด้วยใบหน้า | `facechk68`, `spkchk-v5`, `spkchk-v55`, `spkchk-v4`, `scanchkv4`, `scan68`, `scan` | Blocking GAS `prompt()` / setup modals removed; real webcam replaced by Simulated Face Scanner canvas + seeded student data, Chart.js dashboards & SheetJS `.xlsx` export |
| **Student Council**<br/>กิจกรรมสภานักเรียน | `pratan` | Mock `google.script.run` engine with 4 sample candidates, live Chart.js voting dashboard, interactive voting & admin CRUD |

---

## Repository Structure

```text
spk2519-showcase/
├─ .github/workflows/deploy-pages.yml   Automated CI gates + GitHub Pages deployment
├─ repos/                               12 spk2519-debug repositories (interactive demos with English comments)
├─ catalog/                             Curated Thai overrides + preserved commit history metadata
├─ scripts/sync-catalog/                Catalog generator & static asset stager (-> public/repos/)
├─ src/                                 React 19 + TypeScript (strict) + Tailwind v4 editorial workspace
├─ public/                              .nojekyll, favicon.svg (plus git-ignored staged repos/)
└─ tests/                               45 Vitest checks (demo-safety, catalog, static-build, tokens, UI & axe-core)
```

---

## Local Development

```bash
npm ci                 # install dependencies (Node 24, see .nvmrc)
npm run dev            # sync catalog + start Vite dev server (http://127.0.0.1:5173)
npm run preview        # preview production static build (http://127.0.0.1:4173)
```

### Quality Gates

```bash
npm run catalog        # scan repos/ -> src/catalog/generated/catalog.json & public/repos/
npm run typecheck      # TypeScript strict check
npm run lint           # ESLint + architecture import boundaries
npm run format:check   # Prettier check
npm run test           # Vitest (5 test files / 45 tests + axe-core accessibility)
npm run build          # production static build into dist/
```

---

## Project Documentation

| Document | Scope |
|---|---|
| [PRD.md](./PRD.md) | Product requirements, goals, and v3.0 acceptance criteria |
| [PLAN.md](./PLAN.md) | Full delivery plan (Phases 0–13) and architecture decisions (`D1`–`D28`) |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Static-first data flow, folder structure, and layer import rules |
| [UI-SPEC.md](./UI-SPEC.md) | Editorial Light-Mode layout, pure-CSS motion, and responsive specs |
| [CATALOG-SCHEMA.md](./CATALOG-SCHEMA.md) | Repository metadata schema, validation rules, and history snapshot |
| [TESTING.md](./TESTING.md) | Automated verification gates and multi-viewport audit checklist |
| [RUNTIME.md](./RUNTIME.md) | Static build, sub-path `BASE_URL` resolution, and GitHub Pages CI/CD |
| [DESIGN-anthropic.md](./DESIGN-anthropic.md) | Untouched design token reference standard |
| [AGENTS.md](./AGENTS.md) | Engineering conventions and agent guidelines |
