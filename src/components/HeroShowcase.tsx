import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../types';

interface HeroShowcaseProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Hairline-framed editorial preview stage: softly desaturated at rest,
 * revealing full live color on hover/focus with zero heavy drop shadows.
 */
export function HeroShowcase({ projects, onSelectProject }: HeroShowcaseProps) {
  const deck = projects.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = deck[activeIndex] ?? deck[0];

  if (!active) return null;

  return (
    <div className="mx-auto w-full max-w-[600px] lg:max-w-none">
      <div className="overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#ECE8DF]">
        {/* Hairline browser bar */}
        <div className="flex items-center justify-between border-b border-[#DCD6CA] bg-[#ECE8DF] px-3.5 py-2">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#5C5B56]">
            <span className="h-2 w-2 rounded-full bg-[#166534]" aria-hidden="true" />
            <span className="truncate text-[#141413]">{active.displayUrl}</span>
          </div>
          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-medium text-[#5C5B56] transition-colors hover:text-[#1E40AF]"
            aria-label={`Open ${active.title} live website`}
          >
            Live
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Subtly desaturated screenshot -> full color on hover/focus */}
        <button
          type="button"
          onClick={() => onSelectProject(active)}
          className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#ECE8DF] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF]"
          aria-label={`Inspect ${active.title} case study`}
        >
          <img
            key={active.id}
            src={active.image}
            alt={active.imageAlt}
            width={1024}
            height={640}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            className="preview-editorial-img h-full w-full object-cover object-top"
          />
        </button>

        {/* Caption & hairline index selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD6CA] bg-[#F6F4EF] px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-kinetic-bold truncate text-[16px] text-[#141413]">
                {active.title}
              </span>
              {active.badge && (
                <span className="hidden font-mono text-[10.5px] text-[#5C5B56] sm:inline">
                  {active.badge}
                </span>
              )}
            </div>
            <p className="truncate font-mono text-[11px] text-[#5C5B56]">{active.client}</p>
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
                  className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] ${
                    selected
                      ? 'border-[#1E40AF] bg-[#1E40AF] text-[#F6F4EF]'
                      : 'border-[#DCD6CA] bg-[#F6F4EF] text-[#5C5B56] hover:border-[#141413] hover:text-[#141413]'
                  }`}
                >
                  0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[#5C5B56]">
        <span>Hover preview for full color · Flagship builds</span>
        <button
          type="button"
          onClick={() => onSelectProject(active)}
          className="cursor-pointer font-medium text-[#141413] underline decoration-[#DCD6CA] underline-offset-4 transition-colors hover:text-[#1E40AF] hover:decoration-[#1E40AF]"
        >
          Read notes ↗
        </button>
      </p>
    </div>
  );
}
