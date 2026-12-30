'use client';

import React, { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { FloatingObject } from './FloatingObject';
import { ParticleField } from './ParticleField';
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks/useMediaQuery';

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticHeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full border border-blue-500/25 bg-[radial-gradient(circle,rgba(59,130,246,0.22),rgba(34,211,238,0.08)_45%,transparent_72%)] blur-md" />
        <div className="absolute inset-4 rounded-full border border-cyan-accent/30 animate-pulse-slow" />
        <div className="absolute inset-12 rounded-full border border-violet-accent/35" />
        <div className="absolute inset-20 rounded-full border border-blue-400/50 bg-blue-500/10" />
      </div>
    </div>
  );
}

function detectWebGLSupport(): boolean {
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

/**
 * Responsive React Three Fiber viewport for the hero centerpiece.
 * Gracefully degrades to a crisp static graphic if WebGL is unavailable
 * or the user prefers reduced motion.
 */
export default function HeroScene() {
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const heroHeight = Math.max(window.innerHeight, 600);
      scrollProgressRef.current = Math.min(window.scrollY / heroHeight, 1.2);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  if (webglReady === false || reducedMotion) {
    return <StaticHeroFallback />;
  }

  if (webglReady === null) {
    return <StaticHeroFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<StaticHeroFallback />}>
      <div className="h-full w-full">
        <Canvas
          camera={{ position: [0, 0, isMobile ? 7.8 : 6.6], fov: 44 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 4, 5]} intensity={1.8} color="#60a5fa" />
          <pointLight position={[-5, -3, 2]} intensity={1.2} color="#22d3ee" />
          <pointLight position={[0, 4, -4]} intensity={0.8} color="#8b5cf6" />

          <FloatingObject scrollProgressRef={scrollProgressRef} />
          <ParticleField count={isMobile ? 220 : 440} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
