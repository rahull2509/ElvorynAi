import React, { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { ProductShowcase } from '../components/landing/ProductShowcase';
import { ExploreCategories } from '../components/landing/ExploreCategories';
import { HowItWorks } from '../components/landing/HowItWorks';
import { ShowcaseGallery } from '../components/landing/ShowcaseGallery';
import { WhyElvorynAi } from '../components/landing/WhyElvorynAi';
import { FinalCTA } from '../components/landing/FinalCTA';
import { LandingFooter } from '../components/landing/LandingFooter';
import { useAuth } from '../context/AuthContext';
import { useSmoothScroll, scrollToSection } from '../hooks/useSmoothScroll';
import { api } from '../lib/api';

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

        <ProductShowcase />

        <ExploreCategories onUsePrompt={handleUseExamplePrompt} />

        <HowItWorks />

        <ShowcaseGallery onUsePrompt={handleUseExamplePrompt} />

        <WhyElvorynAi />

        <FinalCTA onStartBuilding={handleGetStarted} />
      </main>

      <LandingFooter
        onOpenAuth={handleOpenAuth}
        onStartBuilding={handleGetStarted}
      />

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
