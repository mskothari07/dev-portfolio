import { useEffect } from 'react';
import { builds, workbench } from '../content/builds';
import { me } from '../content/site';
import { Link, paths } from '../lib/router';
import { ChatDemo, TerminalDemo } from '../components/Demos';

export function Builds() {
  // Arriving from the home page with #whisper-room etc.: scroll to that build.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <div className="wrap">
      <div className="crumbs">
        <Link to={paths.home}>Meet Kothari</Link> / After hours
      </div>
      <h1 className="page-title">After hours</h1>
      <p className="page-dek">Things I build when nobody’s asking. Few, but real — each one taught me something the day job didn’t.</p>

      <div style={{ marginTop: 22 }}>
        {builds.map(b => (
          <article className="build" id={b.id} key={b.id} style={{ scrollMarginTop: 70 }}>
            <div className="build__meta">
              <span className="stamp stamp--settled">SETTLED</span>
              <span>
                {b.kind} · {b.year}
              </span>
            </div>
            <h2 className="build__name">{b.name}</h2>
            <p className="build__tag">{b.tagline}</p>
            <p className="build__body">{b.body}</p>
            {b.demo === 'chat' && <ChatDemo />}
            {b.demo === 'terminal' && <TerminalDemo />}
            <p className="build__stack">{b.stack}</p>
            <div className="build__go">
              {b.links.map(l => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="workbench">
        <span className="stamp stamp--pending">PENDING</span>
        <h2 className="workbench__title">{workbench.title}</h2>
        <p className="workbench__body">{workbench.body}</p>
      </div>
      <a className="more" href={me.github + '?tab=repositories'} target="_blank" rel="noopener">
        Smaller experiments live on GitHub <span>↗</span>
      </a>
    </div>
  );
}
