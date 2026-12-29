import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../types';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

export function CaseStudyDrawer({
  project,
  onClose,
  onRequestSimilar,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.button
            type="button"
            aria-label="Close case study"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 cursor-pointer bg-[#141413]/40 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 34, stiffness: 330 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#DCD6CA] bg-[#F6F4EF] text-[#141413]"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#DCD6CA] bg-[#F6F4EF]/95 px-5 py-4 backdrop-blur-xs sm:px-7">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#5C5B56]">
                <span className="h-2 w-2 rounded-full bg-[#166534]" aria-hidden="true" />
                <span className="text-[#141413]">{project.displayUrl}</span>
                <span>· {project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#DCD6CA] text-[#141413] transition-colors hover:border-[#141413]"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <div className="overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#ECE8DF]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1024}
                  height={640}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] text-[#5C5B56]">{project.client}</p>
                  <h2
                    id="case-study-title"
                    className="font-kinetic-bold mt-1 text-3xl leading-tight tracking-[-0.025em] text-[#141413]"
                  >
                    {project.title}
                  </h2>
                </div>
                {project.badge && (
                  <span className="rounded border border-[#DCD6CA] bg-[#ECE8DF] px-2.5 py-1 font-mono text-[11px] text-[#141413]">
                    {project.badge}
                  </span>
                )}
              </div>

              <p className="mt-3 text-[15px] leading-relaxed text-[#5C5B56]">
                {project.summary}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#DCD6CA] py-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-display text-xl font-bold text-[#141413] sm:text-2xl">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-[#5C5B56]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-lg border border-[#DCD6CA] bg-[#ECE8DF]/55 p-4">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5C5B56]">
                    Problem
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#141413]">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-lg border border-[#DCD6CA] bg-[#ECE8DF]/55 p-4">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5C5B56]">
                    Solution
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#141413]">
                    {project.solution}
                  </p>
                </div>

                <div className="rounded-lg border border-[#141413]/25 bg-[#ECE8DF] p-4">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#141413]">
                    Result
                  </h3>
                  <p className="mt-1.5 text-[14px] font-medium leading-relaxed text-[#141413]">
                    {project.result}
                  </p>
                </div>

                <div className="border-l-2 border-[#141413] pl-4">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5C5B56]">
                    Engineering Trade-off
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#5C5B56]">
                    {project.tradeoff}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5C5B56]">
                  Delivered Scope
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#141413]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 font-mono text-[11.5px] text-[#5C5B56]">
                Stack: <span className="text-[#141413]">{project.stack.join(' · ')}</span>
              </p>
            </div>

            <div className="sticky bottom-0 mt-auto flex flex-col gap-2.5 border-t border-[#DCD6CA] bg-[#F6F4EF]/96 p-4 backdrop-blur-xs sm:flex-row sm:px-7">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSimilar(project);
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1E40AF] px-5 py-3 text-[14px] font-semibold text-[#F6F4EF] transition-colors hover:bg-[#17338D]"
              >
                Scope a similar build
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#DCD6CA] bg-[#F6F4EF] px-5 py-3 text-[14px] font-semibold text-[#141413] transition-colors hover:border-[#141413]"
              >
                Visit live site
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
