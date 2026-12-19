import { useState } from 'react';
import type { EntryPoint, RepoCatalogItem } from '@/catalog/types';
import { UI_TEXT } from '@/config/site';
import { cn } from '@/lib/cn';
import { resolveAssetUrl } from '@/lib/urls';
import type { ViewportPreset } from './ViewportToggle';

type PreviewFrameProps = {
  repo: RepoCatalogItem;
  entry: EntryPoint;
  viewport: ViewportPreset;
  reloadKey: number;
};

const VIEWPORT_WIDTHS: Record<ViewportPreset, string> = {
  desktop: 'w-full max-w-full',
  tablet: 'w-[768px] max-w-full',
  mobile: 'w-[390px] max-w-full',
};

const VIEWPORT_LABELS: Record<ViewportPreset, string> = {
  desktop: 'DESKTOP · 100%',
  tablet: 'TABLET · 768 PX',
  mobile: 'MOBILE · 390 PX',
};

export function PreviewFrame({ repo, entry, viewport, reloadKey }: PreviewFrameProps) {
  const [loadedKey, setLoadedKey] = useState<string>('');
  const currentKey = `${repo.id}:${entry.serveUrl}:${reloadKey}`;
  const isLoading = loadedKey !== currentKey;

  return (
    <div
      className={cn(
        'relative flex-1 min-h-0 flex flex-col items-center overflow-auto bg-surface-card transition-[padding] duration-300 ease-[var(--ease-expo-out)]',
        viewport === 'desktop' ? 'p-0' : 'p-4 sm:p-6',
      )}
    >
      {/* Top 2px editorial progress line while iframe loads */}
      {isLoading && (
        <div
          aria-label={UI_TEXT.loadingPreview}
          role="status"
          className="absolute inset-x-0 top-0 h-[2px] z-20 overflow-hidden bg-hairline"
        >
          <div className="h-full w-full bg-primary anim-progress-bar" />
        </div>
      )}

      {viewport !== 'desktop' && (
        <div className="mb-2 mono-xs text-ink-subtle tabular anim-stagger">
          {VIEWPORT_LABELS[viewport]} · {entry.path}
        </div>
      )}

      <div
        className={cn(
          'relative flex-1 min-h-[360px] h-full bg-white transition-[width] duration-300 ease-[var(--ease-expo-out)] overflow-hidden',
          VIEWPORT_WIDTHS[viewport],
          viewport !== 'desktop' && 'border border-hairline-strong rounded-[12px]',
        )}
      >
        <iframe
          key={currentKey}
          src={resolveAssetUrl(entry.serveUrl)}
          title={`${repo.id} (${entry.path})`}
          allow="clipboard-write; fullscreen"
          onLoad={() => setLoadedKey(currentKey)}
          className={cn(
            'w-full h-full border-0 block bg-white transition-opacity duration-200 ease-[var(--ease-expo-out)]',
            isLoading ? 'opacity-0' : 'opacity-100',
          )}
        />
      </div>
    </div>
  );
}
