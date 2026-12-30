'use client';

import { useState } from 'react';
import { Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '@/data/personal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Validated contact form that avoids faking server delivery.
 * Upon valid input, it prepares a pre-filled `mailto:` handoff and documents
 * where to connect Formspree / Resend / a Next.js API route.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [prepared, setPrepared] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setPrepared(true);
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
  )}&body=${encodeURIComponent(
    `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
  )}`;

  const fieldClass =
    'w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-accent/60 focus:outline-none focus:ring-1 focus:ring-cyan-accent/40';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel space-y-4 rounded-3xl p-6 sm:p-8"
    >
      <div className="mb-2">
        <h3 className="font-display text-lg font-semibold text-white">
          Send a message
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Frontend-validated draft. Connect an email API route later or launch
          straight into your mail client below.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400"
          >
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm((s) => ({ ...s, name: e.target.value }));
              setPrepared(false);
            }}
            placeholder="Your name"
            className={fieldClass}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((s) => ({ ...s, email: e.target.value }));
              setPrepared(false);
            }}
            placeholder="you@company.com"
            className={fieldClass}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={form.subject}
          onChange={(e) => {
            setForm((s) => ({ ...s, subject: e.target.value }));
            setPrepared(false);
          }}
          placeholder="Software Engineering Internship / Collaboration"
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={form.message}
          onChange={(e) => {
            setForm((s) => ({ ...s, message: e.target.value }));
            setPrepared(false);
          }}
          placeholder="Tell me about the role, project, or problem you're working on..."
          className={`${fieldClass} resize-none`}
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.message}
          </p>
        )}
      </div>

      {prepared && (
        <div className="rounded-2xl border border-cyan-accent/35 bg-cyan-accent/10 p-4 text-xs leading-relaxed text-cyan-100">
          <div className="flex items-center gap-2 font-semibold text-white">
            <CheckCircle2 className="h-4 w-4 text-cyan-accent" />
            Message validated — ready to send via your email app
          </div>
          <p className="mt-1.5 text-slate-300">
            No backend mail service is configured yet, so this form does not send
            silently in the background. Click below to open your email client
            with everything pre-filled.
          </p>
          <a
            href={mailtoHref}
            className="btn-primary mt-3 inline-flex px-4 py-2 text-xs"
          >
            Open Email Client
          </a>
        </div>
      )}

      <button type="submit" className="btn-primary w-full sm:w-auto">
        <Send className="h-4 w-4" />
        Validate &amp; Prepare Email
      </button>
    </form>
  );
}
