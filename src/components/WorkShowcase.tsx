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
import { PROJECT_CATEGORIES, PROJECTS } from '../data/studioData';
import type { ProjectCategory, ProjectItem } from '../types';
import { Reveal } from './MotionPrimitives';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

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
    <section id="work" className="scroll-mt-28 bg-[#FEFEFE] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
              01 / Featured Case Studies
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1A5B] sm:text-5xl">
              Built to{' '}
              <span
                className="font-normal italic tracking-[-0.02em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                perform
              </span>{' '}
              &amp; convert.
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#3F5296]">
              Hover any cool-blue preview to bloom the live brand colors, click to read the
              build breakdown, or browse all 38+ projects below.
            </p>
          </div>

          <div className="inline-flex w-fit rounded-full border border-[#C5D4F8] bg-[#F4F7FF] p-1">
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
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                    active
                      ? 'bg-[#0A26C7] text-[#FEFEFE]'
                      : 'text-[#1B2F7A] hover:text-[#0A26C7]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Scroll-safe single-row category tabs */}
        <div
          className="no-scrollbar mt-8 flex items-center gap-1.5 overflow-x-auto border-b border-[#D3DFFA] pb-5"
          role="tablist"
          aria-label="Filter featured case studies"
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
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11.5px] font-semibold transition-colors ${
                  active
                    ? 'text-[#FEFEFE]'
                    : 'border border-[#D3DFFA] bg-[#F7F9FF] text-[#1B2F7A] hover:border-[#0A26C7] hover:text-[#0A26C7]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sa-work-filter"
                    className="absolute inset-0 rounded-full bg-[#0A26C7]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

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
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex flex-col overflow-hidden rounded-[26px] border border-[#D3DFFA] bg-[#FEFEFE] shadow-[0_16px_42px_-28px_rgba(10,38,199,0.22)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#0A26C7]/60 hover:shadow-[0_24px_56px_-26px_rgba(10,38,199,0.3)] ${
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
                        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#FEFEFE] px-2.5 py-1 font-mono text-[10px] font-bold text-[#0A26C7] shadow-sm">
                          <Star className="h-3 w-3 fill-[#0A26C7] text-[#0A26C7]" />
                          {project.badge.replace('★', '')}
                        </span>
                      )}
                      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#FEFEFE]/95 px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#0A26C7] shadow-xs transition-opacity group-hover:opacity-0">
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
                          <span className="rounded-full bg-[#E9F0FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#0A26C7]">
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] font-medium text-[#3F5296]">
                            0{index + 1} · {project.year}
                          </span>
                        </div>

                        <h3
                          className={`mt-3 font-display font-bold tracking-[-0.03em] text-[#0B1A5B] ${
                            isLead ? 'text-2xl sm:text-3xl' : 'text-[1.45rem]'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11.5px] text-[#3F5296]">
                          {project.client} · {project.displayUrl}
                        </p>

                        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3F5296]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#E6EDFC] pt-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-bold text-[#0A26C7]"
                        >
                          Case Study
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[#3F5296] transition-colors hover:text-[#0A26C7]"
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
          <div
            className="relative mt-6 divide-y divide-[#D3DFFA] border-b border-[#D3DFFA]"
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
                <span className="col-span-2 font-mono text-[11.5px] font-semibold text-[#0A26C7] group-hover:text-[#FEFEFE] sm:col-span-1">
                  0{idx + 1}
                </span>
                <span className="col-span-7 font-display text-lg font-bold tracking-[-0.02em] text-[#0B1A5B] group-hover:text-[#FEFEFE] sm:col-span-4 sm:text-2xl">
                  {project.title}
                </span>
                <span className="hidden font-mono text-[11.5px] text-[#3F5296] group-hover:text-[#FEFEFE] sm:col-span-3 sm:block">
                  {project.category}
                </span>
                <span className="hidden font-mono text-[11.5px] text-[#3F5296] group-hover:text-[#FEFEFE] md:col-span-2 md:block">
                  {project.displayUrl}
                </span>
                <span className="col-span-3 flex items-center justify-end gap-2 font-mono text-[11.5px] font-semibold text-[#0B1A5B] group-hover:text-[#FEFEFE] sm:col-span-2">
                  <span>{project.year}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                    left: Math.min(
                      cursorPos.x + 36,
                      typeof window !== 'undefined' ? window.innerWidth - 310 : cursorPos.x
                    ),
                    top: Math.max(96, cursorPos.y - 105),
                  }}
                  className="pointer-events-none fixed z-40 hidden w-72 overflow-hidden rounded-2xl border-2 border-[#0A26C7] bg-[#FEFEFE] shadow-[0_28px_60px_-20px_rgba(10,38,199,0.45)] lg:block"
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
      </div>
    </section>
  );
}
