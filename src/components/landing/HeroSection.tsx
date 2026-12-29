import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { PromptComposer } from './PromptComposer';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToSection } from '../../hooks/useSmoothScroll';

const GradientWaves = lazy(() => import('./GradientWaves'));

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGL2RenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class WavesErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const WavesStaticFallback: React.FC = () => (
  <div
    className="absolute inset-0 pointer-events-none"
    style={{
      background:
        'linear-gradient(180deg, #1B4DB8 0%, #2266EE 38%, #4C8AF5 70%, #EDF3FE 89%, #F7F5F0 100%)',
    }}
  />
);

interface HeroSectionProps {
  prompt: string;
  onPromptChange: (next: string) => void;
  onSubmitPrompt: (promptText: string) => Promise<void> | void;
  isSubmitting: boolean;
  statusText: string | null;
  error: string | null;
  composerHighlighted: boolean;
  textareaRef: React.RefObject<HTMLTextAreaElement>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  prompt,
  onPromptChange,
  onSubmitPrompt,
  isSubmitting,
  statusText,
  error,
  composerHighlighted,
  textareaRef,
}) => {
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  // Defer WebGL shader setup slightly so initial Hero paint (FCP/LCP) happens without main-thread contention
  useEffect(() => {
    setIsMobileView(window.matchMedia('(max-width: 767px)').matches);
    if (!detectWebGL()) return;
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setWebglReady(true);
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(enable, { timeout: 350 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(enable, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[86svh] sm:min-h-[92svh] flex flex-col justify-center items-center pt-24 sm:pt-32 pb-14 sm:pb-24 overflow-hidden"
    >
      {/* GradientWaves WebGL Backdrop + Static Fallback */}
      <div className="absolute inset-0 z-0">
        <WavesStaticFallback />
        {webglReady && (
          <WavesErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <div className="absolute inset-0">
                <GradientWaves
                  lightMode={true}
                  horizonColor="#D6E4FD"
                  waveColor="#2E74F0"
                  crestColor="#FFFFFF"
                  backgroundColor="transparent"
                  amplitude={2.6}
                  swell={26}
                  lightAngle={150}
                  speed={0.46}
                  sheen={0.3}
                  relief={1.0}
                  brightness={0.95}
                  opacity={0.85}
                  quality={isMobileView ? 'low' : 'medium'}
                  dpr={isMobileView ? 1.25 : 1.5}
                  paused={reducedMotion}
                />
              </div>
            </Suspense>
          </WavesErrorBoundary>
        )}
        {/* Seamless transition into alabaster #F7F5F0 below */}
        <div
          className="absolute inset-x-0 bottom-0 h-36 sm:h-40 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(247,245,240,0) 0%, rgba(247,245,240,0.78) 64%, #F7F5F0 100%)',
          }}
        />
      </div>

      {/* Centered Editorial Hero Composition */}
      <div className="relative z-10 w-full mx-auto max-w-[1120px] px-4 sm:px-8 text-center">
        <h1 className="mx-auto font-display font-semibold text-white tracking-[-0.032em] leading-[1.08] text-[36px] sm:text-[54px] lg:text-[64px] max-w-[22ch]">
          Dream it. Prompt it.{' '}
          <br className="hidden sm:inline" />
          <span className="inline-block whitespace-nowrap font-serif italic font-normal text-white underline decoration-vermilion-bright decoration-2 underline-offset-8">
            Build it.
          </span>
        </h1>

        <p className="mx-auto mt-4 sm:mt-5 text-[15.5px] sm:text-[18px] leading-[1.6] text-white/95 max-w-[54ch]">
          Describe your idea. ElvorynAi turns your vision into a working application that you can explore, customize, and refine in your development workspace.
        </p>

        {/* Centered Prompt Composer */}
        <div id="prompt-composer" className="w-full mt-7 sm:mt-10">
          <PromptComposer
            value={prompt}
            onChange={onPromptChange}
            onSubmit={onSubmitPrompt}
            onExploreClick={() => scrollToSection('product')}
            isSubmitting={isSubmitting}
            statusText={statusText}
            error={error}
            highlighted={composerHighlighted}
            textareaRef={textareaRef}
          />
        </div>
      </div>
    </section>
  );
};
