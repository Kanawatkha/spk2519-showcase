import fs from 'node:fs';
import path from 'node:path';
import type { CatalogFile } from '../../src/catalog/types.ts';

export function stageStaticRepos(
  reposRoot: string,
  catalog: CatalogFile,
  stageDir: string,
): number {
  fs.rmSync(stageDir, { recursive: true, force: true });
  fs.mkdirSync(stageDir, { recursive: true });

  let copiedCount = 0;

  for (const repo of catalog.repos) {
    if (repo.isEmpty) continue;
    for (const file of repo.files) {
      const src = path.join(reposRoot, repo.id, file.path);
      const dest = path.join(stageDir, repo.id, file.path);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(src, dest);
      copiedCount += 1;
    }
  }

  return copiedCount;
}
