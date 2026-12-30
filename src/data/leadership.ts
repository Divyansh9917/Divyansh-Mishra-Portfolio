import type { LeadershipItem } from '@/types';

/**
 * Positions of responsibility and campus leadership roles.
 */
export const leadershipRoles: LeadershipItem[] = [
  {
    id: 'technical-nominee',
    role: 'Technical Nominee',
    organization: 'Technical Board',
    institution: 'IIIT Bhagalpur',
    period: 'Board Leadership',
    accent: '#3B82F6',
    summary:
      'Represented student technical initiatives on the Technical Board at IIIT Bhagalpur, supporting coordination across clubs, engineering activities, and institute-level tech events.',
    highlights: ['Technical Governance', 'Cross-Club Coordination', 'Event Execution'],
  },
  {
    id: 'pr-sponsorship-enyugma',
    role: 'PR and Sponsorship Co-Lead',
    organization: 'Enyugma 2026',
    institution: 'IIIT Bhagalpur',
    period: 'Enyugma 2026',
    accent: '#22D3EE',
    summary:
      'Co-led public relations and sponsorship outreach for Enyugma 2026, engaging brands, local partners, and media to coordinate collaborations and event support.',
    highlights: ['Sponsor Outreach', 'Partner Relations', 'Communication Strategy'],
  },
  {
    id: 'adhyaay-mentor',
    role: 'Adhyaay Mentor',
    organization: 'Mentorship Board',
    institution: 'IIIT Bhagalpur',
    period: 'Mentorship',
    accent: '#8B5CF6',
    summary:
      'Mentored incoming students through the Adhyaay Mentorship Board, guiding peers across academics, technical exploration, and campus transition.',
    highlights: ['Peer Guidance', 'Academic Support', 'Community Building'],
  },
];
