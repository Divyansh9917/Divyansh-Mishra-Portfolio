'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Code, Trophy } from 'lucide-react';
import type { CodingPlatform } from '@/types';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';

interface PlatformCardProps {
  platform: CodingPlatform;
  index: number;
}

const ICONS = {
  leetcode: Code,
  codeforces: Trophy,
  codechef: Award,
};

export function PlatformCard({ platform, index }: PlatformCardProps) {
  const Icon = ICONS[platform.id];

  // Build SVG sparkline path from rating/progress points
  const width = 260;
  const height = 64;
  const minVal = Math.min(...platform.sparkline);
  const maxVal = Math.max(...platform.sparkline);
  const range = maxVal - minVal || 1;

  const points = platform.sparkline.map((value, idx) => ({
    x: (idx / (platform.sparkline.length - 1)) * width,
    y: height - 8 - ((value - minVal) / range) * (height - 16),
  }));

  const lineD = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaD = `${lineD} L ${width} ${height} L 0 ${height} Z`;
  const lastPt = points[points.length - 1];

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_PREMIUM }}
      className="glass-card group relative flex h-full flex-col overflow-hidden rounded-3xl p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-25 blur-2xl transition-opacity group-hover:opacity-45"
        style={{ backgroundColor: platform.accent }}
      />

      {/* Platform Header */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10"
            style={{
              backgroundColor: `${platform.accent}18`,
              color: platform.accent,
            }}
          >
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              {platform.name}
            </h3>
            <p className="font-mono text-[11px] text-slate-400">
              {platform.handle}
            </p>
          </div>
        </div>

        <span
          className="rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium"
          style={{
            borderColor: `${platform.accent}45`,
            backgroundColor: `${platform.accent}14`,
            color: platform.accent,
          }}
        >
          {platform.badge}
        </span>
      </div>

      {/* Key metrics */}
      <div className="relative z-10 mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5">
          <div className="font-display text-2xl font-semibold text-white tabular-nums">
            {platform.problemsSolved}
          </div>
          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Problems Solved
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5">
          <div className="font-display text-2xl font-semibold text-white tabular-nums">
            {platform.maxRating ?? platform.highlightValue}
          </div>
          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            {platform.maxRating ? 'Max Rating' : 'Streak Badge'}
          </div>
        </div>
      </div>

      {/* Rating-inspired sparkline visualization */}
      <div className="relative z-10 mt-5 rounded-2xl border border-white/[0.06] bg-black/35 p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-16 w-full">
          <defs>
            <linearGradient id={`grad-${platform.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={platform.accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaD} fill={`url(#grad-${platform.id})`} />
          <motion.path
            d={lineD}
            fill="none"
            stroke={platform.accent}
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.1, delay: 0.15 + index * 0.1, ease: EASE_PREMIUM }}
          />
          <circle cx={lastPt.x} cy={lastPt.y} r="3.5" fill={platform.accent} />
        </svg>
        <p className="mt-1 font-mono text-[9.5px] text-slate-500">
          {platform.sparklineLabel}
        </p>
      </div>

      {/* Contest / achievement highlight */}
      <div className="relative z-10 mt-5 flex-1">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-300">
            {platform.highlightTitle}
          </span>
          <span
            className="font-mono font-semibold"
            style={{ color: platform.accent }}
          >
            {platform.highlightValue}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          {platform.highlightDetail}
        </p>
      </div>

      {/* Footer link or placeholder note */}
      <div className="relative z-10 mt-5 border-t border-white/[0.07] pt-4">
        {platform.profileUrl ? (
          <a
            href={platform.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 transition-colors hover:text-cyan-accent"
          >
            Visit {platform.name} Profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <p className="font-mono text-[10px] text-slate-500">
            {platform.placeholderNote}
          </p>
        )}
      </div>
    </motion.article>
  );
}
