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
  image: string;
  alt: string;
  imgClass: string;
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
    accent: '#1B4DB8',
    image: '/showcase/pulsemetrics.jpg',
    alt: 'PulseMetrics analytics dashboard concept featuring KPI cards, cobalt trend charts, and activity rows',
    imgClass: 'object-center scale-[1.0] group-hover:scale-[1.04]',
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
    image: '/showcase/veloce.jpg',
    alt: 'Veloce Objects minimalist editorial storefront preview showing a desk lamp and stoneware carafe set',
    imgClass: 'object-center scale-[1.18] group-hover:scale-[1.22]',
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
    image: '/showcase/cadence.jpg',
    alt: 'Cadence sprint tracker UI mockup displaying a jade progress bar and structured task cards',
    imgClass: 'object-center scale-[1.28] group-hover:scale-[1.33]',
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
    accent: '#1B4DB8',
    image: '/showcase/meridian.jpg',
    alt: 'Meridian CRM kanban pipeline interface with Discovery, Proposal, and Closing deal columns',
    imgClass: 'object-center scale-[1.08] group-hover:scale-[1.12]',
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
    accent: '#1B4DB8',
    image: '/showcase/auradesk.jpg',
    alt: 'AuraDesk AI knowledge workspace concept with a clean sidebar, prompt bar, and summary cards',
    imgClass: 'object-center scale-[1.16] group-hover:scale-[1.2]',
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
    image: '/showcase/atelier-mono.jpg',
    alt: 'Atelier Mono architectural studio portfolio mockup displaying three minimalist photography project cards',
    imgClass: 'object-top scale-[1.02] group-hover:scale-[1.06]',
  },
];

interface ShowcaseGalleryProps {
  onUsePrompt: (promptText: string) => void;
}

export const ShowcaseGallery: React.FC<ShowcaseGalleryProps> = ({ onUsePrompt }) => {
  return (
    <section
      id="showcase"
      className="relative py-20 sm:py-28 bg-alabaster"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-cobalt-deep">
              <span className="w-6 h-px bg-cobalt" />
              Example Concepts · Sample Prompts
            </span>
            <h2 className="mt-3 font-display font-semibold text-ink tracking-[-0.03em] leading-[1.07] text-[32px] sm:text-[46px]">
              A few ideas.{' '}
              <span className="text-cobalt">Endless possibilities.</span>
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
                'group rounded-[24px] bg-porcelain border border-ink/[0.09] p-5 sm:p-6 shadow-paper hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between',
                project.span
              )}
            >
              <div>
                <div
                  className={clsx(
                    'relative h-60 sm:h-[312px] rounded-2xl overflow-hidden border border-ink/[0.08]',
                    project.id === 'veloce' ? 'bg-vermilion-soft' : 'bg-alabaster'
                  )}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className={clsx(
                      'w-full h-full object-cover transition-transform duration-500 ease-out',
                      project.imgClass
                    )}
                  />
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span
                    className="text-[11px] uppercase tracking-[0.1em] font-semibold"
                    style={{ color: project.accent }}
                  >
                    {project.category}
                  </span>
                  <span className="text-[11px] font-medium text-graphite bg-alabaster border border-ink/[0.08] px-2.5 py-0.5 rounded-full">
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

              <div className="mt-5 pt-4 border-t border-ink/[0.08] flex items-center justify-between">
                <span className="text-[12px] text-graphite">
                  Illustrative Preview
                </span>
                <button
                  type="button"
                  onClick={() => onUsePrompt(project.prompt)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink group-hover:text-cobalt-deep transition-colors"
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
