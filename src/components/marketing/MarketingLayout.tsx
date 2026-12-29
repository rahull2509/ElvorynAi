import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MarketingNavbar } from './MarketingNavbar';
import { MarketingFooter } from './MarketingFooter';
import { SeoMeta } from './SeoMeta';

const AuthModal = lazy(() => import('../auth/AuthModal'));

interface MarketingLayoutProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  children: React.ReactNode;
}

export const MarketingLayout: React.FC<MarketingLayoutProps> = ({
  title,
  description,
  path,
  noindex,
  children,
}) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const handleOpenAuth = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-alabaster text-ink flex flex-col">
      <SeoMeta title={title} description={description} path={path} noindex={noindex} />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <MarketingNavbar onOpenAuth={handleOpenAuth} />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>

      <MarketingFooter />

      {authModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            open={authModalOpen}
            initialMode={authMode}
            pendingPrompt={null}
            onClose={() => setAuthModalOpen(false)}
            onSuccess={() => {
              setAuthModalOpen(false);
              navigate('/workspace');
            }}
          />
        </Suspense>
      )}
    </div>
  );
};
