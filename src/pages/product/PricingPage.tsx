import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  FAQAccordion,
  PageHero,
  PricingCard,
  SectionHeading,
} from '../../components/marketing/MarketingUI';
import { PRICING_PLANS } from '../../data/marketingData';

const PRICING_FAQS = [
  {
    id: 'prc-f1',
    question: 'Are prices or payment checkout active right now?',
    answer:
      'No. No billing provider, subscription checkout, or credit metering is configured in this repository yet. Plan values are marked TBD pending business confirmation.',
  },
  {
    id: 'prc-f2',
    question: 'Can I still sign up and test ElvorynAi?',
    answer:
      'Yes. You can create a workspace account via /get-started and scaffold, edit, and preview projects without entering payment details.',
  },
  {
    id: 'prc-f3',
    question: 'How should commercial limits be configured later?',
    answer:
      'When commercial billing is introduced, usage limits, seat counts, and monthly/annual pricing should be defined server-side and wired to an audited payment provider.',
  },
];

export const PricingPage: React.FC = () => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <MarketingLayout
      title="Pricing"
      description="Configurable pricing structure for ElvorynAi. Commercial rates and payment billing are pending business confirmation."
      path="/pricing"
    >
      <PageHero
        eyebrow="Product · Pricing"
        title="Simple, configurable"
        accent="plan structure."
        description="This build does not charge cards or enforce paid quotas. Below is the proposed plan architecture pending final commercial pricing confirmation."
        breadcrumbs={[{ label: 'Product' }, { label: 'Pricing' }]}
        actions={
          <div
            role="tablist"
            aria-label="Billing cycle"
            className="inline-flex items-center p-1 rounded-full bg-porcelain border border-ink/12 shadow-paper"
          >
            {(['monthly', 'yearly'] as const).map((cycle) => (
              <button
                key={cycle}
                type="button"
                role="tab"
                aria-selected={billing === cycle}
                onClick={() => setBilling(cycle)}
                className={clsx(
                  'px-5 h-10 rounded-full text-[13.5px] font-medium capitalize transition-colors',
                  billing === cycle
                    ? 'bg-ink text-porcelain'
                    : 'text-graphite hover:text-ink'
                )}
              >
                {cycle}
              </button>
            ))}
          </div>
        }
      />

      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          <div
            role="note"
            className="mb-10 rounded-2xl bg-vermilion-soft border border-vermilion/25 p-4 sm:p-5 flex items-start gap-3 text-[14px] text-ink"
          >
            <AlertCircle className="w-5 h-5 text-vermilion-text shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-semibold text-vermilion-text">Configuration Notice:</strong>{' '}
              Prices, discounts, credit limits, and payment processing are intentionally marked{' '}
              <span className="font-mono text-[12.5px]">TBD</span> because no billing backend is
              configured in this repository. No fake checkout is active.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_PLANS.map((plan) => (
              <PricingCard
                key={plan.id}
                name={plan.name}
                tagline={plan.tagline}
                priceLabel={billing === 'monthly' ? plan.monthlyLabel : plan.yearlyLabel}
                billingNote={`${billing === 'monthly' ? 'Monthly cycle' : 'Annual cycle'} · ${plan.note}`}
                features={plan.features}
                highlighted={plan.highlighted}
                ctaLabel={plan.ctaLabel}
                ctaTo={plan.ctaTo}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-limestone border-y border-ink/[0.07]">
        <div className="mx-auto max-w-[1260px]">
          <SectionHeading
            eyebrow="Plan Comparison"
            title="Transparent feature matrix"
            description="All current capabilities listed below reflect verified application behavior."
          />
          <div className="mt-10 rounded-[24px] bg-porcelain border border-ink/[0.09] shadow-paper overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-ink/[0.08] bg-alabaster/70 text-[11.5px] uppercase tracking-[0.12em] text-graphite">
                  <th className="py-4 px-6 font-semibold">Capability</th>
                  <th className="py-4 px-6 font-semibold">Starter</th>
                  <th className="py-4 px-6 font-semibold">Pro</th>
                  <th className="py-4 px-6 font-semibold">Team / Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.07] text-[14px]">
                {[
                  ['Workspace & Prompt Composer', 'Included', 'Included', 'Included'],
                  ['Blueprint Scaffolding (10 categories)', 'Included', 'Included', 'Included'],
                  ['Visual Token & Code Editor', 'Included', 'Included', 'Included'],
                  ['Billing / Credit Metering', 'Not active', 'TBD', 'TBD'],
                  ['External LLM Integration', 'Planned', 'Planned', 'Configurable'],
                  ['Dedicated Storage / SSO', 'Not active', 'Not active', 'Custom setup'],
                ].map(([cap, s, p, e]) => (
                  <tr key={cap}>
                    <td className="py-4 px-6 font-medium text-ink">{cap}</td>
                    <td className="py-4 px-6 text-graphite">{s}</td>
                    <td className="py-4 px-6 text-graphite">{p}</td>
                    <td className="py-4 px-6 text-graphite">{e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[920px]">
          <SectionHeading eyebrow="Billing Questions" title="Pricing FAQs" className="mb-8" />
          <FAQAccordion items={PRICING_FAQS} />
        </div>
      </section>

      <CTASection
        title="Need custom limits or deployment advice?"
        description="Send us your team requirements via the contact form and we will follow up directly."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Get Started"
        secondaryTo="/get-started"
      />
    </MarketingLayout>
  );
};
