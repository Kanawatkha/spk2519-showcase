import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getCatalog, getRepoById } from '@/catalog/loaders';
import { EmptyState } from '@/components/layout/EmptyState';
import { Button } from '@/components/ui/Button';
import { UI_TEXT } from '@/config/site';
import { CodeViewer } from '@/features/code-viewer/CodeViewer';
import { ProjectInfoBar } from '@/features/info/ProjectInfoBar';
import { EmptyRepoState } from '@/features/preview/EmptyRepoState';
import { MobileBottomDock } from '@/features/preview/MobileBottomDock';
import { PreviewFrame } from '@/features/preview/PreviewFrame';
import { PreviewToolbar, type WorkspaceViewMode } from '@/features/preview/PreviewToolbar';
import { RepoActionSheet } from '@/features/preview/RepoActionSheet';
import { SubpagePillStrip } from '@/features/preview/SubpagePillStrip';
import type { ViewportPreset } from '@/features/preview/ViewportToggle';
import { useFullscreen } from '@/hooks/useFullscreen';

type RepoWorkspacePageProps = {
  showSidebarOpenButton: boolean;
  onOpenSidebar: () => void;
  showToast: (text: string) => void;
  stepRepo: (direction: -1 | 1, currentRepoId: string) => void;
  stepDirection?: -1 | 0 | 1;
};

export function RepoWorkspacePage({
  showSidebarOpenButton,
  onOpenSidebar,
  showToast,
  stepRepo,
  stepDirection = 0,
}: RepoWorkspacePageProps) {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const catalog = getCatalog();
  const repo = getRepoById(id);

  const stageRef = useRef<HTMLDivElement>(null);
  const { isFullscreen, toggleFullscreen } = useFullscreen(stageRef);

  const [viewport, setViewport] = useState<ViewportPreset>('desktop');
  const [showInfo, setShowInfo] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [reloadSpinning, setReloadSpinning] = useState(false);

  useEffect(() => {
    setSheetOpen(false);
  }, [id]);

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

  const repoIndex = Math.max(1, catalog.repos.findIndex((r) => r.id === repo.id) + 1);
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

  const stageAnimClass =
    stepDirection === 1
      ? 'anim-slide-from-right'
      : stepDirection === -1
        ? 'anim-slide-from-left'
        : 'anim-view-fade';

  return (
    <div ref={stageRef} className="flex-1 min-h-0 flex flex-col bg-canvas">
      <PreviewToolbar
        repo={repo}
        repoIndex={repoIndex}
        totalRepos={catalog.totalRepos}
        viewMode={viewMode}
        onViewModeChange={(nextView) => updateParams({ view: nextView })}
        viewport={viewport}
        onViewportChange={setViewport}
        activeEntry={activeEntry}
        onEntryChange={(nextEntry) => updateParams({ entry: nextEntry })}
        showInfo={showInfo}
        onToggleInfo={() => setShowInfo((prev) => !prev)}
        onOpenSheet={() => setSheetOpen(true)}
        reloadSpinning={reloadSpinning}
        onReload={handleReload}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        showSidebarOpenButton={showSidebarOpenButton}
        onOpenSidebar={onOpenSidebar}
        onPrevRepo={() => stepRepo(-1, repo.id)}
        onNextRepo={() => stepRepo(1, repo.id)}
      />

      {!repo.isEmpty && viewMode === 'preview' && activeEntry && (
        <SubpagePillStrip
          entries={repo.entries}
          activePath={activeEntry.path}
          onChange={(nextEntry) => updateParams({ entry: nextEntry })}
        />
      )}

      <div className="hidden md:block shrink-0">
        <ProjectInfoBar repo={repo} category={category} isOpen={showInfo} />
      </div>

      {repo.isEmpty ? (
        <div key={`${repo.id}:empty`} className={`flex-1 min-h-0 flex flex-col ${stageAnimClass}`}>
          <EmptyRepoState repo={repo} />
        </div>
      ) : viewMode === 'code' ? (
        <div key={`${repo.id}:code`} className={`flex-1 min-h-0 flex flex-col ${stageAnimClass}`}>
          <CodeViewer
            repo={repo}
            selectedFile={selectedFile}
            onSelectFile={(nextFile) => updateParams({ view: 'code', file: nextFile })}
            onCopied={() => showToast(UI_TEXT.copiedToast)}
          />
        </div>
      ) : activeEntry ? (
        <div
          key={`${repo.id}:preview`}
          className={`flex-1 min-h-0 flex flex-col ${stageAnimClass}`}
        >
          <PreviewFrame repo={repo} entry={activeEntry} viewport={viewport} reloadKey={reloadKey} />
        </div>
      ) : null}

      <MobileBottomDock
        isEmpty={repo.isEmpty}
        viewMode={viewMode}
        onViewModeChange={(nextView) => updateParams({ view: nextView })}
        onPrevRepo={() => stepRepo(-1, repo.id)}
        onNextRepo={() => stepRepo(1, repo.id)}
      />

      <RepoActionSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        repo={repo}
        category={category}
        viewMode={viewMode}
        activeEntry={activeEntry}
        onReload={handleReload}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}
