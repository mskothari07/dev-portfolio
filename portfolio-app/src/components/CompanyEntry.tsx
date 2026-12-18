import { useState } from 'react';
import type { Company } from '../types';
import { durationLabel, spanLabel } from '../lib/dates';

const SHOW = 3;

function RoleBlock({ role }: { role: Company['roles'][number] }) {
  const [all, setAll] = useState(false);
  const extra = role.bullets.length - SHOW;
  const shown = all ? role.bullets : role.bullets.slice(0, SHOW);
  return (
    <div>
      <div className="role__head">
        <span className="role__title">{role.title}</span>
        <span className="role__span">
          {spanLabel(role.start, role.end)} · {durationLabel(role.start, role.end)}
        </span>
      </div>
      <ul className="ticks">
        {shown.map(b => (
          <li key={b.lead}>
            <strong>{b.lead}</strong> {b.text}
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button type="button" className="toggle" onClick={() => setAll(a => !a)}>
          {all ? 'Show less' : '+ ' + extra + ' more'}
        </button>
      )}
    </div>
  );
}

/** One company as a ledger line; click to open what the work looked like. */
export function CompanyEntry({ company, defaultOpen = false }: { company: Company; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const headline = company.roles[0].title + (company.roles.length > 1 ? ' · ' + company.roles.length + ' roles' : '');
  return (
    <div className="co">
      <button type="button" className="co__head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="co__mark">{company.mark}</span>
        <span className="co__who">
          <span className="co__name">{company.name}</span>
          <span className="co__role">{headline}</span>
        </span>
        <span className="co__when">
          {spanLabel(company.start, company.end)}
          <br />
          <b>{durationLabel(company.start, company.end)}</b>
        </span>
        <svg className={open ? 'co__chev co__chev--open' : 'co__chev'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
      {open && (
        <div className="co__body">
          {company.roles.map(r => (
            <RoleBlock role={r} key={r.title} />
          ))}
        </div>
      )}
    </div>
  );
}
