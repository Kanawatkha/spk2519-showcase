import { useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getCatalog, getRepoById } from '@/catalog/loaders';
import { EmptyState } from '@/components/layout/EmptyState';
import { Button } from '@/components/ui/Button';
import { UI_TEXT } from '@/config/site';
import { CodeViewer } from '@/features/code-viewer/CodeViewer';
import { ProjectInfoBar } from '@/features/info/ProjectInfoBar';
import { EmptyRepoState } from '@/features/preview/EmptyRepoState';
import { PreviewFrame } from '@/features/preview/PreviewFrame';
import { PreviewToolbar, type WorkspaceViewMode } from '@/features/preview/PreviewToolbar';
import type { ViewportPreset } from '@/features/preview/ViewportToggle';
import { useFullscreen } from '@/hooks/useFullscreen';

type RepoWorkspacePageProps = {
  showSidebarOpenButton: boolean;
  onOpenSidebar: () => void;
  showToast: (text: string) => void;
  stepRepo: (direction: -1 | 1, currentRepoId: string) => void;
};

export function RepoWorkspacePage({
  showSidebarOpenButton,
  onOpenSidebar,
  showToast,
  stepRepo,
}: RepoWorkspacePageProps) {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const catalog = getCatalog();
  const repo = getRepoById(id);

  const stageRef = useRef<HTMLDivElement>(null);
  const { isFullscreen, toggleFullscreen } = useFullscreen(stageRef);

  const [viewport, setViewport] = useState<ViewportPreset>('desktop');
  const [showInfo, setShowInfo] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [reloadSpinning, setReloadSpinning] = useState(false);

  if (!repo) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-canvas">
        <EmptyState
          title={UI_TEXT.notFoundTitle}
          description={UI_TEXT.notFoundDesc}
          action={
            <Link to="/overview" className="no-underline">
              <Button variant="primary">{UI_TEXT.backToOverview}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const rawView = searchParams.get('view');
  const viewMode: WorkspaceViewMode = !repo.isEmpty && rawView === 'code' ? 'code' : 'preview';

  const requestedEntry = searchParams.get('entry');
  const activeEntry = repo.entries.find((e) => e.path === requestedEntry) ?? repo.entries[0];

  const requestedFile = searchParams.get('file');
  const selectedFile =
    repo.files.find((f) => f.path === requestedFile)?.path ??
    activeEntry?.path ??
    repo.files[0]?.path ??
    '';

  const category = catalog.categories.find((c) => c.id === repo.category);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    for (const [k, v] of Object.entries(updates)) {
      if (v === null) next.delete(k);
      else next.set(k, v);
    }
    setSearchParams(next, { replace: true });
  };

  const handleReload = () => {
    setReloadKey((k) => k + 1);
    setReloadSpinning(true);
    showToast(UI_TEXT.reloadedToast);
    window.setTimeout(() => setReloadSpinning(false), 400);
  };

  return (
    <div ref={stageRef} className="flex-1 min-h-0 flex flex-col bg-canvas">
      <PreviewToolbar
        repo={repo}
        viewMode={viewMode}
        onViewModeChange={(nextView) => updateParams({ view: nextView })}
        viewport={viewport}
        onViewportChange={setViewport}
        activeEntry={activeEntry}
        onEntryChange={(nextEntry) => updateParams({ entry: nextEntry })}
        showInfo={showInfo}
        onToggleInfo={() => setShowInfo((prev) => !prev)}
        reloadSpinning={reloadSpinning}
        onReload={handleReload}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        showSidebarOpenButton={showSidebarOpenButton}
        onOpenSidebar={onOpenSidebar}
        onPrevRepo={() => stepRepo(-1, repo.id)}
        onNextRepo={() => stepRepo(1, repo.id)}
      />

      <ProjectInfoBar repo={repo} category={category} isOpen={showInfo} />

      {repo.isEmpty ? (
        <EmptyRepoState repo={repo} />
      ) : viewMode === 'code' ? (
        <div key={`${repo.id}:code`} className="flex-1 min-h-0 flex flex-col anim-view-fade">
          <CodeViewer
            repo={repo}
            selectedFile={selectedFile}
            onSelectFile={(nextFile) => updateParams({ view: 'code', file: nextFile })}
            onCopied={() => showToast(UI_TEXT.copiedToast)}
          />
        </div>
      ) : activeEntry ? (
        <div key={`${repo.id}:preview`} className="flex-1 min-h-0 flex flex-col anim-view-fade">
          <PreviewFrame repo={repo} entry={activeEntry} viewport={viewport} reloadKey={reloadKey} />
        </div>
      ) : null}
    </div>
  );
}
