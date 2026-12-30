'use client';

import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { PlatformCard } from './PlatformCard';
import { codingProfiles } from '@/data/codingProfiles';

export function CodingProfiles() {
  return (
    <SectionWrapper
      id="coding"
      eyebrow="05 · Competitive Programming"
      title={
        <>
          Sharpening the{' '}
          <span className="gradient-text">problem-solving mindset</span>
        </>
      }
      subtitle="Resume-verified competitive programming milestones across LeetCode, Codeforces, and CodeChef. Stored statically in src/data/codingProfiles.ts—no fake live API polling."
      headerRight={
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-right">
          <div className="font-display text-xl font-semibold text-white tabular-nums">
            450+
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-accent">
            Total Problems Across Platforms
          </div>
        </div>
      }
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {codingProfiles.map((platform, index) => (
          <PlatformCard
            key={platform.id}
            platform={platform}
            index={index}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
