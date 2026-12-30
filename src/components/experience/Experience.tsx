'use client';

import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Timeline } from './Timeline';
import { experiences } from '@/data/experience';
import { ArrowRight } from 'lucide-react';

export function Experience() {
  return (
    <SectionWrapper
      id="experience"
      eyebrow="03 · Experience"
      title={
        <>
          Professional <span className="gradient-text">journey</span>
        </>
      }
      subtitle="Hands-on engineering experience contributing to real production codebases and collaborative Git workflows."
    >
      <Timeline items={experiences} />

      {/* Extensible open-to-next-chapter indicator */}
      <div className="mt-10 pl-10 sm:pl-14">
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-4 py-2 text-xs text-slate-400 transition-colors hover:border-cyan-accent/50 hover:text-cyan-accent"
        >
          <span>Next chapter: Software Engineering Internships &amp; Collaborations</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </SectionWrapper>
  );
}
