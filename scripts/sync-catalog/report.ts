import type { CatalogFile } from '../../src/catalog/types.ts';

export function formatReport(catalog: CatalogFile): string {
  const lines: string[] = [
    'SPK2519 Showcase v3.0 - Catalog Sync Report',
    '===========================================',
    `Generated: ${catalog.generatedAt}`,
    `School: ${catalog.schoolNameTh} (${catalog.schoolLocationTh})`,
    `Author: ${catalog.authorNameTh} (@${catalog.githubOwner})`,
    `Total Repos: ${catalog.totalRepos} | Runnable: ${catalog.runnableRepos} | Total Commits: ${catalog.totalCommits}`,
    '',
    'Repositories:',
  ];

  for (const repo of catalog.repos) {
    const status = repo.isEmpty
      ? 'EMPTY'
      : `${repo.commitCount} commits, updated ${repo.lastUpdated}`;
    const demo = repo.demoPatched ? ' | demo' : '';
    const camera = repo.simulatedCamera ? ' | sim-camera' : '';
    lines.push(
      `- [${repo.category}] ${repo.id} (${status}, ${repo.files.length} files, ${repo.entries.length} entries${demo}${camera})`,
    );
  }

  return `${lines.join('\n')}\n`;
}
