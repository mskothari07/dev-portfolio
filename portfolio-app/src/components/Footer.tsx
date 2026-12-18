import { socials } from '../content/site';

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <span>© {new Date().getFullYear()} Meet Kothari · Pune</span>
        <span style={{ display: 'flex', gap: 16 }}>
          {socials.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener">
              {s.label}
            </a>
          ))}
          <span>All entries reconciled ✓</span>
        </span>
      </div>
    </footer>
  );
}
