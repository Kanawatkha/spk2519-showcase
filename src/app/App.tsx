import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { WorkspaceLayout } from '@/app/WorkspaceLayout';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OverviewPage } from '@/pages/OverviewPage';
import { RepoWorkspacePage } from '@/pages/RepoWorkspacePage';

export function AppRoutes() {
  const location = useLocation();
  const isOverview = location.pathname === '/overview' || location.pathname === '/';

  return (
    <WorkspaceLayout showFloatingToggle={isOverview}>
      {({ isDesktop, sidebarCollapsed, openSidebar, showToast, stepRepo, stepDirection }) => (
        <Routes>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route
            path="/repo/:id"
            element={
              <RepoWorkspacePage
                showSidebarOpenButton={!isDesktop || sidebarCollapsed}
                onOpenSidebar={openSidebar}
                showToast={showToast}
                stepRepo={stepRepo}
                stepDirection={stepDirection}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </WorkspaceLayout>
  );
}

export function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
