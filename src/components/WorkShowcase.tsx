import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, LayoutGrid, List } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/studioData';
import type { ProjectCategory, ProjectItem } from '../types';
import { Reveal } from './MotionPrimitives';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Editorial asymmetric work showcase:
 * - Flagship .com / .in / verified builds appear first with varied horizontal/vertical proportions
 * - Crisp true-color WebP screenshots (no blue wash-out before or on hover)
 * - Problem → Solution → Result + real engineering trade-off notes
 */
export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [view, setView] = useState<'editorial' | 'index'>('editorial');

  const filtered = PROJECTS.filter((project) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Flagship & Verified') return Boolean(project.flagship);
    return project.category === selectedCategory;
  });

  return (
    <section id="work" className="scroll-mt-28 bg-[#FEFEFE] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#D3DFFA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
              01 / Selected Case Studies
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#0B1A5B] sm:text-5xl">
              Production builds &amp;{' '}
              <span
                className="font-normal italic tracking-[-0.015em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                real trade-offs.
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F5296]">
              Starting with flagship{' '}
              <code className="rounded bg-[#EEF2FE] px-1.5 py-0.5 font-mono text-[13px] font-semibold text-[#0A26C7]">.com</code>,{' '}
              <code className="rounded bg-[#EEF2FE] px-1.5 py-0.5 font-mono text-[13px] font-semibold text-[#0A26C7]">.in</code>,
              and Google-verified client sites. Each entry documents the actual brief, what
              shipped, and why we picked that stack.
            </p>
          </div>

          <div className="inline-flex w-fit rounded-lg border border-[#C5D4F8] bg-[#F7F9FF] p-1">
            {(
              [
                { id: 'editorial', label: 'Editorial', Icon: LayoutGrid },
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
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#0A26C7] text-[#FEFEFE]'
                      : 'text-[#1D3078] hover:text-[#0A26C7]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Minimal underlined/solid category tabs (no pill spam) */}
        <div
          className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter case studies"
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
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[11.5px] font-medium transition-colors ${
                  active
                    ? 'bg-[#0A26C7] text-[#FEFEFE]'
                    : 'border border-[#D3DFFA] bg-[#FEFEFE] text-[#3F5296] hover:border-[#0A26C7] hover:text-[#0A26C7]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {view === 'editorial' ? (
          <div className="mt-8 space-y-8">
            {filtered.map((project, idx) => {
              const isLeadWide = selectedCategory === 'All' && idx === 0;
              const isReversed = idx % 2 === 1;

              if (isLeadWide) {
                return (
                  <Reveal key={project.id}>
                    <article className="group grid overflow-hidden rounded-2xl border border-[#C5D4F8] bg-[#F7F9FF] transition-colors hover:border-[#0A26C7]/60 lg:grid-cols-12">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="flex cursor-pointer items-center justify-center border-b border-[#DCE5FA] bg-[#EEF2FE] p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r"
                        aria-label={`Read ${project.title} case study`}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={1024}
                          height={640}
                          className="aspect-[16/10] w-full rounded-xl border border-[#C5D4F8] object-cover object-top shadow-sm transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      </button>

                      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#3F5296]">
                            <span className="font-semibold text-[#0A26C7]">
                              01 · {project.displayUrl}
                            </span>
                            <span>{project.badge ?? project.year}</span>
                          </div>

                          <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B1A5B] sm:text-3xl">
                            {project.title}
                          </h3>

                          <dl className="mt-5 space-y-3 text-[13.5px] leading-relaxed">
                            <div>
                              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                                Problem
                              </dt>
                              <dd className="mt-0.5 text-[#3F5296]">{project.problem}</dd>
                            </div>
                            <div>
                              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                                Solution
                              </dt>
                              <dd className="mt-0.5 text-[#0B1A5B]">{project.solution}</dd>
                            </div>
                            <div>
                              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                                Result
                              </dt>
                              <dd className="mt-0.5 font-medium text-[#0B1A5B]">
                                {project.result}
                              </dd>
                            </div>
                          </dl>

                          <p className="mt-4 border-l-2 border-[#0A26C7]/40 pl-3 text-[12.5px] leading-relaxed text-[#3F5296]">
                            <strong className="font-semibold text-[#0B1A5B]">Trade-off:</strong>{' '}
                            {project.tradeoff}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#DCE5FA] pt-4">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-bold text-[#0A26C7] hover:underline"
                          >
                            Full build notes
                            <ArrowRight className="h-4 w-4" />
                          </button>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11.5px] font-medium text-[#3F5296] hover:text-[#0A26C7]"
                          >
                            Visit site
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              }

              return (
                <Reveal key={project.id} delay={0.03}>
                  <article className="group grid gap-6 border-t border-[#E6EDFC] pt-8 transition-colors md:grid-cols-12 md:items-center lg:gap-10">
                    <div
                      className={`md:col-span-6 ${isReversed ? 'md:order-2' : 'md:order-1'}`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="block w-full cursor-pointer overflow-hidden rounded-xl border border-[#D3DFFA] bg-[#EEF2FE] transition-colors hover:border-[#0A26C7]"
                        aria-label={`Read ${project.title} case study`}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={1024}
                          height={640}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </button>
                    </div>

                    <div
                      className={`md:col-span-6 ${isReversed ? 'md:order-1' : 'md:order-2'}`}
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#3F5296]">
                        <span className="font-semibold text-[#0A26C7]">
                          0{idx + 1} · {project.displayUrl}
                        </span>
                        {project.badge && <span>· {project.badge}</span>}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#0B1A5B]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#3F5296]">
                        {project.summary}
                      </p>

                      <div className="mt-4 grid gap-3 border-t border-[#E6EDFC] pt-4 text-[13px] sm:grid-cols-2">
                        <div>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#0A26C7]">
                            Problem
                          </span>
                          <p className="mt-1 leading-snug text-[#3F5296]">{project.problem}</p>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#0A26C7]">
                            Result
                          </span>
                          <p className="mt-1 font-medium leading-snug text-[#0B1A5B]">
                            {project.result}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 font-mono text-[11px] text-[#3F5296]">
                        Stack: {project.stack.join(' · ')}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-bold text-[#0A26C7] hover:underline"
                        >
                          Read breakdown
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11.5px] font-medium text-[#3F5296] hover:text-[#0A26C7]"
                        >
                          {project.displayUrl}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 divide-y divide-[#D3DFFA] border-b border-[#D3DFFA]">
            {filtered.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group grid w-full cursor-pointer grid-cols-12 items-center gap-3 px-2 py-4.5 text-left transition-colors hover:bg-[#EDF2FE] sm:px-3"
              >
                <span className="col-span-2 font-mono text-[11.5px] font-semibold text-[#0A26C7] sm:col-span-1">
                  0{idx + 1}
                </span>
                <span className="col-span-7 font-display text-lg font-bold tracking-[-0.02em] text-[#0B1A5B] sm:col-span-4 sm:text-xl">
                  {project.title}
                </span>
                <span className="hidden font-mono text-[11.5px] text-[#3F5296] sm:col-span-3 sm:block">
                  {project.displayUrl}
                </span>
                <span className="hidden font-mono text-[11px] text-[#3F5296] md:col-span-2 md:block">
                  {project.badge ?? project.category}
                </span>
                <span className="col-span-3 flex items-center justify-end gap-1.5 font-mono text-[11.5px] font-semibold text-[#0A26C7] sm:col-span-2">
                  {project.year}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
