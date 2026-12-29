import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, LayoutGrid, List } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/studioData';
import type { ProjectCategory, ProjectItem } from '../types';
import { Reveal } from './MotionPrimitives';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Warm editorial case-study showcase:
 * - Flagship .com / .in / Google-verified domains first
 * - Softly desaturated WebP previews at rest -> full color on hover/focus
 * - 1px hairline borders, zero drop shadows, kinetic Fraunces headings
 * - Problem -> Solution -> Result + honest Build Trade-off notes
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
    <section id="work" className="scroll-mt-24 border-b border-[#DCD6CA] bg-[#F6F4EF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#DCD6CA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
              01 / Selected Case Studies
            </span>
            <h2 className="font-kinetic-bold mt-2.5 text-3xl leading-[1.08] tracking-[-0.025em] text-[#141413] sm:text-5xl">
              Production builds &amp; <span className="italic font-normal">real trade-offs.</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C5B56]">
              Starting with flagship{' '}
              <code className="rounded border border-[#DCD6CA] bg-[#ECE8DF] px-1.5 py-0.5 font-mono text-[12.5px] text-[#141413]">
                .com
              </code>
              ,{' '}
              <code className="rounded border border-[#DCD6CA] bg-[#ECE8DF] px-1.5 py-0.5 font-mono text-[12.5px] text-[#141413]">
                .in
              </code>
              , and Google-verified client sites. Previews sit subtly desaturated until hover.
            </p>
          </div>

          <div className="inline-flex w-fit rounded-md border border-[#DCD6CA] bg-[#ECE8DF] p-0.5">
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
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? 'bg-[#141413] text-[#F6F4EF]'
                      : 'text-[#5C5B56] hover:text-[#141413]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Minimal underlined category filters */}
        <div
          className="no-scrollbar mt-5 flex items-center gap-5 overflow-x-auto border-b border-[#DCD6CA]"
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
                className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 pb-3 font-mono text-[11.5px] font-medium transition-colors focus:outline-none focus-visible:text-[#1E40AF] ${
                  active
                    ? 'border-[#1E40AF] text-[#141413]'
                    : 'border-transparent text-[#5C5B56] hover:text-[#141413]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {view === 'editorial' ? (
          <div className="mt-10 space-y-12">
            {filtered.map((project, idx) => {
              const isLeadWide = selectedCategory === 'All' && idx === 0;
              const isReversed = idx % 2 === 1;

              if (isLeadWide) {
                return (
                  <Reveal key={project.id}>
                    <article className="group grid overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#ECE8DF] lg:grid-cols-12">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="flex cursor-pointer items-center justify-center border-b border-[#DCD6CA] bg-[#ECE8DF] p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF] sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r"
                        aria-label={`Read ${project.title} case study`}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={1024}
                          height={640}
                          className="preview-editorial-img aspect-[16/10] w-full rounded border border-[#DCD6CA] object-cover object-top"
                        />
                      </button>

                      <div className="flex flex-col justify-between bg-[#F6F4EF] p-6 sm:p-8 lg:col-span-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#5C5B56]">
                            <span className="text-[#141413]">01 · {project.displayUrl}</span>
                            <span>{project.badge ?? project.year}</span>
                          </div>

                          <h3 className="font-kinetic-bold mt-3 text-2xl leading-tight tracking-[-0.02em] text-[#141413] sm:text-3xl">
                            {project.title}
                          </h3>

                          <dl className="mt-5 space-y-3 text-[13.5px] leading-relaxed">
                            <div>
                              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#5C5B56]">
                                Problem
                              </dt>
                              <dd className="mt-0.5 text-[#5C5B56]">{project.problem}</dd>
                            </div>
                            <div>
                              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#5C5B56]">
                                Solution
                              </dt>
                              <dd className="mt-0.5 text-[#141413]">{project.solution}</dd>
                            </div>
                            <div>
                              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#5C5B56]">
                                Result
                              </dt>
                              <dd className="mt-0.5 font-medium text-[#141413]">
                                {project.result}
                              </dd>
                            </div>
                          </dl>

                          <p className="mt-4 border-l border-[#141413] pl-3 text-[12.5px] leading-relaxed text-[#5C5B56]">
                            <strong className="font-semibold text-[#141413]">Trade-off:</strong>{' '}
                            {project.tradeoff}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#DCD6CA] pt-4">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#1E40AF] hover:underline"
                          >
                            Full build notes
                            <ArrowRight className="h-4 w-4" />
                          </button>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#5C5B56] hover:text-[#141413]"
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
                <Reveal key={project.id} delay={0.02}>
                  <article className="group grid gap-7 border-t border-[#DCD6CA] pt-9 md:grid-cols-12 md:items-center lg:gap-10">
                    <div
                      className={`md:col-span-6 ${isReversed ? 'md:order-2' : 'md:order-1'}`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="block w-full cursor-pointer overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#ECE8DF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                        aria-label={`Read ${project.title} case study`}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={1024}
                          height={640}
                          loading="lazy"
                          className="preview-editorial-img aspect-[16/10] w-full object-cover object-top"
                        />
                      </button>
                    </div>

                    <div
                      className={`md:col-span-6 ${isReversed ? 'md:order-1' : 'md:order-2'}`}
                    >
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#5C5B56]">
                        <span className="text-[#141413]">
                          0{idx + 1} · {project.displayUrl}
                        </span>
                        {project.badge && <span>· {project.badge}</span>}
                      </div>

                      <h3 className="font-kinetic-bold mt-2 text-2xl leading-tight tracking-[-0.02em] text-[#141413] sm:text-[1.85rem]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#5C5B56]">
                        {project.summary}
                      </p>

                      <div className="mt-4 grid gap-3 border-t border-[#DCD6CA] pt-4 text-[13px] sm:grid-cols-2">
                        <div>
                          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#5C5B56]">
                            Problem
                          </span>
                          <p className="mt-1 leading-snug text-[#5C5B56]">{project.problem}</p>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#5C5B56]">
                            Result
                          </span>
                          <p className="mt-1 font-medium leading-snug text-[#141413]">
                            {project.result}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 font-mono text-[11px] text-[#5C5B56]">
                        {project.stack.join(' · ')}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#1E40AF] hover:underline"
                        >
                          Read breakdown
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#5C5B56] hover:text-[#141413]"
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
          <div className="divide-y divide-[#DCD6CA] border-b border-[#DCD6CA]">
            {filtered.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group grid w-full cursor-pointer grid-cols-12 items-center gap-3 px-2 py-4.5 text-left transition-colors hover:bg-[#ECE8DF] sm:px-3"
              >
                <span className="col-span-2 font-mono text-[11.5px] text-[#5C5B56] sm:col-span-1">
                  0{idx + 1}
                </span>
                <span className="font-kinetic-bold col-span-7 text-lg text-[#141413] sm:col-span-4 sm:text-xl">
                  {project.title}
                </span>
                <span className="hidden font-mono text-[11.5px] text-[#5C5B56] sm:col-span-3 sm:block">
                  {project.displayUrl}
                </span>
                <span className="hidden font-mono text-[11px] text-[#5C5B56] md:col-span-2 md:block">
                  {project.badge ?? project.category}
                </span>
                <span className="col-span-3 flex items-center justify-end gap-1.5 font-mono text-[11.5px] text-[#141413] sm:col-span-2">
                  {project.year}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#1E40AF]" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
