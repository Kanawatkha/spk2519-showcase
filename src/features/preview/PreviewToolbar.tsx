import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  Info,
  Maximize2,
  Minimize2,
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
  viewMode: WorkspaceViewMode;
  onViewModeChange: (next: WorkspaceViewMode) => void;
  viewport: ViewportPreset;
  onViewportChange: (next: ViewportPreset) => void;
  activeEntry?: EntryPoint;
  onEntryChange: (nextPath: string) => void;
  showInfo: boolean;
  onToggleInfo: () => void;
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
  viewMode,
  onViewModeChange,
  viewport,
  onViewportChange,
  activeEntry,
  onEntryChange,
  showInfo,
  onToggleInfo,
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

  return (
    <header className="min-h-[52px] px-3 sm:px-4 py-2 bg-canvas border-b border-hairline flex flex-wrap xl:flex-nowrap items-center justify-between gap-2 shrink-0">
      {/* Left zone: sidebar toggle + repo identity + optional sub-page */}
      <div className="flex items-center gap-2 min-w-0">
        {showSidebarOpenButton && (
          <IconButton label={UI_TEXT.openSidebar} onClick={onOpenSidebar}>
            <PanelLeftOpen className="size-3.5" aria-hidden="true" />
          </IconButton>
        )}

        <div className="flex items-center gap-1.5 min-w-0">
          <span className="font-mono text-[13px] font-medium text-ink truncate max-w-[130px] sm:max-w-[200px]">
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

      {/* Center zone: Preview / Code sliding switcher */}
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

      {/* Right zone: Viewport (lg+) + Prev/Next + Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {!repo.isEmpty && viewMode === 'preview' && (
          <div className="hidden lg:block">
            <ViewportToggle value={viewport} onChange={onViewportChange} />
          </div>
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
                className="size-9 lg:size-7 inline-flex items-center justify-center rounded-[8px] border bg-surface-card text-charcoal border-hairline hover:bg-surface-strong hover:border-hairline-strong transition-colors"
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
    </header>
  );
}
