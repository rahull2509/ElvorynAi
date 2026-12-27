import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ElvorynLogo } from '../brand/ElvorynLogo';
import { scrollToSection } from '../../hooks/useSmoothScroll';
import { useAuth } from '../../context/AuthContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface LandingFooterProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onStartBuilding: () => void;
}

const LIFT_SPECS = {
  n: { y: -6, rotation: 0.6, x: 0, at: 0 },
  A: { y: -28, rotation: -2.4, x: 2, at: 0.08 },
  i: { y: -64, rotation: 3.2, x: 4, at: 0.16 },
} as const;

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onOpenAuth,
  onStartBuilding,
}) => {
  const { authenticated } = useAuth();
  const reducedMotion = useReducedMotion();
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wordmarkWrapRef.current;
    if (!wrapper) return;

    const liftKeys = Object.keys(LIFT_SPECS) as Array<keyof typeof LIFT_SPECS>;
    const targets = liftKeys
      .map((key) => ({
        key,
        el: wrapper.querySelector<HTMLElement>(`[data-lift="${key}"]`),
      }))
      .filter((item): item is { key: keyof typeof LIFT_SPECS; el: HTMLElement } =>
        Boolean(item.el)
      );

    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.set(
        targets.map((t) => t.el),
        { transformOrigin: '50% 100%' }
      );

      const isCompact = window.matchMedia('(max-width: 639px)').matches;
      const scaleFactor = isCompact ? 0.38 : 1;

      if (reducedMotion) {
        targets.forEach(({ key, el }) => {
          const spec = LIFT_SPECS[key];
          gsap.set(el, {
            y: spec.y * scaleFactor,
            rotation: spec.rotation,
            x: spec.x * scaleFactor,
          });
        });
        return;
      }

      // Smooth scroll-linked weightless lift with inertial follow
      const liftTl = gsap.timeline({ paused: true });
      targets.forEach(({ key, el }) => {
        const spec = LIFT_SPECS[key];
        liftTl.to(
          el,
          {
            y: spec.y * scaleFactor,
            rotation: spec.rotation,
            x: spec.x * scaleFactor,
            ease: 'sine.out',
            duration: 1 - spec.at,
          },
          spec.at
        );
      });

      let targetProgress = 0;
      let currentProgress = 0;
      let tickerActive = false;

      const tick = () => {
        const ratio = 1 - Math.pow(1 - 0.1, gsap.ticker.deltaRatio());
        currentProgress += (targetProgress - currentProgress) * ratio;
        if (Math.abs(targetProgress - currentProgress) < 0.001) {
          currentProgress = targetProgress;
          gsap.ticker.remove(tick);
          tickerActive = false;
        }
        liftTl.progress(currentProgress);
      };

      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top+=15% bottom',
        end: 'bottom bottom',
        onUpdate: (self) => {
          targetProgress = self.progress;
          if (!tickerActive) {
            tickerActive = true;
            gsap.ticker.add(tick);
          }
        },
      });

      // Weightless continuous ambient bobbing while footer is visible
      const bobTl = gsap.timeline({ paused: true, repeat: -1 });
      targets.forEach(({ el }, idx) => {
        const bobEl = el.querySelector<HTMLElement>('[data-bob]');
        if (!bobEl) return;
        bobTl.to(
          bobEl,
          {
            y: (-3 - idx * 1.5) * scaleFactor,
            rotation: idx % 2 ? 1.2 : -1.2,
            transformOrigin: '50% 100%',
            duration: 2.3 + idx * 0.45,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: 1,
          },
          idx * 0.35
        );
      });

      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          if (self.isActive) bobTl.play();
          else bobTl.pause();
        },
      });

      return () => {
        if (tickerActive) gsap.ticker.remove(tick);
      };
    }, wrapper);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      className="relative overflow-hidden border-t border-ink/[0.08]"
      style={{
        background:
          'radial-gradient(75% 110% at 88% 72%, rgba(122, 186, 255, 0.72) 0%, rgba(168, 212, 255, 0.46) 44%, rgba(235, 244, 255, 0.15) 75%, transparent 100%), radial-gradient(60% 80% at 22% 85%, rgba(212, 232, 255, 0.65) 0%, rgba(247, 245, 240, 0) 75%), linear-gradient(180deg, #FBF9F5 0%, #EEF4FD 42%, #DCEBFE 100%)',
      }}
    >
      {/* Lightweight SVG pattern dot matrix (replaces 120 DOM circle elements with 3 nodes) */}
      <svg
        viewBox="0 0 430 190"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-8 w-[340px] sm:w-[480px] opacity-85"
      >
        <defs>
          <pattern id="footer-dot-matrix" width="28" height="22" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="11" r="1.8" fill="#FFFFFF" fillOpacity="0.65" />
          </pattern>
          <radialGradient id="footer-dot-fade" cx="25%" cy="75%" r="75%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="footer-dot-mask">
            <rect width="430" height="190" fill="url(#footer-dot-fade)" />
          </mask>
        </defs>
        <rect
          width="430"
          height="190"
          fill="url(#footer-dot-matrix)"
          mask="url(#footer-dot-mask)"
        />
      </svg>

      {/* Upper Editorial Navigation Columns */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 pt-14 sm:pt-16 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <ElvorynLogo size="md" showTagline />
            <p className="mt-4 text-[14.5px] leading-relaxed text-graphite max-w-[38ch]">
              Your AI-powered workspace for creating, customizing, and bringing digital ideas to life.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite font-semibold mb-3.5">
              Product
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink/85">
              {[
                { id: 'product', label: 'Product' },
                { id: 'explore', label: 'Explore' },
                { id: 'how-it-works', label: 'How It Works' },
                { id: 'showcase', label: 'Examples' },
                { id: 'why', label: 'Why ElvorynAi' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-cobalt transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite font-semibold mb-3.5">
              Workspace
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink/85">
              <li>
                <button
                  type="button"
                  onClick={onStartBuilding}
                  className="hover:text-cobalt transition-colors"
                >
                  Open Prompt Composer
                </button>
              </li>
              {authenticated ? (
                <li>
                  <Link
                    to="/workspace"
                    className="hover:text-cobalt transition-colors"
                  >
                    Your Projects Workspace
                  </Link>
                </li>
              ) : (
                <>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signin')}
                      className="hover:text-cobalt transition-colors"
                    >
                      Sign In
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup')}
                      className="hover:text-cobalt transition-colors"
                    >
                      Sign Up
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Monumental Antigravity-Style Wide Floating Wordmark */}
      <div
        ref={wordmarkWrapRef}
        aria-hidden="true"
        className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 pt-16 sm:pt-24 pb-8 sm:pb-12 select-none"
      >
        <div
          className="flex items-baseline justify-center font-wordmark font-medium tracking-[-0.02em] leading-[0.88] text-[#121317] text-[clamp(3.6rem,16vw,14.5rem)]"
        >
          <span>Elvory</span>
          <span data-lift="n" className="inline-block will-change-transform">
            <span data-bob className="inline-block">
              n
            </span>
          </span>
          <span
            data-lift="A"
            className="inline-block pl-[0.02em] will-change-transform"
          >
            <span data-bob className="inline-block">
              A
            </span>
          </span>
          <span
            data-lift="i"
            className="inline-block pl-[0.015em] will-change-transform"
          >
            <span data-bob className="inline-block">
              i
            </span>
          </span>
        </div>
      </div>

      {/* Bottom Legal / Navigation Bar */}
      <div className="relative z-10 border-t border-ink/[0.08]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-ink">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-display font-semibold text-[15px] text-ink">
              Elvoryn<span className="text-vermilion-text">Ai</span>
            </span>
            <button
              type="button"
              onClick={() => scrollToSection('product')}
              className="hover:text-ink transition-colors"
            >
              Product
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('explore')}
              className="hover:text-ink transition-colors"
            >
              Explore
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('showcase')}
              className="hover:text-ink transition-colors"
            >
              Examples
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('why')}
              className="hover:text-ink transition-colors"
            >
              Why ElvorynAi
            </button>
          </div>

          <div className="flex items-center gap-4 text-[12.5px] text-graphite">
            <span>© {new Date().getFullYear()} ElvorynAi</span>
            <span className="hidden sm:inline font-mono text-[11px]">
              Dream it · Prompt it · Build it
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
