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
    <footer className="border-t border-ink/[0.09] bg-silk">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <ElvorynLogo size="md" showTagline />
            <p className="mt-4 text-[14.5px] leading-relaxed text-graphite max-w-[38ch]">
              A web application studio for turning short briefs into editable
              HTML, CSS, and JavaScript starter projects with visual controls
              and a sandboxed live preview.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite font-semibold mb-3.5">
              Sections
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
                    className="hover:text-vermilion transition-colors"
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
                  className="hover:text-vermilion transition-colors"
                >
                  Open Prompt Composer
                </button>
              </li>
              {authenticated ? (
                <li>
                  <Link
                    to="/workspace"
                    className="hover:text-vermilion transition-colors"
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
                      className="hover:text-vermilion transition-colors"
                    >
                      Sign In
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup')}
                      className="hover:text-vermilion transition-colors"
                    >
                      Sign Up
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-graphite">
          <span>© {new Date().getFullYear()} ElvorynAi. All rights reserved.</span>
          <span className="font-mono text-[11.5px]">
            Dream it · Prompt it · Build it
          </span>
        </div>
      </div>
    </footer>
  );
};
