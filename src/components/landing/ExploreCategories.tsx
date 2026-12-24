import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';

interface CategorySpec {
  id: string;
  label: string;
  headline: string;
  description: string;
  prompt: string;
  layers: string[];
  accent: string;
}

const CATEGORIES: CategorySpec[] = [
  {
    id: 'saas',
    label: 'SaaS Applications',
    headline: 'Multi-view customer workspaces built around live workflows',
    description:
      'Generate structured SaaS interfaces with navigation views, operational KPIs, interactive item filtering, and persistent styling.',
    prompt:
      'Build a modern SaaS subscription platform with workspace cohorts, usage metrics, billing overview tabs, and interactive report filters.',
    layers: ['Tab Navigation Shell', 'KPI Metric Cards', 'Live Search & Filter', 'Design Tokens'],
    accent: '#2353E8',
  },
  {
    id: 'dashboards',
    label: 'Dashboards',
    headline: 'Clear operational telemetry with crisp information hierarchy',
    description:
      'Turn metric requirements into clean executive dashboards with KPI cards, status tags, and interactive drilldown lists.',
    prompt:
      'Build an executive analytics dashboard with revenue growth metrics, latency watchlists, cohort rows, and instant view filtering.',
    layers: ['Executive Summary Strip', 'Status Watchlist', 'Interactive Filtering', 'Responsive Grid'],
    accent: '#0F8A64',
  },
  {
    id: 'ecommerce',
    label: 'Ecommerce',
    headline: 'Editorial product storefronts with interactive catalog state',
    description:
      'Craft light, tactile product showcases with curated collection tabs, live filtering, and instant custom product additions.',
    prompt:
      'Create an editorial ecommerce storefront for minimalist home objects with collection tabs, stock badges, search filtering, and bag state.',
    layers: ['Editorial Hero Header', 'Collection Navigation', 'Catalog List & Badges', 'Interactive Cart State'],
    accent: '#E8522E',
  },
  {
    id: 'websites',
    label: 'Websites',
    headline: 'Expressive product sites and editorial landing pages',
    description:
      'Describe your audience, offering, and structure to generate clean, responsive web pages with custom typography tokens.',
    prompt:
      'Build a modern studio website for an architectural lighting company with collections, project highlights, and interactive inquiry filtering.',
    layers: ['Hero Composition', 'Structured Sections', 'Responsive Layout', 'Editable Copy Tokens'],
    accent: '#12131A',
  },
  {
    id: 'ai-apps',
    label: 'AI Applications',
    headline: 'Focused assistant interfaces and prompt-centric workflows',
    description:
      'Prototype AI tools with structured prompt surfaces, modular output panels, and live state updates.',
    prompt:
      'Create an AI knowledge assistant workspace with prompt modules, recent output threads, live search filtering, and quick action triggers.',
    layers: ['Assistant Header', 'Modular Stream', 'Interactive State', 'Clean Prompt Surface'],
    accent: '#2353E8',
  },
  {
    id: 'admin',
    label: 'Admin Panels',
    headline: 'Structured moderation and operations control surfaces',
    description:
      'Organize accounts, queues, and operational tasks inside clean tabular views with rapid search and status toggles.',
    prompt:
      'Build an operations admin panel to manage active workspaces, review flagged items, toggle approval status, and add operational notes.',
    layers: ['Operations Header', 'Status Toggle Rows', 'Quick Search', 'Audit Badges'],
    accent: '#D98A1A',
  },
  {
    id: 'portfolios',
    label: 'Portfolios',
    headline: 'Typographic case-study archives for designers and studios',
    description:
      'Showcase disciplines, selected works, and availability in a refined editorial portfolio you can customize in seconds.',
    prompt:
      'Build a responsive creative portfolio website with selected digital and print case studies, discipline filters, and Q1 booking status.',
    layers: ['Editorial Bio Strip', 'Case Study Archive', 'Discipline Tabs', 'Custom Palette'],
    accent: '#12131A',
  },
  {
    id: 'internal',
    label: 'Internal Tools',
    headline: 'Fast sprint boards, trackers, and team utilities',
    description:
      'Spin up purpose-built tools for engineering, ops, and product teams without spending days configuring frontend boilerplate.',
    prompt:
      'Build an internal sprint and release tracker with task progress cards, priority tags, click-to-complete rows, and quick task creation.',
    layers: ['Sprint Progress Strip', 'Priority Badges', 'One-Click Status Toggle', 'Task Creator'],
    accent: '#0F8A64',
  },
];

