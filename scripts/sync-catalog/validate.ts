import type { CatalogFile } from '../../src/catalog/types.ts';
import type { OverridesFile } from './merge.ts';
import type { RepoHistoryMap } from './scan.ts';

const VALID_ID = /^[a-z0-9-]+$/;

const REQUIRED_DEMO_PATCHED = [
  'scan',
  'scan68',
  'scanchkv4',
  'spkchk-v4',
  'spkchk-v55',
  'spkchk-v5',
  'facechk68',
  'pratan',
  'spk-50th-table-booking',
  'knp',
];

const REQUIRED_SIMULATED_CAMERA = [
  'scan',
  'scan68',
  'scanchkv4',
  'spkchk-v4',
  'spkchk-v55',
  'spkchk-v5',
  'facechk68',
];

export function validateCatalog(
  catalog: CatalogFile,
  scannedIds: string[],
  overrides: OverridesFile,
  history: RepoHistoryMap,
): void {
  const errors: string[] = [];

  for (const ovId of Object.keys(overrides.repos)) {
    if (!scannedIds.includes(ovId)) {
      errors.push(`Override "${ovId}" has no matching folder in repos/`);
    }
  }

  for (const histId of Object.keys(history)) {
    if (!scannedIds.includes(histId)) {
      errors.push(`History entry "${histId}" has no matching folder in repos/`);
    }
  }

  const seenIds = new Set<string>();
  const validCategories = new Set(catalog.categories.map((c) => c.id));

  for (const repo of catalog.repos) {
    if (!VALID_ID.test(repo.id)) {
      errors.push(`Invalid repo id "${repo.id}"`);
    }
    if (seenIds.has(repo.id)) {
      errors.push(`Duplicate repo id "${repo.id}"`);
    }
    seenIds.add(repo.id);

    if (!validCategories.has(repo.category)) {
      errors.push(`Invalid category "${repo.category}" on "${repo.id}"`);
    }

    const fileSet = new Set(repo.files.map((f) => f.path));

    for (const file of repo.files) {
      if (!file.serveUrl.startsWith('repos/') || file.serveUrl.startsWith('/')) {
        errors.push(
          `File serveUrl "${file.serveUrl}" in "${repo.id}" must be relative "repos/..."`,
        );
      }
    }

    if (repo.isEmpty) {
      if (repo.commitCount !== 0 || repo.entries.length !== 0 || repo.files.length !== 0) {
        errors.push(`Empty repo "${repo.id}" must have 0 commits, 0 files, and 0 entries`);
      }
    } else {
      if (repo.entries.length === 0) {
        errors.push(`Non-empty repo "${repo.id}" must define at least one entry`);
      }
      for (const entry of repo.entries) {
        if (!fileSet.has(entry.path)) {
          errors.push(`Entry "${entry.path}" in "${repo.id}" was not found on disk`);
        }
        if (!entry.serveUrl.startsWith('repos/') || entry.serveUrl.startsWith('/')) {
          errors.push(
            `Entry serveUrl "${entry.serveUrl}" in "${repo.id}" must be relative "repos/..."`,
          );
        }
      }
    }

    if (REQUIRED_DEMO_PATCHED.includes(repo.id)) {
      if (!repo.demoPatched) {
        errors.push(`Demo-adapted repo "${repo.id}" is missing [SHOWCASE DEMO] comment marker`);
      }
      if (!repo.demoNotesTh) {
        errors.push(`Demo-adapted repo "${repo.id}" must provide demoNotesTh`);
      }
    }

    if (REQUIRED_SIMULATED_CAMERA.includes(repo.id) && !repo.simulatedCamera) {
      errors.push(`Attendance repo "${repo.id}" must set simulatedCamera: true`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Catalog validation failed:\n- ${errors.join('\n- ')}`);
  }
}
