---
name: sync-catalog
description: Update, scan, validate, and statically stage the repository catalog for SPK2519 Showcase v3.0 (catalog/catalog.overrides.json, catalog/repo-history.json, and scripts/sync-catalog/) across all 12 repositories in repos/ into public/repos/. Use when updating demo files, Thai metadata/demoNotesTh, or fixing catalog schema validation errors.
---

# sync-catalog

Metadata and static demo assets in SPK2519 Showcase come from scanning `repos/` (ignoring `.gitkeep`), reading preserved upstream Git commit metadata from `catalog/repo-history.json`, merging `catalog/catalog.overrides.json`, emitting `src/catalog/generated/catalog.json` with relative `serveUrl` (`repos/<id>/<path>`), and staging static copies into `public/repos/<id>/` for Vite & GitHub Pages.

## Workflow

1. **Edit only curated sources:** Update Thai titles, 1-sentence summaries, categories, tech stacks, entry labels, `simulatedCamera`, or `demoNotesTh` in `catalog/catalog.overrides.json` (and historical commit metadata only in `catalog/repo-history.json`). Never hand-edit `src/catalog/generated/catalog.json` or `public/repos/`.
2. **Run the catalog & staging pipeline:**
   ```bash
   npm run catalog
   ```
3. **Inspect `src/catalog/generated/report.txt` and verify:**
   - Total repos matches directory count in `repos/` (baseline: 12) and `totalCommits === 57`.
   - `knplive` remains empty (`isEmpty: true`, `commitCount: 0`, `entries: []`, `files: []`; `.gitkeep` ignored).
   - Clean non-colliding entries are indexed: `spk-50th-table-booking/booking.html` and `knp/admin-gas.html`.
   - Every `serveUrl` is relative (`repos/<id>/...`, zero leading `/`) and staged into `public/repos/<id>/`.
   - All 10 demo-adapted repos are detected with `demoPatched: true` (via `[SHOWCASE DEMO]` comments) and carry non-empty `demoNotesTh`.
   - All 7 attendance repos have `simulatedCamera: true`.
   - Thai filenames in `facechk68` (`ปลัดอ๋อง.png`, `โลโก้ส้มป่อยคัพ.png`) are properly UTF-8 decoded and staged.
4. **Run tests:**
   ```bash
   npm run test -- tests/catalog.test.ts tests/demo-integrity.test.ts tests/static-build.test.ts
   ```
5. **Keep docs in sync:** If a schema field changes (after asking the user), update `CATALOG-SCHEMA.md` in the same change.
