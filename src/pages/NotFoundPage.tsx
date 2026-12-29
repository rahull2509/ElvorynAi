import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';

export const NotFoundPage: React.FC = () => (
  <MarketingLayout
    title="Page Not Found"
    description="The page you requested could not be found on ElvorynAi."
    path="/404"
    noindex
  >
    <section className="py-24 sm:py-32 px-4 sm:px-8 bg-alabaster">
      <div className="mx-auto max-w-[680px] text-center">
        <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.16em] text-cobalt-deep">
          Error 404
        </span>
        <h1 className="mt-3 font-display font-semibold text-[38px] sm:text-[54px] text-ink tracking-[-0.03em] leading-[1.05]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-[16px] text-graphite leading-relaxed">
          The URL may have moved or been typed incorrectly. Jump back to the homepage,
          explore our documentation, or get in touch if something looks broken.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/landing"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-cobalt text-porcelain text-[14px] font-medium hover:bg-cobalt-deep transition-colors"
          >
            <span>Back to Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/docs"
            className="inline-flex items-center h-11 px-5 rounded-full bg-porcelain text-ink border border-ink/12 text-[14px] font-medium hover:border-ink/25 transition-colors"
          >
            Read Docs
          </Link>
        </div>
      </div>
    </section>
  </MarketingLayout>
);
