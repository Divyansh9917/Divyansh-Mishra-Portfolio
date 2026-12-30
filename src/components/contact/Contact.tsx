'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { ContactForm } from './ContactForm';
import { personalInfo } from '@/data/personal';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SectionWrapper
      id="contact"
      eyebrow="09 · Contact"
      title={
        <>
          Have an interesting{' '}
          <span className="gradient-text">problem to solve?</span>
        </>
      }
      subtitle="Let's connect and build something meaningful."
    >
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Direct contact & social links */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          className="space-y-5 lg:col-span-5"
        >
          <div className="glass-card rounded-3xl p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-accent">
              Direct Email
            </span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-2 block break-all font-display text-lg font-semibold text-white transition-colors hover:text-cyan-accent sm:text-xl"
            >
              {personalInfo.email}
            </a>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary px-4 py-2 text-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-cyan-accent" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-secondary px-4 py-2 text-xs"
              >
                <Mail className="h-3.5 w-3.5 text-blue-400" />
                Mailto
              </a>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center justify-between rounded-2xl p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
                  <Github className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">GitHub</div>
                  <div className="font-mono text-[11px] text-slate-400">
                    @Divyansh9917
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-accent" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center justify-between rounded-2xl p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
                  <Linkedin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">
                    LinkedIn
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    in/divyansh9917
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-accent" />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          className="lg:col-span-7"
        >
          <ContactForm />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
