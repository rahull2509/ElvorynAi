import React, { useMemo, useState } from 'react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  CategoryFilter,
  FAQAccordion,
  PageHero,
  SearchInput,
} from '../../components/marketing/MarketingUI';
import { ALL_FAQS } from '../../data/resourcesData';

const FAQ_CATEGORIES = [
  'All',
  'General',
  'Account & Authentication',
  'Projects & Workspace',
  'AI Features',
  'Integrations',
  'Pricing & Billing',
  'Technical Support',
];

export const FaqsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_FAQS.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const qOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <MarketingLayout
      title="FAQs"
      description="Frequently asked questions about ElvorynAi accounts, workspace storage, deterministic blueprint generation, integrations, pricing, and technical support."
      path="/faqs"
    >
      <PageHero
        eyebrow="Resources · FAQs"
        title="Straight answers to"
        accent="common questions."
        description="Search or filter by category. Every answer matches actual ElvorynAi behavior in the current build."
        breadcrumbs={[{ label: 'Resources' }, { label: 'FAQs' }]}
        actions={
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search questions..."
            label="Search FAQs"
          />
        }
      />

      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[980px] space-y-8">
          <CategoryFilter
            options={FAQ_CATEGORIES}
            active={category}
            onSelect={setCategory}
            label="FAQ categories"
          />

          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-12 text-center shadow-paper">
              <h2 className="font-display font-semibold text-[20px] text-ink">No matching questions</h2>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-4 h-10 px-5 rounded-full bg-ink text-porcelain text-[13.5px] font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <FAQAccordion items={filtered} />
          )}
        </div>
      </section>

      <CTASection
        title="Still have a question?"
        description="Send us a message through the contact form and our team will review it directly."
        primaryLabel="Contact Support"
        primaryTo="/contact"
        secondaryLabel="Read Docs"
        secondaryTo="/docs"
      />
    </MarketingLayout>
  );
};
