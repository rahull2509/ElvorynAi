import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Describe',
    subtitle: 'Write what you want to build.',
    detail:
      'Enter a short brief in the hero composer—or pick a starter template—describing the kind of interface and workflow you need.',
    accent: '#B93515',
    schematic: (
      <svg viewBox="0 0 180 86" fill="none" className="w-full h-20" aria-hidden="true">
        <rect x="6" y="10" width="168" height="66" rx="12" fill="#FFFFFF" stroke="#12131A" strokeOpacity="0.12" />
        <rect x="20" y="26" width="96" height="7" rx="3.5" fill="#12131A" />
        <rect x="20" y="40" width="132" height="5" rx="2.5" fill="#12131A" fillOpacity="0.22" />
        <rect x="20" y="51" width="84" height="5" rx="2.5" fill="#12131A" fillOpacity="0.22" />
        <rect x="132" y="52" width="28" height="14" rx="7" fill="#E8522E" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Generate',
    subtitle: 'Scaffold a structured starter blueprint.',
    detail:
      'ElvorynAi classifies your brief into a matching category blueprint and writes four editable files—index.html, styles.css, app.js, and config JSON—to your project.',
    accent: '#2353E8',
    schematic: (
      <svg viewBox="0 0 180 86" fill="none" className="w-full h-20" aria-hidden="true">
        <rect x="10" y="12" width="52" height="62" rx="10" fill="#FFFFFF" stroke="#12131A" strokeOpacity="0.12" />
        <rect x="74" y="12" width="96" height="27" rx="8" fill="#2353E8" fillOpacity="0.12" stroke="#2353E8" strokeOpacity="0.35" />
        <rect x="74" y="47" width="44" height="27" rx="8" fill="#FFFFFF" stroke="#12131A" strokeOpacity="0.12" />
        <rect x="126" y="47" width="44" height="27" rx="8" fill="#12131A" />
        <path d="M62 43H74" stroke="#2353E8" strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Refine',
    subtitle: 'Shape the layout, tokens, or source code.',
    detail:
      'Use guided refinement prompts to update colors, corner radius, headings, or sections—or edit visual tokens and raw source files directly.',
    accent: '#8C5303',
    schematic: (
      <svg viewBox="0 0 180 86" fill="none" className="w-full h-20" aria-hidden="true">
        <rect x="6" y="10" width="168" height="66" rx="12" fill="#161822" />
        <rect x="20" y="24" width="64" height="5" rx="2.5" fill="#F7F5F0" fillOpacity="0.45" />
        <rect x="20" y="36" width="124" height="10" rx="4" fill="#0F8A64" fillOpacity="0.28" />
        <rect x="26" y="39" width="88" height="4" rx="2" fill="#4ADE80" />
        <rect x="20" y="54" width="102" height="5" rx="2.5" fill="#E8522E" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Preview',
    subtitle: 'Test interactions across viewports.',
    detail:
      'Inspect your project inside the sandboxed live preview, test search and click states, and switch desktop, tablet, and mobile frames as you save.',
    accent: '#0A6E4F',
    schematic: (
      <svg viewBox="0 0 180 86" fill="none" className="w-full h-20" aria-hidden="true">
        <rect x="12" y="10" width="118" height="66" rx="10" fill="#FFFFFF" stroke="#12131A" strokeOpacity="0.14" />
        <rect x="22" y="22" width="98" height="14" rx="4" fill="#0F8A64" fillOpacity="0.15" />
        <rect x="22" y="42" width="44" height="24" rx="5" fill="#EFECE4" />
        <rect x="72" y="42" width="48" height="24" rx="5" fill="#EFECE4" />
        <rect x="138" y="24" width="30" height="52" rx="7" fill="#FFFFFF" stroke="#0F8A64" strokeWidth="1.5" />
        <circle cx="153" cy="68" r="2.5" fill="#0F8A64" />
      </svg>
    ),
  },
];

export const HowItWorks: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.6,
            },
          }
        );
      }
      gsap.from('.step-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="max-w-[680px] mb-14">
          <span className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-vermilion-text font-medium">
            <span className="w-6 h-px bg-vermilion" />
            How It Works
          </span>
          <h2 className="mt-3 font-display font-semibold text-ink tracking-[-0.03em] leading-[1.07] text-[32px] sm:text-[46px]">
            From first thought to{' '}
            <span className="font-serif italic font-normal text-cobalt">
              first version.
            </span>
          </h2>
        </div>

        {/* Scroll-synced architectural progress rail (desktop) */}
        <div className="hidden lg:block relative h-px bg-ink/10 mb-10">
          <div
            ref={progressRef}
            className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-vermilion via-cobalt to-jade origin-left"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step) => (
            <article
              key={step.num}
              className="step-card group rounded-[24px] bg-porcelain border border-ink/[0.09] p-6 shadow-paper flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="font-mono text-[12px] font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: `${step.accent}16`,
                      color: step.accent,
                    }}
                  >
                    {step.num} — {step.title}
                  </span>
                </div>

                <div className="rounded-2xl bg-alabaster border border-ink/[0.06] p-3 mb-5">
                  {step.schematic}
                </div>

                <h3 className="font-display font-semibold text-[19px] leading-snug text-ink">
                  {step.subtitle}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-graphite">
                  {step.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
