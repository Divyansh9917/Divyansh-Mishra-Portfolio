# Divyansh Mishra — 3D Interactive Developer Portfolio

Modern Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Three.js / React Three Fiber portfolio showcasing distributed systems, backend engineering, full-stack development, AI projects, and competitive programming.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To typecheck and build for production:

```bash
npm run typecheck
npm run build
npm run start
```

> **Windows / OneDrive tip:** If `next build` fails with `EINVAL: invalid argument, readlink`, delete `.next` first and retry:
> `Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue; npm run build`

## Modular Architecture

```text
src/
├── app/
│   ├── layout.tsx          # Fonts (Inter, Space Grotesk, JetBrains Mono) & SEO metadata
│   ├── page.tsx            # Assembles all portfolio sections
│   └── globals.css         # Design tokens, glass styles, scrollbar, reduced-motion
├── components/
│   ├── layout/             # Navbar, Footer, SectionWrapper
│   ├── effects/            # CustomCursor, ScrollProgress, BackgroundEffects, SmoothScroll
│   ├── hero/               # Hero, HeroScene (R3F + WebGL fallback), FloatingObject, ParticleField
│   ├── about/              # About, ProfileCard (3D hover tilt)
│   ├── skills/             # Skills, SkillCategory, SkillOrbit (SVG constellation)
│   ├── experience/         # Experience, Timeline (scroll-drawn), ExperienceCard
│   ├── projects/           # Projects, ProjectCard, ProjectModal, ResQMeshArchitecture, TradePreview
│   ├── coding/             # CodingProfiles, PlatformCard
│   ├── achievements/       # Achievements
│   ├── leadership/         # Leadership
│   ├── resume/             # Resume (auto-embeds PDF when placed in public/resume/)
│   └── contact/            # Contact, ContactForm (validated mailto handoff)
├── data/                   # Single source of truth for ALL content & links
├── hooks/                  # useScrollProgress, useMediaQuery
├── lib/                    # utils, animations
└── types/                  # Shared TypeScript interfaces
```

## Editing Your Content

You rarely need to touch any component file—edit the files inside `src/data/`:

- `src/data/personal.ts` — Name, headline, bio, CGPA, email, social links, resume path
- `src/data/skills.ts` — Skill categories, summaries, and constellation connections
- `src/data/experience.ts` — Internships and roles (add new entries at the top)
- `src/data/projects.ts` — Flagship and secondary projects, stacks, and verified links
- `src/data/codingProfiles.ts` — Static CP stats (**add your verified Codeforces URL here**)
- `src/data/achievements.ts` — Awards & certifications
- `src/data/leadership.ts` — Positions of responsibility

## Attaching Your Resume PDF

Place your actual resume PDF at:

```text
public/resume/Divyansh_Mishra_Resume.pdf
```

Once added, the Resume section automatically displays an embedded PDF viewer and enables direct PDF download without modifying your original document.

## Connecting a Contact Form Backend

`src/components/contact/ContactForm.tsx` validates input on the client and prepares a pre-filled `mailto:` link so it never pretends to send emails silently. To send directly from the site, wire `handleSubmit` to Formspree, Resend, or a Next.js App Router API route (`src/app/api/contact/route.ts`).
