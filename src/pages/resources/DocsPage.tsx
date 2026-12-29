import React, { useMemo, useState } from 'react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  CodeBlock,
  DocumentationSidebar,
  PageHero,
  SearchInput,
} from '../../components/marketing/MarketingUI';
import { DOC_SECTIONS } from '../../data/resourcesData';

export const DocsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(DOC_SECTIONS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_SECTIONS;
    return DOC_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.paragraphs.some((p) => p.toLowerCase().includes(q))
    );
  }, [query]);

  const groups = useMemo(() => {
    const map = new Map<string, Array<{ id: string; label: string }>>();
    filtered.forEach((s) => {
      const list = map.get(s.group) ?? [];
      list.push({ id: s.id, label: s.title });
      map.set(s.group, list);
    });
    return Array.from(map.entries()).map(([title, items]) => ({ title, items }));
  }, [filtered]);

  const current = filtered.find((s) => s.id === activeId) ?? filtered[0];

  return (
    <MarketingLayout
      title="Documentation"
      description="Official ElvorynAi documentation covering getting started, authentication, blueprint generation, workspace usage, integrations, and troubleshooting."
      path="/docs"
    >
      <PageHero
        eyebrow="Resources · Documentation"
        title="Guides grounded in"
        accent="actual code."
        description="Search core guides for account authentication, blueprint generation, workspace editing, storage, and local troubleshooting."
        breadcrumbs={[{ label: 'Resources' }, { label: 'Documentation' }]}
        actions={
          <SearchInput
            value={query}
            onChange={(val) => {
              setQuery(val);
            }}
            placeholder="Search documentation..."
            label="Search documentation"
          />
        }
      />

      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-12 text-center shadow-paper">
              <h2 className="font-display font-semibold text-[20px] text-ink">
                No matching documentation guides
              </h2>
              <p className="mt-2 text-[14.5px] text-graphite">
                Try searching for &ldquo;auth&rdquo;, &ldquo;workspace&rdquo;, &ldquo;blueprints&rdquo;, or &ldquo;health&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-5 h-10 px-5 rounded-full bg-ink text-porcelain text-[13.5px] font-medium"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
              <aside className="rounded-[22px] bg-limestone/80 border border-ink/[0.08] p-4 lg:sticky lg:top-24">
                <DocumentationSidebar
                  groups={groups}
                  activeId={current?.id ?? ''}
                  onSelect={setActiveId}
                />
              </aside>

              {current && (
                <article className="rounded-[28px] bg-porcelain border border-ink/[0.09] p-6 sm:p-10 shadow-paper space-y-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt-deep">
                    {current.group}
                  </span>
                  <h2 className="font-display font-semibold text-[28px] sm:text-[34px] text-ink tracking-[-0.025em]">
                    {current.title}
                  </h2>
                  <p className="text-[16px] text-ink/90 leading-relaxed font-medium">
                    {current.summary}
                  </p>
                  <div className="space-y-4 text-[15px] leading-[1.7] text-graphite">
                    {current.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {current.bullets && (
                    <ul className="space-y-2 text-[14.5px] text-ink/90 list-disc pl-5">
                      {current.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {current.code && (
                    <div className="pt-2">
                      <CodeBlock code={current.code} label={current.codeLabel} />
                    </div>
                  )}
                </article>
              )}
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Looking for endpoint schemas?"
        description="Browse every real Express REST endpoint with request/response examples and copy-to-clipboard snippets."
        primaryLabel="Open API Reference"
        primaryTo="/api-reference"
        secondaryLabel="Browse Tutorials"
        secondaryTo="/tutorials"
      />
    </MarketingLayout>
  );
};
