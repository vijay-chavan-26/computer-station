import type { Review } from '@/types';

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Shivarch Designs & Associates',
    rating: 5,
    text: 'Bought our complete office computer setup through Govind at Computer Station. The build quality and after-sales support made it an easy decision to go back for more.',
    timeframe: '5 months ago',
    source: 'Google',
  },
  {
    id: 'r2',
    name: 'Krishna Telang',
    role: 'Local Guide',
    rating: 5,
    text: 'Picked up a laptop, a PC and a refurbished machine that runs like new. The team walked me through every option until I found the right fit for my budget.',
    timeframe: '1 year ago',
    source: 'Google',
  },
  {
    id: 'r3',
    name: 'Sudhir Awchare',
    rating: 5,
    text: 'Quick turnaround and honest pricing on every IT product and repair, backed by a solid warranty. Thanks, Govind.',
    timeframe: '4 months ago',
    source: 'Google',
  },
];

export const ratingSummary = {
  average: 4.9,
  total: 15,
  highlight: ['Affordable pricing', 'Helpful staff', 'Genuine warranty'],
};
