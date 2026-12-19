# RUNTIME (v3.0)

How **SPK2519 Showcase** builds, previews locally, and deploys as a 100% static site to **GitHub Pages**.

## 1. Static-first architecture (No custom Node server)

As of v3.0, the custom Node HTTP server (`server/`) and Windows-only `start-showcase.bat` launcher are retired. Both local development and GitHub Pages serve the exact same static asset layout:

- **Development (`npm run dev`):** Runs `npm run catalog` (generating `src/catalog/generated/catalog.json` and staging `public/repos/<id>/*`), then starts Vite dev server on `http://127.0.0.1:5173`.
- **Production static build (`npm run build`):** Runs `npm run catalog`, `npm run typecheck`, and `vite build` (`base: './'`), emitting a self-contained static site into `dist/`:
  - `dist/index.html` + `dist/assets/*` (React app, Tailwind CSS, self-hosted `@fontsource` fonts)
  - `dist/.nojekyll` (prevents GitHub Pages Jekyll from ignoring files)
  - `dist/repos/<id>/*` (all 12 demo-adapted repositories for `<iframe>` previews and direct static Code Viewer fetches)
- **Local production preview (`npm run preview`):** Runs `vite preview --host 127.0.0.1 --port 4173` directly against `dist/`.

## 2. Sub-path & routing safety on GitHub Pages

- **Client routing:** `HashRouter` (`#/overview`, `#/repo/<id>?view=code&file=...`) works natively on GitHub Pages without server rewrite rules or 404 refresh issues.
- **Asset paths:** `vite.config.ts` uses `base: './'` (or `process.env.VITE_BASE_PATH ?? './'`) and `catalog.json` stores relative paths (`repos/<id>/<path>` without a leading slash). `resolveAssetUrl()` combines `import.meta.env.BASE_URL` with encoded path segments so links, `<iframe>` sources, images (including Thai filenames in `facechk68`), and Code Viewer `fetch()` calls work identically at:
  - `http://127.0.0.1:5173/`
  - `http://127.0.0.1:4173/`
  - `https://<username>.github.io/<repo-name>/`
  - Custom domains (`https://showcase.example.com/`)

## 3. GitHub Pages CI/CD (`.github/workflows/deploy-pages.yml`)

Triggered on push to `main` (and `workflow_dispatch`):
1. Checks out the repository with Node.js 24 (`npm ci`).
2. Runs all quality gates: `npm run catalog`, `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run build`.
3. Uploads `dist/` via `actions/upload-pages-artifact` and publishes to GitHub Pages via `actions/deploy-pages`.

To activate after pushing to your GitHub repository: open **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 4. `<iframe>` permissions & Demo Mode

- All 7 attendance repositories (`facechk68`, `spkchk-v5`, `spkchk-v55`, `spkchk-v4`, `scanchkv4`, `scan68`, `scan`) use a **Simulated Camera Canvas** instead of requesting real webcam access (`getUserMedia`), so visitors on desktop or mobile browsers never hit webcam permission popups.
- Fullscreen button checks `document.fullscreenEnabled` before rendering (avoiding broken controls on iOS Safari).
- No demo repo makes network requests to real school Google Apps Script endpoints.

## 5. External CDN notes

- The Showcase shell itself (including `@fontsource` fonts) is 100% self-hosted.
- Some embedded school HTML apps reference public CDN libraries (`cdn.tailwindcss.com`, `Chart.js`, `SweetAlert2`, `SheetJS`, Google Fonts) from their original markup, which load cleanly over HTTPS on GitHub Pages.
