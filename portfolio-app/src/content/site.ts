import type { LinkOut, NowRow, Selected } from '../types';

/** Everything about me that isn't a job or a project. Edit copy here, not in components. */
export const me = {
  name: 'Meet Kothari',
  /** The hero line is split so the middle phrase can be highlighted. */
  tagline: { before: 'I build software that ', highlight: 'makes a difference', after: ' — and make sure it holds up when it counts.' },
  email: 'reachmskothari@gmail.com',
  /** Opens a pre-filled draft. */
  mailto:
    'mailto:reachmskothari@gmail.com?subject=Let%27s%20build%20something&body=Hi%20Meet%2C%0A%0AI%20found%20you%20through%20your%20site.%0A%0AWhat%20I%20have%20in%20mind%3A%20%0A',
  /** For "send me the first Ledger entry". */
  ledgerMailto:
    'mailto:reachmskothari@gmail.com?subject=The%20Ledger%20%E2%80%94%20send%20me%20the%20first%20one&body=Hi%20Meet%2C%20send%20me%20the%20first%20entry%20of%20The%20Ledger%20when%20it%27s%20out.',
  github: 'https://github.com/mskothari07',
  linkedin: 'https://www.linkedin.com/in/kothari-meet/',
  groundwork: 'B.Tech, MIT Academy of Engineering, Pune (2018–22) · AWS Certified Cloud Practitioner',
};

export const socials: LinkOut[] = [
  { label: 'GitHub', href: me.github },
  { label: 'LinkedIn', href: me.linkedin },
];

export const rightNow: NowRow[] = [
  { label: 'Building', value: 'An iOS app that holds my everything — expenses, fitness, the lot. Built for an audience of one.' },
  { label: 'Exploring', value: 'AI that makes a real difference day to day — tools I’d actually use, not demos.' },
  { label: 'Ask me about', value: 'Turning a messy manual process into one that runs itself — for a bank, an ops team, or my own life.' },
];

export const selected: Selected[] = [
  {
    title: 'Dynamic payout routing',
    note: 'Every payout picks its own bank — weighing fees, speed, country and earnings — instead of a fixed list.',
    tags: ['Verto', 'Routing', '2024–now'],
  },
  {
    title: 'Straight-through payments',
    note: 'Cross-border payments from instruction to settlement with nobody touching them, at $1B+ a month.',
    tags: ['Verto', 'STP', 'Kafka'],
  },
  {
    title: 'One API, 50+ providers',
    note: 'Stripe, Adyen, Plaid and more behind a single integration for Optty — built with a team of six I led.',
    tags: ['Blazeclan', 'Team lead', '2023–24'],
  },
];

export const toolkit: [string, string][] = [
  ['Languages', 'TypeScript, JavaScript, SQL'],
  ['Backend', 'NestJS, Node.js, Express, TypeORM'],
  ['Data', 'PostgreSQL, MySQL, MongoDB, Redis, Kafka'],
  ['Frontend', 'React, Angular, Next.js'],
  ['Cloud', 'AWS, GCP, Docker, CI/CD'],
  ['Testing', 'Jest, Playwright'],
];
