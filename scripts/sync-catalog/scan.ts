import fs from 'node:fs';
import path from 'node:path';
import type { FileKind } from '../../src/catalog/types.ts';

export type RepoHistoryEntry = {
  commitCount: number;
  lastUpdated: string | null;
};

export type RepoHistoryMap = Record<string, RepoHistoryEntry>;

export type RawTrackedFile = {
  path: string;
  kind: FileKind;
  sizeBytes: number;
};

export type RawRepoScan = {
  id: string;
  isEmpty: boolean;
  commitCount: number;
  lastUpdated: string | null;
  files: RawTrackedFile[];
  demoPatched: boolean;
};

function classifyFileKind(filePath: string): FileKind {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html' || ext === '.htm') return 'html';
  if (ext === '.js' || ext === '.mjs') return 'js';
  if (ext === '.gs') return 'gas';
  if (ext === '.css') return 'css';
  if (ext === '.txt' || ext === '.md' || ext === '.json') return 'text';
  if (['.png', '.webp', '.jpg', '.jpeg', '.gif', '.svg', '.ico'].includes(ext)) return 'image';
  return 'other';
}

function collectWorkingFiles(baseDir: string, currentDir: string, out: RawTrackedFile[]): void {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === '.gitkeep' || entry.name === 'node_modules') {
      continue;
    }
    const full = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      collectWorkingFiles(baseDir, full, out);
    } else if (entry.isFile()) {
      const relPath = path.relative(baseDir, full).split(path.sep).join('/');
      const stat = fs.statSync(full);
      out.push({
        path: relPath,
        kind: classifyFileKind(relPath),
        sizeBytes: stat.size,
      });
    }
  }
}

export function scanRepositories(reposRoot: string, history: RepoHistoryMap): RawRepoScan[] {
  const dirs = fs
    .readdirSync(reposRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  return dirs.map((id) => {
    const repoDir = path.join(reposRoot, id);
    const meta = history[id];
    if (!meta) {
      throw new Error(`Missing repo-history.json entry for repository "${id}"`);
    }

    const workingFiles: RawTrackedFile[] = [];
    collectWorkingFiles(repoDir, repoDir, workingFiles);

    if (workingFiles.length === 0) {
      return {
        id,
        isEmpty: true,
        commitCount: 0,
        lastUpdated: null,
        files: [],
        demoPatched: false,
      };
    }

    let demoPatched = false;
    for (const file of workingFiles) {
      if (file.kind === 'html' || file.kind === 'js') {
        const text = fs.readFileSync(path.join(repoDir, file.path), 'utf8');
        if (text.includes('[SHOWCASE DEMO]')) {
          demoPatched = true;
        }
      }
    }

    workingFiles.sort((a, b) => a.path.localeCompare(b.path));

    return {
      id,
      isEmpty: false,
      commitCount: meta.commitCount,
      lastUpdated: meta.lastUpdated,
      files: workingFiles,
      demoPatched,
    };
  });
}
