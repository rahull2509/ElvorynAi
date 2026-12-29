import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import { PageHero, SectionHeading } from '../../components/marketing/MarketingUI';

export const CareersPage: React.FC = () => (
  <MarketingLayout
    title="Careers"
    description="Careers at ElvorynAi. Review current hiring status—no fake or placeholder vacancies are listed."
    path="/careers"
  >
    <PageHero
      eyebrow="Company · Careers"
      title="Build calm, honest"
      accent="developer tools."
      description="We keep this page accurate to real hiring status rather than listing placeholder job openings."
      breadcrumbs={[{ label: 'Company' }, { label: 'Careers' }]}
    />

    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
      <div className="mx-auto max-w-[1100px] space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Clarity First',
              body: 'Prefer readable code, honest product descriptions, and straightforward architectures over flashy demos.',
            },
            {
              title: 'Craft & Accessibility',
              body: 'Treat typography, contrast, keyboard usability, and mobile layouts as core engineering requirements.',
            },
            {
              title: 'Small, Focused Scope',
              body: 'Ship well-verified increments instead of bloated feature lists that are hard to maintain.',
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-[22px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper"
            >
              <h2 className="font-display font-semibold text-[18.5px] text-ink">
                {item.title}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div>
          <SectionHeading
            eyebrow="Open Positions"
            title="Current roles"
            className="mb-6"
          />
          <div className="rounded-[28px] bg-porcelain border border-ink/[0.09] p-10 sm:p-14 text-center shadow-paper">
            <div className="w-12 h-12 rounded-2xl bg-cobalt-soft text-cobalt-deep inline-flex items-center justify-center mx-auto">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="mt-4 font-display font-semibold text-[22px] text-ink">
              No open positions right now
            </h3>
            <p className="mt-2 text-[15px] text-graphite max-w-[46ch] mx-auto">
              We are not actively listing open vacancies at the moment. You can still introduce
              yourself or share feedback through the contact form.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 h-11 px-5 rounded-full bg-ink text-porcelain text-[14px] font-medium hover:bg-[#1E202C] transition-colors"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  </MarketingLayout>
);
