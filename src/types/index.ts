export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'email' | 'leetcode' | 'codechef' | 'codeforces';
}

export interface ProfileHighlight {
  value: string;
  numericValue?: number;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  initials: string;
  roleLine: string;
  heroHeadline: string[];
  heroSupporting: string;
  aboutHeadline: string;
  aboutBio: string[];
  location: string;
  email: string;
  phone: string;
  institution: string;
  degree: string;
  graduationPeriod: string;
  graduationYear: number;
  cgpa: string;
  availability: string;
  resumePath: string;
  github: string;
  linkedin: string;
  socials: SocialLink[];
  highlights: ProfileHighlight[];
}

export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'infra'
  | 'cs-core';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategoryId, 'all'>;
  summary: string;
  relatedTo?: string[];
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  description: string;
  accent: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  link?: string;
}

export type ProjectCategory = 'All' | 'Distributed Systems' | 'Full-Stack' | 'AI / ML' | 'Frontend';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  featured: boolean;
  flagship?: 'resqmesh' | 'trade';
  accent: string;
  gradient: string;
  description: string;
  longDescription: string;
  architectureHighlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  metrics?: ProjectMetric[];
}

export interface CodingPlatform {
  id: 'leetcode' | 'codeforces' | 'codechef';
  name: string;
  handle: string;
  badge: string;
  maxRating?: number;
  problemsSolved: string;
  highlightTitle: string;
  highlightValue: string;
  highlightDetail: string;
  accent: string;
  profileUrl: string | null;
  placeholderNote?: string;
  sparkline: number[];
  sparklineLabel: string;
}

export interface AchievementItem {
  id: string;
  kind: 'achievement' | 'certification';
  title: string;
  issuer: string;
  dateOrTag: string;
  headlineMetric: string;
  accent: string;
  summary: string;
  topics: string[];
  verifyUrl?: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  institution: string;
  period: string;
  accent: string;
  summary: string;
  highlights: string[];
}
