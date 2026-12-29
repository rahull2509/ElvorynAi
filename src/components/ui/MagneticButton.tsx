import React from 'react';
import { clsx } from 'clsx';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'dark' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  strength: _strength,
  disabled,
  ...props
}) => {
  const variantClasses = {
    primary:
      'bg-cobalt text-porcelain hover:bg-cobalt-deep shadow-[0_1px_2px_rgba(27,77,184,0.22),0_10px_24px_-10px_rgba(34,102,238,0.42)] disabled:bg-[#E8EBF2] disabled:text-graphite disabled:border disabled:border-ink/10 disabled:shadow-none',
    dark:
      'bg-ink text-porcelain hover:bg-[#1E202C] shadow-[0_1px_2px_rgba(18,19,26,0.12),0_10px_24px_-10px_rgba(18,19,26,0.35)] disabled:bg-[#E8EBF2] disabled:text-graphite disabled:border disabled:border-ink/10 disabled:shadow-none',
    accent:
      'bg-vermilion text-porcelain hover:bg-vermilion-hover shadow-[0_1px_2px_rgba(179,52,21,0.22),0_12px_28px_-10px_rgba(201,61,27,0.38)] disabled:bg-[#E8EBF2] disabled:text-graphite disabled:border disabled:border-ink/10 disabled:shadow-none',
    secondary:
      'bg-porcelain text-ink border border-ink/12 hover:border-ink/25 hover:bg-alabaster shadow-paper disabled:bg-[#E8EBF2] disabled:text-graphite disabled:shadow-none',
    ghost: 'bg-transparent text-ink hover:bg-ink/[0.05] disabled:text-graphite',
  };

  const sizeClasses = {
    sm: 'h-9 px-4 text-[13px] rounded-full',
    md: 'h-11 px-5 text-[14px] rounded-full',
    lg: 'h-12 px-6 text-[15px] rounded-full',
  };

  return (
    <button
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
