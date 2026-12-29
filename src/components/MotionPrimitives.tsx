import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Scroll-triggered section/block entrance animation (60fps GPU transform + opacity).
 * Respects reduced motion via global <MotionConfig reducedMotion="user">.
 */
export function Reveal({ children, className = '', delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface IconChipProps {
  children: ReactNode;
  variant?: 'cobalt' | 'soft' | 'white';
  className?: string;
}

/**
 * Interactive icon badge with crisp spring wiggle & lift on parent .group hover.
 */
export function IconChip({ children, variant = 'cobalt', className = '' }: IconChipProps) {
  const palette =
    variant === 'white'
      ? 'bg-[#FEFEFE] text-[#0A26C7] shadow-[0_8px_20px_-8px_rgba(10,38,199,0.28)]'
      : variant === 'soft'
        ? 'bg-[#E9F0FF] text-[#0A26C7] border border-[#D3DFFA]'
        : 'bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] text-[#FEFEFE] shadow-[0_12px_26px_-12px_rgba(10,38,199,0.55)]';

  return (
    <motion.span
      whileHover={{ scale: 1.08, rotate: -4 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 ${palette} ${className}`}
    >
      {children}
    </motion.span>
  );
}
