'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import type { ExperienceItem } from '@/types';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
}

export function ExperienceCard({ item, index }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_PREMIUM }}
      className="relative pl-10 sm:pl-14"
    >
      {/* Animated timeline dot */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-accent/60 bg-obsidian shadow-[0_0_20px_rgba(34,211,238,0.4)] sm:left-[2px]"
      >
        <span className="h-2 w-2 rounded-full bg-cyan-accent" />
      </span>

      <article className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-blue-300">
              <Briefcase className="h-3 w-3" />
              {item.type}
            </span>
            <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
              {item.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-accent">
              {item.organization}
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-xs text-slate-400 sm:items-end">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Calendar className="h-3.5 w-3.5 text-blue-400" />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-500" />
              {item.location}
            </span>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300">
          {item.summary}
        </p>

        <ul className="mt-5 space-y-2.5">
          {item.responsibilities.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent/80" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
          {item.technologies.map((tech, idx) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.35, delay: 0.12 + idx * 0.04 }}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </article>
    </motion.div>
  );
}
