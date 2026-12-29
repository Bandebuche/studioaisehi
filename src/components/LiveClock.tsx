import { useEffect, useState } from 'react';

export function LiveClock() {
  const [time, setTime] = useState<string>(() => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
        .format(new Date())
        .toUpperCase();
    } catch {
      return '';
    }
  });

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          })
            .format(new Date())
            .toUpperCase()
        );
      } catch {
        setTime('');
      }
    };
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.03em] text-[#3F5296]">
      <span className="h-2 w-2 rounded-full bg-[#0A26C7]" aria-hidden="true" />
      <span>Open for client builds</span>
      {time && (
        <>
          <span aria-hidden="true" className="text-[#0A26C7]/35">
            ·
          </span>
          <time className="tabular-nums text-[#0B1A5B]">{time} IST</time>
        </>
      )}
    </span>
  );
}
