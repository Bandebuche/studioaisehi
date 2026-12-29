import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Code2, Star } from 'lucide-react';
import type { ProjectItem } from '../types';

interface HeroShowcaseProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Light blue & white hero preview stage with smooth crossfade, wireframe browser chrome,
 * and zero overlapping badges across every device breakpoint.
 */
export function HeroShowcase({ projects, onSelectProject }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const deck = projects.slice(0, 3);

  useEffect(() => {
    if (paused || deck.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % deck.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [paused, deck.length]);

  const active = deck[activeIndex] ?? deck[0];
  if (!active) return null;

  return (
    <div
      className="relative mx-auto w-full max-w-[600px] lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Cool sky-blue ambient halo behind stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[32px] bg-gradient-to-br from-[#0A26C7]/12 via-[#2F5BFF]/10 to-transparent blur-md sm:-inset-5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 -top-2.5 bottom-2.5 left-2.5 rounded-[28px] border border-[#0A26C7]/20 sm:-right-3.5 sm:-top-3.5 sm:bottom-3.5 sm:left-3.5"
      />

      {/* Crisp Pure White Stage Card */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#C5D4F8] bg-[#FEFEFE] text-[#0B1A5B] shadow-[0_28px_72px_-26px_rgba(10,38,199,0.28)]">
        {/* Light Cool Blue Browser Bar */}
        <div className="flex items-center justify-between border-b border-[#D3DFFA] bg-[#F2F6FF] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0A26C7]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2F5BFF]/65" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#0A26C7]/45 bg-[#FEFEFE]" />
          </div>
          <div className="mx-3 flex max-w-[230px] flex-1 items-center justify-center truncate rounded-md border border-[#D3DFFA] bg-[#FEFEFE] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#0A26C7]">
            {active.displayUrl}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A26C7] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#FEFEFE]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="sa-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#FEFEFE]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FEFEFE]" />
            </span>
            Live
          </span>
        </div>

        {/* Crisp Live Preview Viewport */}
        <button
          type="button"
          onClick={() => onSelectProject(active)}
          data-cursor="OPEN"
          className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#EEF3FF] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A26C7]"
          aria-label={`Open ${active.title} case study`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={active.id}
              src={active.image}
              alt={`${active.title} live website preview`}
              initial={{ opacity: 0.35, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A26C7]/55 via-[#0A26C7]/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1 rounded-full bg-[#FEFEFE] px-3 py-1.5 font-mono text-[10.5px] font-bold text-[#0A26C7] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Open Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>

        {/* Clean Footer Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#D3DFFA] bg-[#FEFEFE] px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-display text-[15px] font-bold text-[#0B1A5B]">
                {active.title}
              </span>
              {active.badge && (
                <span className="hidden items-center gap-1 rounded-full bg-[#E9F0FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0A26C7] sm:inline-flex">
                  <Star className="h-2.5 w-2.5 fill-[#0A26C7] text-[#0A26C7]" />
                  {active.badge.replace('★', '')}
                </span>
              )}
            </div>
            <p className="truncate text-[12px] text-[#3F5296]">{active.tag}</p>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured sites">
            {deck.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  whileTap={{ scale: 0.92 }}
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#0A26C7] text-[#FEFEFE]'
                      : 'border border-[#D3DFFA] bg-[#F4F7FF] text-[#0A26C7] hover:border-[#0A26C7]'
                  }`}
                >
                  0{idx + 1}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Zero-overlap micro row below stage */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#3F5296]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D3DFFA] bg-[#FEFEFE] px-3 py-1.5 font-semibold text-[#0B1A5B] shadow-[0_8px_20px_-14px_rgba(10,38,199,0.28)]">
          <Code2 className="h-3.5 w-3.5 text-[#0A26C7]" />
          Hand-coded by real developers
        </span>
        <span className="text-[#3F5296]">Click preview to inspect ↗</span>
      </div>
    </div>
  );
}
