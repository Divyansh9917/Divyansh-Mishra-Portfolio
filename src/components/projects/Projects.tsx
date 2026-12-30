'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Maximize2, Layers, LineChart } from 'lucide-react';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { projects, projectCategories } from '@/data/projects';
import type { ProjectCategory, ProjectItem } from '@/types';
import { ResQMeshArchitecture } from './ResQMeshArchitecture';
import { TradePreview } from './TradePreview';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';
import { cn } from '@/lib/utils';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const resqmesh = projects.find((p) => p.flagship === 'resqmesh');
  const trade = projects.find((p) => p.flagship === 'trade');
  const otherProjects = projects.filter((p) => !p.featured);

  const filteredOthers =
    selectedCategory === 'All'
      ? otherProjects
      : otherProjects.filter((p) => p.category === selectedCategory);

  return (
    <SectionWrapper
      id="projects"
      eyebrow="04 · Projects"
      title={
        <>
          Systems &amp; products{' '}
          <span className="gradient-text">built to ship</span>
        </>
      }
      subtitle="Every project below is cross-checked against its public GitHub repository. Explore the interactive ResQMesh architecture and TRADE preview, or inspect the rest of the catalog."
    >
      {/* Flagship Project 1 — ResQMesh */}
      {resqmesh && (
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="glass-panel relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.2),transparent_70%)] blur-2xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-blue-200">
                  <Layers className="h-3 w-3" />
                  Flagship 01 · Distributed Systems
                </span>
                {resqmesh.metrics?.map((m) => (
                  <span
                    key={m.label}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                  >
                    {m.value}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-4xl">
                {resqmesh.title}{' '}
                <span className="font-normal text-slate-400">—</span>{' '}
                <span className="gradient-text">
                  Distributed Job Scheduling &amp; Self-Healing Platform
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {resqmesh.longDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={resqmesh.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-2.5 text-xs"
              >
                <Github className="h-4 w-4" />
                Repository
              </a>
              {resqmesh.liveUrl && (
                <a
                  href={resqmesh.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 text-xs"
                >
                  <ExternalLink className="h-4 w-4 text-cyan-accent" />
                  Live Demo
                </a>
              )}
              <button
                type="button"
                onClick={() => setModalProject(resqmesh)}
                className="btn-secondary px-4 py-2.5 text-xs"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Specs
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-7">
            <ResQMeshArchitecture />
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap gap-2">
            {resqmesh.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.article>
      )}

      {/* Flagship Project 2 — TRADE */}
      {trade && (
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="glass-panel relative mt-8 overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_70%)] blur-2xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-accent/35 bg-cyan-accent/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-200">
                  <LineChart className="h-3 w-3" />
                  Flagship 02 · Real-Time Full-Stack
                </span>
                {trade.metrics?.map((m) => (
                  <span
                    key={m.label}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                  >
                    {m.value}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-4xl">
                {trade.title}{' '}
                <span className="font-normal text-slate-400">—</span>{' '}
                <span className="gradient-text">Real-Time Trading Terminal</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {trade.longDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={trade.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-2.5 text-xs"
              >
                <Github className="h-4 w-4" />
                Repository
              </a>
              {trade.liveUrl && (
                <a
                  href={trade.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 text-xs"
                >
                  <ExternalLink className="h-4 w-4 text-cyan-accent" />
                  Live Demo
                </a>
              )}
              <button
                type="button"
                onClick={() => setModalProject(trade)}
                className="btn-secondary px-4 py-2.5 text-xs"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Specs
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-7">
            <TradePreview />
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap gap-2">
            {trade.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.article>
      )}

      {/* Other Projects Header & Filters */}
      <div className="mt-16 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Selected Repositories
          </span>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">
            More Engineering Work
          </h3>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {projectCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all',
                  active
                    ? 'border-cyan-accent/55 bg-blue-500/15 text-white'
                    : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Project Cards Grid */}
      <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredOthers.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setModalProject}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Expandable detail modal */}
      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </SectionWrapper>
  );
}
