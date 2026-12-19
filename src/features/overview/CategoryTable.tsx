import { useRef } from 'react';
import type { CategoryMeta, RepoCatalogItem } from '@/catalog/types';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { RepoRow } from './RepoRow';

type CategoryTableProps = {
  category: CategoryMeta;
  repos: RepoCatalogItem[];
  startIndex: number;
};

export function CategoryTable({ category, repos, startIndex }: CategoryTableProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const revealed = useInViewReveal(sectionRef);

  if (repos.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`overview-cat-${category.id}`}
      data-revealed={revealed}
      className="pt-10 sm:pt-12 pb-2 reveal-section"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
        <h2
          id={`overview-cat-${category.id}`}
          className="m-0 text-[20px] font-bold leading-[1.35] text-ink"
        >
          {category.labelTh}
        </h2>
        <span className="mono-xs text-ink-subtle tabular">
          {category.labelMono} · {repos.length}
        </span>
      </div>
      <div>
        {repos.map((repo, idx) => (
          <RepoRow key={repo.id} repo={repo} index={startIndex + idx} />
        ))}
      </div>
    </section>
  );
}
