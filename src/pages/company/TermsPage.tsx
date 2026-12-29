import React from 'react';
import { AlertCircle } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import { PageHero } from '../../components/marketing/MarketingUI';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using ElvorynAi, you agree to these Terms of Service. If you do not agree, please discontinue use of the platform.',
  },
  {
    title: '2. Accounts & Responsibilities',
    body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activity conducted under your authenticated session.',
  },
  {
    title: '3. Acceptable Use',
    body: 'Do not use ElvorynAi to attempt unauthorized access, disrupt API availability, submit automated spam, bypass rate limits, or generate unlawful or malicious content.',
  },
  {
    title: '4. User Content & Generated Code',
    body: 'Prompts you enter and edits you make inside your workspace remain yours to customize and export. Because starter files are generated from deterministic templates, you are responsible for reviewing code, security, and licensing before deploying to production.',
  },
  {
    title: '5. Intellectual Property',
    body: 'The ElvorynAi name, mark, interface design, and platform source code remain owned by their respective rights holders (subject to the repository LICENSE file where applicable).',
  },
  {
    title: '6. Billing & Subscriptions',
    body: 'No paid subscription or payment processing terms are currently active in this repository build. Commercial billing terms must be added prior to enabling paid plans.',
  },
  {
    title: '7. Availability, Liability & Termination',
    body: 'ElvorynAi is currently provided without formal uptime SLAs or warranties of fitness for a particular purpose. Access may be suspended for abuse or maintenance. Complete limitation of liability, indemnification, and governing law clauses must be finalized by legal counsel.',
  },
  {
    title: '8. Changes & Contact',
    body: 'These terms may be updated as the platform evolves. Questions can be submitted via /contact while formal legal contact details are finalized.',
  },
];

export const TermsPage: React.FC = () => (
  <MarketingLayout
    title="Terms of Service"
    description="Draft Terms of Service for ElvorynAi covering account responsibilities, acceptable use, generated code, and items flagged for legal review."
    path="/terms"
  >
    <PageHero
      eyebrow="Company · Legal"
      title="Terms of Service"
      description="Draft terms aligned with current platform functionality · Effective date pending legal review (Draft prepared 2026-12-29)."
      breadcrumbs={[{ label: 'Company' }, { label: 'Terms of Service' }]}
    />

    <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
      <div className="mx-auto max-w-[860px] space-y-6">
        <div
          role="note"
          className="rounded-2xl bg-vermilion-soft border border-vermilion/25 p-4 sm:p-5 flex items-start gap-3 text-[14px] text-ink"
        >
          <AlertCircle className="w-5 h-5 text-vermilion-text shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-vermilion-text">Legal Review Notice:</strong>{' '}
            These draft terms avoid invented legal commitments. Operator entity identity,
            liability caps, dispute resolution, governing law, and commercial billing clauses
            must be reviewed and finalized by legal counsel before publication.
          </p>
        </div>

        <div className="rounded-[28px] bg-porcelain border border-ink/[0.09] p-6 sm:p-10 shadow-paper space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="font-display font-semibold text-[20px] text-ink">{s.title}</h2>
              <p className="mt-2.5 text-[15px] leading-[1.72] text-graphite">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  </MarketingLayout>
);
