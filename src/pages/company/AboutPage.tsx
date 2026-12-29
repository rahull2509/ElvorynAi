import React from 'react';
import { Code2, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  CTASection,
  FeatureCard,
  PageHero,
  SectionHeading,
} from '../../components/marketing/MarketingUI';

const VALUES = [
  {
    icon: <Eye className="w-5 h-5" />,
    title: 'Clarity over hype',
    description:
      'Describe what the software genuinely does today, distinguish sample concepts from live deployments, and never obscure how starter code is generated.',
    tone: 'cobalt' as const,
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: 'Editable foundations',
    description:
      'Every project yields plain HTML, CSS, JavaScript, and JSON configuration so builders always stay in control of their markup and tokens.',
    tone: 'vermilion' as const,
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Security by default',
    description:
      'Ship strict CSP headers, Trusted Types, salted scrypt hashing, and isolated preview sandboxes right from the first commit.',
    tone: 'jade' as const,
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: 'Focused craft',
    description:
      'Keep interfaces warm, legible, accessible, and fast—free of dark-mode clutter or distracting decorative motion.',
    tone: 'cobalt' as const,
  },
];

export const AboutPage: React.FC = () => (
  <MarketingLayout
    title="About Us"
    description="Learn about ElvorynAi's mission, product philosophy, and commitment to transparent, editable web application scaffolding."
    path="/about"
  >
    <PageHero
      eyebrow="Company · About ElvorynAi"
      title="Helping ideas become"
      accent="readable software."
      description="ElvorynAi is a focused web application studio designed to shorten the gap between describing a product idea and inspecting editable HTML, CSS, and JavaScript inside a live workspace."
      breadcrumbs={[{ label: 'Company' }, { label: 'About Us' }]}
      warm
    />

    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
      <div className="mx-auto max-w-[1260px] grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-7 sm:p-9 shadow-paper">
          <span className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-cobalt-deep">
            Mission
          </span>
          <h2 className="mt-2.5 font-display font-semibold text-[25px] text-ink">
            Lower setup friction without hiding the code
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
            Starting a new web interface often means wiring boilerplate before you can
            even test a layout. Our mission is to turn short prompts into clean,
            understandable starter bundles you can inspect, edit, and build upon immediately.
          </p>
        </article>

        <article className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-7 sm:p-9 shadow-paper">
          <span className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-vermilion-text">
            Vision
          </span>
          <h2 className="mt-2.5 font-display font-semibold text-[25px] text-ink">
            A calm, honest workspace for modern builders
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
            We believe developer tools should communicate plainly about what is built in,
            respect web standards, and give solo makers and teams clean architectural seams
            as their projects grow into production systems.
          </p>
        </article>
      </div>
    </section>

    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-limestone border-y border-ink/[0.07]">
      <div className="mx-auto max-w-[1260px]">
        <SectionHeading
          eyebrow="Product Philosophy"
          title="Principles behind every"
          accent="design decision."
          description="No invented milestones, fabricated team sizes, or vanity metrics—just the principles visible directly in the codebase."
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map((v) => (
            <FeatureCard key={v.title} {...v} />
          ))}
        </div>
      </div>
    </section>

    <CTASection
      title="Want to share feedback or collaborate?"
      description="Reach out via our contact form or jump straight into the prompt composer to see the workspace firsthand."
      primaryLabel="Get Started"
      primaryTo="/get-started"
      secondaryLabel="Contact Us"
      secondaryTo="/contact"
    />
  </MarketingLayout>
);
