---
name: verify-showcase
description: End-to-end verification checklist for SPK2519 Showcase v3.0 before completing a phase or GitHub Pages release. Verifies demo-safety integrity across all 12 repos, static build & GitHub Pages hygiene (zero nested .git, relative BASE_URL, .nojekyll, deploy-pages workflow), Light-Mode DESIGN-anthropic.md fidelity, editorial craft, CSS motion, accessibility, and multi-viewport live browser audit (Desktop 1440px, Tablet 768px, Mobile 390px).
---

# verify-showcase

Run this checklist before reporting any v3.0 phase or GitHub Pages release as complete.

## 1. Demo-safety & GitHub Pages hygiene gate (MUST PASS FIRST)

Run `tests/demo-integrity.test.ts` and `tests/static-build.test.ts` and confirm:
- `DESIGN-anthropic.md` is 100% untouched.
- Zero nested `.git` directories exist inside `repos/*/`.
- `public/.nojekyll` and `.github/workflows/deploy-pages.yml` exist.
- Zero active `window.prompt(` or bare `prompt(` calls in any HTML entry across `repos/`.
- Zero active `navigator.mediaDevices.getUserMedia(` calls across all 7 attendance repos.
- Zero active live `script.google.com/macros/s/` network calls across `knp`, `spk-50th-table-booking`, `scan`, `scan68`, and `pratan`.
- All 10 adapted repos contain clear English `[SHOWCASE DEMO]` comments explaining every patch.
- `knp/admin-gas.html` and `spk-50th-table-booking/booking.html` exist and stage cleanly into `public/repos/`.
- `knplive` remains empty (`0` user files outside `.gitkeep`).

## 2. Automated quality gates

Run at the repository root (`D:\Test\spk2519-debug`):

```bash
npm run catalog
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
```

All 6 commands MUST exit with code 0.

## 3. Multi-viewport live browser audit (`npm run preview` at `http://127.0.0.1:4173`)

Verify zero console/page errors and zero horizontal overflow (`scrollWidth <= clientWidth`) across all 3 viewports:

- [ ] **Desktop (`1440x900`) & Compact Desktop (`1024x768`):**
  - Warm ivory `#faf9f5` canvas, oat `#f5f4ed` sidebar, `1px` top Overview reading progress hairline, Interactive 12-Project Archive Matrix (hover reveals project caption, click navigates to repo), editorial `RepoRow` hover, balanced dark closing footer (`max-w-md` = `448px`).
  - `Ctrl+K` Command Palette (`max-w-lg` = `512px`) searches, navigates on `Enter`, and closes immediately.
  - Interactive demos (`facechk68`, `pratan`, `knp`, `spk-50th-table-booking/booking.html`) load from static `repos/` with zero prompts/webcam popups/errors.
  - Static Code Viewer loads files without any backend API, displays editorial syntax highlighting, highlights `[SHOWCASE DEMO]` lines, and jumps cleanly to demo patches.
- [ ] **Tablet (`768x1024`):**
  - Left-sliding `MobileDrawer` opens/closes cleanly, `ViewportToggle` is hidden, `PreviewToolbar` stays neat, and zero horizontal overflow occurs.
- [ ] **Mobile (`390x844`):**
  - Overview top bar shows `"ค้นหา"` (not `"CTRL K"`), Hero Matrix is compact, `MobileDrawer` slides smoothly from left, `PreviewToolbar` has comfortable `size-9` touch targets without 3–4 row bloat, `CommandPalette` sits near top (`pt-4`) without keyboard hint clutter, `ProjectInfoBar` scrolls smoothly within `max-h-[42dvh]`, and `CodeBlock` gutter is compact.
- [ ] **Accessibility:** Zero serious/critical `axe-core` violations and full keyboard operability.
