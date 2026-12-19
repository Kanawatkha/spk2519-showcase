import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  Info,
  Maximize2,
  Minimize2,
  MoreHorizontal,
  PanelLeftOpen,
  RotateCw,
} from 'lucide-react';
import type { EntryPoint, RepoCatalogItem } from '@/catalog/types';
import { Badge } from '@/components/ui/Badge';
import { IconButton } from '@/components/ui/IconButton';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { UI_TEXT } from '@/config/site';
import { cn } from '@/lib/cn';
import { resolveAssetUrl } from '@/lib/urls';
import { EntrySelector } from './EntrySelector';
import { ViewportToggle, type ViewportPreset } from './ViewportToggle';

export type WorkspaceViewMode = 'preview' | 'code';

type PreviewToolbarProps = {
  repo: RepoCatalogItem;
  repoIndex: number;
  totalRepos: number;
  viewMode: WorkspaceViewMode;
  onViewModeChange: (next: WorkspaceViewMode) => void;
  viewport: ViewportPreset;
  onViewportChange: (next: ViewportPreset) => void;
  activeEntry?: EntryPoint;
  onEntryChange: (nextPath: string) => void;
  showInfo: boolean;
  onToggleInfo: () => void;
  onOpenSheet: () => void;
  reloadSpinning: boolean;
  onReload: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  showSidebarOpenButton: boolean;
  onOpenSidebar: () => void;
  onPrevRepo: () => void;
  onNextRepo: () => void;
};

