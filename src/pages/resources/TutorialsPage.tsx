import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  CategoryFilter,
  PageHero,
  SearchInput,
  TutorialCard,
} from '../../components/marketing/MarketingUI';
import { TUTORIALS } from '../../data/resourcesData';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const TutorialsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('All');

  const activeTutorial = slug ? TUTORIALS.find((t) => t.slug === slug) : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TUTORIALS.filter((t) => {
      const levelOk = level === 'All' || t.level === level;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return levelOk && qOk;
    });
  }, [level, query]);

  if (slug && activeTutorial) {
    return (
      <MarketingLayout
        title={activeTutorial.title}
        description={activeTutorial.summary}
        path={`/tutorials/${activeTutorial.slug}`}
      >
        <PageHero
          eyebrow={`${activeTutorial.level} · ${activeTutorial.category}`}
          title={activeTutorial.title}
          description={`${activeTutorial.summary} (${activeTutorial.duration})`}
          breadcrumbs={[
            { label: 'Resources' },
            { label: 'Tutorials', to: '/tutorials' },
            { label: activeTutorial.category },
          ]}
          actions={
            <Link
              to="/tutorials"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-porcelain border border-ink/12 text-[13.5px] font-medium text-ink hover:border-ink/25 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Tutorials</span>
            </Link>
          }
        />

        <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
          <div className="mx-auto max-w-[860px] space-y-6">
            {activeTutorial.steps.map((step, idx) => (
              <article
                key={step.title}
                className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-6 sm:p-8 shadow-paper"
              >
                <span className="font-mono text-[12px] font-semibold text-cobalt-deep">
                  STEP 0{idx + 1}
                </span>
                <h2 className="mt-2 font-display font-semibold text-[22px] text-ink">
                  {step.title}
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-[1.7] text-graphite">
                  {step.body}
                </p>
              </article>
            ))}

            <div className="pt-4">
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-cobalt text-porcelain text-[14px] font-medium hover:bg-cobalt-deep transition-colors"
              >
                <span>Try it in ElvorynAi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </MarketingLayout>
    );
  }

  return (
    <MarketingLayout
      title="Tutorials"
      description="Step-by-step ElvorynAi tutorials covering prompt scaffolding, visual token editing, refinement commands, and preview CSP isolation."
      path="/tutorials"
    >
      <PageHero
        eyebrow="Resources · Tutorials"
        title="Learn the real"
        accent="ElvorynAi workflow."
        description="Practical step-by-step guides built around actual platform capabilities—filter by experience level or search by topic."
        breadcrumbs={[{ label: 'Resources' }, { label: 'Tutorials' }]}
        warm
      />

      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          <div className="flex flex-col gap-5 mb-10">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search tutorials..."
              label="Search tutorials"
            />
            <CategoryFilter
              options={LEVELS}
              active={level}
              onSelect={setLevel}
              label="Tutorial difficulty level"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-12 text-center shadow-paper">
              <h2 className="font-display font-semibold text-[20px] text-ink">No matching tutorials</h2>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setLevel('All');
                }}
                className="mt-4 h-10 px-5 rounded-full bg-ink text-porcelain text-[13.5px] font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filtered.map((t) => (
                <TutorialCard
                  key={t.slug}
                  level={t.level}
                  category={t.category}
                  title={t.title}
                  summary={t.summary}
                  duration={t.duration}
                  to={`/tutorials/${t.slug}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Prefer reading source docs?"
        description="Jump straight into the API Reference or Architecture documentation."
        primaryLabel="Documentation"
        primaryTo="/docs"
        secondaryLabel="API Reference"
        secondaryTo="/api-reference"
      />
    </MarketingLayout>
  );
};
