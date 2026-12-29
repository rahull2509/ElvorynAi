import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Loader2, Sparkles, X } from 'lucide-react';
import { ElvorynLogo } from '../brand/ElvorynLogo';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
  open: boolean;
  initialMode: 'signin' | 'signup';
  pendingPrompt?: string | null;
  onClose: () => void;
  onSuccess: () => Promise<void> | void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  initialMode,
  pendingPrompt,
  onClose,
  onSuccess,
}) => {
  const { signIn, signUp } = useAuth();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
  }, [initialMode, open]);

  // Manage focus entry, Tab trapping, Escape dismissal, and focus restoration
  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (dialog) {
      const firstInput = dialog.querySelector<HTMLElement>('input, button');
      window.setTimeout(() => firstInput?.focus(), 0);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, submitting, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (mode === 'signup') {
        await signUp(name.trim() || email.split('@')[0] || 'Builder', email, password);
      } else {
        await signIn(email, password);
      }
      await onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-[440px] rounded-[28px] bg-porcelain border border-ink/10 shadow-elevated p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          aria-label="Close authentication modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-alabaster hover:bg-limestone flex items-center justify-center text-graphite hover:text-ink transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <ElvorynLogo size="sm" />

        <h2
          id="auth-modal-title"
          className="mt-5 font-display font-semibold text-[26px] tracking-[-0.025em] text-ink"
        >
          {mode === 'signup' ? 'Create your ElvorynAi workspace' : 'Welcome back'}
        </h2>
        <p className="mt-1.5 text-[14px] text-graphite">
          {mode === 'signup'
            ? 'Sign up to generate, edit, and save your applications.'
            : 'Sign in to access your projects and development workspace.'}
        </p>

        {pendingPrompt && (
          <div className="mt-4 rounded-2xl bg-cobalt-soft border border-cobalt/20 px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-cobalt-deep font-semibold mb-1">
              <Sparkles className="w-3 h-3" />
              Ready to Build After Sign In
            </div>
            <p className="text-[12.5px] text-ink line-clamp-2">{pendingPrompt}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-[12.5px] font-medium text-ink mb-1.5"
              >
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full h-11 rounded-xl bg-alabaster border border-ink/15 px-3.5 text-[14px] text-ink placeholder:text-graphite focus:border-cobalt focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-[12.5px] font-medium text-ink mb-1.5"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@studio.dev"
              className="w-full h-11 rounded-xl bg-alabaster border border-ink/15 px-3.5 text-[14px] text-ink placeholder:text-graphite focus:border-cobalt focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-[12.5px] font-medium text-ink mb-1.5"
            >
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={6}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full h-11 rounded-xl bg-alabaster border border-ink/15 px-3.5 text-[14px] text-ink placeholder:text-graphite focus:border-cobalt focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl bg-vermilion-soft border border-vermilion/25 px-3.5 py-2.5 text-[13px] text-vermilion-text"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-11 rounded-full bg-cobalt text-porcelain font-medium text-[14px] hover:bg-cobalt-deep transition-colors inline-flex items-center justify-center gap-2 disabled:bg-[#E8EBF2] disabled:text-graphite"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{mode === 'signup' ? 'Creating account...' : 'Signing in...'}</span>
              </>
            ) : (
              <>
                <span>{mode === 'signup' ? 'Create Account & Continue' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-ink/[0.08] text-center text-[13px] text-graphite">
          {mode === 'signup' ? (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError(null);
                }}
                className="font-semibold text-ink hover:text-vermilion-text transition-colors"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              New to ElvorynAi?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError(null);
                }}
                className="font-semibold text-ink hover:text-vermilion-text transition-colors"
              >
                Create Account
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
