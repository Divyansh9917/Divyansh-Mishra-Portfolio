'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { SkillCategory, SkillCategoryId, SkillItem } from '@/types';

interface SkillOrbitProps {
  categories: SkillCategory[];
  activeCategory: SkillCategoryId;
  activeSkill: SkillItem | null;
  onSelectSkill: (skill: SkillItem) => void;
}

interface PositionedNode {
  skill: SkillItem;
  x: number;
  y: number;
  accent: string;
}

/**
 * Interactive SVG skill constellation mapping technologies onto concentric
 * orbital rings with subtle animated connection lines.
 */
export function SkillOrbit({
  categories,
  activeCategory,
  activeSkill,
  onSelectSkill,
}: SkillOrbitProps) {
  const { nodes, edges } = useMemo(() => {
    const cx = 260;
    const cy = 220;

    const placed: PositionedNode[] = [];
    categories.forEach((cat, catIdx) => {
      const ringRadius = catIdx < 2 ? 96 : catIdx < 4 ? 148 : 190;
      const count = cat.skills.length;
      const baseAngle = catIdx * 1.18 - Math.PI / 2;

      cat.skills.forEach((skill, idx) => {
        const spread = (Math.PI * 2) / Math.max(count + 1, 5);
        const angle = baseAngle + idx * (spread * (catIdx % 2 === 0 ? 1 : -1));
        const jitter = (idx % 2 === 0 ? -8 : 8);
        const r = ringRadius + jitter;
        placed.push({
          skill,
          x: cx + Math.cos(angle) * r * 1.12,
          y: cy + Math.sin(angle) * r * 0.92,
          accent: cat.accent,
        });
      });
    });

    const nodeMap = new Map(placed.map((n) => [n.skill.name, n]));
    const connections: Array<{ from: PositionedNode; to: PositionedNode }> = [];
    const seen = new Set<string>();

    placed.forEach((node) => {
      (node.skill.relatedTo ?? []).forEach((targetName) => {
        const target = nodeMap.get(targetName);
        if (!target) return;
        const key = [node.skill.name, targetName].sort().join('::');
        if (seen.has(key)) return;
        seen.add(key);
        connections.push({ from: node, to: target });
      });
    });

    return { nodes: placed, edges: connections };
  }, [categories]);

  const isSkillHighlighted = (node: PositionedNode) => {
    if (activeSkill) {
      if (node.skill.name === activeSkill.name) return true;
      if (activeSkill.relatedTo?.includes(node.skill.name)) return true;
      if (node.skill.relatedTo?.includes(activeSkill.name)) return true;
      return false;
    }
    return activeCategory === 'all' || node.skill.category === activeCategory;
  };

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-accent">
            Interactive Constellation
          </span>
          <p className="mt-1 text-xs text-slate-400">
            Hover or click any node to trace connected engineering concepts.
          </p>
        </div>
        {activeSkill && (
          <span className="rounded-full border border-cyan-accent/30 bg-cyan-accent/10 px-2.5 py-1 font-mono text-[10px] text-cyan-accent">
            {activeSkill.name}
          </span>
        )}
      </div>

      <svg
        viewBox="0 0 520 440"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Interactive technology constellation graph"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#22D3EE" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient core glow */}
        <circle cx="260" cy="220" r="175" fill="url(#coreGlow)" />

        {/* Concentric orbital guide rings */}
        {[96, 148, 190].map((r) => (
          <ellipse
            key={r}
            cx="260"
            cy="220"
            rx={r * 1.12}
            ry={r * 0.92}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeDasharray="4 6"
          />
        ))}

        {/* Connection lines */}
        {edges.map((edge, idx) => {
          const active =
            activeSkill &&
            ((edge.from.skill.name === activeSkill.name &&
              isSkillHighlighted(edge.to)) ||
              (edge.to.skill.name === activeSkill.name &&
                isSkillHighlighted(edge.from)));
          const inCategory =
            !activeSkill &&
            (activeCategory === 'all' ||
              edge.from.skill.category === activeCategory ||
              edge.to.skill.category === activeCategory);

          return (
            <motion.line
              key={idx}
              x1={edge.from.x}
              y1={edge.from.y}
              x2={edge.to.x}
              y2={edge.to.y}
              stroke={active ? '#22D3EE' : '#60A5FA'}
              strokeWidth={active ? 1.8 : 0.9}
              initial={{ opacity: 0.12 }}
              animate={{
                opacity: active ? 0.85 : inCategory ? 0.2 : 0.05,
              }}
              transition={{ duration: 0.25 }}
            />
          );
        })}

        {/* Central hub */}
        <circle
          cx="260"
          cy="220"
          r="26"
          fill="#0B0D12"
          stroke="rgba(34,211,238,0.5)"
          strokeWidth="1.2"
        />
        <text
          x="260"
          y="217"
          textAnchor="middle"
          className="fill-white font-mono text-[9px] font-medium"
        >
          STACK
        </text>
        <text
          x="260"
          y="229"
          textAnchor="middle"
          className="fill-cyan-accent font-mono text-[8px]"
        >
          {nodes.length} nodes
        </text>

        {/* Skill nodes */}
        {nodes.map((node) => {
          const highlighted = isSkillHighlighted(node);
          const isSelected = activeSkill?.name === node.skill.name;
          const shortLabel =
            node.skill.name.length > 14
              ? node.skill.name
                  .replace('Data Structures & Algorithms', 'DSA')
                  .replace('Object-Oriented Programming', 'OOP')
                  .replace('Computer Networks', 'Networks')
                  .replace('Operating Systems', 'OS')
              : node.skill.name;

          return (
            <g
              key={node.skill.name}
              onMouseEnter={() => onSelectSkill(node.skill)}
              onClick={() => onSelectSkill(node.skill)}
              className="cursor-pointer"
              opacity={highlighted ? 1 : 0.24}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              {isSelected && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="14"
                  fill={node.accent}
                  opacity="0.22"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={isSelected ? 7.5 : 5}
                fill={isSelected ? '#22D3EE' : node.accent}
                stroke="#050505"
                strokeWidth="1.5"
              />
              <text
                x={node.x}
                y={node.y - 11}
                textAnchor="middle"
                className="font-mono text-[9.5px]"
                fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
              >
                {shortLabel}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active skill detail strip */}
      <div className="mt-2 min-h-[56px] rounded-2xl border border-white/[0.07] bg-black/30 px-4 py-3">
        {activeSkill ? (
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white">
                {activeSkill.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                {activeSkill.category}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">{activeSkill.summary}</p>
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            Select a skill node or pill to inspect how it fits into my stack.
          </p>
        )}
      </div>
    </div>
  );
}
