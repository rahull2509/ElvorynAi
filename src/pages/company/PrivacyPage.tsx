import React from 'react';
import { AlertCircle } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import { PageHero } from '../../components/marketing/MarketingUI';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you create an account, ElvorynAi collects your name, email address, and password (stored solely as a salted scrypt hash). When you use the workspace, we store your prompts, project names, generated files, refinement messages, and visual tokens. Submitting /contact stores the name, email, subject, and message you provide.',
  },
  {
    title: '2. How Information Is Used',
    body: 'Account and project data are used exclusively to authenticate your session, generate and persist starter application files, and display your workspace. Contact messages are stored so inquiries can be reviewed and answered.',
  },
  {
    title: '3. Data Storage & Retention',
    body: 'In local environments, records are persisted in data/db.json. In Vercel serverless environments, the current backend writes to ephemeral temporary storage (os.tmpdir()/elvorynai-data/db.json). Formal retention periods and deletion SLAs must be defined by the operator prior to production commercial launch.',
  },
  {
    title: '4. Cookies & Analytics',
    body: 'ElvorynAi sets one essential HttpOnly, SameSite=Lax cookie named elvoryn_session (14-day max age) solely to maintain authenticated sessions. No third-party advertising trackers or analytics cookies are installed in this repository.',
  },
  {
    title: '5. Third-Party Services',
    body: 'The current build does not transmit prompts to external LLM APIs, payment processors, or analytics vendors. If hosted on Vercel, standard hosting platform logs and request metadata apply under Vercel’s policies.',
  },
  {
    title: '6. User Rights & Contact',
    body: 'You can delete individual saved projects inside /workspace at any time. To inquire about account data export or removal, reach out via /contact. Formal legal entity address, DPO details, and jurisdiction-specific rights (e.g. GDPR/CCPA notices) should be added during legal review.',
  },
];

export const PrivacyPage: React.FC = () => (
  <MarketingLayout
    title="Privacy Policy"
    description="Draft Privacy Policy describing actual ElvorynAi data collection, scrypt hashing, session cookies, and storage behavior."
    path="/privacy"
  >
    <PageHero
      eyebrow="Company · Legal"
      title="Privacy Policy"
      description="Draft disclosure grounded in actual repository behavior · Effective date pending legal review (Draft prepared 2026-12-29)."
      breadcrumbs={[{ label: 'Company' }, { label: 'Privacy Policy' }]}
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
            This document reflects verified technical behavior only and is a draft for legal
            review before commercial publication. Operator legal entity name, registered address,
            official privacy email, and governing jurisdiction must be supplied by counsel.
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
