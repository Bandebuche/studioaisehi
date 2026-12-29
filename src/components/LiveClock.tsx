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
    <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-[#5C5B56]">
      <span className="h-2 w-2 rounded-full bg-[#166534]" aria-hidden="true" />
      <span className="font-medium text-[#166534]">Open for client builds</span>
      {time && (
        <>
          <span aria-hidden="true" className="text-[#DCD6CA]">
            ·
          </span>
          <time className="tabular-nums text-[#141413]">{time} IST</time>
        </>
      )}
    </span>
  );
}
