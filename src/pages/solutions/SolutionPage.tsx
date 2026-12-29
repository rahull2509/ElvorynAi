import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  FAQAccordion,
  PageHero,
  SectionHeading,
  SolutionCard,
} from '../../components/marketing/MarketingUI';
import { SOLUTIONS, type SolutionConfig } from '../../data/marketingData';

interface SolutionPageProps {
  config: SolutionConfig;
}

export const SolutionPage: React.FC<SolutionPageProps> = ({ config }) => {
  const related = SOLUTIONS.filter((s) => s.slug !== config.slug).slice(0, 3);
  const isEnterprise = config.slug === 'enterprises';

  return (
    <MarketingLayout
      title={`For ${config.audience}`}
      description={config.description}
      path={config.path}
    >
      <PageHero
        eyebrow={config.eyebrow}
        title={config.title}
        accent={config.accent}
        description={config.description}
        breadcrumbs={[{ label: 'Solutions' }, { label: `For ${config.audience}` }]}
        actions={
          <>
            <Link
              to={isEnterprise ? '/contact' : '/get-started'}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-cobalt text-porcelain text-[14px] font-medium hover:bg-cobalt-deep transition-colors"
            >
              <span>{isEnterprise ? 'Contact Sales' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/features"
              className="inline-flex items-center h-11 px-5 rounded-full bg-porcelain text-ink border border-ink/12 text-[14px] font-medium hover:border-ink/25 transition-colors"
            >
              Explore Features
            </Link>
          </>
        }
        aside={
          <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper space-y-3">
            <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-graphite mb-2">
              Verified Highlights
            </div>
            {config.summaryPoints.map((pt) => (
              <div key={pt} className="flex items-start gap-2.5 text-[14px] text-ink">
                <CheckCircle2 className="w-4 h-4 text-jade shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        }
      />

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading
            eyebrow="Workflow"
            title={`How ${config.audience.toLowerCase()} use`}
            accent="ElvorynAi."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.workflows.map((wf) => (
              <article
                key={wf.step}
                className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-6 sm:p-7 shadow-paper"
              >
                <span className="font-mono text-[12px] font-semibold text-cobalt-deep">
                  STEP {wf.step}
                </span>
                <h3 className="mt-2.5 font-display font-semibold text-[19.5px] text-ink">
                  {wf.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">
                  {wf.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-limestone border-y border-ink/[0.07]">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading
            eyebrow="Use Cases"
            title="Common starter directions"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {config.useCases.map((uc) => (
              <article
                key={uc.title}
                className="rounded-[22px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-vermilion-text">
                  {uc.category}
                </span>
                <h3 className="mt-2 font-display font-semibold text-[18.5px] text-ink">
                  {uc.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">
                  {uc.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[920px]">
          <SectionHeading eyebrow="Questions" title={`${config.audience} FAQ`} className="mb-8" />
          <FAQAccordion items={config.faqs} />
        </div>
      </section>

      <section className="pb-12 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          <h2 className="font-display font-semibold text-[22px] text-ink mb-5">
            Explore other solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((s) => (
              <SolutionCard
                key={s.slug}
                tag={s.audience}
                title={s.title}
                description={s.description}
                to={s.path}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={isEnterprise ? 'Discuss your technical requirements.' : 'Start building your first draft.'}
        description={
          isEnterprise
            ? 'Reach out through our contact form to discuss storage adapters, deployment posture, or integration planning.'
            : 'Open your workspace and turn a short prompt into editable starter files.'
        }
        primaryLabel={isEnterprise ? 'Contact Us' : 'Get Started'}
        primaryTo={isEnterprise ? '/contact' : '/get-started'}
        secondaryLabel="Read Docs"
        secondaryTo="/docs"
      />
    </MarketingLayout>
  );
};
