import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Code2, Layers, Play, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const Hero3DCanvas = lazy(() => import('./Hero3DCanvas'));

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const ArchitecturalStaticFallback: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center p-6">
    <div
      className="relative w-full max-w-[360px] aspect-[4/3]"
      style={{ perspective: '1000px' }}
    >
      {/* Layer 1: Base Blueprint Plane */}
      <div
        className="absolute inset-x-4 bottom-2 h-40 rounded-2xl bg-porcelain border border-ink/10 shadow-elevated"
        style={{ transform: 'rotateX(52deg) rotateZ(-22deg)' }}
      >
        <div className="h-full w-full architectural-grid-fine rounded-2xl p-4 flex items-end justify-between">
          <div className="h-3 w-24 rounded-full bg-vermilion/85" />
          <div className="h-3 w-20 rounded-full bg-cobalt/85" />
        </div>
      </div>

      {/* Layer 2: Structured Interface Plane */}
      <div
        className="absolute inset-x-7 top-12 h-36 rounded-2xl porcelain-glass shadow-paper p-3.5 animate-float-slow"
        style={{ transform: 'rotateX(36deg) rotateZ(-16deg)' }}
      >
        <div className="grid grid-cols-3 gap-2 h-full">
          <div className="rounded-lg bg-limestone" />
          <div className="col-span-2 flex flex-col gap-2">
            <div className="h-1/2 rounded-lg bg-cobalt/90" />
            <div className="grid grid-cols-2 gap-2 flex-1">
              <div className="rounded-lg bg-ink" />
              <div className="rounded-lg bg-jade" />
            </div>
          </div>
        </div>
      </div>

      {/* Layer 3: Live Application Preview Card */}
      <div className="absolute right-4 top-2 w-48 rounded-2xl bg-porcelain border border-ink/10 shadow-elevated p-3 animate-float-delayed">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-2 h-2 rounded-full bg-vermilion" />
          <span className="w-2 h-2 rounded-full bg-amber" />
          <span className="w-2 h-2 rounded-full bg-jade" />
          <span className="ml-auto font-mono text-[9px] text-graphite">live</span>
        </div>
        <div className="h-2.5 w-24 rounded bg-ink mb-2" />
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-10 rounded-lg bg-vermilion/15 border border-vermilion/25" />
          <div className="h-10 rounded-lg bg-cobalt/10 border border-cobalt/20" />
        </div>
      </div>
    </div>
  </div>
);

export const HeroVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    setWebglReady(detectWebGL());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] rounded-[30px] bg-porcelain/75 border border-ink/[0.09] shadow-elevated overflow-hidden"
    >
      {/* Subtle blueprint drafting grid inside stage */}
      <div className="absolute inset-0 architectural-grid-fine opacity-80 pointer-events-none" />

      {/* Warm sunlit radial glow inside visual frame */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 55% at 72% 28%, rgba(35,83,232,0.11) 0%, transparent 70%), radial-gradient(50% 45% at 24% 72%, rgba(232,82,46,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Corner architectural registration ticks */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-porcelain/90 border border-ink/10 px-3 py-1 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-jade" />
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink">
            Spatial Compiler
          </span>
        </div>
        <span className="font-mono text-[10.5px] text-graphite/80 bg-porcelain/80 px-2.5 py-1 rounded-full border border-ink/[0.07]">
          IDEA → UI → CODE
        </span>
      </div>

      {/* 3D Canvas or Graceful Fallback */}
      <div className="relative w-full h-full z-[2]">
        {webglReady ? (
          <CanvasErrorBoundary fallback={<ArchitecturalStaticFallback />}>
            <Suspense fallback={<ArchitecturalStaticFallback />}>
              <Hero3DCanvas
                inView={inView}
                reducedMotion={reducedMotion}
                pointer={pointerRef}
              />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <ArchitecturalStaticFallback />
        )}
      </div>

      {/* Layered Floating Spatial Interface Annotations */}
      <div className="hidden sm:flex items-center gap-2.5 absolute left-4 bottom-4 z-10 rounded-2xl porcelain-glass px-3.5 py-2.5 shadow-paper animate-float-slow pointer-events-none">
        <span className="w-8 h-8 rounded-xl bg-cobalt/10 text-cobalt flex items-center justify-center">
          <Code2 className="w-4 h-4" />
        </span>
        <div className="leading-tight">
          <div className="text-[12px] font-semibold text-ink">Editable Source Tree</div>
          <div className="font-mono text-[10.5px] text-graphite">
            index.html · styles.css · app.js
          </div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 absolute right-4 bottom-16 z-10 rounded-2xl porcelain-glass px-3.5 py-2.5 shadow-paper animate-float-delayed pointer-events-none">
        <span className="w-8 h-8 rounded-xl bg-vermilion/10 text-vermilion flex items-center justify-center">
          <Layers className="w-4 h-4" />
        </span>
        <div className="leading-tight">
          <div className="text-[12px] font-semibold text-ink">Visual Token Sync</div>
          <div className="font-mono text-[10.5px] text-graphite">
            Live CSS & Layout Controls
          </div>
        </div>
      </div>

      <div className="flex sm:hidden items-center justify-between absolute inset-x-3 bottom-3 z-10 rounded-2xl porcelain-glass px-3.5 py-2 shadow-paper pointer-events-none">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink">
          <Sparkles className="w-3.5 h-3.5 text-vermilion" />
          Code + Visual Editor
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-jade font-medium">
          <Play className="w-3 h-3 fill-current" />
          Live Preview
        </span>
      </div>
    </div>
  );
};