const CategoryPreviewVisual: React.FC<{ category: CategorySpec }> = ({ category }) => {
  switch (category.id) {
    case 'dashboards':
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'MRR', val: '$84.9K', delta: '+21%' },
              { label: 'Retention', val: '118%', delta: '+3.1%' },
              { label: 'P95 Latency', val: '142ms', delta: '-18ms' },
            ].map((k) => (
              <div key={k.label} className="rounded-xl bg-porcelain border border-ink/[0.08] p-3">
                <div className="text-[10.5px] text-graphite">{k.label}</div>
                <div className="font-display font-semibold text-[16px] text-ink">{k.val}</div>
                <div className="font-mono text-[10px] text-jade font-medium">{k.delta}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-porcelain border border-ink/[0.08] p-3.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-graphite mb-3">
              <span>Weekly Velocity</span>
              <span className="font-mono text-jade">Live Telemetry</span>
            </div>
            <div className="flex items-end gap-2 h-24">
              {[38, 52, 46, 68, 62, 84, 78, 94].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className="w-full rounded-t-md transition-all"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i >= 6 ? '#0F8A64' : 'rgba(15,138,100,0.22)',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 'ecommerce':
      return (
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: 'Architectural Lamp', price: '$240', tag: 'Season 04', bg: 'bg-[#F3EBE1]' },
            { name: 'Stoneware Carafe', price: '$98', tag: 'Bestseller', bg: 'bg-[#E9ECEF]' },
          ].map((p) => (
            <div key={p.name} className="rounded-xl bg-porcelain border border-ink/[0.08] p-3">
              <div
                className={clsx(
                  'h-24 rounded-lg mb-2.5 flex items-end justify-between p-2.5',
                  p.bg
                )}
              >
                <span className="px-2 py-0.5 rounded-full bg-porcelain/90 text-[10px] font-medium text-ink">
                  {p.tag}
                </span>
                <span className="w-6 h-6 rounded-full bg-vermilion text-porcelain text-[12px] flex items-center justify-center font-semibold">
                  +
                </span>
              </div>
              <div className="text-[12.5px] font-semibold text-ink">{p.name}</div>
              <div className="text-[12px] font-mono text-vermilion font-medium">{p.price}</div>
            </div>
          ))}
        </div>
      );
    case 'portfolios':
      return (
        <div className="rounded-xl bg-porcelain border border-ink/[0.08] p-4 space-y-3">
          <div className="flex items-baseline justify-between border-b border-ink/[0.08] pb-2.5">
            <span className="font-serif italic text-[22px] text-ink">Atelier Mono</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">
              Selected Index 24–26
            </span>
          </div>
          {[
            { num: '01', title: 'Monolith Spatial Identity', year: '2026' },
            { num: '02', title: 'Vespera Sound Engine', year: '2025' },
            { num: '03', title: 'Kanso Architectural Press', year: '2025' },
          ].map((work) => (
            <div
              key={work.num}
              className="flex items-center justify-between py-1.5 border-b border-ink/[0.06] last:border-none"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-vermilion">{work.num}</span>
                <span className="text-[13px] font-medium text-ink">{work.title}</span>
              </div>
              <span className="font-mono text-[11px] text-graphite">{work.year}</span>
            </div>
          ))}
        </div>
      );
    default:
      return (
        <div className="rounded-xl bg-porcelain border border-ink/[0.08] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: category.accent }}
              />
              <span className="font-display font-semibold text-[14px] text-ink">
                {category.label} Workspace
              </span>
            </div>
            <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full bg-limestone text-ink">
              Interactive
            </span>
          </div>
          <div className="space-y-2">
            {category.layers.slice(0, 3).map((layer, idx) => (
              <div
                key={layer}
                className="flex items-center justify-between rounded-lg bg-alabaster border border-ink/[0.07] px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: category.accent }}
                  />
                  <span className="text-[12.5px] font-medium text-ink">{layer}</span>
                </div>
                <span className="font-mono text-[10px] text-graphite">
                  Module 0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
  }
};

interface ExploreCategoriesProps {
  onUsePrompt: (promptText: string) => void;
}

export const ExploreCategories: React.FC<ExploreCategoriesProps> = ({ onUsePrompt }) => {
  const [selectedId, setSelectedId] = useState<string>(CATEGORIES[0].id);
  const current = CATEGORIES.find((c) => c.id === selectedId) ?? CATEGORIES[0];

  return (
    <section
      id="explore"
      className="relative py-20 sm:py-28 bg-limestone/55 border-y border-ink/[0.07]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-cobalt font-medium">
              <span className="w-6 h-px bg-cobalt" />
              Explore What You Can Build
            </span>
            <h2 className="mt-3 font-display font-semibold text-ink tracking-[-0.03em] leading-[1.08] text-[32px] sm:text-[44px] max-w-[19ch]">
              Tailored architectures for every{' '}
              <span className="font-serif italic font-normal text-vermilion">
                kind of product.
              </span>
            </h2>
          </div>
          <p className="text-[15.5px] text-graphite max-w-[44ch] leading-relaxed">
            Pick a category to inspect the generated structure and send its
            example prompt straight into the hero composer.
          </p>
        </div>

        {/* Category Navigation Strip */}
        <div
          role="tablist"
          aria-label="Application categories"
          className="flex flex-wrap gap-2 mb-8"
        >
          {CATEGORIES.map((cat) => {
            const active = cat.id === current.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(cat.id)}
                className={clsx(
                  'px-4 py-2 rounded-full text-[13.5px] font-medium transition-all duration-200 border',
                  active
                    ? 'bg-ink text-porcelain border-ink shadow-sm'
                    : 'bg-porcelain/90 text-ink/80 border-ink/[0.09] hover:border-ink/25 hover:text-ink'
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Category Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 rounded-[28px] bg-porcelain border border-ink/[0.09] p-6 sm:p-8 lg:p-10 shadow-paper"
          >
            {/* Left Description & Prompt Trigger */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-alabaster border border-ink/[0.08] px-3 py-1 mb-4">
                  <Layers className="w-3.5 h-3.5" style={{ color: current.accent }} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                    {current.label}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-[25px] sm:text-[30px] leading-[1.15] tracking-[-0.025em] text-ink">
                  {current.headline}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-graphite">
                  {current.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {current.layers.map((layer) => (
                    <span
                      key={layer}
                      className="px-3 py-1 rounded-full bg-alabaster border border-ink/[0.08] font-mono text-[11.5px] text-ink/85"
                    >
                      {layer}
                    </span>
                  ))}
                </div>
              </div>

              {/* Example Prompt Card */}
              <div className="rounded-2xl bg-silk border border-ink/[0.09] p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-vermilion font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Example Prompt
                  </span>
                </div>
                <p className="text-[14px] leading-relaxed text-ink font-medium">
                  &ldquo;{current.prompt}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => onUsePrompt(current.prompt)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink text-porcelain px-4 py-2 text-[13px] font-medium hover:bg-[#1E202C] transition-colors"
                >
                  <span>Use This Prompt</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Bespoke Interactive Miniature */}
            <div className="lg:col-span-6 rounded-2xl bg-alabaster/80 border border-ink/[0.08] p-5 sm:p-6 architectural-grid-fine flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-graphite">
                  preview / {current.id}.app
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: current.accent }}
                />
              </div>
              <CategoryPreviewVisual category={current} />
              <div className="mt-4 pt-3 border-t border-ink/[0.07] flex items-center justify-between font-mono text-[11px] text-graphite">
                <span>Editable HTML / CSS / JS</span>
                <span>Live Preview Ready</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
