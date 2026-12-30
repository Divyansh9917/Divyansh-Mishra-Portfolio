'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  headerRight?: ReactNode;
}

/**
 * Standardized accessible container for every major portfolio section.
 * Keeps vertical rhythm, typography hierarchy, and reveal motion uniform.
 */
export function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
  headerRight,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative z-10 scroll-mt-24 px-5 py-24 sm:px-8 md:py-28 lg:px-12',
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow">{eyebrow}</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </motion.div>

        {children}
      </div>
    </section>
  );
}
