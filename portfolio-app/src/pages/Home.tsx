import { me, rightNow, selected, socials, toolkit } from '../content/site';
import { companies } from '../content/experience';
import { builds, workbench } from '../content/builds';
import { entries, canRead } from '../content/ledger';
import { Link, paths } from '../lib/router';
import { Clock } from '../components/Clock';
import { CompanyEntry } from '../components/CompanyEntry';
import { Invite } from '../components/Invite';

export function Home() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1 className="hero__name">{me.name}</h1>
        <p className="hero__line">
          {me.tagline.before}
          <em>{me.tagline.highlight}</em>
          {me.tagline.after}
        </p>
        <Clock />
        <div className="links">
          {socials.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener">
              {s.label} ↗
            </a>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="label">Right now</div>
        <div className="rows">
          {rightNow.map(r => (
            <div className="row" key={r.label}>
              <span className="row__k">{r.label}</span>
              <span className="row__v">{r.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="label">Where I’ve worked</div>
        <div>
          {companies.map((c, i) => (
            <CompanyEntry company={c} key={c.id} defaultOpen={i === 0} />
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="label">Selected work</div>
        <div className="items">
          {selected.map(s => (
            <div className="item" key={s.title}>
              <div className="item__title">{s.title}</div>
              <p className="item__note">{s.note}</p>
              <div className="item__meta">
                {s.tags.map(t => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="label">After hours</div>
        <div className="items">
          {builds.map(b => (
            <Link className="item" to={paths.builds + '#' + b.id} key={b.id}>
              <div className="item__top">
                <span className="item__title">{b.name}</span>
                <span className="entry__leader" />
                <span className="stamp stamp--settled">SETTLED {b.year}</span>
              </div>
              <p className="item__note">{b.tagline}</p>
            </Link>
          ))}
          <Link className="item" to={paths.builds}>
            <div className="item__top">
              <span className="item__title">{workbench.title}</span>
              <span className="entry__leader" />
              <span className="stamp stamp--pending">PENDING</span>
            </div>
            <p className="item__note">{workbench.body.split(' — ')[0]}.</p>
          </Link>
        </div>
        <Link className="more" to={paths.builds}>
          What I build when nobody’s asking <span>→</span>
        </Link>
      </section>

      <section className="sec">
        <div className="label">From The Ledger</div>
        <div className="items">
          {entries.slice(0, 2).map(e => {
            const inner = (
              <>
                <div className="item__top">
                  <span className="item__title">{e.title}</span>
                  <span className="entry__leader" />
                  {e.published ? <span className="entry__amt">{e.date}</span> : <span className="stamp stamp--draft">DRAFT</span>}
                </div>
                <p className="item__note">{e.dek}</p>
              </>
            );
            return canRead(e) ? (
              <Link className="item" to={paths.entry(e.slug)} key={e.slug}>
                {inner}
              </Link>
            ) : (
              <div className="item" key={e.slug}>
                {inner}
              </div>
            );
          })}
        </div>
        <Link className="more" to={paths.ledger}>
          Open The Ledger <span>→</span>
        </Link>
      </section>

      <section className="sec">
        <div className="label">Toolkit</div>
        <dl className="kit">
          {toolkit.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="muted" style={{ marginTop: 16, fontSize: 14 }}>
          {me.groundwork}
        </p>
      </section>

      <Invite />
    </div>
  );
}
