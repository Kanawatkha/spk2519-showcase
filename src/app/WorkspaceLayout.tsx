import { PanelLeftOpen, Search } from 'lucide-react';
import { useCallback, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getCatalog } from '@/catalog/loaders';
import { IconButton } from '@/components/ui/IconButton';
import { Logo } from '@/components/ui/Logo';
import { ToastHost } from '@/components/ui/ToastHost';
import { SITE_CONFIG, UI_TEXT } from '@/config/site';
import { CommandPalette } from '@/features/command-palette/CommandPalette';
import { MobileDrawer } from '@/features/sidebar/MobileDrawer';
import { Sidebar } from '@/features/sidebar/Sidebar';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/cn';
import { buildRepoRoute } from '@/lib/urls';

export type WorkspaceOutletContext = {
  isDesktop: boolean;
  sidebarCollapsed: boolean;
  openSidebar: () => void;
  showToast: (text: string) => void;
  stepRepo: (direction: -1 | 1, currentRepoId: string) => void;
  stepDirection: -1 | 0 | 1;
};

type WorkspaceLayoutProps = {
  children: (ctx: WorkspaceOutletContext) => ReactNode;
  showFloatingToggle?: boolean;
};

export function WorkspaceLayout({ children, showFloatingToggle = false }: WorkspaceLayoutProps) {
  const catalog = getCatalog();
  const navigate = useNavigate();
  const location = useLocation();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [stepDirection, setStepDirection] = useState<-1 | 0 | 1>(0);
  const { toast, showToast, dismissToast } = useToast();

  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);

  const openSidebar = useCallback(() => {
    if (isDesktop) {
      setSidebarCollapsed(false);
    } else {
      setDrawerOpen(true);
    }
  }, [isDesktop]);

  const stepRepo = useCallback(
    (direction: -1 | 1, currentRepoId: string) => {
      const repos = catalog.repos;
      if (repos.length === 0) return;
      const idx = repos.findIndex((r) => r.id === currentRepoId);
      const nextIdx = idx === -1 ? 0 : (idx + direction + repos.length) % repos.length;
      const target = repos[nextIdx];
      if (target) {
        setStepDirection(direction);
        navigate(buildRepoRoute(target.id));
      }
    },
    [catalog.repos, navigate],
  );

  const matchRepo = location.pathname.match(/^\/repo\/([^/]+)/);
  const currentRepoId = matchRepo ? decodeURIComponent(matchRepo[1] ?? '') : null;

  useKeyboardShortcuts({
    onOpenCommandPalette: () => setPaletteOpen((prev) => !prev),
    onPrevRepo: currentRepoId ? () => stepRepo(-1, currentRepoId) : undefined,
    onNextRepo: currentRepoId ? () => stepRepo(1, currentRepoId) : undefined,
  });

  return (
    <div className="h-[100dvh] w-full flex overflow-hidden bg-canvas text-ink pb-[env(safe-area-inset-bottom)]">
      {isDesktop && (
        <aside
          aria-label="แถบเมนูคลังโปรเจกต์"
          aria-hidden={sidebarCollapsed}
          inert={sidebarCollapsed || undefined}
          className={cn(
            'shrink-0 h-full overflow-hidden border-r border-hairline transition-[width,opacity] duration-300 ease-[var(--ease-expo-out)]',
            sidebarCollapsed ? 'w-0 opacity-0 border-r-0' : 'w-[260px] opacity-100',
          )}
        >
          <div className="w-[260px] h-full">
            <Sidebar
              catalog={catalog}
              onCollapse={() => setSidebarCollapsed(true)}
              onOpenCommandPalette={openPalette}
            />
          </div>
        </aside>
      )}

      {!isDesktop && (
        <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <Sidebar
            catalog={catalog}
            onCloseDrawer={() => setDrawerOpen(false)}
            onNavigate={() => {
              setStepDirection(0);
              setDrawerOpen(false);
            }}
            replaceHistory
            onOpenCommandPalette={() => {
              setDrawerOpen(false);
              setPaletteOpen(true);
            }}
          />
        </MobileDrawer>
      )}

      <main className="flex-1 min-w-0 h-full flex flex-col overflow-hidden relative">
        {showFloatingToggle && (!isDesktop || sidebarCollapsed) && (
          <div className="px-3 sm:px-6 h-[52px] border-b border-hairline flex items-center justify-between gap-2 shrink-0 bg-canvas">
            <div className="flex items-center gap-2.5 min-w-0">
              <IconButton label={UI_TEXT.openSidebar} onClick={openSidebar}>
                <PanelLeftOpen className="size-4 lg:size-3.5" aria-hidden="true" />
              </IconButton>
              <div className="flex items-center gap-2 min-w-0">
                <Logo />
                <span className="text-[14px] font-bold text-ink truncate">
                  {SITE_CONFIG.siteName}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={openPalette}
              aria-label={UI_TEXT.searchButton}
              className="h-9 lg:h-7 px-3 lg:px-2.5 rounded-[8px] bg-surface-card border border-hairline text-[13px] lg:text-[12px] text-ink-muted hover:text-ink inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Search className="size-3.5 lg:size-3" aria-hidden="true" />
              <span className="lg:hidden">{UI_TEXT.searchButton}</span>
              <span className="hidden lg:inline mono-xs">CTRL K</span>
            </button>
          </div>
        )}

        {children({ isDesktop, sidebarCollapsed, openSidebar, showToast, stepRepo, stepDirection })}
      </main>

      <CommandPalette catalog={catalog} isOpen={paletteOpen} onClose={closePalette} />

      <ToastHost toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
