import React, { useState } from 'react';
import { clsx } from 'clsx';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import { CTASection, PageHero } from '../../components/marketing/MarketingUI';
import { CHANGELOG_ENTRIES } from '../../data/marketingData';

const BADGE_MAP = {
  Feature: 'bg-cobalt-soft text-cobalt-deep border-cobalt/20',
  Improvement: 'bg-alabaster text-ink border-ink/15',
  Fix: 'bg-vermilion-soft text-vermilion-text border-vermilion/20',
  'Security & Perf': 'bg-jade/10 text-jade border-jade/25',
} as const;

export const ChangelogPage: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(5);
  const shown = CHANGELOG_ENTRIES.slice(0, visibleCount);
  const hasMore = visibleCount < CHANGELOG_ENTRIES.length;

  return (
    <MarketingLayout
      title="Changelog"
      description="Verified ElvorynAi release notes and milestones mapped directly to repository commit history."
      path="/changelog"
    >
      <PageHero
        eyebrow="Product · Changelog"
        title="Every real update,"
        accent="straight from git history."
        description="Track shipped improvements, accessibility fixes, security hardening, and visual updates without invented release dates."
        breadcrumbs={[{ label: 'Product' }, { label: 'Changelog' }]}
      />

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[920px]">
          <div className="space-y-8 relative before:hidden sm:before:block before:absolute before:left-[118px] before:top-2 before:bottom-2 before:w-px before:bg-ink/12">
            {shown.map((entry) => (
              <article
                key={entry.version}
                className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-4 sm:gap-10 relative"
              >
                <div className="sm:text-right pt-1">
                  <div className="font-mono text-[13px] font-semibold text-ink">
                    v{entry.version}
                  </div>
                  <div className="text-[12px] text-graphite mt-0.5 tabular-nums">
                    {entry.date}
                  </div>
                  <div className="font-mono text-[11px] text-cobalt-deep mt-1">
                    {entry.commit}
                  </div>
                </div>

                <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-6 sm:p-7 shadow-paper">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={clsx(
                        'px-2.5 py-0.5 rounded-full border text-[11px] font-semibold',
                        BADGE_MAP[entry.type]
                      )}
                    >
                      {entry.type}
                    </span>
                  </div>
                  <h2 className="font-display font-semibold text-[21px] text-ink leading-snug">
                    {entry.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">
                    {entry.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-[14px] text-ink/90 list-disc pl-5">
                    {entry.changes.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount(CHANGELOG_ENTRIES.length)}
                className="h-11 px-6 rounded-full bg-porcelain border border-ink/15 text-[14px] font-medium text-ink hover:border-ink/30 transition-colors"
              >
                Show all {CHANGELOG_ENTRIES.length} entries
              </button>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Ready to inspect the latest workspace?"
        description="Start a project from the landing prompt composer and test every improvement live."
        primaryLabel="Get Started"
        primaryTo="/get-started"
        secondaryLabel="Explore Features"
        secondaryTo="/features"
      />
    </MarketingLayout>
  );
};
