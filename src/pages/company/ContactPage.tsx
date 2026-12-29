import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import { PageHero } from '../../components/marketing/MarketingUI';
import { api } from '../../lib/api';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot anti-spam field

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{ id: string; receivedAt: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 3) {
      setError('Please enter a short subject (at least 3 characters).');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitContact({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        website,
      });
      setSubmittedRef({ id: res.id, receivedAt: res.receivedAt });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MarketingLayout
      title="Contact Us"
      description="Contact the ElvorynAi team with product questions, integration requests, pricing inquiries, or technical feedback."
      path="/contact"
    >
      <PageHero
        eyebrow="Company · Contact Us"
        title="Send a note to the"
        accent="ElvorynAi team."
        description="Questions about integrations, deployment architecture, pricing plans, or feedback on the workspace? Submit the form below—messages are validated and saved directly via POST /api/contact."
        breadcrumbs={[{ label: 'Company' }, { label: 'Contact Us' }]}
      />

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1100px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-[28px] bg-porcelain border border-ink/[0.09] p-6 sm:p-9 shadow-paper">
            {submittedRef ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-jade/10 text-jade inline-flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-display font-semibold text-[24px] text-ink">
                  Message received
                </h2>
                <p className="text-[15px] text-graphite max-w-[44ch] mx-auto">
                  Your inquiry has been stored by the backend with reference{' '}
                  <span className="font-mono text-[13px] text-ink">{submittedRef.id}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-2 h-11 px-5 rounded-full bg-ink text-porcelain text-[14px] font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot anti-spam field hidden from real users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave blank</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[13px] font-semibold text-ink mb-1.5">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full h-11 px-4 rounded-xl bg-alabaster border border-ink/15 text-[14.5px] text-ink focus:outline-none focus:bg-porcelain focus:border-cobalt focus:ring-2 focus:ring-cobalt/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[13px] font-semibold text-ink mb-1.5">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={200}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-4 rounded-xl bg-alabaster border border-ink/15 text-[14.5px] text-ink focus:outline-none focus:bg-porcelain focus:border-cobalt focus:ring-2 focus:ring-cobalt/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-[13px] font-semibold text-ink mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Integration request, pricing question, feedback..."
                    className="w-full h-11 px-4 rounded-xl bg-alabaster border border-ink/15 text-[14.5px] text-ink focus:outline-none focus:bg-porcelain focus:border-cobalt focus:ring-2 focus:ring-cobalt/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[13px] font-semibold text-ink mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={4000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context about what you are building or asking..."
                    className="w-full p-4 rounded-xl bg-alabaster border border-ink/15 text-[14.5px] text-ink focus:outline-none focus:bg-porcelain focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 resize-y"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl bg-vermilion-soft border border-vermilion/25 p-3.5 flex items-start gap-2.5 text-[13.5px] text-vermilion-text"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-cobalt text-porcelain text-[14.5px] font-medium hover:bg-cobalt-deep disabled:opacity-60 transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-[24px] bg-limestone border border-ink/[0.08] p-6 space-y-3">
              <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-graphite">
                How Submissions Work
              </div>
              <p className="text-[14.5px] leading-relaxed text-ink/90">
                Messages are validated server-side, rate-limited (5 per 15 minutes per IP),
                and stored via <span className="font-mono text-[12.5px]">POST /api/contact</span>.
              </p>
              <p className="text-[13.5px] leading-relaxed text-graphite">
                Note: Official support email routing and external ticketing webhooks are not
                configured yet in this build—configure an SMTP/email provider before public launch.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </MarketingLayout>
  );
};
