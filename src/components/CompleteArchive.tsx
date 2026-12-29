import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ARCHIVE_CATEGORIES, ARCHIVE_PROJECTS, STUDIO_PLATFORMS } from '../data/studioData';
import type { ArchiveCategory } from '../types';
import { Reveal } from './MotionPrimitives';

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
      className="scroll-mt-24 border-b border-[#DCD6CA] bg-[#ECE8DF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#DCD6CA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
              02 / Complete Portfolio Directory
            </span>
            <h2 className="font-kinetic-bold mt-2.5 text-3xl leading-[1.08] tracking-[-0.025em] text-[#141413] sm:text-5xl">
              {ARCHIVE_PROJECTS.length} live domains,{' '}
              <span className="italic font-normal">deduplicated.</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C5B56]">
              One canonical live URL per project — duplicate previews, unreachable hosts, and
              auth-gated drafts are held out of the active directory.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5B56]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name, domain, stack..."
              aria-label="Filter complete portfolio directory"
              className="w-full rounded-md border border-[#DCD6CA] bg-[#F6F4EF] py-2 pl-9 pr-8 text-[14px] text-[#141413] placeholder:text-[#5C5B56]/70 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#5C5B56] hover:text-[#141413]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Studio Network strip */}
        <div className="mt-8 grid divide-y divide-[#DCD6CA] overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#F6F4EF] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STUDIO_PLATFORMS.map((hub) => (
            <a
              key={hub.url}
              href={hub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between p-4.5 transition-colors hover:bg-[#ECE8DF]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#5C5B56]">
                  <span>{hub.role}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E40AF]" />
                </div>
                <div className="font-kinetic-bold mt-1.5 text-[16.5px] text-[#141413]">
                  {hub.displayUrl}
                </div>
                <p className="mt-1 text-[12.5px] leading-snug text-[#5C5B56]">
                  {hub.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Hairline category tabs */}
        <div
          className="no-scrollbar mt-7 flex items-center gap-5 overflow-x-auto border-b border-[#DCD6CA]"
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
                className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 pb-2.5 font-mono text-[11.5px] font-medium transition-colors focus:outline-none focus-visible:text-[#1E40AF] ${
                  active
                    ? 'border-[#1E40AF] text-[#141413]'
                    : 'border-transparent text-[#5C5B56] hover:text-[#141413]'
                }`}
              >
                {cat} <span className="opacity-65">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Hairline ledger table */}
        <div className="mt-4 overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#F6F4EF]">
          <div className="hidden grid-cols-12 border-b border-[#DCD6CA] bg-[#ECE8DF]/70 px-4 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#5C5B56] md:grid">
            <span className="col-span-3">Project</span>
            <span className="col-span-4">Summary</span>
            <span className="col-span-2">Category</span>
            <span className="col-span-3 text-right">Domain</span>
          </div>

          {filtered.length === 0 ? (
            <div className="px-5 py-10 text-center text-[14px] text-[#5C5B56]">
              No matching live domains for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="divide-y divide-[#DCD6CA]">
              {filtered.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-1.5 px-4 py-3.5 transition-colors hover:bg-[#ECE8DF]/65 md:grid-cols-12 md:items-center md:gap-3"
                >
                  <div className="md:col-span-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-kinetic-bold text-[15.5px] text-[#141413]">
                        {item.title}
                      </span>
                      {item.note && (
                        <span className="font-mono text-[10px] text-[#5C5B56] underline decoration-dotted">
                          {item.note}
                        </span>
                      )}
                    </div>
                    {item.badge && (
                      <div className="font-mono text-[10px] text-[#166534]">
                        {item.badge}
                      </div>
                    )}
                  </div>

                  <p className="text-[13px] leading-snug text-[#5C5B56] md:col-span-4">
                    {item.description}
                  </p>

                  <div className="font-mono text-[10.5px] text-[#5C5B56] md:col-span-2">
                    {item.category}
                  </div>

                  <div className="flex items-center gap-1 font-mono text-[11.5px] text-[#141413] md:col-span-3 md:justify-end">
                    <span className="truncate group-hover:text-[#1E40AF]">
                      {item.displayUrl}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5C5B56] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E40AF]" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>

        <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#5C5B56]">
          Audit note: duplicate previews (classmate-cafe-portal, classmate-cafe-nagpur,
          lokesh.digitalazadischool, digital-azadi-support.vercel.app), unreachable host
          (task.icanserveu.com), and pending/auth-gated builds (udaaous.vercel.app,
          daily-taskudpates.lovable.app) are held back pending cleanup.
        </p>
      </div>
    </section>
  );
}
