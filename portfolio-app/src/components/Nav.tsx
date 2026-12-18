import type { Theme } from '../hooks/useTheme';
import { config } from '../lib/config';
import { Link, paths } from '../lib/router';

interface Props {
  path: string;
  theme: Theme;
  onThemeToggle: () => void;
}

const Sun = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
  </svg>
);
const Moon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export function Nav({ path, theme, onThemeToggle }: Props) {
  const on = (base: string) => (path === base || path.startsWith(base + '/') ? 'nav__link nav__link--on' : 'nav__link');
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <header className="nav">
      <div className="wrap nav__in">
        <Link to={paths.home} className="brand" aria-label="Meet Kothari — home">
          <span className="brand__mark">MK</span>
          <span className="brand__name">MEET KOTHARI</span>
        </Link>
        <Link to={paths.builds} className={on(paths.builds)}>
          After hours
        </Link>
        <Link to={paths.ledger} className={on(paths.ledger)}>
          The Ledger
        </Link>
        <a href={config.resumeUrl} target="_blank" rel="noopener" className="nav__link">
          Resume
        </a>
        <button type="button" className="icon-btn" onClick={onThemeToggle} aria-label={label} title={label}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  );
}
