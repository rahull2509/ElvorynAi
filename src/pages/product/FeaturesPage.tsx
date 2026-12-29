import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Eye,
  FolderKanban,
  Layers,
  ShieldCheck,
  Sliders,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  FAQAccordion,
  FeatureCard,
  PageHero,
  SectionHeading,
} from '../../components/marketing/MarketingUI';

const PLATFORM_FEATURES = [
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: 'Prompt-to-Blueprint Scaffolding',
    description:
      'Write a short natural-language brief and let inferProjectMeta() match one of ten structured starter categories.',
    badge: 'Active',
    tone: 'cobalt' as const,
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: 'Editable Source Files',
    description:
      'Every generated project gives you four readable files: index.html, styles.css, app.js, and elvoryn.config.json.',
    badge: 'Active',
    tone: 'cobalt' as const,
  },
  {
    icon: <Sliders className="w-5 h-5" />,
    title: 'Visual Token Controls',
    description:
      'Adjust accent color, surface tone, background, corner radius, heading, and subheading with instant CSS variable sync.',
    badge: 'Active',
    tone: 'vermilion' as const,
  },
  {
    icon: <Eye className="w-5 h-5" />,
    title: 'Sandboxed Live Preview',
    description:
      'Inspect generated UI inside an isolated /preview-frame.html runner with its own dedicated Content Security Policy.',
    badge: 'Active',
    tone: 'jade' as const,
  },
  {
    icon: <FolderKanban className="w-5 h-5" />,
    title: 'Project Dashboard & Persistence',
    description:
      'Create, open, rename, revisit, and delete saved drafts inside /workspace, scoped securely to your account.',
    badge: 'Active',
    tone: 'cobalt' as const,
  },
  {
    icon: <Terminal className="w-5 h-5" />,
    title: 'Keyword Refinement Commands',
    description:
      'Send refinement instructions to swap color palettes, tune corner radii, rename headings, or inject new sections.',
    badge: 'Active',
    tone: 'vermilion' as const,
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Scrypt Auth & Strict Headers',
    description:
      'Salted scrypt password hashing, HttpOnly SameSite=Lax cookies, CSP with Trusted Types, and COOP/HSTS protection.',
    badge: 'Active',
    tone: 'jade' as const,
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: 'Express REST API Boundary',
    description:
      'Clean JSON API endpoints under /api/* ready to deploy on Vercel serverless functions or standard Node servers.',
    badge: 'Active',
    tone: 'cobalt' as const,
  },
];

const FEATURE_COMPARISON = [
  { area: 'Starter generation', current: 'Deterministic category-matched blueprints', planned: 'Optional external LLM adapters' },
  { area: 'Generated stack', current: 'HTML, CSS, vanilla JS & JSON config', planned: 'Multi-framework export targets' },
  { area: 'Editing modes', current: 'Visual tokens, code editor & prompt refinement', planned: 'Inline DOM element selection' },
  { area: 'Persistence', current: 'JSON store (data/db.json / tmp on Vercel)', planned: 'Managed SQL / Postgres adapter' },
  { area: 'Authentication', current: 'Email/password with HttpOnly cookies', planned: 'OAuth / SAML SSO' },
];

const FEATURE_FAQS = [
  {
    id: 'feat-1',
    question: 'Does ElvorynAi generate frontend and backend code?',
    answer:
      'ElvorynAi generates client-side starter files (index.html, styles.css, app.js, and elvoryn.config.json) representing interactive frontend interfaces. It runs on an Express backend API that manages accounts, projects, and file persistence.',
  },
  {
    id: 'feat-2',
    question: 'Are the preview images shown on the site live customer deployments?',
    answer:
      'No. Showcase Gallery and Explore previews illustrate starter directions you can launch with sample prompts.',
  },
];

export const FeaturesPage: React.FC = () => (
  <MarketingLayout
    title="Features"
    description="Explore ElvorynAi's verified capabilities: prompt-to-blueprint scaffolding, visual token controls, editable HTML/CSS/JS bundles, sandboxed previews, and secure workspace APIs."
    path="/features"
  >
    <PageHero
      eyebrow="Product · Features"
      title="Everything you need to go from"
      accent="prompt to working files."
      description="Inspect the real capabilities built into ElvorynAi today—from deterministic starter generation and visual token syncing to isolated live previews and a clean Express API."
      breadcrumbs={[{ label: 'Product' }, { label: 'Features' }]}
      actions={
        <>
          <Link
            to="/get-started"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-cobalt text-porcelain text-[14px] font-medium hover:bg-cobalt-deep transition-colors"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/api-reference"
            className="inline-flex items-center h-11 px-5 rounded-full bg-porcelain text-ink border border-ink/12 text-[14px] font-medium hover:border-ink/25 transition-colors"
          >
            API Reference
          </Link>
        </>
      }
      aside={
        <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-4 shadow-elevated">
          <div className="aspect-[16/10] rounded-xl overflow-hidden border border-ink/[0.08] bg-alabaster">
            <img
              src="/showcase/pulsemetrics.jpg"
              alt="Illustrative PulseMetrics dashboard starter generated concept"
              width={1344}
              height={756}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[12px] text-graphite px-1">
            <span>Illustrative starter concept</span>
            <span className="font-mono text-cobalt-deep">HTML / CSS / JS</span>
          </div>
        </div>
      }
    />

    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
      <div className="mx-auto max-w-[1260px]">
        <SectionHeading
          eyebrow="Verified Platform Capabilities"
          title="Built around"
          accent="transparent code."
          description="Every feature listed below is implemented and verified in the current repository—no exaggerated AI promises."
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLATFORM_FEATURES.map((feat) => (
            <FeatureCard key={feat.title} {...feat} />
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-limestone border-y border-ink/[0.07]">
      <div className="mx-auto max-w-[1260px]">
        <SectionHeading
          eyebrow="Capability Overview"
          title="Active today vs."
          accent="planned extensions."
          description="A clear view of what ships right now and where future integrations slot in cleanly."
        />
        <div className="mt-10 rounded-[24px] bg-porcelain border border-ink/[0.09] shadow-paper overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/[0.08] bg-alabaster/70 text-[11.5px] uppercase tracking-[0.12em] text-graphite">
                <th className="py-4 px-6 font-semibold">Area</th>
                <th className="py-4 px-6 font-semibold">Available Today</th>
                <th className="py-4 px-6 font-semibold">Future Extension Path</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/[0.07] text-[14.5px]">
              {FEATURE_COMPARISON.map((row) => (
                <tr key={row.area}>
                  <td className="py-4 px-6 font-semibold text-ink">{row.area}</td>
                  <td className="py-4 px-6 text-ink/90">{row.current}</td>
                  <td className="py-4 px-6 text-graphite">{row.planned}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
      <div className="mx-auto max-w-[920px]">
        <SectionHeading
          eyebrow="Common Questions"
          title="Feature FAQs"
          className="mb-8"
        />
        <FAQAccordion items={FEATURE_FAQS} />
      </div>
    </section>

    <CTASection
      title="Try the prompt composer yourself."
      description="Create a workspace account, submit a brief, and inspect editable starter files inside the live preview."
      primaryLabel="Get Started"
      primaryTo="/get-started"
      secondaryLabel="View Documentation"
      secondaryTo="/docs"
    />
  </MarketingLayout>
);
