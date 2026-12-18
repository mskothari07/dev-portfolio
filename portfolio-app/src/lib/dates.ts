const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** 'YYYY-MM' (or null for "now") → [year, month]. */
function ym(value: string | null): [number, number] {
  if (!value) {
    const now = new Date();
    return [now.getFullYear(), now.getMonth() + 1];
  }
  const [y, m] = value.split('-').map(Number);
  return [y, m];
}

function monthLabel(value: string | null): string {
  const [y, m] = ym(value);
  return MONTHS[m - 1] + ' ' + y;
}

/** 'Aug 2024 — Present'. */
export function spanLabel(start: string, end: string | null): string {
  return monthLabel(start) + ' — ' + (end ? monthLabel(end) : 'Present');
}

/** '2 yrs 5 mos', counted inclusively up to today, so the page never goes stale. */
export function durationLabel(start: string, end: string | null): string {
  const [sy, sm] = ym(start);
  const [ey, em] = ym(end);
  const months = ey * 12 + em - (sy * 12 + sm) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(years + (years === 1 ? ' yr' : ' yrs'));
  if (rest) parts.push(rest + (rest === 1 ? ' mo' : ' mos'));
  return parts.join(' ');
}
