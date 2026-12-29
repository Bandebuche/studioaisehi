import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  LayoutGrid,
  List,
  Star,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, STUDIO_INFO } from '../data/studioData';
import type { ProjectCategory, ProjectItem } from '../types';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Dual-view Studio Showcase:
 * 1) Grid Stage — logo-cobalt duotone screenshots at rest that bloom into full color on hover.
 * 2) Editorial Index Ledger — sharp table rows with a cursor-gliding preview portal.
 */
export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="scroll-mt-24 bg-[var(--sa-bg)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--sa-accent)]">
              01 / Selected Work
            </span>
            <h2 className="mt-2.5 text-4xl font-extrabold tracking-[-0.04em] text-[var(--sa-fg)] sm:text-5xl">
              Built to{' '}
              <span
                className="font-normal italic tracking-[-0.02em] text-[var(--sa-accent)]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                stand out
              </span>{' '}
              &amp; sell.
            </h2>
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-[var(--sa-fg-soft)]">
              Styled in our signature logo duotone — hover any preview to reveal the live
              brand colors, or switch to Index view for the full project ledger.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Grid / Index Switcher */}
            <div className="inline-flex rounded-full border border-[var(--sa-border-strong)]/30 bg-[var(--sa-card)] p-1">
              {(
                [
                  { id: 'grid', label: 'Grid', Icon: LayoutGrid },
                  { id: 'index', label: 'Index', Icon: List },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = view === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setView(id)}
                    aria-pressed={active}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-all ${
                      active
                        ? 'bg-[var(--sa-accent)] text-[var(--sa-accent-fg)]'
                        : 'text-[var(--sa-fg)] hover:opacity-75'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Single-row category filter tabs */}
        <div
          className="mt-8 flex flex-wrap gap-1.5 border-b border-[var(--sa-border)] pb-5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11.5px] font-semibold transition-colors ${
                  active
                    ? 'text-[var(--sa-accent-fg)]'
                    : 'border border-[var(--sa-border)] text-[var(--sa-fg)] hover:border-[var(--sa-accent)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sa-work-filter"
                    className="absolute inset-0 rounded-full bg-[var(--sa-accent)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* View 1: Duotone -> True Color Grid Stage */}
        {view === 'grid' ? (
          <motion.div layout className="mt-9 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => {
                const isLead = selectedCategory === 'All' && index === 0;
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex flex-col overflow-hidden rounded-[26px] border border-[var(--sa-border)] bg-[var(--sa-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sa-accent)] ${
                      isLead ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      data-cursor="OPEN"
                      aria-label={`Read ${project.title} case study`}
                      className={`sa-duotone-wrap relative block cursor-pointer text-left focus:outline-none ${
                        isLead ? 'md:col-span-7' : ''
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} website screenshot`}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        className={`sa-duotone-img w-full object-cover object-top group-hover:scale-[1.04] ${
                          isLead
                            ? 'aspect-[16/10] h-full md:aspect-auto'
                            : 'aspect-[16/10]'
                        }`}
                      />
                      {project.badge && (
                        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#FEFEFE] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0A26C7] shadow-sm">
                          <Star className="h-3 w-3 fill-[#0A26C7] text-[#0A26C7]" />
                          {project.badge.replace('★', '')}
                        </span>
                      )}
                      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#0A26C7] px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#FEFEFE] opacity-95 transition-opacity group-hover:opacity-0">
                        Hover for live color
                      </span>
                    </button>

                    <div
                      className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                        isLead ? 'md:col-span-5 md:p-8' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--sa-card-alt)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--sa-accent)]">
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--sa-fg-soft)]">
                            0{index + 1} · {project.year}
                          </span>
                        </div>

                        <h3
                          className={`mt-3 font-display font-bold tracking-[-0.03em] text-[var(--sa-fg)] ${
                            isLead ? 'text-2xl sm:text-3xl' : 'text-[1.45rem]'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11.5px] text-[var(--sa-fg-soft)]">
                          {project.client} · {project.displayUrl}
                        </p>

                        <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--sa-fg-soft)]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[var(--sa-border)] pt-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-bold text-[var(--sa-accent)] transition-opacity hover:opacity-75"
                        >
                          Case Study
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--sa-fg-soft)] transition-colors hover:text-[var(--sa-accent)]"
                        >
                          Live
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* View 2: Editorial Index Ledger with floating preview portal */
          <div
            className="relative mt-6 divide-y divide-[var(--sa-border)] border-b border-[var(--sa-border)]"
            onMouseLeave={() => setHoveredProject(null)}
            onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
          >
            {filtered.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                data-cursor="VIEW"
                onMouseEnter={() => setHoveredProject(project)}
                onClick={() => onSelectProject(project)}
                className="group grid w-full cursor-pointer grid-cols-12 items-center gap-3 px-2 py-5 text-left hover:bg-[#0A26C7] hover:text-[#FEFEFE] sm:px-4"
              >
                <span className="col-span-2 font-mono text-[11.5px] font-semibold text-[var(--sa-accent)] group-hover:text-[#FEFEFE] sm:col-span-1">
                  0{idx + 1}
                </span>
                <span className="col-span-7 font-display text-xl font-bold tracking-[-0.02em] text-[var(--sa-fg)] group-hover:text-[#FEFEFE] sm:col-span-4 sm:text-2xl">
                  {project.title}
                </span>
                <span className="hidden font-mono text-[11.5px] text-[var(--sa-fg-soft)] group-hover:text-[#FEFEFE] sm:col-span-3 sm:block">
                  {project.category}
                </span>
                <span className="hidden font-mono text-[11.5px] text-[var(--sa-fg-soft)] group-hover:text-[#FEFEFE] md:col-span-2 md:block">
                  {project.displayUrl}
                </span>
                <span className="col-span-3 flex items-center justify-end gap-2 font-mono text-[11.5px] font-semibold text-[var(--sa-fg)] group-hover:text-[#FEFEFE] sm:col-span-2">
                  <span>{project.year}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            ))}

            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.16 }}
                  style={{
                    left: Math.min(cursorPos.x + 36, typeof window !== 'undefined' ? window.innerWidth - 310 : cursorPos.x),
                    top: Math.max(96, cursorPos.y - 105),
                  }}
                  className="pointer-events-none fixed z-40 hidden w-72 overflow-hidden rounded-2xl border-2 border-[#0A26C7] bg-[#FEFEFE] shadow-[0_28px_60px_-20px_rgba(3,12,71,0.5)] lg:block"
                >
                  <img
                    src={hoveredProject.image}
                    alt=""
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                  <div className="flex items-center justify-between bg-[#0A26C7] px-3 py-2 font-mono text-[10px] font-semibold text-[#FEFEFE]">
                    <span className="truncate">{hoveredProject.title}</span>
                    <span>↗</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-[var(--sa-border-strong)]/50 bg-[var(--sa-bg-alt)] px-6 py-5 text-center sm:flex-row sm:text-left">
          <div>
            <div className="font-display text-[17px] font-bold text-[var(--sa-fg)]">
              Explore the complete 38+ website archive
            </div>
            <p className="text-[13.5px] text-[var(--sa-fg-soft)]">
              Every live WordPress, Shopify, SaaS dashboard, and AI platform shipped.
            </p>
          </div>
          <a
            href={STUDIO_INFO.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--sa-accent)] px-4 py-2.5 text-[13.5px] font-semibold text-[var(--sa-accent-fg)] transition-opacity hover:opacity-90"
          >
            Open Archive (38+)
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
