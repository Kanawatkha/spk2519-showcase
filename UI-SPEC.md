# UI-SPEC (v3.0)

Light-Mode-only editorial layout, anti-AI-slop design engineering craft, purposeful pure-CSS motion choreography, and true Desktop / Tablet / Mobile responsiveness for **SPK2519 Showcase**. All visual tokens come strictly from `DESIGN-anthropic.md`, which is used as-is and never edited.

## 1. Visual Philosophy (Light Mode Only — Editorial Craft)

- **Warm Ivory Paper, One Mode Only:** Page canvas is `#faf9f5` (`canvas`), Sidebar is soft oat `#f5f4ed` (`surface-card`), active controls and segmented thumbs are strong oat `#e8e6dc` (`surface-strong`), primary ink is `#141413` (`ink`), secondary copy is `#5e5d59` (`ink-muted`), quiet mono metadata is `#87867f` (`ink-subtle`), and borders are `1px` hairlines `#dedcd1` (`hairline`).
- **Light → Light → Dark Rhythm:** Light ivory canvas and oat surfaces carry the entire workspace; near-black `#141413` (`surface-dark`) appears intentionally as the **Overview closing footer band**, primary action buttons, and editorial toasts — exactly as prescribed by `DESIGN-anthropic.md`.
- **Zero drop shadows, zero chromatic brand hues, zero SaaS card clutter:** Depth comes solely from tone steps (ivory → oat → strong oat → ink), `1px` hairlines, and generous vertical negative space.
- **Functional artifacts over passive decoration:** The Hero's 12-block SVG artwork acts as an interactive Archive Matrix tied to real repository data rather than generic AI-generated filler geometry.
- **Original branding:** **SPK2519 Showcase** geometric monogram only. Never use Anthropic or Claude marks or copy.

## 2. Fonts & Thai Typography

Self-hosted via `@fontsource` (SIL OFL):
- **Sans (`--font-sans`):** `"Inter Variable", "IBM Plex Sans Thai", system-ui, sans-serif`
- **Serif (`--font-serif`):** `"Source Serif 4", "IBM Plex Sans Thai", Georgia, serif`
- **Mono (`--font-mono`):** `"JetBrains Mono", "IBM Plex Sans Thai", ui-monospace, monospace`

Rules:
- Hero headline uses fluid editorial scale (`clamp(1.85rem, 3.8vw, 3rem)`), `line-height >= 1.28`, `text-wrap: balance`, `letter-spacing: -0.02em` on Latin / `0` on Thai syllables.
- Thai body prose: `line-height >= 1.65`, comfortable line length (`max-w-2xl`).
- Uppercase mono (`label-mono`, `mono-xs`): Latin labels, counters, and shortcuts (`CTRL K`, `12 REPOSITORIES`, `01`) only — never Thai.
- Numeric stats, line numbers, and dates: `font-variant-numeric: tabular-nums`.

## 3. Custom Thin Scrollbar & Safe Area

- Native scrollbars styled to blend into ivory/oat paper: `6px` width/height, transparent track, `#dedcd1` thumb (hover `#c2c0b6`), `9999px` pill radius.
- Root shell uses `h-[100dvh]` and honors `pb-[env(safe-area-inset-bottom)]` on mobile browsers.

## 4. Responsive Workspace Shell (Desktop / Tablet / Mobile)

| Breakpoint | Layout & Behavior |
|---|---|
| **Wide Desktop (`>= 1280px`)** | Fixed `260px` collapsible oat Sidebar + fluid Main Stage; single-row 3-zone `PreviewToolbar` with `ViewportToggle` labels visible on `xl:` and `size-7` icon controls |
| **Compact Desktop (`1024px–1279px`)** | Fixed `260px` collapsible oat Sidebar + fluid Main Stage; `ViewportToggle` icons only; `truncate max-w` on repo ID & `EntrySelector` so `PreviewToolbar` stays compact |
| **Tablet (`768px–1023px`)** | Sidebar collapses into swipe-left `MobileDrawer` (with explicit `✕` close button & `44px` rows); Overview Hero renders 2 columns (`md:grid-cols-12`); Repo Workspace renders a guaranteed single-row `52px` balanced top bar (`Drawer + ID + Entry` · `Preview/Code` · `< > i ⋯`) with `RepoActionSheet` for secondary actions |
| **Mobile (`< 768px`, tested at `390x844`)** | Left-sliding swipeable `MobileDrawer` (`✕` button, `44px` item targets); Overview top bar shows `[☰] [Logo] SPK2519` + `[ค้นหา]`; full-width 4×3 Archive Matrix; Repo Workspace splits into a slim `48px` single-row Top App Bar (`[☰] · repo-id 01/12 · [⋯]`), optional 1-tap `SubpagePillStrip`, thumb-zone **Bottom Action Dock** (`< · [Preview | Code] · >` + `safe-area-inset-bottom`), and swipe-down **Bottom Action Sheet** (`RepoActionSheet`); `CodeViewer` uses 1-row file selector + 1-row metadata/actions + `sticky left-0` line numbers; `ToastHost` centers above Bottom Dock |

## 5. Overview Page (`#/overview`)

