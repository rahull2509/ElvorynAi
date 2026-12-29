import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderKanban, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { ElvorynLogo } from '../brand/ElvorynLogo';
import { MagneticButton } from '../ui/MagneticButton';
import type { PillNavItem } from '../ui/PillNav';
import { useAuth } from '../../context/AuthContext';
import { scrollToSection } from '../../hooks/useSmoothScroll';

const PillNav = lazy(() => import('../ui/PillNav'));

interface LandingNavbarProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onGetStarted: () => void;
}

const NAV_ITEMS = [
  { id: 'product', label: 'Product' },
  { id: 'explore', label: 'Explore' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'showcase', label: 'Examples' },
  { id: 'why', label: 'Why ElvorynAi' },
];

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  onOpenAuth,
  onGetStarted,
}) => {
  const { authenticated, user, projectCount } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('product');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktopNav, setIsDesktopNav] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );
  const manualScrollUntilRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktopNav(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const pillItems = useMemo<PillNavItem[]>(
    () => NAV_ITEMS.map((item) => ({ label: item.label, href: `#${item.id}` })),
    []
  );

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      setScrolled(window.scrollY > 48);

      if (Date.now() < manualScrollUntilRef.current) return;

      const triggerY = Math.min(window.innerHeight * 0.35, 320);
      let currentId = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentId = item.id;
        }
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    // Lock scroll-spy briefly so smooth scrolling doesn't jitter intermediate tabs
    manualScrollUntilRef.current = Date.now() + 950;
    scrollToSection(id);
  };

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'pt-3 px-4 sm:px-6' : 'pt-4 sm:pt-5 px-4 sm:px-8'
      )}
    >
      <div
        className={clsx(
          'mx-auto flex items-center justify-between transition-all duration-300',
          scrolled
            ? 'max-w-[1180px] rounded-full porcelain-glass shadow-paper px-4 sm:px-5 h-14'
            : 'max-w-[1320px] rounded-full bg-transparent px-2 h-14'
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="rounded-lg focus-visible:outline-offset-4"
          aria-label="ElvorynAi Home"
        >
          <ElvorynLogo size="md" tone={scrolled ? 'dark' : 'light'} />
        </a>

        {/* Desktop React Bits PillNav with elastic spring glide + clip-path ink inversion */}
        {isDesktopNav && (
          <div className="hidden lg:flex lg:flex-1 items-center justify-center px-4">
            <Suspense fallback={<div className="h-10 min-w-[440px]" aria-hidden="true" />}>
              <PillNav
              items={pillItems}
              activeHref={`#${activeId}`}
              onItemClick={(item, _idx, event) => {
                event.preventDefault();
                if (item.href?.startsWith('#')) {
                  handleNavClick(item.href.slice(1));
                }
              }}
              theme={scrolled ? 'light' : 'dark'}
              size="sm"
              surface="glass"
              itemStyle="plain"
              hoverEffect="glide"
              indicator="pill"
              bounce={0.35}
              stretch={0.55}
              intro={false}
              collapse="never"
              barColor={scrolled ? 'rgba(255, 255, 255, 0.96)' : 'rgba(27, 77, 184, 0.42)'}
              textColor={scrolled ? '#4A4E5D' : '#FFFFFF'}
              highlightColor={scrolled ? '#12131A' : '#FFFFFF'}
              highlightTextColor={scrolled ? '#FFFFFF' : '#12131A'}
              ariaLabel="Primary Navigation"
              style={
                {
                  '--pn-h': '42px',
                  '--pn-inner': '34px',
                  '--pn-pad': '4px',
                  '--pn-x': '16px',
                  '--pn-font': '13.5px',
                  '--pn-shadow': scrolled
                    ? '0 2px 10px -4px rgba(18, 19, 26, 0.08)'
                    : '0 8px 24px -10px rgba(14, 42, 112, 0.28)',
                  '--pn-edge': scrolled
                    ? 'rgba(18, 19, 26, 0.08)'
                    : 'rgba(255, 255, 255, 0.30)',
                  '--pn-rim': scrolled
                    ? 'rgba(255, 255, 255, 0.9)'
                    : 'rgba(255, 255, 255, 0.32)',
                } as React.CSSProperties
              }
            />
            </Suspense>
          </div>
        )}

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {authenticated && user ? (
            <>
              <Link
                to="/workspace"
                className={clsx(
                  'inline-flex items-center gap-2 h-9 px-3.5 rounded-full text-[13.5px] font-medium transition-colors border',
                  scrolled
                    ? 'text-ink bg-porcelain border-ink/10 hover:border-ink/25'
                    : 'text-white bg-white/15 border-white/25 hover:bg-white/25 backdrop-blur-md'
                )}
              >
                <FolderKanban
                  className={clsx('w-3.5 h-3.5', scrolled ? 'text-cobalt' : 'text-white')}
                />
                <span>Workspace</span>
                {projectCount > 0 && (
                  <span
                    className={clsx(
                      'inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full font-mono text-[11px] font-semibold',
                      scrolled ? 'bg-cobalt/10 text-cobalt' : 'bg-white text-ink'
                    )}
                  >
                    {projectCount}
                  </span>
                )}
              </Link>
              <MagneticButton
                size="sm"
                variant={scrolled ? 'dark' : 'secondary'}
                className="h-10"
                onClick={onGetStarted}
              >
                <span>New Project</span>
                <ArrowRight
                  className={clsx('w-3.5 h-3.5', scrolled ? 'text-white' : 'text-vermilion-text')}
                />
              </MagneticButton>
            </>
          ) : (
            <MagneticButton
              size="sm"
              variant={scrolled ? 'dark' : 'secondary'}
              className="h-10"
              onClick={() => onOpenAuth('signup')}
            >
              <span>Sign Up</span>
              <ArrowRight
                className={clsx('w-3.5 h-3.5', scrolled ? 'text-white' : 'text-vermilion-text')}
              />
            </MagneticButton>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={clsx(
            'md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors',
            scrolled
              ? 'bg-porcelain border-ink/10 text-ink'
              : 'bg-white/15 border-white/30 text-white backdrop-blur-md'
          )}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-2.5 mx-auto max-w-[1180px] rounded-3xl porcelain-card p-5 shadow-elevated"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={clsx(
                  'w-full text-left px-4 py-2.5 rounded-xl text-[15px] font-medium transition-colors',
                  activeId === item.id
                    ? 'bg-ink text-porcelain'
                    : 'text-ink hover:bg-limestone/80'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-ink/10 flex flex-col gap-2.5">
            {authenticated ? (
              <>
                <Link
                  to="/workspace"
                  onClick={() => setMobileOpen(false)}
                  className="w-full h-11 rounded-full bg-limestone text-ink font-medium text-[14px] flex items-center justify-center gap-2"
                >
                  <FolderKanban className="w-4 h-4 text-cobalt" />
                  Open Workspace ({projectCount})
                </Link>
                <MagneticButton
                  variant="accent"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    onGetStarted();
                  }}
                >
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </>
            ) : (
              <MagneticButton
                variant="accent"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
              >
                <span>Sign Up</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
