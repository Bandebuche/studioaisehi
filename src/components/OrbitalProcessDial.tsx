import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';
import { Reveal } from './MotionPrimitives';

/**
 * Light-mode Cool Blue & White rotating orbital process dial inspired by the logo circle.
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
      className="relative scroll-mt-28 overflow-hidden border-y border-[#D3DFFA] bg-gradient-to-b from-[#EDF2FF] via-[#F4F7FF] to-[#FEFEFE] py-20 text-[#0B1A5B] sm:py-28"
    >
      <div className="sa-dots-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
              05 / How Developers Build It
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              From brief to{' '}
              <span
                className="font-normal italic tracking-[-0.02em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                production
              </span>{' '}
              launch.
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#3F5296]">
            Tap any orbit node to rotate the build cycle and inspect what our developers ship at each phase.
          </p>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* Circular Orbital Dial (Light Blue + White) */}
          <Reveal className="flex items-center justify-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[350px]">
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
                  stroke="#B8C9F7"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx={center}
                  cy={center}
                  r="102"
                  fill="#E8F0FF"
                  stroke="#C5D4F8"
                  strokeWidth="1"
                />
              </svg>

              {/* Rotating radial indicator rendered in HTML/CSS so it always orbits the exact center */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: activeIdx * 90 }}
                transition={{ type: 'spring', damping: 24, stiffness: 160 }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  className="absolute left-1/2 -translate-x-1/2 bg-[#0A26C7]"
                  style={{
                    bottom: '50%',
                    width: '2.5px',
                    height: `${(radius / 360) * 100}%`,
                  }}
                />
                <span
                  className="absolute left-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FEFEFE] bg-[#0A26C7] shadow-sm"
                  style={{
                    top: `${((center - radius) / 360) * 100}%`,
                  }}
                />
              </motion.div>

              {/* Center Live Phase Readout */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-[170px] w-[170px] flex-col items-center justify-center rounded-full border-2 border-[#0A26C7]/20 bg-[#FEFEFE] p-4 text-center shadow-[0_22px_50px_-20px_rgba(10,38,199,0.28)]">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3F5296]">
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
                      <div className="font-display text-5xl font-extrabold leading-none tracking-[-0.05em] text-[#0A26C7]">
                        {current.number}
                      </div>
                      <div className="mt-1.5 font-mono text-[10.5px] font-semibold text-[#3F5296]">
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
                  <motion.button
                    key={step.number}
                    type="button"
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setActiveIdx(idx)}
                    style={{ left: `${xPct}%`, top: `${yPct}%` }}
                    aria-label={`Select step ${step.number}: ${step.title}`}
                    aria-pressed={active}
                    className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-[12px] font-bold transition-colors ${
                      active
                        ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE] shadow-[0_10px_24px_-8px_rgba(10,38,199,0.65)]'
                        : 'border-[#B8C9F7] bg-[#FEFEFE] text-[#0A26C7] hover:border-[#0A26C7]'
                    }`}
                  >
                    {step.number}
                  </motion.button>
                );
              })}
            </div>
          </Reveal>

          {/* Right Accordion Cards */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-[#D3DFFA] overflow-hidden rounded-[28px] border border-[#D3DFFA] bg-[#FEFEFE] shadow-[0_18px_50px_-30px_rgba(10,38,199,0.2)]">
              {PROCESS_STEPS.map((step, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full cursor-pointer flex-col gap-3 p-5 text-left transition-colors sm:p-6 ${
                      active
                        ? 'bg-[#EEF3FF] text-[#0B1A5B]'
                        : 'bg-[#FEFEFE] text-[#0B1A5B] hover:bg-[#F7F9FF]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-xl font-mono text-[11.5px] font-bold ${
                            active
                              ? 'bg-[#0A26C7] text-[#FEFEFE]'
                              : 'bg-[#E9F0FF] text-[#0A26C7]'
                          }`}
                        >
                          {step.number}
                        </span>
                        <h3 className="font-display text-lg font-bold tracking-[-0.02em] sm:text-2xl">
                          {step.title}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                          active
                            ? 'border-[#0A26C7]/25 bg-[#FEFEFE] text-[#0A26C7]'
                            : 'border-[#D3DFFA] text-[#3F5296]'
                        }`}
                      >
                        {step.duration}
                        <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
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
                          <p className="pt-1 text-[14.5px] leading-relaxed text-[#3F5296]">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
