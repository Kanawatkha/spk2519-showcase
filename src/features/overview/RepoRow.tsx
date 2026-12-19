import { Link } from 'react-router-dom';
import type { RepoCatalogItem } from '@/catalog/types';
import { formatThaiDate } from '@/lib/format';
import { buildRepoRoute } from '@/lib/urls';

type RepoRowProps = {
  repo: RepoCatalogItem;
  index: number;
};

export function RepoRow({ repo, index }: RepoRowProps) {
  const indexLabel = String(index).padStart(2, '0');

  return (
    <Link
      to={buildRepoRoute(repo.id)}
      className="group block py-5 border-t border-hairline hover:border-hairline-strong transition-colors duration-200 no-underline"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2.5 sm:gap-4">
        <div className="min-w-0 flex-1 flex items-baseline gap-3 sm:gap-4">
          <span className="mono-xs text-ink-subtle group-hover:text-ink transition-colors duration-200 tabular shrink-0 w-6">
            {indexLabel}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="m-0 text-[17px] sm:text-[18px] font-bold leading-[1.35] text-ink">
                {repo.titleTh}
              </h3>
              <span className="font-mono text-[12px] text-ink-muted">{repo.id}</span>
              {repo.isEmpty && <span className="mono-xs text-ink-subtle">EMPTY</span>}
            </div>
            <p className="mt-1 mb-0 text-[14px] leading-[1.6] text-ink-muted line-clamp-2 sm:line-clamp-1">
              {repo.summaryTh}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0 pl-9 sm:pl-0">
          <span className="mono-xs text-ink-subtle tabular">
            {formatThaiDate(repo.lastUpdated)}
          </span>
          <span
            aria-hidden="true"
            className="text-[15px] text-ink-muted group-hover:text-ink group-hover:translate-x-1 transition-[transform,color] duration-200 ease-[var(--ease-spring)]"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
