import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';

interface FinalCTAProps {
  onStartBuilding: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartBuilding }) => {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="relative overflow-hidden rounded-[34px] bg-porcelain border border-ink/[0.11] shadow-elevated px-6 sm:px-12 lg:px-16 py-14 sm:py-20">
          {/* Subtle architectural drafting grid & sunlit corner aura */}
          <div className="absolute inset-0 architectural-grid-fine opacity-70 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(55% 75% at 88% 15%, rgba(35,83,232,0.12) 0%, transparent 70%), radial-gradient(50% 70% at 10% 85%, rgba(232,82,46,0.12) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 max-w-[780px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-alabaster border border-ink/[0.09] px-3.5 py-1.5 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-vermilion" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-medium">
                Start Your Next Project
              </span>
            </div>

            <h2 className="font-display font-semibold text-ink tracking-[-0.035em] leading-[1.04] text-[36px] sm:text-[52px] lg:text-[60px]">
              Got an idea?{' '}
              <span className="font-serif italic font-normal text-editorial-gradient">
                Let&apos;s make it real.
              </span>
            </h2>

            <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.6] text-graphite max-w-[52ch]">
              Write a short prompt to scaffold your starter files, refine them
              with visual controls or code, and test every screen live inside
              your workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                variant="accent"
                size="lg"
                onClick={onStartBuilding}
              >
                <span>Start Building</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <span className="font-mono text-[12px] text-graphite">
                Describe · Generate · Refine · Preview
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
