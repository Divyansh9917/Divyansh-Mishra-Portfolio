'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Layers, Compass, Users } from 'lucide-react';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { ProfileCard } from './ProfileCard';
import { personalInfo } from '@/data/personal';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';
import type { ProfileHighlight } from '@/types';

function AnimatedCounter({ highlight }: { highlight: ProfileHighlight }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(highlight.value);

  useEffect(() => {
    if (!inView || highlight.numericValue === undefined) return;
    const target = highlight.numericValue;
    const decimals = highlight.decimals ?? 0;
    const suffix = highlight.suffix ?? '';
    const duration = 900;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, highlight]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

const PILLARS = [
  {
    icon: Layers,
    title: 'Scalable Backend Systems',
    text: 'Designing transactional workflows, message streams, idempotent retries, and resilient recovery mechanisms.',
  },
  {
    icon: Compass,
    title: 'AI & Emerging Tech',
    text: 'Exploring LLMs, RAG, agentic orchestration, and multimodal remote-sensing systems.',
  },
  {
    icon: Code2,
    title: 'Problem Solving & CP',
    text: 'Consistent practice across LeetCode, Codeforces, and CodeChef sharpens algorithmic rigor.',
  },
  {
    icon: Users,
    title: 'Leadership & Collaboration',
    text: 'Coordinating student engineering initiatives, sponsor outreach, and peer mentorship.',
  },
];

export function About() {
  return (
    <SectionWrapper
      id="about"
      eyebrow="01 · About"
      title={
        <>
          Curiosity drives me.{' '}
          <span className="gradient-text">Engineering defines me.</span>
        </>
      }
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left — Interactive 3D profile card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="lg:col-span-5"
        >
          <ProfileCard />
        </motion.div>

        {/* Right — Narrative & pillars */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="space-y-6 lg:col-span-7"
        >
          <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {personalInfo.aboutBio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Learning philosophy & interest pillars */}
          <div className="grid gap-3.5 pt-2 sm:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-card rounded-2xl p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-cyan-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Verified animated metrics strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE_PREMIUM }}
        className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-5"
      >
        {personalInfo.highlights.map((item) => (
          <div
            key={item.label}
            className="glass-card rounded-2xl p-5 text-left"
          >
            <div className="font-display text-2xl font-semibold text-white sm:text-3xl">
              <AnimatedCounter highlight={item} />
            </div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-cyan-accent">
              {item.label}
            </div>
            <div className="mt-1 text-xs text-slate-400">{item.sublabel}</div>
          </div>
        ))}
        <div className="glass-card col-span-2 rounded-2xl p-5 lg:col-span-1">
          <div className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {personalInfo.graduationYear}
          </div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-violet-400">
            Graduation
          </div>
          <div className="mt-1 text-xs text-slate-400">
            B.Tech · IIIT Bhagalpur
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
