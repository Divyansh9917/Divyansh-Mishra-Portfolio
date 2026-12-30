'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { personalInfo } from '@/data/personal';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-[70] transition-all duration-300',
          scrolled
            ? 'border-b border-white/[0.08] bg-obsidian/75 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-12">
          {/* Brand Monogram */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-white"
            aria-label="Back to top"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-xs text-cyan-accent transition-colors group-hover:border-cyan-accent/60">
              {personalInfo.initials}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-cyan-accent shadow-[0_0_8px_#22d3ee]" />
            </span>
            <span className="hidden sm:inline">{personalInfo.shortName}</span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08]"
                    />
                  )}
                  <span className="mr-1 font-mono text-[10px] text-cyan-accent/80">
                    {item.index}
                  </span>
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#resume"
              className="link-underline text-xs font-medium text-slate-300 transition-colors hover:text-white"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-200 transition-all hover:border-cyan-accent/60 hover:bg-blue-500/20 hover:text-white"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-x-0 top-16 z-[65] border-b border-white/10 bg-obsidian/95 px-6 pb-8 pt-4 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-xl border border-transparent px-3 py-3 text-base font-medium text-slate-200 transition-colors hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-cyan-accent/80">
                    {item.index}
                  </span>
                </a>
              ))}
              <div className="mt-4 flex gap-3 border-t border-white/10 pt-4">
                <a
                  href="#resume"
                  onClick={closeMenu}
                  className="btn-secondary flex-1 py-2.5 text-xs"
                >
                  Resume
                </a>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="btn-primary flex-1 py-2.5 text-xs"
                >
                  Contact
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
