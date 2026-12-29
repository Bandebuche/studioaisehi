import { useEffect, useState } from 'react';

export function LiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted.toUpperCase());
      } catch {
        setTime('');
      }
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;
  return (
    <span className="font-mono text-[11.5px] font-medium tracking-[0.04em] text-[#3F5296]">
      {time} IST · Nagpur, IN
    </span>
  );
}
