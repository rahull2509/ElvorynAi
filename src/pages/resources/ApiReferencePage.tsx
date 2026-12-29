import React, { useMemo, useState } from 'react';
import { clsx } from 'clsx';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CodeBlock,
  PageHero,
  SearchInput,
} from '../../components/marketing/MarketingUI';
import { API_ENDPOINTS } from '../../data/resourcesData';

const METHOD_BADGE: Record<string, string> = {
  GET: 'bg-jade/10 text-jade border-jade/25',
  POST: 'bg-cobalt-soft text-cobalt-deep border-cobalt/20',
  PATCH: 'bg-amber/15 text-amber-text border-amber/30',
  DELETE: 'bg-vermilion-soft text-vermilion-text border-vermilion/25',
};

export const ApiReferencePage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return API_ENDPOINTS;
    return API_ENDPOINTS.filter(
      (ep) =>
        ep.path.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q) ||
        ep.method.toLowerCase().includes(q) ||
        ep.group.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <MarketingLayout
      title="API Reference"
      description="Verified REST API reference for ElvorynAi's Express backend endpoints: auth, sessions, projects, blueprint generation, refinement, and contact submissions."
      path="/api-reference"
    >
      <PageHero
        eyebrow="Resources · API Reference"
        title="Verified endpoints from"
        accent="server/app.ts."
        description="Every endpoint, HTTP method, request body, and error status below is documented directly from the live Express router. No invented routes or exposed secrets."
        breadcrumbs={[{ label: 'Resources' }, { label: 'API Reference' }]}
        actions={
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Filter endpoints (e.g. /projects, POST, auth)..."
            label="Search API endpoints"
          />
        }
        aside={
          <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-5 shadow-paper space-y-2 text-[13.5px]">
            <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-graphite">
              Base URL & Auth
            </div>
            <div className="font-mono text-[12.5px] text-ink bg-alabaster border border-ink/[0.08] rounded-lg px-3 py-2">
              Local: http://127.0.0.1:4100/api
            </div>
            <div className="font-mono text-[12.5px] text-ink bg-alabaster border border-ink/[0.08] rounded-lg px-3 py-2">
              Same-origin: /api/*
            </div>
            <p className="text-graphite text-[13px] pt-1">
              Session endpoints accept the <span className="font-mono">elvoryn_session</span> HttpOnly cookie or <span className="font-mono">Authorization: Bearer</span> header.
            </p>
          </div>
        }
      />

      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px]">
          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-12 text-center shadow-paper">
              <h2 className="font-display font-semibold text-[20px] text-ink">No matching endpoints</h2>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 h-10 px-5 rounded-full bg-ink text-porcelain text-[13.5px] font-medium"
              >
                Show all endpoints
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
              <aside className="rounded-[22px] bg-limestone/80 border border-ink/[0.08] p-4 lg:sticky lg:top-24">
                <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-graphite mb-3 px-2">
                  Endpoints ({filtered.length})
                </div>
                <ul className="space-y-1">
                  {filtered.map((ep) => (
                    <li key={ep.id}>
                      <a
                        href={`#ep-${ep.id}`}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-[12.5px] font-mono text-ink/90 hover:bg-porcelain hover:text-cobalt-deep transition-colors truncate"
                      >
                        <span className="font-semibold text-[11px] w-11 shrink-0">{ep.method}</span>
                        <span className="truncate">{ep.path.replace('/api', '')}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

              <div className="space-y-6">
                {filtered.map((ep) => (
                  <article
                    key={ep.id}
                    id={`ep-${ep.id}`}
                    className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-6 sm:p-7 shadow-paper space-y-4 scroll-mt-24"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={clsx(
                            'px-2.5 py-1 rounded-md border font-mono text-[11.5px] font-semibold',
                            METHOD_BADGE[ep.method]
                          )}
                        >
                          {ep.method}
                        </span>
                        <code className="font-mono text-[14px] sm:text-[15px] font-semibold text-ink">
                          {ep.path}
                        </code>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-alabaster border border-ink/[0.08] text-[11px] font-semibold text-graphite">
                        {ep.visibility}
                      </span>
                    </div>

                    <p className="text-[14.5px] leading-relaxed text-graphite">{ep.summary}</p>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      {ep.requestExample && (
                        <CodeBlock label="Request body (JSON)" code={ep.requestExample} />
                      )}
                      <CodeBlock label="Response example (JSON)" code={ep.responseExample} />
                    </div>

                    {ep.errors.length > 0 && (
                      <div className="pt-2 flex flex-wrap items-center gap-2 text-[12px] text-graphite">
                        <span className="font-semibold text-ink">Errors:</span>
                        {ep.errors.map((err) => (
                          <span
                            key={err}
                            className="px-2.5 py-0.5 rounded-full bg-alabaster border border-ink/[0.08] font-mono text-[11px]"
                          >
                            {err}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </MarketingLayout>
  );
};
