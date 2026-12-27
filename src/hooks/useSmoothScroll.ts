import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function scrollToSection(targetId: string, offset = -88): void {
  const el = document.getElementById(targetId);
  if (!el) return;

  if (activeLenis) {
    activeLenis.scrollTo(el, { offset, duration: 1.05 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function useSmoothScroll(enabled: boolean): void {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cancelled = false;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let removeTicker: (() => void) | null = null;
    let onScroll: (() => void) | null = null;

    const init = async () => {
      const [{ default: LenisCtor }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      lenis = new LenisCtor({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;
      activeLenis = lenis;

      onScroll = () => ScrollTrigger.update();
      lenis.on('scroll', onScroll);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      removeTicker = () => {
        if (tick) gsap.ticker.remove(tick);
      };
    };

    const timer = window.setTimeout(() => {
      void init();
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      removeTicker?.();
      if (lenis) {
        if (onScroll) lenis.off('scroll', onScroll);
        lenis.destroy();
        if (activeLenis === lenis) {
          activeLenis = null;
        }
      }
      lenisRef.current = null;
    };
  }, [enabled]);
}
