import React from 'react';
import { Link } from 'react-router-dom';
import { ElvorynLogo } from '../brand/ElvorynLogo';
import { scrollToSection } from '../../hooks/useSmoothScroll';
import { useAuth } from '../../context/AuthContext';

interface LandingFooterProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onStartBuilding: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onOpenAuth,
  onStartBuilding,
}) => {
  const { authenticated } = useAuth();

  return (
    <footer
      className="relative overflow-hidden border-t border-ink/[0.08]"
      style={{
        background:
          'radial-gradient(68% 92% at 88% 82%, rgba(34, 102, 238, 0.12) 0%, rgba(34, 102, 238, 0.04) 48%, transparent 100%), linear-gradient(180deg, #F7F5F0 0%, #F2F5FC 56%, #EDF3FE 100%)',
      }}
    >
      {/* Lightweight SVG pattern dot matrix */}
      <svg
        viewBox="0 0 430 190"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-8 w-[340px] sm:w-[480px] opacity-85"
      >
        <defs>
          <pattern id="footer-dot-matrix" width="28" height="22" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="11" r="1.8" fill="#2266EE" fillOpacity="0.14" />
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
            <h3 className="text-[11.5px] uppercase tracking-[0.12em] text-graphite font-semibold mb-3.5">
              Product
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink/90">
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
                    className="hover:text-cobalt-deep transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11.5px] uppercase tracking-[0.12em] text-graphite font-semibold mb-3.5">
              Workspace
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink/90">
              <li>
                <button
                  type="button"
                  onClick={onStartBuilding}
                  className="hover:text-cobalt-deep transition-colors"
                >
                  Open Prompt Composer
                </button>
              </li>
              {authenticated ? (
                <li>
                  <Link
                    to="/workspace"
                    className="hover:text-cobalt-deep transition-colors"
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
                      className="hover:text-cobalt-deep transition-colors"
                    >
                      Sign In
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup')}
                      className="hover:text-cobalt-deep transition-colors"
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

      {/* Monumental Wordmark */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 pt-12 sm:pt-16 pb-10 sm:pb-14 select-none"
      >
        <div
          className="flex items-baseline justify-center font-wordmark font-medium tracking-[-0.02em] leading-[0.9] text-ink text-[clamp(3.6rem,15.5vw,13.5rem)]"
        >
          ElvorynAi
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-ink/[0.08]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-ink">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-[15px] text-ink">
              Elvoryn<span className="text-vermilion-text">Ai</span>
            </span>
            <span className="text-graphite">·</span>
            <span className="text-[12.5px] text-graphite">
              Dream it · Prompt it · Build it
            </span>
          </div>

          <div className="flex items-center gap-4 text-[12.5px] text-graphite">
            <span>© {new Date().getFullYear()} ElvorynAi</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-medium text-ink hover:text-cobalt-deep transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
