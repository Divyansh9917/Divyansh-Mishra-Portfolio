'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import type { ExperienceItem } from '@/types';
import { ExperienceCard } from './ExperienceCard';

interface TimelineProps {
  items: ExperienceItem[];
}

/**
 * Scroll-progressive vertical timeline.
 * The glowing center line draws downward smoothly as the section enters view.
 */
export function Timeline({ items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 55%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <div ref={containerRef} className="relative space-y-10">
      {/* Static base track */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-[13px] top-6 w-[2px] rounded-full bg-white/[0.08] sm:left-[15px]"
      />
      {/* Scroll-drawn electric gradient line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY, transformOrigin: 'top' }}
        className="absolute bottom-6 left-[13px] top-6 w-[2px] rounded-full bg-gradient-to-b from-blue-500 via-cyan-accent to-violet-accent shadow-[0_0_16px_rgba(34,211,238,0.5)] sm:left-[15px]"
      />

      {items.map((item, index) => (
        <ExperienceCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}
