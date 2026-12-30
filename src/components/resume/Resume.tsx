'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Mail, CheckCircle2 } from 'lucide-react';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { personalInfo } from '@/data/personal';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '@/lib/animations';

/**
 * Dedicated Resume section.
 * Checks whether the real PDF exists at `personalInfo.resumePath`.
 * When present, embeds it cleanly; when absent, shows an honest summary
 * and clear instructions rather than fabricating a fake PDF document.
 */
export function Resume() {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch(personalInfo.resumePath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        setPdfAvailable(res.ok);
      })
      .catch(() => {
        if (!active) return;
        setPdfAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SectionWrapper
      id="resume"
      eyebrow="08 · Resume"
      title={
        <>
          Want to know more about{' '}
          <span className="gradient-text">my journey?</span>
        </>
      }
      subtitle="Access the complete snapshot of my education, engineering experience, distributed systems projects, and competitive programming profile."
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, ease: EASE_PREMIUM }}
        className="glass-panel overflow-hidden rounded-[28px] p-6 sm:p-8"
      >
        {/* Top actions bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-cyan-accent">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                {personalInfo.name} — Resume
              </h3>
              <p className="font-mono text-[11px] text-slate-400">
                {personalInfo.degree} · CGPA {personalInfo.cgpa}/10
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={personalInfo.resumePath}
              download="Divyansh_Mishra_Resume.pdf"
              className="btn-primary px-5 py-2.5 text-xs"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            {pdfAvailable && (
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-5 py-2.5 text-xs"
              >
                <ExternalLink className="h-4 w-4 text-cyan-accent" />
                Open PDF
              </a>
            )}
            <a href="#contact" className="btn-secondary px-5 py-2.5 text-xs">
              <Mail className="h-4 w-4 text-cyan-accent" />
              Contact Me
            </a>
          </div>
        </div>

        {/* Embedded PDF preview or honest summary fallback */}
        <div className="mt-6">
          {pdfAvailable ? (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d12]">
              <iframe
                src={`${personalInfo.resumePath}#view=FitH`}
                title={`${personalInfo.name} Resume PDF`}
                className="h-[520px] w-full"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 bg-black/35 p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-accent">
                    Resume Snapshot
                  </span>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                    {[
                      `${personalInfo.institution} — ${personalInfo.degree} (${personalInfo.graduationPeriod})`,
                      `CGPA: ${personalInfo.cgpa} / 10`,
                      'Web Development Intern — InAmigos Foundation (May 2026 – June 2026)',
                      'Flagship Systems: ResQMesh (Distributed Job Platform) & TRADE (Real-Time Terminal)',
                      'CP: LeetCode 200+ · Codeforces Pupil (1324) · CodeChef 2★ (1589)',
                      'Finalist: India AI Impact Buildathon (Top 2% / 40,000+) · IBM LLM Certification',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-center rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <span className="font-mono text-[11px] font-medium text-amber-300">
                    PDF Asset Ready to Attach
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Drop your original resume PDF at{' '}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-cyan-200">
                      public/resume/Divyansh_Mishra_Resume.pdf
                    </code>
                    . As soon as it is present, this panel automatically renders
                    an embedded interactive PDF viewer and serves the original file
                    for download without altering it.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
