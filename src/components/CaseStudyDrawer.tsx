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
            className="fixed inset-0 cursor-pointer bg-[#0B1A5B]/35 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 310 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[#FEFEFE] text-[#061882] shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#CBD3F6] bg-[#FEFEFE]/92 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#0A26C7] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#FEFEFE]">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#2D40A6]">
                  {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#CBD3F6] text-[#0A26C7] transition-colors hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <div className="overflow-hidden rounded-2xl border-2 border-[#0A26C7] bg-[#F4F6FE]">
                <div className="flex items-center justify-between border-b border-[#CBD3F6] bg-[#EEF1FD] px-3.5 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0A26C7]" />
                    <span className="h-2.5 w-2.5 rounded-full border border-[#0A26C7]" />
                    <span className="h-2.5 w-2.5 rounded-full border border-[#0A26C7]/50" />
                  </div>
                  <span className="truncate font-mono text-[11px] font-semibold text-[#0A26C7]">
                    {project.displayUrl}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase text-[#0A26C7]">
                    True Color
                  </span>
                </div>
                <img
                  src={project.image}
                  alt={`${project.title} website showcase`}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2D40A6]">
                    {project.client}
                  </p>
                  <h2
                    id="case-study-title"
                    className="mt-1 text-3xl font-extrabold tracking-[-0.035em] text-[#061882]"
                  >
                    {project.title}
                  </h2>
                </div>
                {project.badge && (
                  <span className="inline-flex items-center rounded-full border border-[#0A26C7]/25 bg-[#EEF1FD] px-3 py-1 font-mono text-[11px] font-semibold text-[#0A26C7]">
                    {project.badge.replace('★', '')}
                  </span>
                )}
              </div>

              <p className="mt-4 text-[15.5px] leading-relaxed text-[#2D40A6]">
                {project.summary}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] p-4 text-[#FEFEFE]">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-display text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-[#FEFEFE]/75">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#CBD3F6] bg-[#F4F6FE] p-4.5">
                  <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                    The Brief
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#061882]/85">
                    {project.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0A26C7] bg-[#FEFEFE] p-4.5">
                  <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                    What We Built
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#061882]/85">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#2D40A6]">
                  Key Features Delivered
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-[#061882]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A26C7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#2D40A6]">
                  Stack &amp; Craft
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#CBD3F6] bg-[#EEF1FD] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0A26C7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 mt-auto flex flex-col gap-2.5 border-t border-[#CBD3F6] bg-[#FEFEFE]/95 p-4 backdrop-blur-md sm:flex-row sm:px-7 sm:py-4.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSimilar(project);
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0A26C7] px-5 py-3 text-[14px] font-bold text-[#FEFEFE] transition-opacity hover:opacity-92"
              >
                Build something like this
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0A26C7] bg-[#FEFEFE] px-5 py-3 text-[14px] font-bold text-[#0A26C7] transition-colors hover:bg-[#EEF1FD]"
              >
                Visit Live Site
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
