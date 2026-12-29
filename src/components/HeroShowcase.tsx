import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../types';

interface HeroShowcaseProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Clean flagship browser frame showing true-color WebP screenshots with 1:1 matched
 * titles, domains, and alt text — zero washed-out overlays or overlapping badges.
 */
export function HeroShowcase({ projects, onSelectProject }: HeroShowcaseProps) {
  const deck = projects.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = deck[activeIndex] ?? deck[0];

  if (!active) return null;

  return (
    <div className="mx-auto w-full max-w-[600px] lg:max-w-none">
      <div className="overflow-hidden rounded-2xl border border-[#C5D4F8] bg-[#FEFEFE] shadow-[0_24px_56px_-28px_rgba(10,38,199,0.28)]">
        {/* Clean browser chrome */}
        <div className="flex items-center justify-between border-b border-[#DCE5FA] bg-[#F4F7FF] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0A26C7]/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0A26C7]/35" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0A26C7]/18" />
          </div>
          <span className="mx-3 truncate rounded border border-[#D3DFFA] bg-[#FEFEFE] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#0A26C7]">
            {active.displayUrl}
          </span>
          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold text-[#3F5296] transition-colors hover:text-[#0A26C7]"
            aria-label={`Open ${active.title} live website`}
          >
            Live
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Full-color sharp screenshot — LCP optimized */}
        <button
          type="button"
          onClick={() => onSelectProject(active)}
          className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#EEF2FE] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A26C7]"
          aria-label={`Inspect ${active.title} case study`}
        >
          <img
            key={active.id}
            src={active.image}
            alt={active.imageAlt}
            width={1024}
            height={640}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>

        {/* Caption + manual tab switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5FA] bg-[#FEFEFE] px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-display text-[15px] font-bold text-[#0B1A5B]">
                {active.title}
              </span>
              {active.badge && (
                <span className="hidden font-mono text-[10.5px] font-medium text-[#0A26C7] sm:inline">
                  · {active.badge}
                </span>
              )}
            </div>
            <p className="truncate text-[12px] text-[#3F5296]">{active.client}</p>
          </div>

          <div className="flex items-center gap-1" role="tablist" aria-label="Flagship previews">
            {deck.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    selected
                      ? 'bg-[#0A26C7] text-[#FEFEFE]'
                      : 'border border-[#D3DFFA] bg-[#F7F9FF] text-[#3F5296] hover:border-[#0A26C7] hover:text-[#0A26C7]'
                  }`}
                >
                  0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[#3F5296]">
        <span>Flagship builds · .com, .in &amp; verified Google profiles</span>
        <button
          type="button"
          onClick={() => onSelectProject(active)}
          className="cursor-pointer font-semibold text-[#0A26C7] underline decoration-[#0A26C7]/35 underline-offset-4 hover:decoration-[#0A26C7]"
        >
          Read notes ↗
        </button>
      </p>
    </div>
  );
}
