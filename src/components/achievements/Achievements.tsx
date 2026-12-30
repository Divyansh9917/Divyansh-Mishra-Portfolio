'use client';

import { motion } from 'framer-motion';
import { Award, BadgeCheck, Sparkles } from 'lucide-react';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { achievements } from '@/data/achievements';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';

export function Achievements() {
  return (
    <SectionWrapper
      id="achievements"
      eyebrow="06 · Achievements & Certifications"
      title={
        <>
          Recognition &amp; <span className="gradient-text">continuous learning</span>
        </>
      }
      subtitle="Selected national-level finalist recognition and structured AI foundations."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((item, idx) => {
          const Icon = item.kind === 'achievement' ? Award : BadgeCheck;
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_PREMIUM }}
              whileHover={{ y: -4 }}
              className="glass-card relative flex flex-col overflow-hidden rounded-3xl p-7 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl"
                style={{ backgroundColor: item.accent }}
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10"
                    style={{
                      backgroundColor: `${item.accent}18`,
                      color: item.accent,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-300">
                    {item.dateOrTag}
                  </span>
                </div>

                <span
                  className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: item.accent }}
                >
                  {item.headlineMetric}
                </span>
              </div>

              <div className="relative z-10 mt-6 flex-1">
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-cyan-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  {item.issuer}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                {item.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-slate-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
