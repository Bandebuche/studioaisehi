import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Globe, Search, Star, X } from 'lucide-react';
import { ARCHIVE_CATEGORIES, ARCHIVE_PROJECTS, STUDIO_PLATFORMS } from '../data/studioData';
import type { ArchiveCategory } from '../types';
import { Reveal } from './MotionPrimitives';

/**
 * Full searchable & filterable directory consolidating ALL 38+ shipped websites
 * from websitelink.cc.cd, sachinbandebuche.cc.cd, and myportfolio.us.ci under Studio Aisehi.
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
      className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#EDF2FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
              02 / Complete Portfolio Ecosystem
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1A5B] sm:text-5xl">
              Every website,{' '}
              <span
                className="font-normal italic tracking-[-0.02em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                one studio.
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#3F5296]">
              {ARCHIVE_PROJECTS.length} live client builds plus 3 connected studio hubs —
              39 entries unified under Studio Aisehi.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0A26C7]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, tech, city..."
              aria-label="Search all Studio Aisehi projects"
              className="w-full rounded-2xl border border-[#C5D4F8] bg-[#FEFEFE] py-2.5 pl-10 pr-9 text-[14px] text-[#0B1A5B] placeholder:text-[#5B6FA8] focus:border-[#0A26C7] focus:outline-none focus:ring-2 focus:ring-[#0A26C7]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#E9F0FF] text-[#0A26C7]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Studio Aisehi Unified Platforms Strip (3 sites brought under one roof) */}
        <Reveal delay={0.05} className="mt-8 grid gap-4 md:grid-cols-3">
          {STUDIO_PLATFORMS.map((hub) => (
            <motion.a
              key={hub.url}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              href={hub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#C5D4F8] bg-[#FEFEFE] p-5 shadow-[0_12px_30px_-24px_rgba(10,38,199,0.28)] transition-colors hover:border-[#0A26C7]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F0FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#0A26C7]">
                    <Globe className="h-3 w-3" />
                    {hub.tag}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#0A26C7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-[#0B1A5B]">
                  {hub.name}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#3F5296]">
                  {hub.description}
                </p>
              </div>
              <div className="mt-4 border-t border-[#E6EDFC] pt-3 font-mono text-[11px] font-semibold text-[#0A26C7]">
                {hub.displayUrl} ↗
              </div>
            </motion.a>
          ))}
        </Reveal>

        {/* Scroll-safe Category Filter Row */}
        <div
          className="no-scrollbar mt-8 flex items-center gap-1.5 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter complete project directory"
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
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11.5px] font-semibold transition-colors ${
                  active
                    ? 'text-[#FEFEFE]'
                    : 'border border-[#C5D4F8] bg-[#FEFEFE] text-[#1B2F7A] hover:border-[#0A26C7] hover:text-[#0A26C7]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sa-archive-tab"
                    className="absolute inset-0 rounded-full bg-[#0A26C7]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {cat} <span className="opacity-70">({count})</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive 1 / 2 / 3 Column Complete Project Directory */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#C5D4F8] bg-[#FEFEFE] p-10 text-center">
            <p className="text-[15px] font-medium text-[#3F5296]">
              No project matches &ldquo;{query}&rdquo;. Try another keyword or clear filters.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.a
                  layout
                  key={`${item.url}-${item.title}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  whileHover={{ y: -3 }}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#D3DFFA] bg-[#FEFEFE] p-4.5 shadow-[0_10px_26px_-22px_rgba(10,38,199,0.28)] transition-colors hover:border-[#0A26C7]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full bg-[#E9F0FF] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.05em] text-[#0A26C7]">
                        {item.category}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1">
                        {item.badge && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#F4F7FF] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#0A26C7] ring-1 ring-[#D3DFFA]">
                            <Star className="h-2.5 w-2.5 fill-[#0A26C7] text-[#0A26C7]" />
                            {item.badge}
                          </span>
                        )}
                        <ArrowUpRight className="h-4 w-4 text-[#0A26C7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-[#0B1A5B] group-hover:text-[#0A26C7]">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#3F5296]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EBF0FE] pt-2.5">
                    <span className="truncate font-mono text-[10.5px] font-semibold text-[#0A26C7]">
                      {item.displayUrl}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#F4F7FF] px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-[#3F5296]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
