import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ARCHIVE_CATEGORIES, ARCHIVE_PROJECTS, STUDIO_PLATFORMS } from '../data/studioData';
import type { ArchiveCategory } from '../types';
import { Reveal } from './MotionPrimitives';

/**
 * Deduplicated, HTTP-audited directory of live Studio Aisehi sites rendered as a clean
 * ledger table (visually distinct from the editorial case-study showcase above).
 */
export function CompleteArchive() {
  const [category, setCategory] = useState<ArchiveCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_PROJECTS.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.displayUrl.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <section
      id="archive"
      className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#EEF2FE] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
              02 / Complete Portfolio Directory
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#0B1A5B] sm:text-5xl">
              {ARCHIVE_PROJECTS.length} live domains,{' '}
              <span
                className="font-normal italic tracking-[-0.015em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                deduplicated.
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F5296]">
              One primary canonical link per project — duplicate preview deployments, dead
              hosts, and auth-gated drafts have been trimmed out of the public ledger.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0A26C7]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name, domain, or stack..."
              aria-label="Filter complete portfolio directory"
              className="w-full rounded-lg border border-[#C5D4F8] bg-[#FEFEFE] py-2.5 pl-10 pr-9 text-[14px] text-[#0B1A5B] placeholder:text-[#5B6FA8] focus:border-[#0A26C7] focus:outline-none focus:ring-2 focus:ring-[#0A26C7]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded bg-[#E9F0FF] text-[#0A26C7]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Connected studio hubs — compact horizontal strip */}
        <div className="mt-8 grid divide-y divide-[#D3DFFA] overflow-hidden rounded-xl border border-[#C5D4F8] bg-[#FEFEFE] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STUDIO_PLATFORMS.map((hub) => (
            <a
              key={hub.url}
              href={hub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between p-4.5 transition-colors hover:bg-[#F7F9FF]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] font-semibold text-[#0A26C7]">
                  <span>{hub.role}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-1.5 font-display text-[17px] font-bold text-[#0B1A5B]">
                  {hub.displayUrl}
                </div>
                <p className="mt-1 text-[12.5px] leading-snug text-[#3F5296]">
                  {hub.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar mt-7 flex items-center gap-1.5 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Directory categories"
        >
          {ARCHIVE_CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === 'All'
                ? ARCHIVE_PROJECTS.length
                : ARCHIVE_PROJECTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[11.5px] font-medium transition-colors ${
                  active
                    ? 'bg-[#0A26C7] text-[#FEFEFE]'
                    : 'border border-[#C5D4F8] bg-[#FEFEFE] text-[#1D3078] hover:border-[#0A26C7] hover:text-[#0A26C7]'
                }`}
              >
                {cat} <span className="opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Editorial Directory Table */}
        <div className="mt-4 overflow-hidden rounded-xl border border-[#C5D4F8] bg-[#FEFEFE]">
          <div className="hidden grid-cols-12 border-b border-[#D3DFFA] bg-[#F4F7FF] px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#3F5296] md:grid">
            <span className="col-span-3">Project</span>
            <span className="col-span-4">Summary</span>
            <span className="col-span-2">Category</span>
            <span className="col-span-3 text-right">Domain</span>
          </div>

          {filtered.length === 0 ? (
            <div className="px-5 py-10 text-center text-[14px] text-[#3F5296]">
              No matching live domains for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="divide-y divide-[#E6EDFC]">
              {filtered.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-1.5 px-4 py-3.5 transition-colors hover:bg-[#F7F9FF] md:grid-cols-12 md:items-center md:gap-3"
                >
                  <div className="md:col-span-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-[15.5px] font-bold text-[#0B1A5B] group-hover:text-[#0A26C7]">
                        {item.title}
                      </span>
                      {item.note && (
                        <span className="font-mono text-[10px] text-[#3F5296] underline decoration-dotted">
                          {item.note}
                        </span>
                      )}
                    </div>
                    {item.badge && (
                      <div className="font-mono text-[10px] font-semibold text-[#0A26C7]">
                        {item.badge}
                      </div>
                    )}
                  </div>

                  <p className="text-[13px] leading-snug text-[#3F5296] md:col-span-4">
                    {item.description}
                  </p>

                  <div className="font-mono text-[10.5px] text-[#3F5296] md:col-span-2">
                    {item.category}
                  </div>

                  <div className="flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[#0A26C7] md:col-span-3 md:justify-end">
                    <span className="truncate">{item.displayUrl}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Transparent developer audit footnote */}
        <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#3F5296]">
          Audit note: duplicate previews (`classmate-cafe-portal`, `classmate-cafe-nagpur`,
          `lokesh.digitalazadischool`, `digital-azadi-support.vercel.app`), unreachable host
          (`task.icanserveu.com`), and pending/auth-gated builds (`udaaous.vercel.app`,
          `daily-taskudpates.lovable.app`) are held back from this active table.
        </p>
      </div>
    </section>
  );
}
