import type { AchievementItem } from '@/types';

/**
 * Achievements and verified certifications from the resume.
 */
export const achievements: AchievementItem[] = [
  {
    id: 'india-ai-buildathon',
    kind: 'achievement',
    title: 'India AI Impact Buildathon',
    issuer: 'Bharat Mandapam · Grand Finale',
    dateOrTag: 'Grand Finale Finalist',
    headlineMetric: 'Top 2%',
    accent: '#3B82F6',
    summary:
      'Selected as a Grand Finale Finalist—ranking in the Top 2% among 40,000+ participants—and presented an AI solution live at Bharat Mandapam.',
    topics: ['40,000+ Participants', 'Top 2% Finalist', 'Bharat Mandapam Presentation', 'Applied AI'],
  },
  {
    id: 'ibm-llm-cert',
    kind: 'certification',
    title: 'Introduction to Large Language Models',
    issuer: 'IBM',
    dateOrTag: 'Certification',
    headlineMetric: 'IBM',
    accent: '#22D3EE',
    summary:
      'Completed structured coursework covering the foundations, adaptation methods, and responsible deployment of modern large language models.',
    topics: ['Transformers', 'Fine-Tuning', 'Prompt Engineering', 'AI Ethics'],
  },
];
