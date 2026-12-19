import { NavLink } from 'react-router-dom';
import type { RepoCatalogItem } from '@/catalog/types';
import { cn } from '@/lib/cn';
import { buildRepoRoute } from '@/lib/urls';

type SidebarItemProps = {
  repo: RepoCatalogItem;
  onSelect?: () => void;
  replaceHistory?: boolean;
};

export function SidebarItem({ repo, onSelect, replaceHistory = false }: SidebarItemProps) {
  return (
    <NavLink
      to={buildRepoRoute(repo.id)}
      replace={replaceHistory}
      onClick={onSelect}
      className={({ isActive }) =>
        cn(
          'relative flex items-center justify-between gap-2 rounded-[8px] px-3 min-h-[44px] lg:min-h-0 py-2.5 lg:py-1.5 text-[14px] lg:text-[13px] transition-colors no-underline',
          isActive
            ? 'bg-surface-strong text-ink font-medium before:content-[""] before:absolute before:left-1 before:top-1.5 before:bottom-1.5 before:w-[2px] before:rounded-full before:bg-ink'
            : 'text-ink-muted hover:text-ink hover:bg-surface-strong/50',
        )
      }
    >
      <span className="font-mono truncate">{repo.id}</span>
      {repo.isEmpty && <span className="mono-xs text-ink-subtle shrink-0">EMPTY</span>}
    </NavLink>
  );
}
