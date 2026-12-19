import { describe, expect, it } from 'vitest';
import { getCatalog, getRepoById } from '../src/catalog/loaders.ts';

describe('Generated v3.0 repository catalog', () => {
  const catalog = getCatalog();

  it('includes all 12 repositories with accurate totals and preserved commit history', () => {
    expect(catalog.totalRepos).toBe(12);
    expect(catalog.runnableRepos).toBe(11);
    expect(catalog.totalCommits).toBe(57);
    expect(catalog.repos).toHaveLength(12);
    expect(catalog.categories).toHaveLength(4);
  });

  it('marks knplive as empty with 0 commits, 0 files, and 0 entries', () => {
    const knplive = getRepoById('knplive');
    expect(knplive).toBeDefined();
    expect(knplive?.isEmpty).toBe(true);
    expect(knplive?.commitCount).toBe(0);
    expect(knplive?.files).toEqual([]);
    expect(knplive?.entries).toEqual([]);
  });

  it('emits relative serveUrls safe for GitHub Pages sub-paths', () => {
    const knp = getRepoById('knp');
    expect(knp?.entries.map((e) => e.serveUrl)).toEqual([
      'repos/knp/index.html',
      'repos/knp/admin.html',
      'repos/knp/admin-gas.html',
    ]);

    const booking = getRepoById('spk-50th-table-booking');
    expect(booking?.entries.map((e) => e.serveUrl)).toEqual([
      'repos/spk-50th-table-booking/index.html',
      'repos/spk-50th-table-booking/booking.html',
    ]);

    for (const repo of catalog.repos) {
      for (const file of repo.files) {
        expect(file.serveUrl.startsWith('repos/')).toBe(true);
        expect(file.serveUrl.startsWith('/')).toBe(false);
      }
      for (const entry of repo.entries) {
        expect(entry.serveUrl.startsWith('repos/')).toBe(true);
        expect(entry.serveUrl.startsWith('/')).toBe(false);
      }
    }
  });

  it('marks all 10 adapted repos as demoPatched and all 7 attendance repos as simulatedCamera', () => {
    const cameraRepos = [
      'facechk68',
      'spkchk-v5',
      'spkchk-v55',
      'spkchk-v4',
      'scanchkv4',
      'scan68',
      'scan',
    ];
    for (const id of cameraRepos) {
      const item = getRepoById(id);
      expect(item?.demoPatched).toBe(true);
      expect(item?.simulatedCamera).toBe(true);
      expect(item?.demoNotesTh).toBeTruthy();
    }

    for (const id of ['pratan', 'spk-50th-table-booking', 'knp']) {
      const item = getRepoById(id);
      expect(item?.demoPatched).toBe(true);
      expect(item?.simulatedCamera).toBe(false);
      expect(item?.demoNotesTh).toBeTruthy();
    }
  });

  it('indexes Thai filenames properly in facechk68', () => {
    const facechk = getRepoById('facechk68');
    const paths = facechk?.files.map((f) => f.path) ?? [];
    expect(paths).toContain('ปลัดอ๋อง.png');
    expect(paths).toContain('โลโก้ส้มป่อยคัพ.png');
  });
});