export function PreviewToolbar({
  repo,
  repoIndex,
  totalRepos,
  viewMode,
  onViewModeChange,
  viewport,
  onViewportChange,
  activeEntry,
  onEntryChange,
  showInfo,
  onToggleInfo,
  onOpenSheet,
  reloadSpinning,
  onReload,
  isFullscreen,
  onToggleFullscreen,
  showSidebarOpenButton,
  onOpenSidebar,
  onPrevRepo,
  onNextRepo,
}: PreviewToolbarProps) {
  const canFullscreen = typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);
  const counterLabel = `${String(repoIndex).padStart(2, '0')}/${String(totalRepos).padStart(2, '0')}`;

  return (
    <header className="bg-canvas border-b border-hairline shrink-0">
      {/* MOBILE (< 768px): Single slim balanced App Bar (48px) */}
      <div className="flex md:hidden h-[48px] px-2.5 items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label={UI_TEXT.openSidebar}
          className="size-10 inline-flex items-center justify-center rounded-[8px] bg-surface-card border border-hairline text-charcoal active:scale-[0.96] transition-transform cursor-pointer shrink-0"
        >
          <PanelLeftOpen className="size-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenSheet}
          aria-label={`${repo.id} — ${UI_TEXT.infoToggle}`}
          className="flex-1 min-w-0 h-10 px-2 rounded-[8px] bg-transparent border-0 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span className="font-mono text-[13px] font-medium text-ink truncate">{repo.id}</span>
          <span className="mono-xs text-ink-subtle tabular shrink-0">{counterLabel}</span>
          {repo.demoPatched && (
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary shrink-0"
              title={UI_TEXT.demoBadge}
            />
          )}
        </button>

        <button
          type="button"
          onClick={onOpenSheet}
          aria-label={UI_TEXT.moreActions}
          className="size-10 inline-flex items-center justify-center rounded-[8px] bg-surface-card border border-hairline text-charcoal active:scale-[0.96] transition-transform cursor-pointer shrink-0"
        >
          <MoreHorizontal className="size-4" aria-hidden="true" />
        </button>
      </div>

      {/* TABLET (768px–1023px): Guaranteed Single-Row Balanced Header (52px) */}
      <div className="hidden md:flex lg:hidden h-[52px] px-3 items-center justify-between gap-2 flex-nowrap">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <IconButton label={UI_TEXT.openSidebar} onClick={onOpenSidebar}>
            <PanelLeftOpen className="size-3.5" aria-hidden="true" />
          </IconButton>

          <span className="font-mono text-[13px] font-medium text-ink truncate max-w-[140px]">
            {repo.id}
          </span>

          {!repo.isEmpty && activeEntry && viewMode === 'preview' && (
            <EntrySelector
              entries={repo.entries}
              activePath={activeEntry.path}
              onChange={onEntryChange}
            />
          )}
        </div>

        {!repo.isEmpty && (
          <div className="shrink-0">
            <SegmentedControl<WorkspaceViewMode>
              ariaLabel="สลับโหมดมุมมอง"
              value={viewMode}
              onChange={onViewModeChange}
              options={[
                {
                  id: 'preview',
                  label: UI_TEXT.viewPreview,
                  icon: <Eye className="size-3" aria-hidden="true" />,
                },
                {
                  id: 'code',
                  label: UI_TEXT.viewCode,
                  icon: <Code2 className="size-3" aria-hidden="true" />,
                },
              ]}
            />
          </div>
        )}

        <div className="flex items-center gap-1 shrink-0">
          <IconButton label={`${UI_TEXT.prevRepo} ([)`} onClick={onPrevRepo}>
            <ChevronLeft className="size-3.5" aria-hidden="true" />
          </IconButton>
          <IconButton label={`${UI_TEXT.nextRepo} (])`} onClick={onNextRepo}>
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </IconButton>
          <IconButton
            label={UI_TEXT.infoToggle}
            active={showInfo}
            aria-expanded={showInfo}
            aria-controls="project-info-accordion"
            onClick={onToggleInfo}
          >
            <Info className="size-3.5" aria-hidden="true" />
          </IconButton>
          <IconButton label={UI_TEXT.moreActions} onClick={onOpenSheet}>
            <MoreHorizontal className="size-3.5" aria-hidden="true" />
          </IconButton>
        </div>
      </div>

      {/* DESKTOP (>= 1024px): Full 3-Zone Editorial Toolbar (52px) */}
      <div className="hidden lg:flex min-h-[52px] px-4 py-2 items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {showSidebarOpenButton && (
            <IconButton label={UI_TEXT.openSidebar} onClick={onOpenSidebar}>
              <PanelLeftOpen className="size-3.5" aria-hidden="true" />
            </IconButton>
          )}

          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-mono text-[13px] font-medium text-ink truncate max-w-[200px]">
              {repo.id}
            </span>
            {repo.demoPatched && <Badge variant="oat">{UI_TEXT.demoBadge}</Badge>}
          </div>

          {!repo.isEmpty && activeEntry && viewMode === 'preview' && (
            <EntrySelector
              entries={repo.entries}
              activePath={activeEntry.path}
              onChange={onEntryChange}
            />
          )}
        </div>

        {!repo.isEmpty && (
          <div className="shrink-0">
            <SegmentedControl<WorkspaceViewMode>
              ariaLabel="สลับโหมดมุมมอง"
              value={viewMode}
              onChange={onViewModeChange}
              options={[
                {
                  id: 'preview',
                  label: UI_TEXT.viewPreview,
                  icon: <Eye className="size-3" aria-hidden="true" />,
                },
                {
                  id: 'code',
                  label: UI_TEXT.viewCode,
                  icon: <Code2 className="size-3" aria-hidden="true" />,
                },
              ]}
            />
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {!repo.isEmpty && viewMode === 'preview' && (
            <ViewportToggle value={viewport} onChange={onViewportChange} />
          )}

          <div className="flex items-center gap-1">
            <IconButton label={`${UI_TEXT.prevRepo} ([)`} onClick={onPrevRepo}>
              <ChevronLeft className="size-3.5" aria-hidden="true" />
            </IconButton>
            <IconButton label={`${UI_TEXT.nextRepo} (])`} onClick={onNextRepo}>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </IconButton>

            <IconButton
              label={UI_TEXT.infoToggle}
              active={showInfo}
              aria-expanded={showInfo}
              aria-controls="project-info-accordion"
              onClick={onToggleInfo}
            >
              <Info className="size-3.5" aria-hidden="true" />
            </IconButton>

            {!repo.isEmpty && viewMode === 'preview' && activeEntry && (
              <>
                <IconButton label={UI_TEXT.reload} onClick={onReload}>
                  <RotateCw
                    className={cn('size-3.5', reloadSpinning && 'anim-reload-spin')}
                    aria-hidden="true"
                  />
                </IconButton>

                <a
                  href={resolveAssetUrl(activeEntry.serveUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={UI_TEXT.openNewTab}
                  title={UI_TEXT.openNewTab}
                  className="size-7 inline-flex items-center justify-center rounded-[8px] border bg-surface-card text-charcoal border-hairline hover:bg-surface-strong hover:border-hairline-strong transition-colors"
                >
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>

                {canFullscreen && (
                  <IconButton
                    label={isFullscreen ? UI_TEXT.exitFullscreen : UI_TEXT.fullscreen}
                    active={isFullscreen}
                    aria-pressed={isFullscreen}
                    onClick={onToggleFullscreen}
                  >
                    {isFullscreen ? (
                      <Minimize2 className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="size-3.5" aria-hidden="true" />
                    )}
                  </IconButton>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
