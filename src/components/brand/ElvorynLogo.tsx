import React from 'react';
import { clsx } from 'clsx';

interface ElvorynLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  tone?: 'dark' | 'light';
}

export const ElvorynLogo: React.FC<ElvorynLogoProps> = ({
  size = 'md',
  showTagline = false,
  tone = 'dark',
}) => {
  const iconDim = size === 'sm' ? 28 : size === 'lg' ? 38 : 32;
  const textClass =
    size === 'sm'
      ? 'text-[17px]'
      : size === 'lg'
        ? 'text-[22px]'
        : 'text-[19px]';

  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="9"
          fill={isLight ? 'rgba(255, 255, 255, 0.2)' : '#12131A'}
          stroke={isLight ? 'rgba(255, 255, 255, 0.45)' : 'none'}
          strokeWidth={isLight ? '1.2' : '0'}
        />
        <path
          d="M10.5 11.5L18.5 7.5L26 11.5V15.5L18.5 11.8L13.5 14.3V16.8L22.5 16.8V20.2L13.5 20.2V22.7L18.5 25.2L26 21.5V25.5L18.5 29.5L10.5 25.5V11.5Z"
          fill="#FFFFFF"
        />
        <circle
          cx="25.5"
          cy="18.5"
          r="2.75"
          fill={isLight ? '#FFFFFF' : '#E8522E'}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={clsx(
            'font-display font-semibold tracking-tight transition-colors duration-200',
            textClass,
            isLight ? 'text-white' : 'text-ink'
          )}
        >
          Elvoryn
          <span className={isLight ? 'text-white' : 'text-vermilion-text'}>Ai</span>
        </span>
        {showTagline && (
          <span
            className={clsx(
              'mt-1 font-mono text-[10px] uppercase tracking-[0.16em]',
              isLight ? 'text-white/75' : 'text-graphite'
            )}
          >
            Application Studio
          </span>
        )}
      </span>
    </span>
  );
};
