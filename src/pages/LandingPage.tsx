import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { useAuth } from '../context/AuthContext';
import { useSmoothScroll, scrollToSection } from '../hooks/useSmoothScroll';
import { api } from '../lib/api';

const ProductShowcase = lazy(() =>
  import('../components/landing/ProductShowcase').then((m) => ({ default: m.ProductShowcase }))
);
const ExploreCategories = lazy(() =>
  import('../components/landing/ExploreCategories').then((m) => ({ default: m.ExploreCategories }))
);
const HowItWorks = lazy(() =>
  import('../components/landing/HowItWorks').then((m) => ({ default: m.HowItWorks }))
);
const ShowcaseGallery = lazy(() =>
  import('../components/landing/ShowcaseGallery').then((m) => ({ default: m.ShowcaseGallery }))
);
const WhyElvorynAi = lazy(() =>
  import('../components/landing/WhyElvorynAi').then((m) => ({ default: m.WhyElvorynAi }))
);
const FinalCTA = lazy(() =>
  import('../components/landing/FinalCTA').then((m) => ({ default: m.FinalCTA }))
);
const LandingFooter = lazy(() =>
  import('../components/landing/LandingFooter').then((m) => ({ default: m.LandingFooter }))
);
const AuthModal = lazy(() => import('../components/auth/AuthModal'));

export const LandingPage: React.FC = () => {
  useSmoothScroll(true);

  const navigate = useNavigate();
  const { authenticated, pendingPrompt, setPendingPrompt, incrementProjectCount } = useAuth();

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [prompt, setPrompt] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusText, setStatusText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [composerHighlighted, setComposerHighlighted] = useState(false);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');

  // Support direct hash links (e.g. /#explore) once lazy section chunks mount
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(hash);
      if (target) {
        window.clearInterval(timer);
        scrollToSection(hash);
      } else if (++tries > 20) {
        window.clearInterval(timer);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  const focusComposerWithHighlight = useCallback(() => {
    scrollToSection('top', 0);
    setComposerHighlighted(true);
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 350);
    window.setTimeout(() => {
      setComposerHighlighted(false);
    }, 1100);
  }, []);

  const handleUseExamplePrompt = useCallback(
    (examplePrompt: string) => {
      setPrompt(examplePrompt);
      setError(null);
      focusComposerWithHighlight();
    },
    [focusComposerWithHighlight]
  );

  const runProjectCreationWorkflow = useCallback(
    async (promptText: string) => {
      setError(null);
      setIsSubmitting(true);
      setStatusText('Creating project in your workspace...');
      try {
        const { project } = await api.createProject(promptText);
        setStatusText(`Generating application files for "${project.name}"...`);
        await api.generateProject(project.id, promptText);
        incrementProjectCount();
        setPendingPrompt(null);
        navigate(`/workspace/${project.id}`);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to create project right now. Please try again.'
        );
      } finally {
        setIsSubmitting(false);
        setStatusText(null);
      }
    },
    [incrementProjectCount, navigate, setPendingPrompt]
  );

  const handleSubmitPrompt = useCallback(
    async (promptText: string) => {
      if (!authenticated) {
        // Scenario E: Preserve prompt and authenticate via real auth flow first
        setPendingPrompt(promptText);
        setAuthMode('signup');
        setAuthModalOpen(true);
        return;
      }
      await runProjectCreationWorkflow(promptText);
    },
    [authenticated, runProjectCreationWorkflow, setPendingPrompt]
  );

  const handleOpenAuth = useCallback((mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  }, []);

  const handleGetStarted = useCallback(() => {
    if (prompt.trim().length >= 4) {
      void handleSubmitPrompt(prompt.trim());
      return;
    }
    focusComposerWithHighlight();
  }, [focusComposerWithHighlight, handleSubmitPrompt, prompt]);

  const handleAuthSuccess = useCallback(async () => {
    setAuthModalOpen(false);
    if (pendingPrompt) {
      await runProjectCreationWorkflow(pendingPrompt);
    } else {
      navigate('/workspace');
    }
  }, [navigate, pendingPrompt, runProjectCreationWorkflow]);

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <LandingNavbar
        onOpenAuth={handleOpenAuth}
        onGetStarted={handleGetStarted}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          prompt={prompt}
          onPromptChange={(val) => {
            setPrompt(val);
            if (error) setError(null);
          }}
          onSubmitPrompt={handleSubmitPrompt}
          isSubmitting={isSubmitting}
          statusText={statusText}
          error={error}
          composerHighlighted={composerHighlighted}
          textareaRef={textareaRef}
        />

        <div className="below-fold-defer">
          <Suspense fallback={<div id="product" className="min-h-[680px]" aria-hidden="true" />}>
            <ProductShowcase />
          </Suspense>

          <Suspense fallback={<div id="explore" className="min-h-[620px]" aria-hidden="true" />}>
            <ExploreCategories onUsePrompt={handleUseExamplePrompt} />
          </Suspense>

          <Suspense fallback={<div id="how-it-works" className="min-h-[540px]" aria-hidden="true" />}>
            <HowItWorks />
          </Suspense>

          <Suspense fallback={<div id="showcase" className="min-h-[680px]" aria-hidden="true" />}>
            <ShowcaseGallery onUsePrompt={handleUseExamplePrompt} />
          </Suspense>

          <Suspense fallback={<div id="why" className="min-h-[580px]" aria-hidden="true" />}>
            <WhyElvorynAi />
          </Suspense>

          <Suspense fallback={<div className="min-h-[380px]" aria-hidden="true" />}>
            <FinalCTA onStartBuilding={handleGetStarted} />
          </Suspense>
        </div>
      </main>

      <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
        <LandingFooter
          onOpenAuth={handleOpenAuth}
          onStartBuilding={handleGetStarted}
        />
      </Suspense>

      {authModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            open={authModalOpen}
            initialMode={authMode}
            pendingPrompt={pendingPrompt}
            onClose={() => setAuthModalOpen(false)}
            onSuccess={handleAuthSuccess}
          />
        </Suspense>
      )}
    </div>
  );
};
