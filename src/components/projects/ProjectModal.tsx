'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '@/types';
import { EASE_PREMIUM } from '@/lib/animations';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-accent/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="font-mono text-xs text-slate-500">
                {project.index}
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                style={{
                  borderColor: `${project.accent}44`,
                  backgroundColor: `${project.accent}18`,
                  color: project.accent,
                }}
              >
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                {project.status}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-accent">
              {project.subtitle}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {project.longDescription}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Verified Highlights &amp; Architecture
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.architectureHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-2.5 text-xs"
              >
                <Github className="h-4 w-4" />
                View Repository
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 text-xs"
                >
                  <ExternalLink className="h-4 w-4 text-cyan-accent" />
                  Live Deployment
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
