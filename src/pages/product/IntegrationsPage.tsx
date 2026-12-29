import React, { useMemo, useState } from 'react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  CategoryFilter,
  IntegrationCard,
  PageHero,
  SearchInput,
} from '../../components/marketing/MarketingUI';
import { INTEGRATIONS } from '../../data/marketingData';

const CATEGORIES = [
  'All',
  'AI Providers',
  'Databases',
  'Deployment',
  'Development Tools',
  'Authentication',
  'Storage',
  'APIs',
];

export const IntegrationsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTEGRATIONS.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <MarketingLayout
      title="Integrations"
      description="Inspect ElvorynAi's verified built-in stack, configurable adapters, and planned integrations across AI, databases, deployment, auth, and APIs."
      path="/integrations"
    >
      <PageHero
        eyebrow="Product · Integrations"
        title="Honest status for every"
        accent="tool and layer."
        description="Browse what is genuinely built into ElvorynAi right now, what can be configured behind the API boundary, and what remains planned for future releases."
        breadcrumbs={[{ label: 'Product' }, { label: 'Integrations' }]}
        warm
      />

      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          <div className="flex flex-col gap-5 mb-10">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search integrations, storage, or auth..."
              label="Search integrations"
            />
            <CategoryFilter
              options={CATEGORIES}
              active={category}
              onSelect={setCategory}
              label="Integration categories"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-12 text-center shadow-paper">
              <h2 className="font-display font-semibold text-[20px] text-ink">
                No matching integrations
              </h2>
              <p className="mt-2 text-[14.5px] text-graphite">
                Try clearing your search or selecting another category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-5 h-10 px-5 rounded-full bg-ink text-porcelain text-[13.5px] font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <IntegrationCard
                  key={item.id}
                  name={item.name}
                  category={item.category}
                  description={item.description}
                  status={item.status}
                  docLink={item.docLink}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection
        eyebrow="Request an Integration"
        title="Need a specific provider or database adapter?"
        description="Tell us which database, auth provider, or deployment target matters most for your workflow."
        primaryLabel="Request an Integration"
        primaryTo="/contact"
        secondaryLabel="Read API Reference"
        secondaryTo="/api-reference"
      />
    </MarketingLayout>
  );
};
