import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ClickSpark } from './components/ui/ClickSpark';
import { LandingPage } from './pages/LandingPage';
import { WorkspaceDashboard } from './pages/WorkspaceDashboard';
import { ProjectWorkspace } from './pages/ProjectWorkspace';

/**
 * Entry gate implementing Scenarios A, B, and E:
 * - Scenario E (unauthenticated) -> LandingPage
 * - Scenario A (authenticated with 0 projects) -> LandingPage
 * - Scenario B (authenticated with >= 1 projects) -> WorkspaceDashboard
 */
const RootEntryRoute: React.FC = () => {
  const { authenticated, projectCount, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-alabaster flex items-center justify-center">
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em] text-graphite">
          <span className="w-2.5 h-2.5 rounded-full bg-vermilion animate-pulse" />
          <span>Loading ElvorynAi</span>
        </div>
      </div>
    );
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
        <Routes>
          <Route path="/" element={<RootEntryRoute />} />
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/workspace" element={<WorkspaceDashboard />} />
          <Route path="/workspace/:projectId" element={<ProjectWorkspace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
