import { Code2, Eye, LayoutGrid, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CatalogFile } from '@/catalog/types';
import { UI_TEXT } from '@/config/site';
import { useAnimatedPresence } from '@/hooks/useAnimatedPresence';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useOverlayBackHandler } from '@/hooks/useOverlayBackHandler';
import { cn } from '@/lib/cn';
import { buildRepoRoute } from '@/lib/urls';

type CommandPaletteProps = {
  catalog: CatalogFile;
  isOpen: boolean;
  onClose: () => void;
};

type PaletteEntry =
  | { kind: 'overview'; id: string; title: string; subtitle: string; route: string }
  | {
      kind: 'repo';
      id: string;
      title: string;
      subtitle: string;
      route: string;
      codeRoute: string | null;
      isEmpty: boolean;
    };

const EXIT_MS = 200;

export function CommandPalette({ catalog, isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const { mounted, visible } = useAnimatedPresence(isOpen, EXIT_MS);
  useFocusTrap(dialogRef, isOpen, onClose);
  useOverlayBackHandler(isOpen, onClose, 'command-palette');

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  const items = useMemo<PaletteEntry[]>(() => {
    const q = query.trim().toLowerCase();
    const all: PaletteEntry[] = [
      {
        kind: 'overview',
        id: 'overview',
        title: UI_TEXT.overview,
        subtitle: `${catalog.schoolNameTh} · ${catalog.totalRepos} โปรเจกต์`,
        route: '/overview',
      },
      ...catalog.repos.map((repo) => ({
        kind: 'repo' as const,
        id: repo.id,
        title: repo.titleTh,
        subtitle: repo.summaryTh,
        route: buildRepoRoute(repo.id),
        codeRoute: repo.isEmpty ? null : buildRepoRoute(repo.id, { view: 'code' }),
        isEmpty: repo.isEmpty,
      })),
    ];

    if (!q) return all;
    return all.filter(
      (item) =>
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q),
    );
  }, [catalog, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!mounted) return null;

  const openRoute = (route: string) => {
    const st = window.history.state as { __spkOverlay?: string } | null;
    const replace = st?.__spkOverlay === 'command-palette';
    navigate(route, { replace });
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (items.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      const target = items[activeIndex];
      if (!target) return;
      if (event.shiftKey && target.kind === 'repo' && target.codeRoute) {
        openRoute(target.codeRoute);
      } else {
        openRoute(target.route);
      }
    }
  };

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-[12vh] px-3 sm:px-4',
        !isOpen && 'pointer-events-none',
      )}
      role="dialog"
      aria-modal="true"
      aria-label={UI_TEXT.commandTitle}
      aria-hidden={!isOpen || undefined}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 200ms cubic-bezier(0.32, 0.72, 0, 1)',
        }}
        className="fixed inset-0 bg-primary/35 backdrop-blur-[1px] touch-none"
      />
      <div
        ref={dialogRef}
        onKeyDown={handleKeyDown}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0) scale(1)' : 'translateY(8px) scale(0.97)',
          transition:
            'opacity 200ms cubic-bezier(0.32, 0.72, 0, 1), transform 200ms cubic-bezier(0.32, 0.72, 0, 1)',
        }}
        className="relative z-10 w-full max-w-lg rounded-[12px] bg-canvas border border-hairline-strong overflow-hidden will-change-transform"
      >
        <div className="px-4 h-12 flex items-center gap-2.5 border-b border-hairline">
          <Search className="size-4 text-ink-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_TEXT.commandPlaceholder}
            aria-label={UI_TEXT.commandTitle}
            className="flex-1 bg-transparent border-0 text-[14px] text-ink placeholder:text-ink-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างค้นหาด่วน"
            className="size-8 sm:size-7 inline-flex items-center justify-center rounded-[8px] bg-surface-card border border-hairline text-ink-muted hover:text-ink cursor-pointer"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-[70dvh] sm:max-h-[55vh] overflow-y-auto overscroll-contain p-2 m-0 list-none">
          {items.length === 0 ? (
            <li className="px-3 py-8 text-center text-[13px] text-ink-muted">
              {UI_TEXT.commandEmpty}
            </li>
          ) : (
            items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={item.id}>
                  <div
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-[8px] px-3 py-2 border transition-colors',
                      active
                        ? 'bg-surface-strong border-hairline text-ink'
                        : 'bg-transparent border-transparent text-ink hover:bg-surface-card',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => openRoute(item.route)}
                      className="flex-1 min-w-0 text-left flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer"
                    >
                      {item.kind === 'overview' ? (
                        <LayoutGrid
                          className="size-3.5 text-ink-muted shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Eye className="size-3.5 text-ink-muted shrink-0" aria-hidden="true" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[12px] font-medium text-ink">
                            {item.id}
                          </span>
                          <span className="text-[13px] text-ink-muted truncate">{item.title}</span>
                        </div>
                      </div>
                    </button>

                    {item.kind === 'repo' && item.codeRoute && (
                      <button
                        type="button"
                        onClick={() => openRoute(item.codeRoute!)}
                        aria-label={`ดูโค้ดของ ${item.id}`}
                        title="ดูโค้ดต้นฉบับ"
                        className="h-7 sm:h-6 px-2 rounded-[6px] bg-surface-card border border-hairline text-[11px] font-mono text-ink-muted hover:text-ink inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Code2 className="size-3" aria-hidden="true" />
                        <span>CODE</span>
                      </button>
                    )}
                  </div>
                </li>
              );
            })
          )}
        </ul>

        <div className="hidden sm:flex px-4 py-2 bg-surface-card border-t border-hairline items-center justify-between mono-xs text-ink-subtle">
          <span>↑↓ SELECT · ENTER OPEN · SHIFT+ENTER CODE</span>
          <span>ESC CLOSE</span>
        </div>
      </div>
    </div>
  );
}
