import { useEffect, useRef, useState } from 'react';
import { me } from '../content/site';

/** "Work with me" — a pre-filled email, or copy the address in one tap. */
export function Invite() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    const done = () => {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    };
    navigator.clipboard?.writeText(me.email).then(done, done) ?? done();
  };

  return (
    <section className="invite">
      <h2 className="invite__title">Work with me</h2>
      <p className="invite__say">Hiring, or building something that matters? Any domain, any stack — tell me what you have in mind. I reply within a day.</p>
      <div className="invite__do">
        <a className="btn btn--solid" href={me.mailto}>
          Email me →
        </a>
        <button type="button" className="btn btn--ghost" onClick={copy} aria-live="polite">
          {copied ? 'Copied ✓' : 'Copy email'}
        </button>
      </div>
    </section>
  );
}
