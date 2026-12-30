'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks/useMediaQuery';

/**
 * Minimal desktop-only custom cursor with smooth spring follow and hover ring.
 * Automatically disables on touch devices and when reduced motion is preferred.
 */
export function CustomCursor() {
  const isFinePointer = useMediaQuery('(pointer: fine) and (hover: hover)');
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const springX = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.45 });
  const springY = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.45 });
  const glowX = useSpring(-100, { stiffness: 120, damping: 24, mass: 0.9 });
  const glowY = useSpring(-100, { stiffness: 120, damping: 24, mass: 0.9 });

  const enabled = isFinePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMove = (event: MouseEvent) => {
      setVisible(true);
      springX.set(event.clientX);
      springY.set(event.clientY);
      glowX.set(event.clientX);
      glowY.set(event.clientY);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'a, button, input, textarea, select, [data-cursor="interactive"]'
      );
      setHovering(Boolean(interactive));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, springX, springY, glowX, glowY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* Subtle ambient cursor-following light */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        className="h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.11)_0%,rgba(34,211,238,0.04)_40%,transparent_70%)] transition-opacity duration-300"
      />

      {/* Precision outer ring */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: pressed ? 0.8 : hovering ? 1.55 : 1,
          opacity: visible ? 1 : 0,
          borderColor: hovering
            ? 'rgba(34, 211, 238, 0.85)'
            : 'rgba(148, 163, 184, 0.5)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border"
      />

      {/* Inner core dot */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovering ? 0.5 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan-accent shadow-[0_0_12px_#22d3ee]"
      />
    </div>
  );
}
