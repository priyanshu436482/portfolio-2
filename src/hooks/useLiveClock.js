import { useEffect, useState } from 'react';

/** Re-renders when the calendar month changes so “Present” tenures stay current. */
export default function useLiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const sync = () => setNow(new Date());

    const msUntilNextMinute = 60_000 - (Date.now() % 60_000) + 50;
    let intervalId;
    const timeoutId = setTimeout(() => {
      sync();
      intervalId = setInterval(sync, 60_000);
    }, msUntilNextMinute);

    const onVisible = () => {
      if (document.visibilityState === 'visible') sync();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return now;
}
