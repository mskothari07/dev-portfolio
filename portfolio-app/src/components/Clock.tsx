import { useEffect, useState } from 'react';

/** "4:12 PM in Pune — probably shipping something". Updates every 30 seconds. */
function reading(): string {
  const now = new Date();
  let time = '';
  let hour = 12;
  try {
    time = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true })
      .format(now)
      .toUpperCase();
    hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false }).format(now));
  } catch {
    /* very old browser: skip the time, keep the joke */
  }
  const doing =
    hour < 7 ? 'probably asleep'
    : hour < 10 ? 'probably on coffee one'
    : hour < 19 ? 'probably shipping something'
    : hour < 23 ? 'probably on a side project'
    : 'probably asleep';
  return (time ? time + ' in Pune — ' : 'In Pune — ') + doing;
}

export function Clock() {
  const [text, setText] = useState(reading);
  useEffect(() => {
    const id = setInterval(() => setText(reading()), 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="clock mono">
      <span className="pulse" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
