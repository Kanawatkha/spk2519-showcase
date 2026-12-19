import { LayoutGrid, PanelLeftClose, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NavLink } from 'react-router-dom';
import type { CatalogFile } from '@/catalog/types';
import { HairlineRule } from '@/components/layout/HairlineRule';
import { IconButton } from '@/components/ui/IconButton';
import { Logo } from '@/components/ui/Logo';
import { SITE_CONFIG, UI_TEXT } from '@/config/site';
import { cn } from '@/lib/cn';
import { SidebarGroup } from './SidebarGroup';
import { SidebarSearch } from './SidebarSearch';

type SidebarProps = {
  catalog: CatalogFile;
  onCollapse?: () => void;
  onCloseDrawer?: () => void;
  onNavigate?: () => void;
  replaceHistory?: boolean;
  onOpenCommandPalette: () => void;
};

export function Sidebar({
  catalog,
  onCollapse,
  onCloseDrawer,
  onNavigate,
  replaceHistory = false,
  onOpenCommandPalette,
}: SidebarProps) {
  const [query, setQuery] = useState('');

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.repos;
    return catalog.repos.filter(
      (repo) =>
        repo.id.toLowerCase().includes(q) ||
        repo.titleTh.toLowerCase().includes(q) ||
        repo.summaryTh.toLowerCase().includes(q) ||
        repo.techStack.some((t) => t.toLowerCase().includes(q)),
    );
  }, [catalog.repos, query]);

  return (
    <div className="flex flex-col h-full bg-surface-card text-ink select-none">
      {/* Brand header */}
      <div className="px-4 h-[52px] flex items-center justify-between gap-2 shrink-0 border-b border-hairline">
        <NavLink
          to="/overview"
          replace={replaceHistory}
          onClick={onNavigate}
          className="flex items-center gap-2.5 no-underline text-ink min-w-0"
        >
          <Logo />
          <div className="min-w-0">
            <div className="text-[14px] font-bold leading-tight truncate">
              {SITE_CONFIG.siteName}
            </div>
            <div className="mono-xs text-ink-subtle truncate">{SITE_CONFIG.githubOwner}</div>
          </div>
        </NavLink>
        {onCollapse && (
          <IconButton label={UI_TEXT.closeSidebar} onClick={onCollapse}>
            <PanelLeftClose className="size-3.5" aria-hidden="true" />
          </IconButton>
        )}
        {!onCollapse && onCloseDrawer && (
          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label={UI_TEXT.closeMenu}
            className="size-10 inline-flex items-center justify-center rounded-[8px] bg-canvas border border-hairline text-ink-muted hover:text-ink cursor-pointer shrink-0"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Single clean search bar */}
      <div className="px-3.5 py-3 shrink-0 border-b border-hairline">
        <SidebarSearch
          value={query}
          onChange={setQuery}
          onOpenCommandPalette={onOpenCommandPalette}
        />
      </div>

      {/* Scrollable navigation list */}
      <nav aria-label="รายการโปรเจกต์" className="flex-1 overflow-y-auto px-2 py-2.5">
        <NavLink
          to="/overview"
          replace={replaceHistory}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center justify-between rounded-[8px] px-3 min-h-[44px] lg:min-h-0 py-2.5 lg:py-2 text-[14px] lg:text-[13px] font-medium no-underline transition-colors',
              isActive
                ? 'bg-surface-strong text-ink'
                : 'text-ink-muted hover:text-ink hover:bg-surface-strong/50',
            )
          }
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="size-3.5" aria-hidden="true" />
            <span>{UI_TEXT.overview}</span>
          </span>
          <span className="mono-xs text-ink-subtle tabular">{catalog.totalRepos}</span>
        </NavLink>

        <HairlineRule className="my-2.5" />

        {filteredRepos.length === 0 ? (
          <p className="px-3 py-6 text-center text-[13px] text-ink-muted">{UI_TEXT.commandEmpty}</p>
        ) : (
          catalog.categories.map((cat) => (
            <SidebarGroup
              key={cat.id}
              category={cat}
              repos={filteredRepos.filter((r) => r.category === cat.id)}
              onSelect={onNavigate}
              replaceHistory={replaceHistory}
            />
          ))
        )}
      </nav>

      {/* Quiet editorial attribution */}
      <div className="px-4 py-3 border-t border-hairline text-[12px] text-ink-muted shrink-0">
        <div className="font-medium text-ink truncate">{catalog.schoolNameTh}</div>
        <div className="text-[11px] text-ink-subtle truncate">
          {catalog.authorNameTh} · Demo Archive
        </div>
      </div>
    </div>
  );
}
