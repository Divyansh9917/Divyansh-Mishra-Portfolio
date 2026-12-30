'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline scroll progress bar pinned to the top viewport edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed left-0 right-0 top-0 z-[80] h-[2px] bg-gradient-to-r from-blue-500 via-cyan-accent to-violet-accent shadow-[0_0_12px_rgba(34,211,238,0.65)]"
    />
  );
}
