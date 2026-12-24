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
  Sparkles,
} from 'lucide-react';
import { clsx } from 'clsx';
import { MagneticButton } from '../ui/MagneticButton';

export const EXAMPLE_PROMPTS = [
  {
    label: 'Website',
    dotColor: '#12131A',
    icon: AppWindow,
    prompt:
      'Build a responsive portfolio website with editorial typography, selected case studies, discipline filters, and project inquiry highlights.',
  },
  {
    label: 'SaaS apps',
    dotColor: '#0F8A64',
    icon: Layers,
    prompt:
      'Build a project management application with sprint progress tracking, task status toggling, priority badges, and quick task creation.',
  },
  {
    label: 'Dashboard',
    dotColor: '#2353E8',
    icon: BarChart3,
    prompt:
      'Build a modern SaaS analytics dashboard with workspace usage cohorts, revenue metrics, latency monitoring, and interactive report filtering.',
  },
  {
    label: 'Ecommerce',
    dotColor: '#E8522E',
    icon: ShoppingBag,
    prompt:
      'Create an ecommerce platform with curated editorial product listings, interactive bag state, live category filtering, and clean checkout summary.',
  },
  {
    label: 'AI CRM',
    dotColor: '#D98A1A',
    icon: Sparkles,
    prompt:
      'Create an AI-powered CRM with weighted deal pipeline metrics, account signals, deal stage filters, and follow-up tracking.',
  },
];

const STYLE_DIRECTIONS = [
  { id: 'editorial', label: 'Editorial Light' },
  { id: 'saas', label: 'Crisp SaaS' },
  { id: 'minimal', label: 'Minimal Studio' },
] as const;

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
  const [stylePreset, setStylePreset] = useState<(typeof STYLE_DIRECTIONS)[number]['id']>('editorial');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 88), 200)}px`;
  }, [value, ref]);

  useEffect(() => {
    if (!starterMenuOpen) return;
    const onOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setStarterMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutsideClick);
    return () => window.removeEventListener('mousedown', onOutsideClick);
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

  const handleStyleSelect = (preset: (typeof STYLE_DIRECTIONS)[number]) => {
    setStylePreset(preset.id);
    if (trimmed.length > 0 && !trimmed.toLowerCase().includes(preset.label.toLowerCase())) {
      onChange(`${trimmed.replace(/\s*\(Style:.*?\)$/i, '')} (Style: ${preset.label})`);
    }
    ref.current?.focus();
  };

  return (
    <div className="w-full max-w-[780px] mx-auto">
      <form
        onSubmit={handleSubmit}
        className={clsx(
          'relative rounded-[26px] bg-white/95 backdrop-blur-xl transition-all duration-300',
          'shadow-[0_26px_70px_-18px_rgba(18,36,96,0.28),0_2px_10px_rgba(18,19,26,0.06)]',
          highlighted
            ? 'ring-4 ring-white/85 border border-cobalt'
            : 'ring-[5px] ring-white/25 border border-white/90 focus-within:ring-white/55'
        )}
      >
        {/* Style direction presets */}
        <div className="flex items-center justify-end px-5 sm:px-6 pt-3.5 pb-1">
          <div className="flex items-center gap-1 rounded-full bg-alabaster border border-ink/[0.07] p-0.5">
            {STYLE_DIRECTIONS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                disabled={isSubmitting}
                onClick={() => handleStyleSelect(preset)}
                className={clsx(
                  'px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors',
                  stylePreset === preset.id
                    ? 'bg-ink text-porcelain'
                    : 'text-graphite hover:text-ink'
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Multiline Textarea */}
        <div className="px-5 sm:px-6 pt-4 pb-2">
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
            className="w-full resize-none bg-transparent text-[15.5px] sm:text-[16.5px] leading-[1.6] text-ink placeholder:text-graphite/65 focus:outline-none disabled:opacity-60"
          />
        </div>

        {/* Error banner */}
        {error && (
          <div
            role="alert"
            className="mx-5 sm:mx-6 mb-3 flex items-start gap-2 rounded-xl bg-vermilion/[0.08] border border-vermilion/25 px-3.5 py-2.5 text-[13px] text-[#B93515] text-left"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading status bar */}
        {isSubmitting && statusText && (
          <div
            role="status"
            className="mx-5 sm:mx-6 mb-3 flex items-center gap-2.5 rounded-xl bg-cobalt/[0.07] border border-cobalt/20 px-3.5 py-2.5 text-[13px] font-medium text-cobalt text-left"
          >
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>{statusText}</span>
          </div>
        )}

        {/* Bottom bar with Starter Templates + Vermilion Start Building CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 pb-4 pt-2">
          <div className="relative flex items-center gap-3" ref={menuRef}>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setStarterMenuOpen((o) => !o)}
              aria-label="Insert starter prompt template"
              aria-expanded={starterMenuOpen}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-ink/12 bg-alabaster hover:bg-limestone text-[12.5px] font-medium text-ink transition-colors disabled:opacity-50"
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
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-graphite hover:text-ink transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-cobalt" />
              <span>Explore Platform</span>
            </button>

            {starterMenuOpen && (
              <div className="absolute left-0 bottom-11 z-30 w-64 rounded-2xl bg-white border border-ink/12 shadow-elevated p-2 text-left">
                <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">
                  Starter Blueprints
                </div>
                {EXAMPLE_PROMPTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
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

          <div className="flex items-center gap-3 ml-auto">
            <MagneticButton
              type="submit"
              variant="accent"
              size="md"
              disabled={!canSubmit}
              aria-label="Start Building"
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

      {/* Centered ElvorynAi suggestion pills with micro color accents */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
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
              className="group inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white border border-ink/[0.08] hover:border-ink/25 px-4 py-2 text-[13px] font-medium text-ink shadow-[0_6px_18px_-6px_rgba(18,19,26,0.1)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50"
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: item.dotColor }}
              />
              <Icon className="w-3.5 h-3.5 text-graphite group-hover:text-ink transition-colors" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
