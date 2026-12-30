'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Maximize2 } from 'lucide-react';
import type { ProjectItem } from '@/types';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * 3D hover-tilt card for secondary repository projects.
 */
export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.article
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass-card group relative flex h-full flex-col overflow-hidden rounded-3xl p-6"
      >
        {/* Subtle project-specific ambient glow */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100',
            project.gradient
          )}
        />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-slate-500">
              {project.index}
            </span>
            <span
              className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
              style={{
                borderColor: `${project.accent}44`,
                backgroundColor: `${project.accent}14`,
                color: project.accent,
              }}
            >
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-accent/60 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/60 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-5 flex-1">
          <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-100">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-400">
            {project.subtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>
        </div>

        <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-500">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-accent transition-colors hover:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Inspect Architecture
          </button>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-white"
            >
              Live
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="font-mono text-[10px] text-slate-500">
              {project.status}
            </span>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
}
