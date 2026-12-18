import type { Company } from '../types';

/** Where I've worked, newest first. Dates are 'YYYY-MM'; durations are worked out at runtime. */
export const companies: Company[] = [
  {
    id: 'verto',
    mark: 'V',
    name: 'Verto',
    start: '2024-08',
    end: null,
    roles: [
      {
        title: 'Full Stack Engineer',
        start: '2024-08',
        end: null,
        bullets: [
          { lead: 'Straight-through payments at $1B+ a month.', text: 'Cross-border payments move from instruction to settlement with nobody touching them.' },
          { lead: 'Routing that picks the bank.', text: 'Fixed per-currency priority lists gave way to routing that weighs payment type, country, amount, expected earnings, speed, fees and industry rules for every payout.' },
          { lead: '99.9% of payouts automated.', text: 'Visa, Standard Chartered and Citibank integrated for international payouts.' },
          { lead: 'Reconciliation, from scratch.', text: 'Every high-value transaction can be traced and audited — what compliance needs.' },
          { lead: '~2 hours a day handed back.', text: 'An SFTP integration swaps payment files with banks automatically instead of by hand.' },
          { lead: 'Liquidity without bank portals.', text: 'Transfers between Verto’s own accounts run through bank APIs, not someone typing them into a portal.' },
          { lead: 'A Visa card product.', text: 'Physical card delivery, and reversals of payments and holds on card transactions.' },
          { lead: 'A steadier platform.', text: 'Led stabilization work on Kafka event pipelines, monitoring and engineering workflows. Jest and Playwright tests ship with every feature.' },
        ],
      },
    ],
  },
  {
    id: 'blazeclan',
    mark: 'B',
    name: 'Blazeclan Technologies',
    start: '2022-06',
    end: '2024-08',
    roles: [
      {
        title: 'Cloud Application Developer',
        start: '2023-01',
        end: '2024-08',
        bullets: [
          { lead: '50+ payment providers, one API.', text: 'Stripe, Square, Adyen, Fiserv and Plaid behind Optty’s universal payment platform.' },
          { lead: 'Led a team of six', text: 'through those integrations, contributing to 30% business growth.' },
          { lead: '+40% admin portal engagement', text: 'from a wallet management system built for the portal.' },
          { lead: 'Order creation 50% faster.', text: 'Redis caching cut the database calls on the order path.' },
        ],
      },
      {
        title: 'Cloud Fellow — Intern',
        start: '2022-06',
        end: '2022-12',
        bullets: [
          { lead: 'Onboarding for 200+ employees.', text: 'A MERN portal that took 60% of the paperwork out of joining.' },
          { lead: 'Releases 40% faster.', text: 'A CI/CD pipeline that automated build and deploy.' },
        ],
      },
    ],
  },
];
