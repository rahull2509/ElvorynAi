import React, { Suspense, lazy, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, FolderKanban, Sparkles } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import { PageHero, SectionHeading } from '../../components/marketing/MarketingUI';
import { useAuth } from '../../context/AuthContext';

const AuthModal = lazy(() => import('../../components/auth/AuthModal'));

const STEPS = [
  {
    num: '01',
    title: 'Create or access your workspace account',
    detail:
      'Use your email and password to create a session backed by HttpOnly cookies and salted scrypt hashing.',
  },
  {
    num: '02',
    title: 'Describe what you want to build',
    detail:
      'Head to the landing prompt composer or pick one of the curated category prompts under Explore.',
  },
  {
    num: '03',
    title: 'Inspect and refine generated files',
    detail:
      'Review index.html, styles.css, app.js, and elvoryn.config.json, tweak visual tokens, and test in the live preview.',
  },
];

export const GetStartedPage: React.FC = () => {
  const { authenticated, projectCount } = useAuth();
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');

  return (
    <MarketingLayout
      title="Get Started"
      description="Step-by-step onboarding for ElvorynAi. Create an account, open the prompt composer, and scaffold your first editable web app starter."
      path="/get-started"
    >
      <PageHero
        eyebrow="Product · Get Started"
        title="Your first project takes"
        accent="three clear steps."
        description="Use your existing ElvorynAi account—or create a new one right here—to launch the prompt composer and manage projects inside /workspace."
        breadcrumbs={[{ label: 'Product' }, { label: 'Get Started' }]}
        actions={
          authenticated ? (
            <>
              <Link
                to="/workspace"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-cobalt text-porcelain text-[14px] font-medium hover:bg-cobalt-deep transition-colors"
              >
                <FolderKanban className="w-4 h-4" />
                <span>Open Workspace ({projectCount})</span>
              </Link>
              <Link
                to="/landing"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-porcelain text-ink border border-ink/12 text-[14px] font-medium hover:border-ink/25 transition-colors"
              >
                <span>Open Prompt Composer</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthOpen(true);
                }}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-vermilion text-porcelain text-[14px] font-medium hover:bg-vermilion-hover transition-colors"
              >
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setAuthOpen(true);
                }}
                className="inline-flex items-center h-11 px-5 rounded-full bg-porcelain text-ink border border-ink/12 text-[14px] font-medium hover:border-ink/25 transition-colors"
              >
                Sign In
              </button>
            </>
          )
        }
      />

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading
            eyebrow="Onboarding Checklist"
            title="Start building"
            accent="without friction."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <article
                key={s.num}
                className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-7 shadow-paper flex flex-col gap-3"
              >
                <span className="font-mono text-[12px] font-semibold text-cobalt-deep">
                  STEP {s.num}
                </span>
                <h2 className="font-display font-semibold text-[20px] text-ink leading-snug">
                  {s.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-graphite">{s.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/docs"
              className="rounded-2xl bg-limestone border border-ink/[0.08] p-5 flex items-center gap-3.5 hover:border-cobalt/35 transition-colors"
            >
              <BookOpen className="w-5 h-5 text-cobalt-deep shrink-0" />
              <div>
                <div className="font-display font-semibold text-[15.5px] text-ink">Documentation</div>
                <div className="text-[13px] text-graphite">Architecture, auth, and troubleshooting</div>
              </div>
            </Link>
            <Link
              to="/tutorials"
              className="rounded-2xl bg-limestone border border-ink/[0.08] p-5 flex items-center gap-3.5 hover:border-cobalt/35 transition-colors"
            >
              <Sparkles className="w-5 h-5 text-vermilion-text shrink-0" />
              <div>
                <div className="font-display font-semibold text-[15.5px] text-ink">Step-by-Step Tutorials</div>
                <div className="text-[13px] text-graphite">Learn visual tokens & prompt refinements</div>
              </div>
            </Link>
            <Link
              to="/landing#explore"
              className="rounded-2xl bg-limestone border border-ink/[0.08] p-5 flex items-center gap-3.5 hover:border-cobalt/35 transition-colors"
            >
              <CheckCircle2 className="w-5 h-5 text-jade shrink-0" />
              <div>
                <div className="font-display font-semibold text-[15.5px] text-ink">Sample Prompts</div>
                <div className="text-[13px] text-graphite">Jump into Explore Blueprints</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {authOpen && (
        <Suspense fallback={null}>
          <AuthModal
            open={authOpen}
            initialMode={authMode}
            pendingPrompt={null}
            onClose={() => setAuthOpen(false)}
            onSuccess={() => {
              setAuthOpen(false);
              navigate('/workspace');
            }}
          />
        </Suspense>
      )}
    </MarketingLayout>
  );
};
