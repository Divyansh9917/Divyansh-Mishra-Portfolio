import type { PersonalInfo } from '@/types';

/**
 * Single source of truth for identity, contact info, education, and hero copy.
 * Update this file to change personal details across the entire portfolio.
 */
export const personalInfo: PersonalInfo = {
  name: 'Divyansh Mishra',
  shortName: 'Divyansh',
  initials: 'DM',
  roleLine: 'Software Developer | Backend Engineering | Distributed Systems | Full-Stack | AI',
  heroHeadline: [
    'Building Systems.',
    'Engineering Experiences.',
    'Exploring Intelligence.',
  ],
  heroSupporting:
    'Software Developer passionate about Distributed Systems, Backend Engineering, Full-Stack Development, and AI.',
  aboutHeadline: 'Curiosity drives me. Engineering defines me.',
  aboutBio: [
    'I am a B.Tech student in Mechatronics and Automation Engineering at the Indian Institute of Information Technology, Bhagalpur (2024–2028), focused on solving complex software problems with clean architecture and engineering rigor.',
    'My work gravitates toward scalable backend systems, distributed job infrastructure, and real-time full-stack products—like ResQMesh (Transactional Outbox, Redis Streams, leased workers, and an advisory AI Incident Copilot) and TRADE (a fixed-grid real-time trading terminal).',
    'Alongside building systems and exploring LLMs and multimodal AI, I stay sharp through competitive programming across LeetCode, Codeforces, and CodeChef, and actively collaborate through technical leadership and mentorship roles at IIIT Bhagalpur.',
  ],
  location: 'Bhagalpur, India',
  email: 'divyanshm027@gmail.com',
  phone: '+91 84670 63664',
  institution: 'Indian Institute of Information Technology, Bhagalpur',
  degree: 'B.Tech — Mechatronics and Automation Engineering',
  graduationPeriod: 'August 2024 – July 2028',
  graduationYear: 2028,
  cgpa: '8.40',
  availability: 'Open to Software Engineering Internships & Collaborations',
  resumePath: '/resume/Divyansh_Mishra_Resume.pdf',
  github: 'https://github.com/Divyansh9917',
  linkedin: 'https://www.linkedin.com/in/divyansh9917/',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Divyansh9917',
      handle: '@Divyansh9917',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/divyansh9917/',
      handle: 'in/divyansh9917',
      icon: 'linkedin',
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/divyansh_9917/',
      handle: 'divyansh_9917',
      icon: 'leetcode',
    },
    {
      label: 'CodeChef',
      href: 'https://www.codechef.com/users/divyansh_9917',
      handle: 'divyansh_9917',
      icon: 'codechef',
    },
    {
      label: 'Email',
      href: 'mailto:divyanshm027@gmail.com',
      handle: 'divyanshm027@gmail.com',
      icon: 'email',
    },
  ],
  highlights: [
    {
      value: '200+',
      numericValue: 200,
      suffix: '+',
      label: 'LeetCode',
      sublabel: 'Problems solved · 50-day badge',
    },
    {
      value: '100+',
      numericValue: 100,
      suffix: '+',
      label: 'Codeforces',
      sublabel: 'Pupil · Max rating 1324',
    },
    {
      value: '150+',
      numericValue: 150,
      suffix: '+',
      label: 'CodeChef',
      sublabel: '2-Star · Max rating 1589',
    },
    {
      value: '8.40',
      numericValue: 8.4,
      decimals: 2,
      label: 'CGPA / 10',
      sublabel: 'IIIT Bhagalpur · Class of 2028',
    },
  ],
};
