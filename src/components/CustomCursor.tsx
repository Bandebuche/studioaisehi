import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function canUseCustomCursor(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Kinetic studio dot follower (desktop fine pointers only).
 * Automatically adapts its label when hovering elements with data-cursor="VIEW|OPEN|..."
 */
export function CustomCursor() {
  const [enabled] = useState<boolean>(canUseCustomCursor);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [inverted, setInverted] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { damping: 32, stiffness: 420, mass: 0.45 });
  const y = useSpring(rawY, { damping: 32, stiffness: 420, mass: 0.45 });

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('has-sa-cursor');

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labeled = target?.closest<HTMLElement>('[data-cursor]');
      setLabel(labeled?.dataset.cursor ?? null);

      const onCobalt = target?.closest<HTMLElement>('[data-surface="cobalt"]');
      setInverted(Boolean(onCobalt));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      document.body.classList.remove('has-sa-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden -translate-x-1/2 -translate-y-1/2 lg:flex"
    >
      <motion.div
        animate={{
          width: label ? 'auto' : 12,
          height: label ? 30 : 12,
          paddingLeft: label ? 12 : 0,
          paddingRight: label ? 12 : 0,
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 420 }}
        className={`flex items-center justify-center rounded-full border font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${
          inverted
            ? 'border-[#0A26C7]/25 bg-[#FEFEFE] text-[#0A26C7]'
            : 'border-[#FEFEFE]/35 bg-[#0A26C7] text-[#FEFEFE]'
        }`}
      >
        {label ?? null}
      </motion.div>
    </motion.div>
  );
}
