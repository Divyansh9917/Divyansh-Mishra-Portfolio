'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SkillCategoryCard } from './SkillCategory';
import { SkillOrbit } from './SkillOrbit';
import { skillCategories } from '@/data/skills';
import type { SkillCategoryId, SkillItem } from '@/types';
import { cn } from '@/lib/utils';

const FILTER_OPTIONS: Array<{ id: SkillCategoryId; label: string }> = [
  { id: 'all', label: 'All Ecosystems' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'infra', label: 'DB & Infra' },
  { id: 'cs-core', label: 'CS Core' },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(
    skillCategories[3].skills[1] // Redis highlighted initially
  );

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <SectionWrapper
      id="skills"
      eyebrow="02 · Skills"
      title={
        <>
          An interactive{' '}
          <span className="gradient-text">technology ecosystem</span>
        </>
      }
      subtitle="Data-driven and organized by layer—no arbitrary percentage bars. Filter by domain or hover any skill to trace how my stack connects."
    >
      {/* Category filter bar */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTER_OPTIONS.map((option) => {
          const active = activeCategory === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(option.id)}
              className={cn(
                'relative rounded-full border px-4 py-2 text-xs font-medium transition-all',
                active
                  ? 'border-cyan-accent/55 bg-blue-500/15 text-white'
                  : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-100'
              )}
            >
              {active && (
                <motion.span
                  layoutId="skills-filter-glow"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-accent/15"
                />
              )}
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Main split layout: interactive constellation + structured category cards */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <SkillOrbit
            categories={skillCategories}
            activeCategory={activeCategory}
            activeSkill={activeSkill}
            onSelectSkill={setActiveSkill}
          />
        </div>

        <div className="space-y-4 lg:col-span-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <SkillCategoryCard
                key={category.id}
                category={category}
                activeSkill={activeSkill}
                onSelectSkill={setActiveSkill}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
