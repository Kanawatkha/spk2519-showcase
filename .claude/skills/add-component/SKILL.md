---
name: add-component
description: Create or modify a React component, motion primitive, hook, page, or feature in SPK2519 Showcase (v3.0) following ARCHITECTURE.md import boundaries, DESIGN-anthropic.md Light-Mode tokens, UI-SPEC.md editorial craft, pure-CSS motion, multi-device responsiveness, static BASE_URL asset resolution, accessibility, and testing standards. Use whenever editing files under src/.
---

# add-component

Follow `ARCHITECTURE.md` for folder structure and import boundaries, `UI-SPEC.md` for Light-Mode editorial craft, motion, and responsive rules, `DESIGN-anthropic.md` for tokens, and `AGENTS.md` for code style.

## Checklist

1. **Place the file in the right layer:**
   - Generic UI primitive: `src/components/ui/`, `src/components/motion/`, or `src/components/layout/`.
   - Domain feature: `src/features/<sidebar | command-palette | overview | preview | info | code-viewer>/`.
   - Route page: `src/pages/<Name>Page.tsx`.
   - Hook: `src/hooks/useX.ts`. Pure helper: `src/lib/camelCase.ts`.
2. **Enforce import direction:** `pages -> features -> components -> hooks/lib/catalog(types)/config`. A feature MUST NOT import another feature. Always use the `@/` alias.
3. **Strict TypeScript:** No `any`; explicit prop `type`; one component per file with named export matching filename.
4. **Light Mode Only — Strict `DESIGN-anthropic.md` tokens:**
   - Canvas `#faf9f5`, Oat `#f5f4ed`, Strong Oat `#e8e6dc`, Ink `#141413`, Hairline `#dedcd1`.
   - Zero dark-mode toggle or `[data-theme='dark']` logic. Near-black `#141413` is used only for the Overview closing footer band, primary buttons, and editorial toasts.
   - Zero inline hex colors, zero drop shadows, zero chromatic brand hues, zero SaaS card-ception.
   - Never apply Anthropic or Claude branding, logos, or copy.
5. **Static GitHub Pages URL safety:**
   - Always resolve repository/static URLs through `resolveAssetUrl()` (`import.meta.env.BASE_URL` + relative `repos/<id>/<path>`). Never hard-code leading `/repos/` or `/api/`.
6. **Responsive Desktop / Tablet / Mobile ergonomics:**
   - Test mentally and visually at `390px`, `768px`, `1024px`, and `1440px` — zero horizontal overflow.
   - Touch targets >= `36px` (`size-9`) below `lg`; `size-7` on desktop `lg+`.
   - Hide desktop-only controls (`ViewportToggle`, keyboard shortcut hints like `CTRL K` / `↑↓`) on narrow viewports where they add clutter; guard Fullscreen with `document.fullscreenEnabled`.
7. **Pure-CSS Motion & Spatial Consistency:**
   - Use `--ease-expo-out` and `--ease-spring` (`linear()`) from `src/styles/motion.css`; match motion axis to placement (e.g. left drawer slides on X-axis).
   - Never install JS animation or heavy syntax-highlighting libraries.
   - Every animated element MUST settle cleanly under `@media (prefers-reduced-motion: reduce)`.
8. **Accessibility:**
   - Semantic elements (`nav`, `aside`, `main`, `footer`, `button`, `a`, `dialog`).
   - Icon-only buttons carry Thai `aria-label`; toggles expose `aria-pressed`; disclosures expose `aria-expanded`.
   - Visible `2px` focus ring; `Esc` closes overlays/drawers/Command Palette and restores focus.
9. **Centralize UI text:** Put all Thai UI labels in `src/config/site.ts` (`UI_TEXT`); never hard-code repo lists inside components.
10. **Test & verify:** Add or update Vitest + `axe-core` tests, then run `npm run catalog`, `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, and `npm run build`.

## Anti-patterns

- Re-introducing Dark Mode, custom Node server APIs, or hard-coded `/repos/` absolute paths.
- Decorative-only AI-slop filler or SaaS card/badge clutter.
- Installing Framer Motion / GSAP / Prism / Highlight.js instead of pure CSS + lightweight TS helpers.
- Importing directly from `repos/` inside Vite/React source files.
