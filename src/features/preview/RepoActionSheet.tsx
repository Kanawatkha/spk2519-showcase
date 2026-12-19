import {
  Camera,
  ExternalLink,
  GitCommitHorizontal,
  Maximize2,
  Minimize2,
  RotateCw,
} from 'lucide-react';
import type { CategoryMeta, EntryPoint, RepoCatalogItem } from '@/catalog/types';
import { Badge } from '@/components/ui/Badge';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { CodeChip } from '@/components/ui/CodeChip';
import { UI_TEXT } from '@/config/site';
import { formatThaiDate } from '@/lib/format';
import { resolveAssetUrl } from '@/lib/urls';
import type { WorkspaceViewMode } from './PreviewToolbar';

type RepoActionSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  repo: RepoCatalogItem;
  category?: CategoryMeta;
  viewMode: WorkspaceViewMode;
  activeEntry?: EntryPoint;
  onReload: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
};

export function RepoActionSheet({
  isOpen,
  onClose,
  repo,
  category,
  viewMode,
  activeEntry,
  onReload,
  isFullscreen,
  onToggleFullscreen,
}: RepoActionSheetProps) {
  const canFullscreen = typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);
  const canPreviewActions = !repo.isEmpty && viewMode === 'preview' && Boolean(activeEntry);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={repo.id}>
      <div className="space-y-4">
        {/* Action list */}
        <div className="space-y-1.5">
          <div className="mono-xs text-ink-subtle pb-1">{UI_TEXT.sheetActionsTitle}</div>

          {canPreviewActions && (
            <button
              type="button"
              onClick={() => {
                onReload();
                onClose();
              }}
              className="w-full min-h-[48px] px-3.5 rounded-[10px] bg-surface-card border border-hairline text-ink text-[14px] font-medium flex items-center gap-3 active:scale-[0.99] transition-transform cursor-pointer text-left"
            >
              <RotateCw className="size-4 text-ink-muted shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.reload}</span>
            </button>
          )}

          {canPreviewActions && activeEntry && (
            <a
              href={resolveAssetUrl(activeEntry.serveUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full min-h-[48px] px-3.5 rounded-[10px] bg-surface-card border border-hairline text-ink text-[14px] font-medium flex items-center justify-between gap-3 no-underline"
            >
              <span className="flex items-center gap-3">
                <ExternalLink className="size-4 text-ink-muted shrink-0" aria-hidden="true" />
                <span>{UI_TEXT.openNewTab}</span>
              </span>
              <span className="mono-xs text-ink-subtle">↗</span>
            </a>
          )}

          {canPreviewActions && canFullscreen && (
            <button
              type="button"
              onClick={() => {
                onToggleFullscreen();
                onClose();
              }}
              className="w-full min-h-[48px] px-3.5 rounded-[10px] bg-surface-card border border-hairline text-ink text-[14px] font-medium flex items-center gap-3 active:scale-[0.99] transition-transform cursor-pointer text-left"
            >
              {isFullscreen ? (
                <Minimize2 className="size-4 text-ink-muted shrink-0" aria-hidden="true" />
              ) : (
                <Maximize2 className="size-4 text-ink-muted shrink-0" aria-hidden="true" />
              )}
              <span>{isFullscreen ? UI_TEXT.exitFullscreen : UI_TEXT.fullscreen}</span>
            </button>
          )}

          <a
            href={repo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full min-h-[48px] px-3.5 rounded-[10px] bg-surface-card border border-hairline text-ink text-[14px] font-medium flex items-center justify-between gap-3 no-underline"
          >
            <span className="flex items-center gap-3">
              <ExternalLink className="size-4 text-ink-muted shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.githubLink}</span>
            </span>
            <span className="mono-xs text-ink-subtle">↗</span>
          </a>
        </div>

        {/* Project info & Demo notes */}
        <div className="pt-3 border-t border-hairline space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {category && <Badge variant="oat">{category.labelTh}</Badge>}
            <span className="inline-flex items-center gap-1 mono-xs text-ink-muted tabular">
              <GitCommitHorizontal className="size-3.5" aria-hidden="true" />
              {repo.commitCount} COMMITS
            </span>
            <span className="mono-xs text-ink-muted tabular">
              UPDATED {formatThaiDate(repo.lastUpdated)}
            </span>
            <span className="mono-xs text-ink-muted tabular">{repo.files.length} FILES</span>
          </div>

          <div className="text-[15px] font-bold text-ink leading-[1.4]">{repo.titleTh}</div>
          <p className="m-0 text-[13px] leading-[1.6] text-ink-muted">{repo.summaryTh}</p>

          {repo.simulatedCamera && (
            <div className="inline-flex items-center gap-1.5 text-[12px] text-ink-muted">
              <Camera className="size-3.5" aria-hidden="true" />
              <span>{UI_TEXT.cameraNote}</span>
            </div>
          )}

          {repo.demoNotesTh && (
            <div className="p-3 rounded-[10px] bg-surface-card border border-hairline text-[12px] leading-[1.6] text-ink-muted">
              <span className="font-mono uppercase text-[11px] font-medium text-ink mr-2">
                DEMO MODE
              </span>
              {repo.demoNotesTh}
            </div>
          )}

          {repo.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {repo.techStack.map((tech) => (
                <CodeChip key={tech}>{tech}</CodeChip>
              ))}
            </div>
          )}
        </div>
      </div>
    </BottomSheet>
  );
}
