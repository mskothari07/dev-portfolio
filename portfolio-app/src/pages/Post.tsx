import type { Block, Entry } from '../types';
import { ledger, readMinutes, wordCount } from '../content/ledger';
import { Link, paths } from '../lib/router';

function Render({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return <p>{block.text}</p>;
    case 'h2':
      return <h2 id={block.id}>{block.text}</h2>;
    case 'code':
      return (
        <pre>
          <code>{block.code}</code>
        </pre>
      );
    case 'list':
      return (
        <ul>
          {block.items.map(i => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case 'aside':
      return <p className="aside">{block.text}</p>;
    case 'flow':
      return (
        <div className="flow">
          {block.steps.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <b>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
      );
  }
}

export function Post({ entry }: { entry: Entry }) {
  const body = entry.body ?? [];
  const toc = body.filter((b): b is Extract<Block, { kind: 'h2' }> => b.kind === 'h2');
  return (
    <article className="wrap">
      <div className="crumbs">
        <Link to={paths.home}>Meet Kothari</Link> / <Link to={paths.ledger}>{ledger.name}</Link> / {entry.topic}
      </div>
      <h1 className="page-title" style={{ fontSize: 'clamp(36px, 7.4vw, 52px)' }}>
        {entry.title}
      </h1>
      <p className="page-dek">{entry.dek}</p>
      {!entry.published && <p className="draft-note">Draft — only visible while running locally. Set published: true in content/ledger.ts to put it live.</p>}
      <div className="post-meta">
        <span>Meet Kothari</span>
        {entry.date && <span>· {entry.date}</span>}
        <span>· {wordCount(entry)} words</span>
        <span>· {readMinutes(entry)} min read</span>
        <span className="chip">{entry.topic}</span>
      </div>
      {toc.length > 1 && (
        <nav className="toc" aria-label="On this page">
          <div className="toc__label">ON THIS PAGE</div>
          <ol>
            {toc.map(h => (
              <li key={h.id}>
                <a href={'#' + h.id}>{h.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="prose">
        {body.map((b, i) => (
          <Render block={b} key={i} />
        ))}
      </div>
      <div className="post-end">
        <Link to={paths.ledger}>← Back to {ledger.name}</Link>
      </div>
    </article>
  );
}
