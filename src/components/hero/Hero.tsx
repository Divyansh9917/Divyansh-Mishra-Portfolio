'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Terminal,
} from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { EASE_PREMIUM } from '@/lib/animations';

// Lazy-load Three.js scene on the client so SSR renders instantaneously
const HeroScene = dynamic(() => import('./HeroScene'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-56 w-56 rounded-full border border-blue-500/20 bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_70%)] blur-sm" />
    </div>
  ),
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-24"
    >
      {/* Background atmospheric ring anchored behind the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),rgba(34,211,238,0.06)_42%,transparent_72%)] blur-3xl lg:right-[2%]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Left column — Typography & CTAs */}
        <div className="relative z-20 lg:col-span-7">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-accent" />
            </span>
            <span className="font-mono text-[11px] tracking-wide text-slate-300">
              {personalInfo.availability}
            </span>
          </motion.div>

          {/* Identity greeting */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE_PREMIUM }}
            className="flex items-center gap-2 font-mono text-sm text-cyan-accent sm:text-base"
          >
            <Terminal className="h-4 w-4 text-blue-400" />
            <span>Hi, I&apos;m {personalInfo.name}.</span>
          </motion.p>

          {/* Animated stacked display headline */}
          <h1 className="mt-4 font-display text-[clamp(2.45rem,5.4vw,4.55rem)] font-semibold leading-[1.04] tracking-tight text-white">
            {personalInfo.heroHeadline.map((line, index) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: 0.14 + index * 0.1,
                  ease: EASE_PREMIUM,
                }}
                className={
                  index === 2
                    ? 'block gradient-text-violet'
                    : index === 1
                    ? 'block gradient-text'
                    : 'block text-white'
                }
              >
                {line}
              </motion.span>
            ))}
          </h1>

          {/* Supporting positioning line */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE_PREMIUM }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {personalInfo.heroSupporting}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54, ease: EASE_PREMIUM }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a href="#projects" className="btn-primary group">
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={personalInfo.resumePath}
              download="Divyansh_Mishra_Resume.pdf"
              className="btn-secondary group"
            >
              <Download className="h-4 w-4 text-cyan-accent transition-transform group-hover:-translate-y-0.5" />
              Download Resume
            </a>
          </motion.div>

          {/* Social links & quick meta */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.64, ease: EASE_PREMIUM }}
            className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-6"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]">
                <Github className="h-4 w-4" />
              </span>
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]">
                <Linkedin className="h-4 w-4" />
              </span>
              LinkedIn
            </a>
            <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />
            <span className="font-mono text-[11px] text-slate-500">
              IIIT Bhagalpur · B.Tech &apos;28 · CGPA {personalInfo.cgpa}
            </span>
          </motion.div>
        </div>

        {/* Right column — Interactive 3D Distributed-Mesh Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.25, ease: EASE_PREMIUM }}
          className="relative h-[340px] w-full sm:h-[420px] lg:col-span-5 lg:h-[520px]"
        >
          <HeroScene />
          {/* Subtle floating engineering telemetry caption */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/[0.08] bg-obsidian/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 backdrop-blur-md sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            Interactive Mesh · Move Cursor
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-cyan-accent md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
