import { FileCode2, FileImage, FileText } from 'lucide-react';
import type { TrackedFile } from '@/catalog/types';
import { UI_TEXT } from '@/config/site';
import { cn } from '@/lib/cn';
import { formatBytes } from '@/lib/format';

type FileTreeListProps = {
  files: TrackedFile[];
  selectedPath: string;
  onSelect: (path: string) => void;
};

function renderFileIcon(kind: TrackedFile['kind']) {
  if (kind === 'image')
    return <FileImage className="size-3.5 shrink-0 text-ink-muted" aria-hidden="true" />;
  if (kind === 'text')
    return <FileText className="size-3.5 shrink-0 text-ink-muted" aria-hidden="true" />;
  return <FileCode2 className="size-3.5 shrink-0 text-ink-muted" aria-hidden="true" />;
}

export function FileTreeList({ files, selectedPath, onSelect }: FileTreeListProps) {
  return (
    <div className="flex flex-col h-full bg-surface-card border-b md:border-b-0 md:border-r border-hairline">
      {/* Desktop rail header */}
      <div className="hidden md:flex px-3 py-2 border-b border-hairline items-center justify-between">
        <span className="mono-xs text-ink-subtle">{UI_TEXT.filesLabel}</span>
        <span className="mono-xs text-ink-subtle tabular">{files.length}</span>
      </div>

      {/* Compact 1-row file selector on mobile (< md) */}
      <div className="px-3 py-1.5 flex items-center gap-2 md:hidden">
        <span className="mono-xs text-ink-subtle tabular shrink-0">{files.length} FILES</span>
        <label className="flex-1 min-w-0">
          <span className="sr-only">เลือกไฟล์</span>
          <select
            aria-label="เลือกไฟล์"
            value={selectedPath}
            onChange={(e) => onSelect(e.target.value)}
            className="h-9 w-full rounded-[8px] bg-canvas border border-hairline px-2.5 font-mono text-[12px] text-ink truncate"
          >
            {files.map((f) => (
              <option key={f.path} value={f.path}>
                {f.path} ({formatBytes(f.sizeBytes)})
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Desktop & Tablet file rail */}
      <ul className="hidden md:flex flex-col gap-0.5 p-2 m-0 list-none overflow-y-auto flex-1">
        {files.map((file) => {
          const active = file.path === selectedPath;
          return (
            <li key={file.path}>
              <button
                type="button"
                onClick={() => onSelect(file.path)}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'w-full text-left px-2.5 py-1.5 rounded-[8px] border flex items-center justify-between gap-2 cursor-pointer transition-colors',
                  active
                    ? 'bg-surface-strong border-hairline text-ink font-medium'
                    : 'bg-transparent border-transparent text-ink-muted hover:bg-surface-strong/50 hover:text-ink',
                )}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {renderFileIcon(file.kind)}
                  <span className="font-mono text-[12px] truncate">{file.path}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