1. **Reading Scroll Progress Hairline (`ScrollProgressBar`):** Fixed/sticky `1px` `#141413` progress line across the top of the Overview scroll container tracking scroll depth.
2. **Asymmetric Editorial Hero (12-column grid on desktop):**
   - Left (8 cols): Mono eyebrow (`SPK2519-DEBUG · อำเภอราษีไศล จังหวัดศรีสะเกษ`), fluid `clamp()` headline opening in bold sans (`โรงเรียนส้มป่อยพิทยาคม`) flowing into clean light-weight editorial text, and web-ready Thai lead copy (no "Localhost-only" wording).
   - Right (4 cols): **Interactive 12-Project Archive Matrix (`EditorialIllustration`)** — 12 crisp thin-line geometric blocks mapping 1:1 to `catalog.repos` (dashed for empty `knplive`, solid ink highlight for flagship, oat/ivory tones for attendance/events). Hovering/focusing lifts a block `-2px` (spring) and updates a quiet mono+Thai caption underneath; clicking opens that repository directly. Compact on mobile.
3. **Count Bar (`OverviewStats`):**
   - Uppercase mono with `CountUp` numbers (`12 REPOSITORIES · 11 RUNNABLE · 1 EMPTY · 57 COMMITS`) and right-aligned `github.com/spk2519-debug ↗` link with animated hairline underline.
4. **Broadsheet Release Rows (`CategoryTable` + `RepoRow`):**
   - Each category section reveals smoothly via `IntersectionObserver` (`useInViewReveal`) as the user scrolls, with generous editorial vertical spacing.
   - **Editorial Hover (Anti-AI-Slop):** Instead of a rounded SaaS pill box on hover, hovering a `RepoRow` deepens the top hairline (`hairline` → `hairline-strong`), darkens the `01–12` index to `ink`, and shifts the trailing arrow `→` `+4px` with spring easing.
5. **Dark Closing Footer Band (`OverviewFooter`, `#141413`):**
   - Full-width balanced two-column band (`max-w-[1040px]`, left `max-w-md` = `448px`) displaying school credit, author attribution, and GitHub Pages showcase note.

## 6. Repo Workspace (`#/repo/:id`)

- **Adaptive `PreviewToolbar` (`#faf9f5` canvas, `1px` hairline bottom):**
  - Left: Sidebar open button (when collapsed or `< 1024px`), truncated repo ID, subtle `DEMO` badge, and compact `EntrySelector` (`max-w-[150px] sm:max-w-[200px]`).
  - Center: `SegmentedControl` (sliding `#e8e6dc` thumb) toggling `แสดงผลเว็บ` / `โค้ดต้นฉบับ`.
  - Right: `ViewportToggle` (`lg+` only), Prev/Next (`[` / `]`), Info accordion toggle, Reload (360° icon spin), Open in New Tab, and Fullscreen (guarded by `document.fullscreenEnabled`).
- **Smooth Accordion `ProjectInfoBar`:**
  - Expands via `grid-template-rows: 0fr -> 1fr` (`240ms` expo-out), capped at `max-h-[42dvh] overflow-y-auto md:max-h-none` on narrow screens.
- **Smooth `PreviewFrame`:**
  - `2px` ink (`#141413`) indeterminate loading progress bar along the top edge; gentle iframe fade-in (`220ms`); smooth viewport width morph on desktop (`280ms` expo-out).
- **Editorial `CodeViewer` & `CodeBlock`:**
  - Static source fetching (`${BASE_URL}repos/<id>/<path>`).
  - Lightweight Editorial Syntax Highlighting (warm monochrome ink/charcoal/muted/subtle tones, zero neon colors).
  - Lines containing `[SHOWCASE DEMO]` receive a subtle `#f5f4ed` oat tint and a `2px` left ink accent bar, paired with a quick **"จุดปรับ Demo (N)"** jump button in the file header that scrolls directly to the next patch annotation.
  - Copy button smoothly morphs `Copy → Check` (`160ms`) and fires the bottom-right `#141413` `ToastHost`.

## 7. Pure CSS Motion System (`src/styles/motion.css`)

| Token / Pattern | Curve & Duration | Properties Animated |
|---|---|---|
| `--ease-expo-out` | `cubic-bezier(0.16, 1, 0.3, 1)` (`200ms–320ms`) | Sidebar collapse, MobileDrawer left-slide (`translateX`), Info accordion, Viewport morph, Command Palette, Toast |
| `--ease-spring` | CSS `linear(...)` physical spring (`300ms`) | Segmented thumb slide, Matrix block lift (`-2px`), `RepoRow` arrow shift (`+4px`), button tactile press (`scale(0.98)`) |
| Scroll-Reveal | `IntersectionObserver` + `360ms` expo-out | `CategoryTable` sections fade up `10px` when entering viewport |
| View Cross-Fade | `160ms` expo-out | Switching `Preview ↔ Code`, stepping repos, `Copy → Check` icon morph |
| Hairline Progress | `transform: scaleX(progress)` (`60ms` linear) | `1px` Overview reading progress bar |
| SVG Stroke Draw-in | `stroke-dashoffset` (`700ms` expo-out) | `EditorialIllustration` initial grid & block strokes |
| Reload Spin | `rotate(0deg -> 360deg)` (`380ms` expo-out) | Reload icon button on click |

All keyframes and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

## 8. Accessibility

- Visible `2px` `#141413` focus outline with `2px` offset (`#faf9f5` inside the dark Overview footer band).
- Full keyboard support for Interactive Archive Matrix, Sidebar, MobileDrawer (`Esc` + focus trap), Command Palette (`Ctrl+K`, `↑`/`↓`, `Enter`, `Shift+Enter`, `Esc`), Prev/Next (`[`/`]`), SegmentedControl, and Code Viewer.
- Every icon-only button has a Thai `aria-label`; toggles expose `aria-pressed`; disclosures expose `aria-expanded`; touch targets >= `36px` (`size-9`) below `lg`.
