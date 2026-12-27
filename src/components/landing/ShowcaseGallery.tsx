import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';

interface ShowcaseProject {
  id: string;
  name: string;
  category: string;
  description: string;
  prompt: string;
  span: string;
  accent: string;
}

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'pulsemetrics',
    name: 'PulseMetrics',
    category: 'Analytics Dashboard',
    description:
      'Sample layout for workspace counts, retention cards, latency watchlists, and filterable report rows.',
    prompt:
      'Build a SaaS analytics dashboard called PulseMetrics with active workspace counts, retention metrics, latency watchlists, and report filtering.',
    span: 'lg:col-span-7',
    accent: '#2353E8',
  },
  {
    id: 'veloce',
    name: 'Veloce Studio',
    category: 'Ecommerce Storefront',
    description:
      'Sample storefront concept for minimalist objects with collection tabs, search filtering, and quick item additions.',
    prompt:
      'Create an editorial ecommerce storefront called Veloce Studio with curated desk objects, collection tabs, search filtering, and quick add.',
    span: 'lg:col-span-5',
    accent: '#B93515',
  },
  {
    id: 'cadence',
    name: 'Cadence',
    category: 'Project Management',
    description:
      'Sample sprint tracker featuring progress cards, priority labels, click-to-complete tasks, and inline task creation.',
    prompt:
      'Build a project management application called Cadence with sprint progress metrics, priority task rows, click-to-complete status, and quick task creation.',
    span: 'lg:col-span-5',
    accent: '#0A6E4F',
  },
  {
    id: 'meridian',
    name: 'Meridian CRM',
    category: 'Sales Pipeline CRM',
    description:
      'Sample CRM workspace covering weighted pipeline cards, deal stages, account notes, and instant search filtering.',
    prompt:
      'Create a CRM application called Meridian CRM with weighted pipeline value, win rate KPIs, active deal rows, and instant stage search.',
    span: 'lg:col-span-7',
    accent: '#2353E8',
  },
  {
    id: 'auradesk',
    name: 'AuraDesk',
    category: 'Assistant Workspace',
    description:
      'Sample workspace concept for organizing prompt modules, saved research items, and quick search filters.',
    prompt:
      'Create an AI assistant workspace called AuraDesk with prompt module tabs, saved summary rows, search filtering, and quick item creation.',
    span: 'lg:col-span-6',
    accent: '#8C5303',
  },
  {
    id: 'atelier-mono',
    name: 'Atelier Mono',
    category: 'Creative Portfolio',
    description:
      'Sample typographic archive showcasing selected case studies, discipline tabs, and studio availability.',
    prompt:
      'Build a responsive portfolio website called Atelier Mono with selected case studies, discipline navigation, and studio availability.',
    span: 'lg:col-span-6',
    accent: '#12131A',
  },
];

