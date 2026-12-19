import type {
  CatalogFile,
  CategoryId,
  CategoryMeta,
  RepoCatalogItem,
} from '../../src/catalog/types.ts';
import type { RawRepoScan } from './scan.ts';

export type RepoOverride = {
  category: CategoryId;
  sortOrder: number;
  titleTh: string;
  summaryTh: string;
  techStack: string[];
  simulatedCamera: boolean;
  demoNotesTh: string | null;
  entries: Array<{ labelTh: string; path: string }>;
};

export type OverridesFile = {
  categories: CategoryMeta[];
  repos: Record<string, RepoOverride>;
};

function encodeServePath(filePath: string): string {
  return filePath.split('/').map(encodeURIComponent).join('/');
}

export function mergeCatalog(scans: RawRepoScan[], overrides: OverridesFile): CatalogFile {
  const categoryOrder = new Map<CategoryId, number>();
  overrides.categories.forEach((cat, idx) => categoryOrder.set(cat.id, idx));

  const repos: RepoCatalogItem[] = scans.map((scan) => {
    const ov = overrides.repos[scan.id];
    if (!ov) {
      throw new Error(`Missing catalog override for repository "${scan.id}"`);
    }

    const files = scan.files.map((f) => ({
      path: f.path,
      kind: f.kind,
      sizeBytes: f.sizeBytes,
      serveUrl: `repos/${scan.id}/${encodeServePath(f.path)}`,
    }));

    const entries = ov.entries.map((entry) => ({
      labelTh: entry.labelTh,
      path: entry.path,
      serveUrl: `repos/${scan.id}/${encodeServePath(entry.path)}`,
    }));

    return {
      id: scan.id,
      githubUrl: `https://github.com/spk2519-debug/${scan.id}`,
      category: ov.category,
      sortOrder: ov.sortOrder,
      titleTh: ov.titleTh,
      summaryTh: ov.summaryTh,
      isEmpty: scan.isEmpty,
      commitCount: scan.commitCount,
      lastUpdated: scan.lastUpdated,
      techStack: ov.techStack,
      demoPatched: scan.demoPatched,
      simulatedCamera: ov.simulatedCamera,
      demoNotesTh: ov.demoNotesTh,
      entries,
      files,
    };
  });

  repos.sort((a, b) => {
    const catDiff = (categoryOrder.get(a.category) ?? 99) - (categoryOrder.get(b.category) ?? 99);
    if (catDiff !== 0) return catDiff;
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.id.localeCompare(b.id);
  });

  return {
    generatedAt: new Date().toISOString(),
    githubOwner: 'spk2519-debug',
    schoolNameTh: 'โรงเรียนส้มป่อยพิทยาคม',
    schoolLocationTh: 'อำเภอราษีไศล จังหวัดศรีสะเกษ',
    authorNameTh: 'ครูณัฐพล บัวพันธ์',
    totalRepos: repos.length,
    runnableRepos: repos.filter((r) => !r.isEmpty).length,
    totalCommits: repos.reduce((sum, r) => sum + r.commitCount, 0),
    categories: overrides.categories,
    repos,
  };
}
