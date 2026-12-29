import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';

/**
 * Interactive rotating orbital dial inspired directly by the circular @studioaisehi logo mark.
 * Strictly #0A26C7 + #FEFEFE.
 */
export function OrbitalProcessDial() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx] ?? PROCESS_STEPS[0];

  const nodeAngles = [-90, 0, 90, 180];
  const radius = 148;
  const center = 180;

  return (
    <section
      id="process"
      data-surface="cobalt"
      className="relative scroll-mt-24 overflow-hidden bg-[#0A26C7] py-20 text-[#FEFEFE] sm:py-28"
    >
      <div className="sa-grid-white pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FEFEFE]/75">
              04 / Orbital Workflow
            </span>
            <h2 className="mt-2.5 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              From DM to{' '}
              <span
                className="font-normal italic tracking-[-0.02em]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                launched
              </span>{' '}
              site.
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#FEFEFE]/80">
            Click any orbit node to rotate the build cycle and inspect exact deliverables.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* Circular Orbital Dial */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[360px]">
              <svg
                viewBox="0 0 360 360"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke="rgba(254,254,254,0.28)"
                  strokeWidth="1.25"
                  strokeDasharray="6 6"
                />
                <circle
                  cx={center}
                  cy={center}
                  r="102"
                  fill="rgba(254,254,254,0.06)"
                  stroke="rgba(254,254,254,0.22)"
                  strokeWidth="1"
                />
                <motion.g
                  animate={{ rotate: activeIdx * 90 }}
                  transition={{ type: 'spring', damping: 24, stiffness: 150 }}
                  style={{ originX: '180px', originY: '180px' }}
                >
                  <line
                    x1={center}
                    y1={center}
                    x2={center}
                    y2={center - radius}
                    stroke="#FEFEFE"
                    strokeWidth="2"
                  />
                  <circle cx={center} cy={center - radius} r="10" fill="#FEFEFE" />
                </motion.g>
              </svg>

              {/* Center Live Phase Readout */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-[176px] w-[176px] flex-col items-center justify-center rounded-full border border-[#FEFEFE]/30 bg-[#061882] p-4 text-center shadow-[0_24px_60px_-20px_rgba(3,12,71,0.7)]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#FEFEFE]/70">
                    Phase
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.number}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className="font-display text-5xl font-extrabold leading-none tracking-[-0.05em]">
                        {current.number}
                      </div>
                      <div className="mt-1.5 font-mono text-[10.5px] font-semibold text-[#FEFEFE]/85">
                        {current.duration}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Interactive Cardinal Nodes */}
              {PROCESS_STEPS.map((step, idx) => {
                const rad = (nodeAngles[idx] * Math.PI) / 180;
                const xPct = ((center + Math.cos(rad) * radius) / 360) * 100;
                const yPct = ((center + Math.sin(rad) * radius) / 360) * 100;
                const active = idx === activeIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{ left: `${xPct}%`, top: `${yPct}%` }}
                    data-cursor={`STEP ${step.number}`}
                    aria-label={`Select step ${step.number}: ${step.title}`}
                    aria-pressed={active}
                    className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-[12px] font-bold transition-all ${
                      active
                        ? 'scale-110 border-[#FEFEFE] bg-[#FEFEFE] text-[#0A26C7] shadow-lg'
                        : 'border-[#FEFEFE]/55 bg-[#0A26C7] text-[#FEFEFE] hover:border-[#FEFEFE] hover:bg-[#061882]'
                    }`}
                  >
                    {step.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Stage: 4-step Selector + Active Deliverable Detail */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#FEFEFE]/20 rounded-[28px] border border-[#FEFEFE]/25 bg-[#061882]/55 backdrop-blur-sm">
              {PROCESS_STEPS.map((step, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full cursor-pointer flex-col gap-3 p-5 text-left transition-colors sm:p-6 ${
                      active ? 'bg-[#FEFEFE] text-[#0A26C7]' : 'text-[#FEFEFE] hover:bg-[#FEFEFE]/10'
                    } ${idx === 0 ? 'rounded-t-[27px]' : ''} ${
                      idx === PROCESS_STEPS.length - 1 ? 'rounded-b-[27px]' : ''
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`font-mono text-[12px] font-bold ${
                            active ? 'text-[#0A26C7]' : 'text-[#FEFEFE]/65'
                          }`}
                        >
                          {step.number}
                        </span>
                        <h3 className="font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl">
                          {step.title}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                          active
                            ? 'border-[#0A26C7]/25 bg-[#EEF1FD] text-[#0A26C7]'
                            : 'border-[#FEFEFE]/25 text-[#FEFEFE]/80'
                        }`}
                      >
                        {step.duration}
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-1 text-[14.5px] leading-relaxed text-[#061882]/85">
                            {step.summary}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-2">
                            {step.outputs.map((out) => (
                              <span
                                key={out}
                                className="rounded-full bg-[#0A26C7] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#FEFEFE]"
                              >
                                ● {out}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