const ProjectThumbnail: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'pulsemetrics':
      return (
        <div className="h-52 rounded-2xl bg-[#F4F6FC] border border-ink/[0.08] p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold text-cobalt">
              PULSEMETRICS · SAMPLE
            </span>
            <span className="px-2 py-0.5 rounded-full bg-cobalt/10 text-cobalt font-mono text-[10px]">
              Illustrative
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 my-2">
            {[
              ['1,482', 'Workspaces'],
              ['118.4%', 'Retention'],
              ['142 ms', 'Median API'],
            ].map(([val, lbl]) => (
              <div key={lbl} className="rounded-xl bg-porcelain p-2.5 border border-ink/[0.06]">
                <div className="font-display font-semibold text-[16px] text-ink">{val}</div>
                <div className="text-[10px] text-graphite">{lbl}</div>
              </div>
            ))}
          </div>
          <div className="flex items-end gap-1.5 h-14">
            {[30, 44, 38, 60, 56, 74, 70, 88, 82, 96].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t"
                style={{
                  height: `${h}%`,
                  backgroundColor: idx > 6 ? '#2353E8' : 'rgba(35,83,232,0.2)',
                }}
              />
            ))}
          </div>
        </div>
      );
    case 'veloce':
      return (
        <div className="h-52 rounded-2xl bg-[#F7F1E9] border border-ink/[0.08] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-serif italic text-[18px] text-ink">Veloce Objects</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#C93D1B] text-porcelain font-mono text-[10px]">
              Sample Bag
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 flex-1 mt-3">
            <div className="rounded-xl bg-porcelain p-3 flex flex-col justify-between border border-ink/[0.06]">
              <div className="h-14 rounded-lg bg-[#EFE4D6]" />
              <div className="flex items-center justify-between text-[11px] font-medium text-ink mt-2">
                <span>Desk Lamp</span>
                <span className="font-mono text-vermilion-text">$240</span>
              </div>
            </div>
            <div className="rounded-xl bg-porcelain p-3 flex flex-col justify-between border border-ink/[0.06]">
              <div className="h-14 rounded-lg bg-[#E4E7EC]" />
              <div className="flex items-center justify-between text-[11px] font-medium text-ink mt-2">
                <span>Carafe Set</span>
                <span className="font-mono text-vermilion-text">$98</span>
              </div>
            </div>
          </div>
        </div>
      );
    case 'cadence':
      return (
        <div className="h-52 rounded-2xl bg-[#F1F6F4] border border-ink/[0.08] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold text-jade">
              SPRINT 14 · SAMPLE
            </span>
            <span className="font-mono text-[10px] text-graphite">18 / 25 tasks</span>
          </div>
          <div className="h-2 rounded-full bg-jade/15 overflow-hidden">
            <div className="h-full w-[72%] rounded-full bg-jade" />
          </div>
          <div className="space-y-2">
            {[
              ['Onboarding flow polish', 'In Progress'],
              ['Workspace caching pass', 'Review'],
              ['Mobile drawer navigation', 'Done'],
            ].map(([title, status]) => (
              <div
                key={title}
                className="flex items-center justify-between rounded-lg bg-porcelain px-3 py-2 border border-ink/[0.06] text-[11.5px]"
              >
                <span className="font-medium text-ink truncate pr-2">{title}</span>
                <span className="font-mono text-[10px] text-jade shrink-0">{status}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'meridian':
      return (
        <div className="h-52 rounded-2xl bg-[#F4F6FB] border border-ink/[0.08] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-display font-semibold text-[13.5px] text-ink">
              Sample Pipeline · $412.5K
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-cobalt/10 text-cobalt">
              Illustrative
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 flex-1 mt-3">
            {[
              { stage: 'Discovery', amount: '$84K', deal: 'Helios Energy' },
              { stage: 'Proposal', amount: '$162K', deal: 'Northstar Ops' },
              { stage: 'Closing', amount: '$166K', deal: 'Solstice Retail' },
            ].map((col) => (
              <div
                key={col.stage}
                className="rounded-xl bg-porcelain p-3 border border-ink/[0.06] flex flex-col justify-between"
              >
                <span className="font-mono text-[10px] uppercase text-graphite">
                  {col.stage}
                </span>
                <div>
                  <div className="text-[11.5px] font-semibold text-ink">{col.deal}</div>
                  <div className="font-mono text-[12px] font-semibold text-cobalt mt-0.5">
                    {col.amount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'auradesk':
      return (
        <div className="h-44 rounded-2xl bg-[#FBF7EE] border border-ink/[0.08] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold text-[#7A4B04]">
              AURADESK · SAMPLE
            </span>
            <span className="font-mono text-[10px] text-graphite">Illustrative</span>
          </div>
          <div className="rounded-xl bg-porcelain border border-ink/[0.07] p-3 text-[12px] text-ink">
            Organize onboarding notes into three prioritized product workstreams.
          </div>
          <div className="flex gap-2">
            <span className="px-2.5 py-1 rounded-full bg-porcelain border border-ink/[0.08] font-mono text-[10px] text-ink">
              Module Feed
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#D98A1A]/15 font-mono text-[10px] text-[#7A4B04]">
              Quick Search
            </span>
          </div>
        </div>
      );
    default:
      return (
        <div className="h-44 rounded-2xl bg-[#F4F2EC] border border-ink/[0.08] p-4 flex flex-col justify-between">
          <div className="flex items-baseline justify-between">
            <span className="font-serif italic text-[22px] text-ink">Atelier Mono</span>
            <span className="font-mono text-[10px] text-graphite">SAMPLE INDEX</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['01 Monolith', '02 Vespera', '03 Kanso'].map((item) => (
              <div
                key={item}
                className="rounded-lg bg-porcelain border border-ink/[0.07] p-2.5 text-[11px] font-medium text-ink"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      );
  }
};

interface ShowcaseGalleryProps {
  onUsePrompt: (promptText: string) => void;
}

export const ShowcaseGallery: React.FC<ShowcaseGalleryProps> = ({ onUsePrompt }) => {
  return (
    <section
      id="showcase"
      className="relative py-20 sm:py-28 bg-silk border-y border-ink/[0.07]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-cobalt font-medium">
              <span className="w-6 h-px bg-cobalt" />
              EXAMPLE CONCEPTS · SAMPLE PROMPTS
            </span>
            <h2 className="mt-3 font-display font-semibold text-ink tracking-[-0.03em] leading-[1.07] text-[32px] sm:text-[46px]">
              A few ideas.{' '}
              <span className="font-serif italic font-normal text-vermilion">
                Endless possibilities.
              </span>
            </h2>
          </div>
          <p className="text-[15.5px] text-graphite max-w-[44ch] leading-relaxed">
            These illustrative concepts highlight sample directions you can kick
            off with ElvorynAi. Pick any card to send its prompt to the hero
            composer.
          </p>
        </div>

        {/* Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {SHOWCASE_PROJECTS.map((project) => (
            <article
              key={project.id}
              className={clsx(
                'group rounded-[26px] bg-porcelain border border-ink/[0.09] p-5 sm:p-6 shadow-paper hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between',
                project.span
              )}
            >
              <div>
                <ProjectThumbnail id={project.id} />
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span
                    className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold"
                    style={{ color: project.accent }}
                  >
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-graphite bg-alabaster border border-ink/[0.07] px-2 py-0.5 rounded-full">
                    Sample Concept
                  </span>
                </div>
                <h3 className="mt-1.5 font-display font-semibold text-[21px] text-ink">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-graphite">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-ink/[0.07] flex items-center justify-between">
                <span className="font-mono text-[11px] text-graphite">
                  Illustrative Preview
                </span>
                <button
                  type="button"
                  onClick={() => onUsePrompt(project.prompt)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink group-hover:text-vermilion-text transition-colors"
                >
                  <span>Use Similar Prompt</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
