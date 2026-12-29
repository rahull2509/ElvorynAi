import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { ElvorynLogo } from '../brand/ElvorynLogo';
import { FOOTER_GROUPS } from './siteConfig';

interface MarketingFooterProps {
  onStartBuilding?: () => void;
}

export const MarketingFooter: React.FC<MarketingFooterProps> = ({ onStartBuilding }) => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <footer
      className="relative overflow-hidden border-t border-ink/[0.08]"
      style={{
        background:
          'radial-gradient(68% 92% at 88% 82%, rgba(34, 102, 238, 0.12) 0%, rgba(34, 102, 238, 0.04) 48%, transparent 100%), linear-gradient(180deg, #F7F5F0 0%, #F2F5FC 56%, #EDF3FE 100%)',
      }}
    >
      {/* Subtle architectural dot matrix */}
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

      {/* Brand Lead + Prominent Get Started CTA + 4 Navigation Columns */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 pt-14 sm:pt-16 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-ink/[0.08]">
          <div className="max-w-[42ch]">
            <Link to="/landing" className="inline-flex rounded-lg focus-visible:outline-offset-4">
              <ElvorynLogo size="md" showTagline />
            </Link>
            <p className="mt-3.5 text-[14.5px] leading-relaxed text-graphite">
              Turn short prompts into editable HTML, CSS, and JavaScript starter
              projects, refine visual tokens, and inspect live previews in one workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {onStartBuilding ? (
              <button
                type="button"
                onClick={onStartBuilding}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-cobalt text-porcelain text-[14px] font-medium hover:bg-cobalt-deep transition-colors shadow-[0_1px_2px_rgba(27,77,184,0.22),0_10px_24px_-10px_rgba(34,102,238,0.38)]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-cobalt text-porcelain text-[14px] font-medium hover:bg-cobalt-deep transition-colors shadow-[0_1px_2px_rgba(27,77,184,0.22),0_10px_24px_-10px_rgba(34,102,238,0.38)]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              to="/docs"
              className="inline-flex items-center h-11 px-5 rounded-full bg-porcelain text-ink border border-ink/12 text-[14px] font-medium hover:border-ink/25 transition-colors"
            >
              Read Docs
            </Link>
          </div>
        </div>

        {/* 4-column desktop / 2-column tablet / accordion mobile */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-8 lg:gap-10">
          {FOOTER_GROUPS.map((group) => {
            const isOpen = Boolean(openGroups[group.id]);
            return (
              <div
                key={group.id}
                className="border-b border-ink/[0.08] sm:border-none py-3.5 sm:py-0"
              >
                {/* Mobile accordion trigger */}
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  aria-controls={`footer-group-${group.id}`}
                  className="sm:hidden w-full flex items-center justify-between text-left py-1.5 text-[12px] uppercase tracking-[0.12em] font-semibold text-ink"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={clsx(
                      'w-4 h-4 text-graphite transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                  />
                </button>

                {/* Tablet/Desktop static heading */}
                <h3 className="hidden sm:block text-[11.5px] uppercase tracking-[0.12em] text-graphite font-semibold mb-4">
                  {group.title}
                </h3>

                <ul
                  id={`footer-group-${group.id}`}
                  className={clsx(
                    'space-y-2.5 text-[14px] text-ink/90 mt-2.5 sm:mt-0',
                    isOpen ? 'block' : 'hidden sm:block'
                  )}
                >
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="inline-block py-0.5 hover:text-cobalt-deep transition-colors rounded focus-visible:outline-offset-2"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Static Monumental Wordmark */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 pt-8 sm:pt-12 pb-8 sm:pb-12 select-none"
      >
        <div className="flex items-baseline justify-center font-wordmark font-medium tracking-[-0.02em] leading-[0.9] text-ink text-[clamp(3.6rem,15.5vw,13.5rem)]">
          ElvorynAi
        </div>
      </div>

      {/* Bottom Legal & Utility Bar */}
      <div className="relative z-10 border-t border-ink/[0.08]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-ink">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display font-semibold text-[15px] text-ink">
              Elvoryn<span className="text-vermilion-text">Ai</span>
            </span>
            <span className="text-graphite" aria-hidden="true">·</span>
            <span className="text-[12.5px] text-graphite">
              Dream it · Prompt it · Build it
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-graphite">
            <Link to="/privacy" className="hover:text-cobalt-deep transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-cobalt-deep transition-colors">
              Terms
            </Link>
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
