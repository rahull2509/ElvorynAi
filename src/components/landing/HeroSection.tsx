import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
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
        'linear-gradient(180deg, #2266EE 0%, #52A0FF 36%, #CBE8FF 72%, #EEF7FF 89%, #F7F5F0 100%)',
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
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    setWebglReady(detectWebGL());
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[90vh] sm:min-h-[94vh] flex flex-col justify-center items-center pt-28 sm:pt-32 pb-20 sm:pb-24 overflow-hidden"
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
                  horizonColor="#E0F2FE"
                  waveColor="#0284C7"
                  crestColor="#FFFFFF"
                  backgroundColor="transparent"
                  amplitude={2.8}
                  swell={28}
                  lightAngle={150}
                  speed={0.5}
                  sheen={0.35}
                  relief={1.2}
                  brightness={0.95}
                  opacity={0.88}
                  paused={reducedMotion}
                />
              </div>
            </Suspense>
          </WavesErrorBoundary>
        )}
        {/* Smooth daylight transition into alabaster #F7F5F0 below */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(247,245,240,0) 0%, rgba(247,245,240,0.82) 68%, #F7F5F0 100%)',
          }}
        />
      </div>

      {/* Centered Editorial Hero Composition */}
      <div className="relative z-10 w-full mx-auto max-w-[1120px] px-4 sm:px-8 text-center">
        <h1 className="hero-reveal mx-auto font-display font-semibold text-white tracking-[-0.032em] leading-[1.06] text-[36px] sm:text-[54px] lg:text-[64px] max-w-[18ch] drop-shadow-[0_2px_18px_rgba(20,72,168,0.2)]">
          Turn bold ideas into{' '}
          <span className="font-serif italic font-normal text-[#FFF6F0] underline decoration-vermilion/90 decoration-2 underline-offset-8">
            living software.
          </span>
        </h1>

        <p className="hero-reveal mx-auto mt-5 text-[15.5px] sm:text-[18px] leading-[1.6] text-white/95 max-w-[54ch] drop-shadow-[0_1px_12px_rgba(20,72,168,0.18)]">
          Describe your application in plain language. ElvorynAi generates real
          source files with visual token controls and an interactive live preview.
        </p>

        {/* Centered Signature Prompt Studio */}
        <div id="prompt-composer" className="hero-reveal w-full mt-8 sm:mt-10">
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
