import type { CategoryMeta, RepoCatalogItem } from '@/catalog/types';
import { SidebarItem } from './SidebarItem';

type SidebarGroupProps = {
  category: CategoryMeta;
  repos: RepoCatalogItem[];
  onSelect?: () => void;
  replaceHistory?: boolean;
};

export function SidebarGroup({
  category,
  repos,
  onSelect,
  replaceHistory = false,
}: SidebarGroupProps) {
  if (repos.length === 0) return null;

  return (
    <section aria-labelledby={`cat-${category.id}`} className="py-2">
      <div id={`cat-${category.id}`} className="px-3 pb-1 flex items-center justify-between">
        <span className="mono-xs text-ink-subtle">{category.labelMono}</span>
        <span className="mono-xs text-ink-subtle tabular">{repos.length}</span>
      </div>
      <div className="flex flex-col gap-0.5">
        {repos.map((repo) => (
          <SidebarItem
            key={repo.id}
            repo={repo}
            onSelect={onSelect}
            replaceHistory={replaceHistory}
          />
        ))}
      </div>
    </section>
  );
}
