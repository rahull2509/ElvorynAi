import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, ChevronRight, Copy, Search } from 'lucide-react';
import { clsx } from 'clsx';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-graphite">
      <li>
        <Link to="/landing" className="hover:text-cobalt-deep transition-colors">
          Home
        </Link>
      </li>
      {items.map((item, idx) => (
        <li key={item.label} className="inline-flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 text-graphite/60" aria-hidden="true" />
          {item.to && idx < items.length - 1 ? (
            <Link to={item.to} className="hover:text-cobalt-deep transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink font-medium" aria-current="page">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  warm?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  accent,
  description,
  breadcrumbs,
  actions,
  aside,
  warm = false,
}) => (
  <section
    className={clsx(
      'relative overflow-hidden border-b border-ink/[0.07] pt-10 sm:pt-14 pb-14 sm:pb-20',
      warm ? 'bg-limestone' : 'bg-alabaster'
    )}
    style={
      warm
        ? {
            background:
              'radial-gradient(60% 80% at 88% 20%, rgba(217, 75, 38, 0.08) 0%, transparent 70%), #EFECE4',
          }
        : {
            background:
              'radial-gradient(60% 80% at 88% 12%, rgba(34, 102, 238, 0.08) 0%, transparent 70%), #F7F5F0',
          }
    }
  >
    <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <div className={clsx('grid grid-cols-1 gap-10 items-center', aside && 'lg:grid-cols-12')}>
        <div className={clsx(aside ? 'lg:col-span-7' : 'max-w-[780px]')}>
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-cobalt-deep">
            <span className="w-6 h-px bg-cobalt" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-3.5 font-display font-semibold text-ink tracking-[-0.03em] leading-[1.06] text-[36px] sm:text-[52px]">
            {title}{' '}
            {accent && (
              <span className="font-serif italic font-normal text-cobalt-deep">
                {accent}
              </span>
            )}
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.6] text-graphite max-w-[60ch]">
            {description}
          </p>
          {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </div>
  </section>
);

export const SectionHeading: React.FC<{
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  className?: string;
}> = ({ eyebrow, title, accent, description, className }) => (
  <div className={clsx('max-w-[68ch]', className)}>
    {eyebrow && (
      <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-cobalt-deep">
        <span className="w-6 h-px bg-cobalt" aria-hidden="true" />
        {eyebrow}
      </span>
    )}
    <h2 className="mt-3 font-display font-semibold text-ink tracking-[-0.028em] leading-[1.1] text-[28px] sm:text-[38px]">
      {title}{' '}
      {accent && (
        <span className="font-serif italic font-normal text-vermilion-text">{accent}</span>
      )}
    </h2>
    {description && (
      <p className="mt-3 text-[15.5px] leading-[1.65] text-graphite">{description}</p>
    )}
  </div>
);

export const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  tone?: 'cobalt' | 'vermilion' | 'jade';
}> = ({ icon, title, description, badge, tone = 'cobalt' }) => {
  const iconTone =
    tone === 'vermilion'
      ? 'bg-vermilion-soft text-vermilion-text border-vermilion/15'
      : tone === 'jade'
        ? 'bg-jade/10 text-jade border-jade/20'
        : 'bg-cobalt-soft text-cobalt-deep border-cobalt/15';

  return (
    <article className="rounded-[22px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className={clsx('w-10 h-10 rounded-xl border inline-flex items-center justify-center', iconTone)}>
            {icon}
          </div>
          {badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-alabaster border border-ink/[0.08] text-[11px] font-semibold text-graphite">
              {badge}
            </span>
          )}
        </div>
        <h3 className="mt-4 font-display font-semibold text-[18.5px] text-ink leading-snug">
          {title}
        </h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">{description}</p>
      </div>
    </article>
  );
};

export const SolutionCard: React.FC<{
  title: string;
  description: string;
  to: string;
  tag: string;
}> = ({ title, description, to, tag }) => (
  <Link
    to={to}
    className="group rounded-[22px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper hover:border-cobalt/35 transition-colors flex flex-col justify-between gap-4"
  >
    <div>
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt-deep">
        {tag}
      </span>
      <h3 className="mt-2 font-display font-semibold text-[20px] text-ink group-hover:text-cobalt-deep transition-colors">
        {title}
      </h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">{description}</p>
    </div>
    <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink group-hover:text-cobalt-deep transition-colors">
      Explore workflow
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
    </span>
  </Link>
);

export const IntegrationCard: React.FC<{
  name: string;
  category: string;
  description: string;
  status: 'Built-In' | 'Configurable' | 'Planned';
  docLink?: string;
}> = ({ name, category, description, status, docLink }) => {
  const statusStyles =
    status === 'Built-In'
      ? 'bg-jade/10 text-jade border-jade/25'
      : status === 'Configurable'
        ? 'bg-cobalt-soft text-cobalt-deep border-cobalt/20'
        : 'bg-vermilion-soft text-vermilion-text border-vermilion/20';

  return (
    <article className="rounded-[22px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-graphite">
            {category}
          </span>
          <span className={clsx('px-2.5 py-0.5 rounded-full border text-[11px] font-semibold', statusStyles)}>
            {status}
          </span>
        </div>
        <h3 className="mt-2.5 font-display font-semibold text-[19px] text-ink">{name}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-graphite">{description}</p>
      </div>
      {docLink && (
        <Link
          to={docLink}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cobalt-deep hover:underline"
        >
          View details
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </article>
  );
};

export const PricingCard: React.FC<{
  name: string;
  tagline: string;
  priceLabel: string;
  billingNote: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  ctaTo: string;
}> = ({ name, tagline, priceLabel, billingNote, features, highlighted, ctaLabel, ctaTo }) => (
  <article
    className={clsx(
      'rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-6 border',
      highlighted
        ? 'bg-porcelain border-cobalt shadow-elevated ring-1 ring-cobalt/20'
        : 'bg-porcelain border-ink/[0.09] shadow-paper'
    )}
  >
    <div>
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display font-semibold text-[21px] text-ink">{name}</h3>
        {highlighted && (
          <span className="px-2.5 py-0.5 rounded-full bg-cobalt-soft text-cobalt-deep text-[11px] font-semibold">
            Configurable
          </span>
        )}
      </div>
      <p className="mt-1.5 text-[14px] text-graphite">{tagline}</p>
      <div className="mt-5 pb-5 border-b border-ink/[0.08]">
        <div className="font-display font-semibold text-[32px] text-ink tracking-tight">
          {priceLabel}
        </div>
        <div className="mt-1 text-[12.5px] text-graphite">{billingNote}</div>
      </div>
      <ul className="mt-5 space-y-2.5 text-[14px] text-ink">
        {features.map((feat) => (
          <li key={feat} className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-jade shrink-0 mt-0.5" aria-hidden="true" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
    </div>
    <Link
      to={ctaTo}
      className={clsx(
        'w-full h-11 rounded-full text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors',
        highlighted
          ? 'bg-cobalt text-porcelain hover:bg-cobalt-deep'
          : 'bg-ink text-porcelain hover:bg-[#1E202C]'
      )}
    >
      <span>{ctaLabel}</span>
      <ArrowRight className="w-4 h-4" />
    </Link>
  </article>
);

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const FAQAccordion: React.FC<{ items: FAQItem[] }> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-ink/[0.08] rounded-[24px] bg-porcelain border border-ink/[0.09] shadow-paper overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left hover:bg-alabaster/60 transition-colors"
            >
              <span className="font-display font-semibold text-[16px] sm:text-[17px] text-ink">
                {item.question}
              </span>
              <ChevronDown
                className={clsx(
                  'w-5 h-5 text-graphite shrink-0 transition-transform duration-200',
                  isOpen && 'rotate-180 text-cobalt-deep'
                )}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              className={clsx(
                'grid transition-[grid-template-rows] duration-200 ease-out',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 sm:px-7 pb-5 text-[14.5px] sm:text-[15px] leading-[1.68] text-graphite">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const SearchInput: React.FC<{
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}> = ({ value, onChange, placeholder, label }) => (
  <div className="relative w-full max-w-[440px]">
    <label className="sr-only" htmlFor={`search-${label.replace(/\s+/g, '-')}`}>
      {label}
    </label>
    <Search
      className="w-4 h-4 text-graphite absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
      aria-hidden="true"
    />
    <input
      id={`search-${label.replace(/\s+/g, '-')}`}
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-11 pl-11 pr-4 rounded-full bg-porcelain border border-ink/15 text-[14px] text-ink placeholder:text-graphite/80 focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 transition-colors"
    />
  </div>
);

export const CategoryFilter: React.FC<{
  options: string[];
  active: string;
  onSelect: (option: string) => void;
  label: string;
}> = ({ options, active, onSelect, label }) => (
  <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
    {options.map((opt) => {
      const selected = opt === active;
      return (
        <button
          key={opt}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onSelect(opt)}
          className={clsx(
            'px-4 h-10 rounded-full text-[13.5px] font-medium border transition-colors',
            selected
              ? 'bg-ink text-porcelain border-ink'
              : 'bg-porcelain text-ink border-ink/12 hover:border-ink/30'
          )}
        >
          {opt}
        </button>
      );
    })}
  </div>
);

export const ArticleCard: React.FC<{
  category: string;
  title: string;
  excerpt: string;
  meta: string;
  to: string;
  badge?: string;
}> = ({ category, title, excerpt, meta, to, badge }) => (
  <Link
    to={to}
    className="group rounded-[22px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper hover:border-cobalt/35 transition-colors flex flex-col justify-between gap-4"
  >
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt-deep">
          {category}
        </span>
        {badge && (
          <span className="px-2.5 py-0.5 rounded-full bg-vermilion-soft text-vermilion-text text-[11px] font-semibold">
            {badge}
          </span>
        )}
      </div>
      <h3 className="mt-2.5 font-display font-semibold text-[19.5px] text-ink leading-snug group-hover:text-cobalt-deep transition-colors">
        {title}
      </h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">{excerpt}</p>
    </div>
    <div className="pt-3 border-t border-ink/[0.07] flex items-center justify-between text-[12.5px] text-graphite">
      <span>{meta}</span>
      <span className="inline-flex items-center gap-1 font-semibold text-ink group-hover:text-cobalt-deep">
        Read
        <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </div>
  </Link>
);

export const TutorialCard: React.FC<{
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  title: string;
  summary: string;
  duration: string;
  to: string;
}> = ({ level, category, title, summary, duration, to }) => {
  const levelClass =
    level === 'Beginner'
      ? 'bg-jade/10 text-jade border-jade/25'
      : level === 'Intermediate'
        ? 'bg-cobalt-soft text-cobalt-deep border-cobalt/20'
        : 'bg-vermilion-soft text-vermilion-text border-vermilion/20';

  return (
    <Link
      to={to}
      className="group rounded-[22px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper hover:border-cobalt/35 transition-colors flex flex-col justify-between gap-4"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-graphite">
            {category}
          </span>
          <span className={clsx('px-2.5 py-0.5 rounded-full border text-[11px] font-semibold', levelClass)}>
            {level}
          </span>
        </div>
        <h3 className="mt-2.5 font-display font-semibold text-[19px] text-ink leading-snug group-hover:text-cobalt-deep transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-graphite">{summary}</p>
      </div>
      <div className="pt-3 border-t border-ink/[0.07] flex items-center justify-between text-[12.5px] text-graphite">
        <span>{duration}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-ink group-hover:text-cobalt-deep">
          Start guide
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
};

export const DocumentationSidebar: React.FC<{
  groups: Array<{ title: string; items: Array<{ id: string; label: string }> }>;
  activeId: string;
  onSelect: (id: string) => void;
}> = ({ groups, activeId, onSelect }) => (
  <nav aria-label="Documentation sections" className="space-y-6">
    {groups.map((group) => (
      <div key={group.title}>
        <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-graphite mb-2 px-3">
          {group.title}
        </div>
        <ul className="space-y-1">
          {group.items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                className={clsx(
                  'w-full text-left px-3 py-2 rounded-xl text-[13.5px] font-medium transition-colors',
                  activeId === item.id
                    ? 'bg-cobalt-soft text-cobalt-deep'
                    : 'text-graphite hover:text-ink hover:bg-porcelain'
                )}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
);

export const CTASection: React.FC<{
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}> = ({
  eyebrow = 'Ready to build',
  title,
  description,
  primaryLabel = 'Get Started',
  primaryTo = '/get-started',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
}) => (
  <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
    <div className="mx-auto max-w-[1260px] rounded-[28px] bg-porcelain border border-ink/[0.09] p-8 sm:p-12 shadow-paper architectural-grid-fine flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div className="max-w-[58ch]">
        <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-cobalt-deep">
          <span className="w-5 h-px bg-cobalt" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="mt-3 font-display font-semibold text-[28px] sm:text-[38px] leading-[1.08] tracking-[-0.025em] text-ink">
          {title}
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-graphite">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <Link
          to={primaryTo}
          className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-vermilion text-porcelain text-[14.5px] font-medium hover:bg-vermilion-hover transition-colors"
        >
          <span>{primaryLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to={secondaryTo}
          className="inline-flex items-center h-12 px-6 rounded-full bg-alabaster text-ink border border-ink/12 text-[14.5px] font-medium hover:border-ink/25 transition-colors"
        >
          {secondaryLabel}
        </Link>
      </div>
    </div>
  </section>
);

export const CodeBlock: React.FC<{ code: string; label?: string }> = ({ code, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl bg-[#161822] text-[#E6E9F2] overflow-hidden border border-ink/10">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-[11.5px] font-mono text-white/70">
        <span>{label ?? 'Example'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:bg-white/10 text-white/85 transition-colors"
          aria-label="Copy code to clipboard"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#5CE0A8]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-4 text-[12.5px] leading-relaxed font-mono overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
};
