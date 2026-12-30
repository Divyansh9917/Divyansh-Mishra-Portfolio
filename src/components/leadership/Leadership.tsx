'use client';

import { motion } from 'framer-motion';
import { Compass, Megaphone, Users } from 'lucide-react';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { leadershipRoles } from '@/data/leadership';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';

const ROLE_ICONS = [Compass, Megaphone, Users];

export function Leadership() {
  return (
    <SectionWrapper
      id="leadership"
      eyebrow="07 · Leadership & Responsibility"
      title={
        <>
          Ownership beyond <span className="gradient-text">the codebase</span>
        </>
      }
      subtitle="Driving technical coordination, external partnerships, and peer mentorship across IIIT Bhagalpur."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {leadershipRoles.map((item, idx) => {
          const Icon = ROLE_ICONS[idx % ROLE_ICONS.length];
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_PREMIUM }}
              className="glass-card relative flex h-full flex-col rounded-3xl p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10"
                  style={{
                    backgroundColor: `${item.accent}18`,
                    color: item.accent,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {item.role}
              </h3>
              <p className="mt-1 text-xs font-medium" style={{ color: item.accent }}>
                {item.organization} · {item.institution}
              </p>

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-slate-300">
                {item.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                  >
                    {tag}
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
