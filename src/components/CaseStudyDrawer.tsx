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
            className="fixed inset-0 cursor-pointer bg-[#0B1A5B]/35 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[#FEFEFE] text-[#0B1A5B] shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#D3DFFA] bg-[#FEFEFE]/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold text-[#0A26C7]">
                <span>{project.displayUrl}</span>
                <span className="text-[#3F5296]">· {project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D3DFFA] text-[#0A26C7] transition-colors hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <div className="overflow-hidden rounded-xl border border-[#C5D4F8] bg-[#EEF2FE]">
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
                  <p className="font-mono text-[11px] font-medium text-[#3F5296]">
                    {project.client}
                  </p>
                  <h2
                    id="case-study-title"
                    className="mt-1 text-3xl font-extrabold tracking-[-0.035em] text-[#0B1A5B]"
                  >
                    {project.title}
                  </h2>
                </div>
                {project.badge && (
                  <span className="rounded-lg border border-[#C5D4F8] bg-[#F4F7FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0A26C7]">
                    {project.badge}
                  </span>
                )}
              </div>

              <p className="mt-3 text-[15px] leading-relaxed text-[#3F5296]">
                {project.summary}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#D3DFFA] py-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-display text-xl font-extrabold tracking-[-0.025em] text-[#0A26C7] sm:text-2xl">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-[#3F5296]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem → Solution → Result */}
              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-[#D3DFFA] bg-[#F7F9FF] p-4">
                  <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                    Problem
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#0B1A5B]">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[#D3DFFA] bg-[#F7F9FF] p-4">
                  <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                    Solution
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#0B1A5B]">
                    {project.solution}
                  </p>
                </div>

                <div className="rounded-xl border border-[#0A26C7]/30 bg-[#EBF1FF] p-4">
                  <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                    Result
                  </h3>
                  <p className="mt-1.5 text-[14px] font-medium leading-relaxed text-[#0B1A5B]">
                    {project.result}
                  </p>
                </div>

                <div className="border-l-2 border-[#0A26C7] pl-4">
                  <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#3F5296]">
                    Engineering Trade-off
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#3F5296]">
                    {project.tradeoff}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#3F5296]">
                  Delivered Scope
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#0B1A5B]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A26C7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 font-mono text-[11.5px] text-[#3F5296]">
                Stack: <span className="font-semibold text-[#0B1A5B]">{project.stack.join(' · ')}</span>
              </p>
            </div>

            <div className="sticky bottom-0 mt-auto flex flex-col gap-2.5 border-t border-[#D3DFFA] bg-[#FEFEFE]/96 p-4 backdrop-blur-md sm:flex-row sm:px-7 sm:py-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSimilar(project);
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0A26C7] px-5 py-3 text-[14px] font-semibold text-[#FEFEFE] transition-colors hover:bg-[#081FA6]"
              >
                Scope a similar build
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0A26C7] bg-[#FEFEFE] px-5 py-3 text-[14px] font-semibold text-[#0A26C7] transition-colors hover:bg-[#EBF1FF]"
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
