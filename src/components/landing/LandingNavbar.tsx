import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderKanban, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { ElvorynLogo } from '../brand/ElvorynLogo';
import { MagneticButton } from '../ui/MagneticButton';
import { useAuth } from '../../context/AuthContext';
import { scrollToSection } from '../../hooks/useSmoothScroll';

interface LandingNavbarProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onGetStarted: () => void;
}

const NAV_ITEMS = [
  { id: 'product', label: 'Product' },
  { id: 'capabilities', label: 'Features' },
  { id: 'explore', label: 'Explore' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'why', label: 'Developers' },
];

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  onOpenAuth,
  onGetStarted,
}) => {
  const { authenticated, user, projectCount } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('product');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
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
    scrollToSection(id);
  };

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'pt-3 px-4 sm:px-6' : 'pt-4 sm:pt-5 px-4 sm:px-8'
      )}
    >
      <nav
        aria-label="Primary Navigation"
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

        {/* Desktop Links inside subtle glass rail at top, solid porcelain rail on scroll */}
        <ul
          className={clsx(
            'hidden lg:flex items-center gap-1 rounded-full px-1.5 py-1 transition-all duration-300 border',
            scrolled
              ? 'bg-porcelain/75 border-ink/[0.07]'
              : 'bg-white/[0.12] border-white/25 backdrop-blur-md'
          )}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={clsx(
                    'px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200',
                    scrolled
                      ? isActive
                        ? 'bg-ink text-porcelain'
                        : 'text-graphite hover:text-ink hover:bg-ink/[0.045]'
                      : 'text-white/90 hover:text-white hover:bg-white/15'
                  )}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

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
                variant={scrolled ? 'primary' : 'secondary'}
                onClick={onGetStarted}
              >
                <span>New Project</span>
                <ArrowRight className="w-3.5 h-3.5 text-vermilion" />
              </MagneticButton>
            </>
          ) : (
            <>
              <MagneticButton
                size="sm"
                variant={scrolled ? 'primary' : 'secondary'}
                onClick={() => onOpenAuth('signup')}
              >
                <span>Sign Up</span>
                <ArrowRight
                  className={clsx('w-3.5 h-3.5', scrolled ? 'text-white' : 'text-vermilion')}
                />
              </MagneticButton>
            </>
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
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2.5 mx-auto max-w-[1180px] rounded-3xl porcelain-card p-5 shadow-elevated">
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
        </div>
      )}
    </header>
  );
};
