import React, { useState } from 'react';
import { Check, Layers, RefreshCw, Sliders, Sparkles, Terminal } from 'lucide-react';
import { clsx } from 'clsx';

const VALUE_PILLARS = [
  {
    icon: Sparkles,
    title: 'Move from brief to working interface faster',
    body: 'Skip manual scaffolding and blank-page setup. Generate a structured multi-file starting point from a plain-language description.',
  },
  {
    icon: RefreshCw,
    title: 'Iterate in conversation or directly in code',
    body: 'Request refinements in natural language, tweak visual design tokens, or edit HTML, CSS, and JavaScript directly without switching tools.',
  },
  {
    icon: Sliders,
    title: 'Keep visual control alongside source code',
    body: 'Visual token controls update the underlying CSS variables and markup cleanly so design polish and code stay in sync.',
  },
  {
    icon: Layers,
    title: 'Experiment freely across multiple projects',
    body: 'Every generated application lives in your persistent project workspace so you can explore ideas, revisit drafts, and keep refining.',
  },
];

const WORKFLOW_COMPARE = {
  traditional: [
    'Initialize folder layout, styles, and build boilerplate manually',
    'Wire basic navigation, state, and filtering before seeing a UI',
    'Switch back and forth between editor, browser, and styling sheets',
    'Spend hours rebuilding prototypes when requirements shift',
  ],
  elvoryn: [
    'Describe your application in natural language from one prompt',
    'Generate working HTML, CSS, JS, and visual config immediately',
    'Refine via AI prompts, visual token controls, or direct code editing',
    'Inspect live desktop, tablet, and mobile previews side by side',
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
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-vermilion font-medium">
              <span className="w-6 h-px bg-vermilion" />
              Why ElvorynAi
            </span>
            <h2 className="mt-3 font-display font-semibold text-ink tracking-[-0.03em] leading-[1.07] text-[32px] sm:text-[44px]">
              Built for makers who want{' '}
              <span className="font-serif italic font-normal text-cobalt">
                velocity without losing craft.
              </span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-graphite">
              Modern software ideas shouldn&apos;t stall in boilerplate setup.
              ElvorynAi keeps generation, visual adjustment, source code, and
              live preview in one cohesive studio.
            </p>

            {/* Qualitative Workflow Comparison */}
            <div className="mt-8 rounded-[24px] bg-porcelain border border-ink/[0.09] p-5 shadow-paper">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
                  <Terminal className="w-3.5 h-3.5 text-cobalt" />
                  Workflow Comparison
                </span>
                <div className="inline-flex rounded-full bg-limestone p-1">
                  <button
                    type="button"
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
                    <span className="font-mono text-[12px] text-graphite/70">
                      0{idx + 1}
                    </span>
                    <span className="w-10 h-10 rounded-2xl bg-alabaster border border-ink/[0.08] flex items-center justify-center text-ink">
                      <Icon className="w-4 h-4 text-vermilion" />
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
