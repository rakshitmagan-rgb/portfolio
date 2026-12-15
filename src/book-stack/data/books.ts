export type BookId = 'contact' | 'skills' | 'experience' | 'projects' | 'about';
export interface BookConfig {
  id: BookId; label: string; blurb: string[]; color: string; ink: string;
  w: number; h: number; d: number; x: number; ry: number;
}
/** Bottom book first. Order also picks the emblem and ribbon. */

export const BOOKS: BookConfig[] = [
  {
    id: 'contact',
    label: 'Contact',
    blurb: ['Don\'t be a stranger.', 'I\'ve got time for interesting conversations.'],
    color: '#5a3a46', ink: '#f1e6d8',
    w: 4.1, h: .62, d: 2.8, x: .05, ry: .04
  },
  {
    id: 'skills',
    label: 'Skills',
    blurb: ['A work in progress.', 'Some things figured out. Others? Give me a minute.'],
    color: '#1f6f78', ink: '#eef4ee',
    w: 3.7, h: .48, d: 2.6, x: -.18, ry: -.09
  },
  {
    id: 'experience',
    label: 'Experience',
    blurb: ['Plot twist: real clients.', 'Deadlines, feedback and character development.'],
    color: '#c8962e', ink: '#1e1a10',
    w: 3.9, h: .7, d: 2.7, x: .14, ry: .07
  },
  {
    id: 'projects',
    label: 'Projects',
    blurb: ['It started with "what if..."', 'And somehow became a whole project.'],
    color: '#e8e0cc', ink: '#27332f',
    w: 3.5, h: .56, d: 2.5, x: -.08, ry: -.04
  },
  {
    id: 'about',
    label: 'About',
    blurb: ['Curiosity killed the schedule.', 'But hey, look what I found.'],
    color: '#7d9471', ink: '#111c14',
    w: 3.2, h: .42, d: 2.35, x: .12, ry: .12
  },
];

