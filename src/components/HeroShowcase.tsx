import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import type { ProjectItem } from '../types';

interface HeroShowcaseProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Pure logo-palette (#0A26C7 + #FEFEFE) hero preview stage with crisp wireframe dots,
 * cobalt duotone -> live color hover bloom, and zero overlapping chrome.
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
      {/* Offset crisp wireframe architectural frame behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-3 bottom-3 left-3 rounded-[28px] border border-[#FEFEFE]/30 sm:-right-4 sm:-top-4 sm:bottom-4 sm:left-4"
      />

      {/* Main White Stage Card sitting inside the Cobalt Hero */}
      <div className="relative overflow-hidden rounded-[26px] border-2 border-[#FEFEFE] bg-[#FEFEFE] text-[#061882] shadow-[0_34px_80px_-24px_rgba(3,12,71,0.58)]">
        {/* Strict Cobalt/White Wireframe Browser Bar */}
        <div className="flex items-center justify-between border-b border-[#CBD3F6] bg-[#F4F6FE] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0A26C7]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#0A26C7]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#0A26C7]/50" />
          </div>
          <div className="mx-3 flex max-w-[230px] flex-1 items-center justify-center truncate rounded-md border border-[#CBD3F6] bg-[#FEFEFE] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#0A26C7]">
            {active.displayUrl}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A26C7] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#FEFEFE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FEFEFE]" />
            Live
          </span>
        </div>

        {/* Full Crisp Live Preview Viewport */}
        <button
          type="button"
          onClick={() => onSelectProject(active)}
          data-cursor="OPEN"
          className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#EEF1FD] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A26C7]"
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

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030C47]/65 via-[#030C47]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1 rounded-full bg-[#0A26C7] px-3 py-1.5 font-mono text-[10.5px] font-semibold text-[#FEFEFE] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>

        {/* Clean Footer Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#CBD3F6] bg-[#FEFEFE] px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-display text-[15px] font-bold text-[#061882]">
                {active.title}
              </span>
              {active.badge && (
                <span className="hidden items-center gap-1 rounded-full bg-[#EEF1FD] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0A26C7] sm:inline-flex">
                  <Star className="h-2.5 w-2.5 fill-[#0A26C7] text-[#0A26C7]" />
                  {active.badge.replace('★', '')}
                </span>
              )}
            </div>
            <p className="truncate text-[12px] text-[#2D40A6]">{active.tag}</p>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured sites">
            {deck.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all ${
                    isSelected
                      ? 'bg-[#0A26C7] text-[#FEFEFE]'
                      : 'border border-[#CBD3F6] bg-[#F4F6FE] text-[#0A26C7] hover:border-[#0A26C7]'
                  }`}
                >
                  0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Zero-overlap micro caption below stage */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#FEFEFE]/85">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FEFEFE]" />
          38+ Websites Shipped · Cafes · E-Com · AI
        </span>
        <span className="text-[#FEFEFE]/70">Click frame to inspect ↗</span>
      </div>
    </div>
  );
}
