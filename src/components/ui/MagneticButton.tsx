import React, { useRef, useState } from 'react';
import { clsx } from 'clsx';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  strength = 0.18,
  disabled,
  onMouseMove,
  onMouseLeave,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (disabled || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      'bg-ink text-porcelain hover:bg-[#1E202C] shadow-[0_1px_2px_rgba(18,19,26,0.12),0_10px_24px_-10px_rgba(18,19,26,0.35)]',
    accent:
      'bg-[#C93D1B] text-porcelain hover:bg-[#B33415] shadow-[0_1px_2px_rgba(180,52,21,0.25),0_12px_28px_-10px_rgba(201,61,27,0.42)]',
    secondary:
      'bg-porcelain text-ink border border-ink/12 hover:border-ink/25 hover:bg-silk shadow-paper',
    ghost: 'bg-transparent text-ink hover:bg-ink/[0.05]',
  };

  const sizeClasses = {
    sm: 'h-9 px-4 text-[13px] rounded-full',
    md: 'h-11 px-5 text-[14px] rounded-full',
    lg: 'h-12 px-6 text-[15px] rounded-full',
  };

  return (
    <button
      ref={ref}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, border-color 0.2s ease'
                  : 'transform 0.1s linear, background-color 0.2s ease, border-color 0.2s ease',
            }
      }
      className={clsx(
        'inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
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
