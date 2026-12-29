import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AppWindow,
  ArrowRight,
  BarChart3,
  Compass,
  Layers,
  Loader2,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { clsx } from 'clsx';
import { MagneticButton } from '../ui/MagneticButton';

export const EXAMPLE_PROMPTS = [
  {
    label: 'Portfolio Site',
    shortLabel: 'Portfolio',
    dotColor: '#12131A',
    icon: AppWindow,
    prompt:
      'Build a responsive portfolio website with selected case studies, discipline tabs, and searchable project highlights.',
  },
  {
    label: 'Project Tracker',
    shortLabel: 'Tracker',
    dotColor: '#0A6E4F',
    icon: Layers,
    prompt:
      'Build a project management workspace with sprint progress cards, priority labels, status toggles, and quick task creation.',
  },
  {
    label: 'Analytics Dashboard',
    shortLabel: 'Analytics',
    dotColor: '#2266EE',
    icon: BarChart3,
    prompt:
      'Build a SaaS analytics dashboard with workspace usage metrics, retention cards, latency watchlists, and report filtering.',
  },
  {
    label: 'Storefront',
    shortLabel: 'Storefront',
    dotColor: '#D94B26',
    icon: ShoppingBag,
    prompt:
      'Create an ecommerce storefront with curated product listings, collection tabs, live search filtering, and quick product additions.',
  },
];

interface PromptComposerProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: (promptText: string) => Promise<void> | void;
  onExploreClick: () => void;
  isSubmitting: boolean;
  statusText: string | null;
  error: string | null;
  highlighted: boolean;
  textareaRef?: React.RefObject<HTMLTextAreaElement>;
}

export const PromptComposer: React.FC<PromptComposerProps> = ({
  value,
  onChange,
  onSubmit,
  onExploreClick,
  isSubmitting,
  statusText,
  error,
  highlighted,
  textareaRef,
}) => {
  const internalRef = useRef<HTMLTextAreaElement>(null);
  const ref = textareaRef ?? internalRef;
  const menuRef = useRef<HTMLDivElement>(null);
  const [starterMenuOpen, setStarterMenuOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!value) {
      if (el.style.height && el.style.height !== '92px') {
        el.style.height = '92px';
      }
      return;
    }
    el.style.height = 'auto';
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 92), 210)}px`;
  }, [value, ref]);

  useEffect(() => {
    if (!starterMenuOpen) return;
    const onOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setStarterMenuOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStarterMenuOpen(false);
    };
    window.addEventListener('mousedown', onOutsideClick);
    window.addEventListener('keydown', onEscape);
    return () => {
      window.removeEventListener('mousedown', onOutsideClick);
      window.removeEventListener('keydown', onEscape);
    };
  }, [starterMenuOpen]);

  const trimmed = value.trim();
  const canSubmit = trimmed.length >= 4 && !isSubmitting;

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!canSubmit) return;
    void onSubmit(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-[760px] mx-auto">
      <form
        onSubmit={handleSubmit}
        className={clsx(
          'relative rounded-[24px] sm:rounded-[28px] bg-white/95 backdrop-blur-xl transition-all duration-300',
          'shadow-[0_26px_70px_-18px_rgba(18,36,96,0.28),0_2px_10px_rgba(18,19,26,0.06)]',
          highlighted
            ? 'ring-4 ring-white/85 border border-cobalt'
            : 'ring-[5px] ring-white/25 border border-white/90 focus-within:ring-white/55'
        )}
      >
        {/* Multiline Textarea */}
        <div className="px-5 sm:px-6 pt-5 pb-2">
          <label htmlFor="elvoryn-prompt-input" className="sr-only">
            Describe the application you want to build
          </label>
          <textarea
            id="elvoryn-prompt-input"
            ref={ref}
            rows={2}
            value={value}
            disabled={isSubmitting}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe the application you want to build..."
            className="w-full min-h-[92px] resize-none bg-transparent text-[15.5px] sm:text-[16.5px] leading-[1.6] text-ink placeholder:text-graphite focus:outline-none disabled:opacity-60"
          />
        </div>

        {/* Error banner */}
        {error && (
          <div
            role="alert"
            className="mx-5 sm:mx-6 mb-3 flex items-start gap-2 rounded-xl bg-vermilion-soft border border-vermilion/25 px-3.5 py-2.5 text-[13px] text-vermilion-text text-left"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading status bar */}
        {isSubmitting && statusText && (
          <div
            role="status"
            className="mx-5 sm:mx-6 mb-3 flex items-center gap-2.5 rounded-xl bg-cobalt-soft border border-cobalt/20 px-3.5 py-2.5 text-[13px] font-medium text-cobalt-deep text-left"
          >
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>{statusText}</span>
          </div>
        )}

        {/* Bottom bar with Starter Prompts + Accessible Accent CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 pb-4 pt-2">
          <div className="relative flex items-center gap-2.5" ref={menuRef}>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setStarterMenuOpen((o) => !o)}
              aria-label="Insert starter prompt template"
              aria-expanded={starterMenuOpen}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-ink/12 bg-alabaster hover:bg-limestone text-[13px] font-medium text-ink transition-colors disabled:opacity-50"
            >
              <Plus
                className={clsx(
                  'w-3.5 h-3.5 transition-transform duration-200',
                  starterMenuOpen && 'rotate-45'
                )}
              />
              <span>Templates</span>
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-1.5 h-10 px-2.5 rounded-full text-[13px] font-medium text-graphite hover:text-ink hover:bg-alabaster transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-cobalt" />
              <span>Explore Platform</span>
            </button>

            {starterMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 bottom-12 z-30 w-64 rounded-2xl bg-white border border-ink/12 shadow-elevated p-2 text-left"
              >
                <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-graphite">
                  Starter Blueprints
                </div>
                {EXAMPLE_PROMPTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onChange(item.prompt);
                        setStarterMenuOpen(false);
                        ref.current?.focus();
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-medium text-ink hover:bg-alabaster transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-cobalt shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="w-full sm:w-auto">
            <MagneticButton
              type="submit"
              variant="accent"
              size="md"
              disabled={!canSubmit}
              aria-label="Start Building"
              className="w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Building...</span>
                </>
              ) : (
                <>
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </MagneticButton>
          </div>
        </div>
      </form>

      {/* Balanced starter prompt suggestions (2x2 on small mobile, single row on desktop) */}
      <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2 sm:gap-2.5">
        {EXAMPLE_PROMPTS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                onChange(item.prompt);
                ref.current?.focus();
              }}
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white/95 hover:bg-white border border-ink/[0.08] hover:border-ink/25 px-3 sm:px-4 h-10 text-[12.5px] sm:text-[13px] font-medium text-ink shadow-[0_6px_18px_-6px_rgba(18,19,26,0.1)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50"
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: item.dotColor }}
              />
              <Icon className="w-3.5 h-3.5 text-graphite group-hover:text-ink transition-colors shrink-0" />
              <span className="sm:hidden">{item.shortLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
