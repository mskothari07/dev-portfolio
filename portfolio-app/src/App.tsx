import { useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { usePath, paths } from './lib/router';
import { entries, canRead } from './content/ledger';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Builds } from './pages/Builds';
import { Ledger } from './pages/Ledger';
import { Post } from './pages/Post';
import { NotFound } from './pages/NotFound';

const TITLE = 'Meet Kothari';

function route(path: string) {
  if (path === paths.home) return { page: <Home />, title: TITLE + ' — Full-stack engineer' };
  if (path === paths.builds) return { page: <Builds />, title: 'After hours — ' + TITLE };
  if (path === paths.ledger) return { page: <Ledger />, title: 'The Ledger — ' + TITLE };
  if (path.startsWith(paths.ledger + '/')) {
    const entry = entries.find(e => paths.entry(e.slug) === path);
    if (entry && canRead(entry)) return { page: <Post entry={entry} />, title: entry.title + ' — The Ledger' };
  }
  return { page: <NotFound />, title: 'Not found — ' + TITLE };
}

/** Home, After hours, The Ledger and its posts. */
export default function App() {
  const [theme, toggleTheme] = useTheme();
  const path = usePath();
  const { page, title } = route(path);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div className="mk">
      <Nav path={path} theme={theme} onThemeToggle={toggleTheme} />
      <main className="main">{page}</main>
      <Footer />
    </div>
  );
}
