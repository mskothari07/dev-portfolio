/** Shapes shared across the site. Content files are typed against these. */

export interface LinkOut {
  label: string;
  href: string;
}

/** One "Right now" row on the home page. */
export interface NowRow {
  label: string;
  value: string;
}

/** A piece of work on the home page's "Selected work" list. */
export interface Selected {
  title: string;
  note: string;
  tags: string[];
}

export interface Bullet {
  /** Bold outcome, read first. */
  lead: string;
  text: string;
}

export interface CompanyRole {
  title: string;
  /** 'YYYY-MM'. */
  start: string;
  /** 'YYYY-MM', or null while current. */
  end: string | null;
  bullets: Bullet[];
}

export interface Company {
  id: string;
  /** One-letter monogram in place of a logo. */
  mark: string;
  name: string;
  start: string;
  end: string | null;
  /** Newest role first. */
  roles: CompanyRole[];
}

/** A side project on the After hours page. */
export interface Build {
  id: string;
  name: string;
  year: string;
  kind: string;
  /** One short line, shown under the name. */
  tagline: string;
  body: string;
  stack: string;
  links: LinkOut[];
  /** Which little live demo to show. */
  demo: 'chat' | 'terminal' | null;
}

export type Topic = 'Payments' | 'Building' | 'AI';

/** A block of a post's body. */
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h2'; id: string; text: string }
  | { kind: 'code'; code: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'aside'; text: string }
  | { kind: 'flow'; steps: [string, string][] };

/** An entry in The Ledger. Entries without a body are listed as "coming soon". */
export interface Entry {
  slug: string;
  title: string;
  dek: string;
  topic: Topic;
  /** Display date once published, e.g. '12 Jan 2027'. */
  date?: string;
  /** false keeps it out of the live site (it still shows while you run `npm run dev`). */
  published: boolean;
  body?: Block[];
}
