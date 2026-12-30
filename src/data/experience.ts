import type { ExperienceItem } from '@/types';

/**
 * Professional experience timeline.
 * Add future internships or full-time roles at the top of this array.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'inamigos-foundation-2026',
    role: 'Web Development Intern',
    organization: 'InAmigos Foundation',
    period: 'May 2026 – June 2026',
    location: 'Remote',
    type: 'Internship',
    summary:
      'Contributed to the organization’s public web presence by developing responsive interfaces, modular UI components, and collaborating via structured Git workflows.',
    responsibilities: [
      'Developed and enhanced the organization’s website using React, Tailwind CSS, HTML, CSS, and JavaScript.',
      'Built reusable, responsive components to keep layouts consistent across desktop and mobile viewports.',
      'Collaborated with the team through Git and GitHub pull-request workflows and iterative code reviews.',
    ],
    technologies: ['React', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS', 'Git', 'GitHub'],
  },
];
