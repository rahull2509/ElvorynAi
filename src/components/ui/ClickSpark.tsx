import React, { useEffect } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ClickSparkProps {
  effectSize?: number;
  strokeWidth?: number;
  duration?: number;
  color?: string;
  angles?: number[];
}

const DEFAULT_ANGLES = [45, 80, 115, 150];

export const ClickSpark: React.FC<ClickSparkProps> = ({
  effectSize = 60,
  strokeWidth = 2,
  duration = 0.4,
  color = 'rgb(0,0,0)',
  angles = DEFAULT_ANGLES,
}) => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof document === 'undefined') return;

    const activeSvgs = new Set<SVGSVGElement>();
    const activeTimelines = new Set<gsap.core.Timeline>();

    const onClick = (e: MouseEvent) => {
      // Ignore keyboard-triggered synthetic clicks with zero coordinates
      if (e.clientX === 0 && e.clientY === 0) return;

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      svg.style.cssText = `
        position: fixed;
        left: ${e.clientX - effectSize / 2}px;
        top: ${e.clientY - effectSize / 2}px;
        width: ${effectSize}px;
        height: ${effectSize}px;
        pointer-events: none;
        z-index: 9999;
        overflow: visible;
      `;

      activeSvgs.add(svg);

      angles.forEach((deg, idx) => {
        const rad = deg * (Math.PI / 180);
        const cx = effectSize / 2;
        const cy = effectSize / 2;

        const x1 = cx + effectSize * 0.1 * Math.cos(rad);
        const y1 = cy - effectSize * 0.1 * Math.sin(rad);
        const x2 = cx + effectSize * 0.25 * Math.cos(rad);
        const y2 = cy - effectSize * 0.25 * Math.sin(rad);

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', String(x1));
        line.setAttribute('y1', String(y1));
        line.setAttribute('x2', String(x2));
        line.setAttribute('y2', String(y2));
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', String(strokeWidth));
        line.setAttribute('stroke-linecap', 'square');
        svg.appendChild(line);

        const tx = (effectSize / 4) * Math.cos(rad);
        const ty = (-effectSize / 4) * Math.sin(rad);

        gsap.set(line, { attr: { x1, y1, x2, y2 }, strokeWidth });

        const tl = gsap.timeline({
          onComplete: () => {
            activeTimelines.delete(tl);
            if (idx === angles.length - 1) {
              svg.remove();
              activeSvgs.delete(svg);
            }
          },
        });

        tl.to(line, {
          attr: { x1: x2, y1: y2, x2, y2 },
          x: tx,
          y: ty,
          duration,
          ease: 'power2.out',
        }).to(
          line,
          {
            strokeWidth: 0,
            duration: duration * 0.4,
            ease: 'linear',
          },
          duration * 0.6
        );

        activeTimelines.add(tl);
      });

      document.body.appendChild(svg);
    };

    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      activeTimelines.forEach((tl) => tl.kill());
      activeTimelines.clear();
      activeSvgs.forEach((svg) => svg.remove());
      activeSvgs.clear();
    };
  }, [angles, color, duration, effectSize, reducedMotion, strokeWidth]);

  return null;
};
