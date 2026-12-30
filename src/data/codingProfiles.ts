import type { CodingPlatform } from '@/types';

/**
 * Static competitive-programming metrics sourced directly from the latest resume.
 * Live API calls are intentionally omitted so the page stays fast and honest.
 *
 * NOTE: Update `codeforces.profileUrl` with your verified Codeforces handle URL.
 */
export const codingProfiles: CodingPlatform[] = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'divyansh_9917',
    badge: '50-Day Badge',
    problemsSolved: '200+',
    highlightTitle: 'Consistency Milestone',
    highlightValue: '50 Days',
    highlightDetail: 'Earned the 50-day coding challenge badge while solving 200+ DSA problems.',
    accent: '#F59E0B',
    profileUrl: 'https://leetcode.com/u/divyansh_9917/',
    sparkline: [25, 42, 58, 76, 95, 118, 140, 162, 184, 200],
    sparklineLabel: 'Cumulative progress (illustrative curve to 200+)',
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: 'Add handle in data file',
    badge: 'Pupil',
    maxRating: 1324,
    problemsSolved: '100+',
    highlightTitle: 'Round 1120 (Div. 2)',
    highlightValue: 'Rank 2192',
    highlightDetail: 'Finished 2,192 / 24,066 participants with a peak Pupil rating of 1324.',
    accent: '#3B82F6',
    profileUrl: null,
    placeholderNote: 'Profile URL pending verification — edit src/data/codingProfiles.ts',
    sparkline: [820, 940, 1020, 1095, 1160, 1210, 1255, 1280, 1308, 1324],
    sparklineLabel: 'Rating progression (illustrative curve peaking at 1324)',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    handle: 'divyansh_9917',
    badge: '2-Star',
    maxRating: 1589,
    problemsSolved: '150+',
    highlightTitle: 'Starters 210',
    highlightValue: 'Rank 449',
    highlightDetail: 'Top 1.82% globally (449 / 24,608 participants) with a max rating of 1589.',
    accent: '#22D3EE',
    profileUrl: 'https://www.codechef.com/users/divyansh_9917',
    sparkline: [1100, 1190, 1245, 1320, 1380, 1425, 1475, 1518, 1560, 1589],
    sparklineLabel: 'Rating progression (illustrative curve peaking at 1589)',
  },
];
