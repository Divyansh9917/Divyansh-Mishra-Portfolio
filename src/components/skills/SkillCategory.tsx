'use client';

import { motion } from 'framer-motion';
import type { SkillCategory, SkillItem } from '@/types';
import { cn } from '@/lib/utils';

interface SkillCategoryCardProps {
  category: SkillCategory;
  activeSkill: SkillItem | null;
  onSelectSkill: (skill: SkillItem) => void;
}

export function SkillCategoryCard({
  category,
  activeSkill,
  onSelectSkill,
}: SkillCategoryCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35 }}
      className="glass-card rounded-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: category.accent,
                boxShadow: `0 0 10px ${category.accent}`,
              }}
            />
            {category.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            {category.description}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[10px] text-slate-500">
          {category.skills.length}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {category.skills.map((skill) => {
          const isSelected = activeSkill?.name === skill.name;
          const isConnected = activeSkill?.relatedTo?.includes(skill.name);
          return (
            <button
              key={skill.name}
              type="button"
              onMouseEnter={() => onSelectSkill(skill)}
              onClick={() => onSelectSkill(skill)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200',
                isSelected
                  ? 'border-cyan-accent/70 bg-cyan-accent/15 text-white shadow-[0_0_16px_rgba(34,211,238,0.25)]'
                  : isConnected
                  ? 'border-blue-400/45 bg-blue-500/12 text-blue-200'
                  : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-blue-400/40 hover:bg-white/[0.07] hover:text-white'
              )}
            >
              {skill.name}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
