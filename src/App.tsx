import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ClickSpark } from './components/ui/ClickSpark';
import { LandingPage } from './pages/LandingPage';

// Route-level code splitting so workspace UI is never bundled into the landing initial load
const WorkspaceDashboard = lazy(() =>
  import('./pages/WorkspaceDashboard').then((m) => ({ default: m.WorkspaceDashboard }))
);
const ProjectWorkspace = lazy(() =>
  import('./pages/ProjectWorkspace').then((m) => ({ default: m.ProjectWorkspace }))
);

const RouteLoadingFallback: React.FC = () => (
  <div className="min-h-screen bg-alabaster flex items-center justify-center">
    <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em] text-graphite">
      <span className="w-2.5 h-2.5 rounded-full bg-vermilion animate-pulse" />
      <span>Loading ElvorynAi</span>
    </div>
  </div>
);

/**
 * Entry gate implementing Scenarios A, B, and E:
 * - Scenario E (unauthenticated) -> LandingPage
 * - Scenario A (authenticated with 0 projects) -> LandingPage
 * - Scenario B (authenticated with >= 1 projects) -> WorkspaceDashboard
 */
const RootEntryRoute: React.FC = () => {
  const { authenticated, projectCount, loading } = useAuth();

  if (loading) {
    return <RouteLoadingFallback />;
  }

  if (authenticated && projectCount > 0) {
    return <Navigate to="/workspace" replace />;
  }

  return <LandingPage />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <ClickSpark />
      <BrowserRouter>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<RootEntryRoute />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/workspace" element={<WorkspaceDashboard />} />
            <Route path="/workspace/:projectId" element={<ProjectWorkspace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
