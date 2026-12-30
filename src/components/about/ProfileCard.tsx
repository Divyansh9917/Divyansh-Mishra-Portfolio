'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles, Cpu } from 'lucide-react';
import { personalInfo } from '@/data/personal';

/**
 * Interactive 3D perspective identity card reacting to cursor position.
 */
export function ProfileCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [7, -7]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-7, 7]), {
    stiffness: 200,
    damping: 24,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-7"
      >
        {/* Subtle inner shine following hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_68%)] transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0.45 }}
        />

        {/* Window bar */}
        <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            engineer.profile.json
          </span>
        </div>

        {/* Code metadata block */}
        <pre className="overflow-x-auto font-mono text-[12px] leading-[1.85] text-slate-300 sm:text-[13px]">
          <code>
            <span className="text-slate-500">{'{'}</span>
            {'\n'}
            {'  '}
            <span className="text-cyan-accent">&quot;name&quot;</span>
            <span className="text-slate-500">: </span>
            <span className="text-blue-300">&quot;{personalInfo.name}&quot;</span>
            <span className="text-slate-500">,</span>
            {'\n'}
            {'  '}
            <span className="text-cyan-accent">&quot;institution&quot;</span>
            <span className="text-slate-500">: </span>
            <span className="text-blue-300">&quot;IIIT Bhagalpur&quot;</span>
            <span className="text-slate-500">,</span>
            {'\n'}
            {'  '}
            <span className="text-cyan-accent">&quot;degree&quot;</span>
            <span className="text-slate-500">: </span>
            <span className="text-blue-300">&quot;B.Tech Mechatronics&quot;</span>
            <span className="text-slate-500">,</span>
            {'\n'}
            {'  '}
            <span className="text-cyan-accent">&quot;graduation&quot;</span>
            <span className="text-slate-500">: </span>
            <span className="text-violet-300">{personalInfo.graduationYear}</span>
            <span className="text-slate-500">,</span>
            {'\n'}
            {'  '}
            <span className="text-cyan-accent">&quot;cgpa&quot;</span>
            <span className="text-slate-500">: </span>
            <span className="text-violet-300">{personalInfo.cgpa}</span>
            <span className="text-slate-500">,</span>
            {'\n'}
            {'  '}
            <span className="text-cyan-accent">&quot;focus&quot;</span>
            <span className="text-slate-500">: [</span>
            {'\n'}
            {'    '}
            <span className="text-emerald-300">&quot;Distributed Systems&quot;</span>
            <span className="text-slate-500">,</span>
            {'\n'}
            {'    '}
            <span className="text-emerald-300">&quot;Backend Engineering&quot;</span>
            <span className="text-slate-500">,</span>
            {'\n'}
            {'    '}
            <span className="text-emerald-300">&quot;Full-Stack &amp; AI&quot;</span>
            {'\n'}
            {'  '}
            <span className="text-slate-500">]</span>
            {'\n'}
            <span className="text-slate-500">{'}'}</span>
          </code>
        </pre>

        {/* Bottom quick-info chips */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-slate-300">
            <GraduationCap className="h-4 w-4 shrink-0 text-blue-400" />
            <span>{personalInfo.graduationPeriod}</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-slate-300">
            <MapPin className="h-4 w-4 shrink-0 text-cyan-accent" />
            <span>{personalInfo.location}</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-slate-300">
            <Cpu className="h-4 w-4 shrink-0 text-violet-400" />
            <span>Mechatronics &amp; Automation</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-slate-300">
            <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
            <span>Top 2% AI Buildathon</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
