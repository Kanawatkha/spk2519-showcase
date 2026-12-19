import { useRef } from 'react';
import { getCatalog } from '@/catalog/loaders';
import { ScrollProgressBar } from '@/components/motion/ScrollProgressBar';
import { CategoryTable } from '@/features/overview/CategoryTable';
import { OverviewFooter } from '@/features/overview/OverviewFooter';
import { OverviewHero } from '@/features/overview/OverviewHero';
import { OverviewStats } from '@/features/overview/OverviewStats';

export function OverviewPage() {
  const catalog = getCatalog();
  const scrollRef = useRef<HTMLDivElement>(null);

  let runningIndex = 1;
  const sections = catalog.categories.map((category) => {
    const repos = catalog.repos.filter((repo) => repo.category === category.id);
    const startIndex = runningIndex;
    runningIndex += repos.length;
    return { category, repos, startIndex };
  });

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto bg-canvas">
      <ScrollProgressBar scrollContainerRef={scrollRef} />

      <div className="max-w-[1040px] mx-auto px-5 sm:px-10 pt-8 sm:pt-14">
        <OverviewHero catalog={catalog} />
        <OverviewStats catalog={catalog} />

        <div className="space-y-6">
          {sections.map(({ category, repos, startIndex }) => (
            <CategoryTable
              key={category.id}
              category={category}
              repos={repos}
              startIndex={startIndex}
            />
          ))}
        </div>
      </div>

      <OverviewFooter catalog={catalog} />
    </div>
  );
}
