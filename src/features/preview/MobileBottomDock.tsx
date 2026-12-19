import { ChevronLeft, ChevronRight, Code2, Eye } from 'lucide-react';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { UI_TEXT } from '@/config/site';
import type { WorkspaceViewMode } from './PreviewToolbar';

type MobileBottomDockProps = {
  isEmpty: boolean;
  viewMode: WorkspaceViewMode;
  onViewModeChange: (next: WorkspaceViewMode) => void;
  onPrevRepo: () => void;
  onNextRepo: () => void;
};

export function MobileBottomDock({
  isEmpty,
  viewMode,
  onViewModeChange,
  onPrevRepo,
  onNextRepo,
}: MobileBottomDockProps) {
  return (
    <nav
      aria-label="แถบควบคุมด้านล่าง"
      className="md:hidden bg-canvas border-t border-hairline px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3 shrink-0"
    >
      <button
        type="button"
        onClick={onPrevRepo}
        aria-label={UI_TEXT.prevRepo}
        className="size-11 inline-flex items-center justify-center rounded-[10px] bg-surface-card border border-hairline text-charcoal active:scale-[0.96] transition-transform cursor-pointer shrink-0"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </button>

      <div className="flex-1 min-w-0 flex justify-center">
        {isEmpty ? (
          <span className="mono-xs text-ink-subtle">EMPTY REPOSITORY</span>
        ) : (
          <SegmentedControl<WorkspaceViewMode>
            ariaLabel="สลับโหมดมุมมอง"
            value={viewMode}
            onChange={onViewModeChange}
            className="w-full max-w-[248px] h-10"
            options={[
              {
                id: 'preview',
                label: UI_TEXT.viewPreview,
                icon: <Eye className="size-3.5" aria-hidden="true" />,
              },
              {
                id: 'code',
                label: UI_TEXT.viewCode,
                icon: <Code2 className="size-3.5" aria-hidden="true" />,
              },
            ]}
          />
        )}
      </div>

      <button
        type="button"
        onClick={onNextRepo}
        aria-label={UI_TEXT.nextRepo}
        className="size-11 inline-flex items-center justify-center rounded-[10px] bg-surface-card border border-hairline text-charcoal active:scale-[0.96] transition-transform cursor-pointer shrink-0"
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
