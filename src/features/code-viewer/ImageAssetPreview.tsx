import { Badge } from '@/components/ui/Badge';
import { UI_TEXT } from '@/config/site';
import { formatBytes } from '@/lib/format';

type ImageAssetPreviewProps = {
  file: string;
  sizeBytes: number;
  imageUrl: string;
};

export function ImageAssetPreview({ file, sizeBytes, imageUrl }: ImageAssetPreviewProps) {
  return (
    <div className="flex flex-col flex-1 min-w-0 min-h-0 bg-canvas">
      <div className="px-4 py-2 border-b border-hairline bg-surface-card flex flex-wrap items-center gap-2 shrink-0">
        <span className="font-mono text-[13px] font-medium text-ink">{file}</span>
        <Badge variant="oat">{UI_TEXT.readOnlyNotice}</Badge>
        <span className="mono-xs text-ink-subtle tabular">{formatBytes(sizeBytes)}</span>
      </div>

      <div className="flex-1 overflow-auto p-6 flex items-center justify-center bg-surface-card">
        <div className="p-4 rounded-[12px] bg-canvas border border-hairline max-w-full">
          <img
            src={imageUrl}
            alt={file}
            className="max-w-full max-h-[65vh] object-contain rounded-[4px] block"
          />
        </div>
      </div>
    </div>
  );
}
