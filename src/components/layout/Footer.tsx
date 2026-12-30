import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { navItems } from '@/data/navigation';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-obsidian/80 px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#hero"
              className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-xs text-cyan-accent">
                {personalInfo.initials}
              </span>
              {personalInfo.name}
            </a>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400">
              {personalInfo.degree} · {personalInfo.institution}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs text-slate-400 transition-colors hover:text-cyan-accent"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-accent/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-accent/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-accent/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#hero"
              aria-label="Scroll back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/60 hover:text-cyan-accent"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-slate-500 sm:flex-row">
          <span>© {year} {personalInfo.name}. All rights reserved.</span>
          <span>Engineered with Next.js, TypeScript, Three.js &amp; Framer Motion.</span>
        </div>
      </div>
    </footer>
  );
}
