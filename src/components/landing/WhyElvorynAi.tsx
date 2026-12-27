import React, { useState } from 'react';
import { Check, Layers, RefreshCw, Sliders, Sparkles, Terminal } from 'lucide-react';
import { clsx } from 'clsx';

const VALUE_PILLARS = [
  {
    icon: Sparkles,
    title: 'Skip the blank-folder routine',
    body: 'Start from a structured, category-matched starter app—complete with navigation tabs, search filtering, and clean styles—instead of hand-wiring every boilerplate file.',
  },
  {
    icon: RefreshCw,
    title: 'Edit by prompt, tokens, or raw source',
    body: 'Send quick refinement commands for colors, corner radius, headings, or extra panels, or open index.html, styles.css, and app.js directly whenever you want full control.',
  },
  {
    icon: Sliders,
    title: 'Keep visual tweaks tied to real files',
    body: 'Visual controls update your CSS custom properties, headings, and config JSON cleanly, keeping design adjustments and source code in sync.',
  },
  {
    icon: Layers,
    title: 'Keep drafts organized in one workspace',
    body: 'Every project saves to your account dashboard so you can spin up new concepts, revisit earlier drafts, and test responsive layouts in one place.',
  },
];

const WORKFLOW_COMPARE = {
  traditional: [
    'Create HTML, CSS, and JavaScript files and wire layout structure manually',
    'Write tab switching, filtering, and basic item state before seeing a first UI',
    'Jump between a code editor, browser tab, and DevTools to test responsive views',
    'Repeat initial file setup from scratch for every new prototype concept',
  ],
  elvoryn: [
    'Describe your concept in one brief to scaffold a category-matched starter app',
    'Open four editable files with working tabs, filtering, and click states included',
    'Adjust styling via guided prompts, visual token controls, or the built-in code editor',
    'Inspect desktop, tablet, and mobile frames right beside your source files',
  ],
};

export const WhyElvorynAi: React.FC = () => {
  const [mode, setMode] = useState<'elvoryn' | 'traditional'>('elvoryn');

  return (
    <section id="why" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Manifesto + Interactive Workflow Toggle */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-vermilion-text font-medium">
              <span className="w-6 h-px bg-vermilion" />
              Why ElvorynAi
            </span>
            <h2 className="mt-3 font-display font-semibold text-ink tracking-[-0.03em] leading-[1.07] text-[32px] sm:text-[44px]">
              Less setup.{' '}
              <span className="font-serif italic font-normal text-cobalt">
                More making.
              </span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-graphite">
              Early ideas lose momentum in repetitive setup. ElvorynAi puts
              starter scaffolding, visual token editing, direct source access,
              and responsive previewing inside one workspace.
            </p>

            {/* Qualitative Workflow Comparison */}
            <div className="mt-8 rounded-[24px] bg-porcelain border border-ink/[0.09] p-5 shadow-paper">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
                  <Terminal className="w-3.5 h-3.5 text-cobalt" />
                  Workflow Comparison
                </span>
                <div className="inline-flex rounded-full bg-limestone p-1" role="tablist" aria-label="Workflow mode comparison">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'elvoryn'}
                    onClick={() => setMode('elvoryn')}
                    className={clsx(
                      'px-3 py-1 rounded-full text-[12px] font-medium transition-colors',
                      mode === 'elvoryn'
                        ? 'bg-ink text-porcelain'
                        : 'text-graphite hover:text-ink'
                    )}
                  >
                    ElvorynAi
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'traditional'}
                    onClick={() => setMode('traditional')}
                    className={clsx(
                      'px-3 py-1 rounded-full text-[12px] font-medium transition-colors',
                      mode === 'traditional'
                        ? 'bg-ink text-porcelain'
                        : 'text-graphite hover:text-ink'
                    )}
                  >
                    Manual Setup
                  </button>
                </div>
              </div>

              <div role="tabpanel">
                <ul className="space-y-2.5">
                  {WORKFLOW_COMPARE[mode].map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink/90"
                    >
                      <span
                        className={clsx(
                          'mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 font-mono text-[10px] font-semibold',
                          mode === 'elvoryn'
                            ? 'bg-jade/15 text-jade'
                            : 'bg-limestone text-graphite'
                        )}
                      >
                        {mode === 'elvoryn' ? <Check className="w-3 h-3" /> : idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Editorial Value Ledger */}
          <div className="lg:col-span-7 divide-y divide-ink/[0.09] rounded-[28px] bg-porcelain border border-ink/[0.09] px-6 sm:px-8 shadow-paper">
            {VALUE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="py-7 sm:py-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-[12px] text-graphite">
                      0{idx + 1}
                    </span>
                    <span className="w-10 h-10 rounded-2xl bg-alabaster border border-ink/[0.08] flex items-center justify-center text-ink">
                      <Icon className="w-4 h-4 text-vermilion-text" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-[20px] text-ink leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-graphite">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
