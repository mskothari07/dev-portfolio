import { useState } from 'react';
import type { Topic } from '../types';
import { entries, ledger, topics, canRead, readMinutes } from '../content/ledger';
import { me } from '../content/site';
import { Link, paths } from '../lib/router';

export function Ledger() {
  const [topic, setTopic] = useState<'All' | Topic>('All');
  const list = entries.filter(e => topic === 'All' || e.topic === topic);
  const published = entries.filter(e => e.published).length;

  return (
    <div className="wrap">
      <div className="crumbs">
        <Link to={paths.home}>Meet Kothari</Link> / {ledger.name}
      </div>
      <h1 className="page-title">{ledger.name}</h1>
      <p className="page-dek">{ledger.dek}</p>

      <div className="filters" role="group" aria-label="Filter by topic">
        {topics.map(t => (
          <button type="button" key={t} className={t === topic ? 'filter filter--on' : 'filter'} aria-pressed={t === topic} onClick={() => setTopic(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="label" style={{ margin: '30px 0 0' }}>
        {list.length} {list.length === 1 ? 'entry' : 'entries'}
        {published === 0 ? ' · first ones in drafts' : ''}
      </div>
      <div>
        {list.map(e => {
          const readable = canRead(e);
          const inner = (
            <>
              <span className="post-row__date">{e.published ? e.date : readable ? 'DRAFT' : 'SOON'}</span>
              <span>
                <span className="post-row__title" style={{ display: 'block' }}>
                  {e.title}
                </span>
                <span className="post-row__dek" style={{ display: 'block' }}>
                  {e.dek}
                </span>
              </span>
              <span className="post-row__side">
                <span className="chip">{e.topic}</span>
                <span className="mono muted" style={{ fontSize: 12 }}>
                  {e.body ? readMinutes(e) + ' min read' : 'coming soon'}
                </span>
              </span>
            </>
          );
          return readable ? (
            <Link className="post-row" to={paths.entry(e.slug)} key={e.slug}>
              {inner}
            </Link>
          ) : (
            <div className="post-row post-row--quiet" key={e.slug}>
              {inner}
            </div>
          );
        })}
      </div>

      <div className="subscribe">
        <span>Want the first one when it’s out?</span>
        <a href={me.ledgerMailto}>Send me a note and I’ll email it to you →</a>
      </div>
    </div>
  );
}
