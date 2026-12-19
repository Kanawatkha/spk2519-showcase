import type { RepoCatalogItem } from '@/catalog/types';
import { UI_TEXT } from '@/config/site';
import { useRepoSource } from '@/hooks/useRepoSource';
import { CodeBlock } from './CodeBlock';
import { FileTreeList } from './FileTreeList';
import { ImageAssetPreview } from './ImageAssetPreview';

type CodeViewerProps = {
  repo: RepoCatalogItem;
  selectedFile: string;
  onSelectFile: (nextPath: string) => void;
  onCopied?: () => void;
};

export function CodeViewer({ repo, selectedFile, onSelectFile, onCopied }: CodeViewerProps) {
  const fileMeta = repo.files.find((f) => f.path === selectedFile);
  const sourceState = useRepoSource(repo.id, fileMeta, !repo.isEmpty);

  return (
    <div className="flex-1 min-h-0 flex flex-col md:flex-row bg-canvas">
      <div className="md:w-[240px] shrink-0 min-h-0">
        <FileTreeList files={repo.files} selectedPath={selectedFile} onSelect={onSelectFile} />
      </div>

      <div className="flex-1 min-w-0 min-h-0 flex flex-col">
        {sourceState.status === 'loading' && (
          <div className="p-6 text-[14px] text-ink-muted">{UI_TEXT.loadingSource}</div>
        )}
        {sourceState.status === 'error' && (
          <div className="p-6 text-[14px] text-ink-muted">
            {UI_TEXT.sourceError} ({sourceState.message})
          </div>
        )}
        {sourceState.status === 'ready' && sourceState.data.kind === 'text' && (
          <CodeBlock
            file={sourceState.data.file}
            sizeBytes={sourceState.data.sizeBytes}
            lineCount={sourceState.data.lineCount}
            content={sourceState.data.content}
            onCopied={onCopied}
          />
        )}
        {sourceState.status === 'ready' && sourceState.data.kind === 'image' && (
          <ImageAssetPreview
            file={sourceState.data.file}
            sizeBytes={sourceState.data.sizeBytes}
            imageUrl={sourceState.data.imageUrl}
          />
        )}
      </div>
    </div>
  );
}
