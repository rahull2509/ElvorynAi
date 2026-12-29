import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ClickSpark } from './components/ui/ClickSpark';
import { LandingPage } from './pages/LandingPage';
import { SOLUTIONS } from './data/marketingData';

// Workspace routes (code-split)
const WorkspaceDashboard = lazy(() =>
  import('./pages/WorkspaceDashboard').then((m) => ({ default: m.WorkspaceDashboard }))
);
const ProjectWorkspace = lazy(() =>
  import('./pages/ProjectWorkspace').then((m) => ({ default: m.ProjectWorkspace }))
);

// Product pages (code-split)
const FeaturesPage = lazy(() =>
  import('./pages/product/FeaturesPage').then((m) => ({ default: m.FeaturesPage }))
);
const PricingPage = lazy(() =>
  import('./pages/product/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const IntegrationsPage = lazy(() =>
  import('./pages/product/IntegrationsPage').then((m) => ({ default: m.IntegrationsPage }))
);
const ChangelogPage = lazy(() =>
  import('./pages/product/ChangelogPage').then((m) => ({ default: m.ChangelogPage }))
);
const GetStartedPage = lazy(() =>
  import('./pages/product/GetStartedPage').then((m) => ({ default: m.GetStartedPage }))
);

// Solutions template page (code-split)
const SolutionPage = lazy(() =>
  import('./pages/solutions/SolutionPage').then((m) => ({ default: m.SolutionPage }))
);

// Resources pages (code-split)
const DocsPage = lazy(() =>
  import('./pages/resources/DocsPage').then((m) => ({ default: m.DocsPage }))
);
const TutorialsPage = lazy(() =>
  import('./pages/resources/TutorialsPage').then((m) => ({ default: m.TutorialsPage }))
);
const ApiReferencePage = lazy(() =>
  import('./pages/resources/ApiReferencePage').then((m) => ({ default: m.ApiReferencePage }))
);
const BlogPage = lazy(() =>
  import('./pages/resources/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const FaqsPage = lazy(() =>
  import('./pages/resources/FaqsPage').then((m) => ({ default: m.FaqsPage }))
);

// Company pages & 404 (code-split)
const AboutPage = lazy(() =>
  import('./pages/company/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/company/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CareersPage = lazy(() =>
  import('./pages/company/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/company/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/company/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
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

  if (!loading && authenticated && projectCount > 0) {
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

            {/* Product */}
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/integrations" element={<IntegrationsPage />} />
            <Route path="/changelog" element={<ChangelogPage />} />
            <Route path="/get-started" element={<GetStartedPage />} />

            {/* Solutions */}
            {SOLUTIONS.map((sol) => (
              <Route
                key={sol.slug}
                path={sol.path}
                element={<SolutionPage config={sol} />}
              />
            ))}

            {/* Resources */}
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/tutorials" element={<TutorialsPage />} />
            <Route path="/tutorials/:slug" element={<TutorialsPage />} />
            <Route path="/api-reference" element={<ApiReferencePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPage />} />
            <Route path="/faqs" element={<FaqsPage />} />

            {/* Company */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
