import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, FolderKanban, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { ElvorynLogo } from '../brand/ElvorynLogo';
import { useAuth } from '../../context/AuthContext';
import { MARKETING_NAV_LINKS } from './siteConfig';

interface MarketingNavbarProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export const MarketingNavbar: React.FC<MarketingNavbarProps> = ({ onOpenAuth }) => {
  const { pathname } = useLocation();
  const { authenticated, projectCount } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (to: string) => {
    if (to === '/solutions/developers') return pathname.startsWith('/solutions');
    if (to === '/docs') return pathname === '/docs' || pathname.startsWith('/tutorials') || pathname === '/api-reference';
    if (to === '/blog') return pathname.startsWith('/blog');
    return pathname === to;
  };

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-[1260px] rounded-full porcelain-glass shadow-paper px-4 sm:px-5 h-14 flex items-center justify-between gap-4">
        <Link
          to="/landing"
          className="rounded-lg focus-visible:outline-offset-4 shrink-0"
          aria-label="ElvorynAi Home"
        >
          <ElvorynLogo size="md" tone="dark" />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 rounded-full bg-alabaster/90 border border-ink/[0.08] p-1">
          {MARKETING_NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={clsx(
                  'px-4 h-8 inline-flex items-center rounded-full text-[13.5px] font-medium transition-colors',
                  active
                    ? 'bg-ink text-porcelain'
                    : 'text-graphite hover:text-ink hover:bg-porcelain'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          {authenticated ? (
            <Link
              to="/workspace"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-ink text-porcelain text-[13.5px] font-medium hover:bg-[#1E202C] transition-colors"
            >
              <FolderKanban className="w-3.5 h-3.5" />
              <span>Workspace</span>
              {projectCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-porcelain/15 font-mono text-[11px]">
                  {projectCount}
                </span>
              )}
            </Link>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="h-10 px-3.5 rounded-full text-[13.5px] font-medium text-graphite hover:text-ink hover:bg-alabaster transition-colors"
              >
                Sign In
              </button>
              <Link
                to="/get-started"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-ink text-porcelain text-[13.5px] font-medium hover:bg-[#1E202C] transition-colors"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-porcelain border border-ink/10 text-ink"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto md:hidden mt-2.5 mx-auto max-w-[1260px] rounded-3xl porcelain-card p-5 shadow-elevated"
        >
          <div className="flex flex-col gap-1">
            {MARKETING_NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={clsx(
                  'w-full px-4 py-3 rounded-xl text-[15px] font-medium transition-colors',
                  isActive(item.to)
                    ? 'bg-ink text-porcelain'
                    : 'text-ink hover:bg-limestone/80'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-ink/10 flex flex-col gap-2.5">
            {authenticated ? (
              <Link
                to="/workspace"
                className="w-full h-11 rounded-full bg-ink text-porcelain font-medium text-[14px] flex items-center justify-center gap-2"
              >
                <FolderKanban className="w-4 h-4" />
                Open Workspace ({projectCount})
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signin');
                  }}
                  className="w-full h-11 rounded-full bg-limestone text-ink font-medium text-[14px]"
                >
                  Sign In
                </button>
                <Link
                  to="/get-started"
                  className="w-full h-11 rounded-full bg-vermilion text-porcelain font-medium text-[14px] flex items-center justify-center gap-2 hover:bg-vermilion-hover transition-colors"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
