import type { CatalogFile } from '@/catalog/types';
import { CountUp } from '@/components/motion/CountUp';

type OverviewStatsProps = {
  catalog: CatalogFile;
};

export function OverviewStats({ catalog }: OverviewStatsProps) {
  const emptyCount = catalog.totalRepos - catalog.runnableRepos;

  return (
    <div className="py-5 border-b border-hairline flex flex-wrap items-center justify-between gap-4 anim-hairline">
      <div className="label-mono text-ink tabular flex flex-wrap items-center gap-x-2 gap-y-1">
        <span>
          <CountUp value={catalog.totalRepos} /> REPOSITORIES
        </span>
        <span className="text-ink-subtle">·</span>
        <span>
          <CountUp value={catalog.runnableRepos} /> RUNNABLE
        </span>
        <span className="text-ink-subtle">·</span>
        <span>
          <CountUp value={emptyCount} /> EMPTY
        </span>
        <span className="text-ink-subtle">·</span>
        <span>
          <CountUp value={catalog.totalCommits} /> COMMITS
        </span>
      </div>

      <a
        href={`https://github.com/${catalog.githubOwner}`}
        target="_blank"
        rel="noopener noreferrer"
        className="editorial-link text-[13px] text-ink-muted hover:text-ink transition-colors"
      >
        github.com/{catalog.githubOwner} ↗
      </a>
    </div>
  );
}
