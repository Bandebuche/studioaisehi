import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';
import { Reveal } from './MotionPrimitives';

/**
 * Restrained light orbital build-cycle viewer highlighting 40 / 30 / 30 milestone billing.
 */
export function OrbitalProcessDial() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx] ?? PROCESS_STEPS[0];

  const nodeAngles = [-90, 0, 90, 180];
  const radius = 144;
  const center = 180;

  return (
    <section
      id="process"
      className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#FEFEFE] py-20 text-[#0B1A5B] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#D3DFFA] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
              05 / Build Process &amp; Milestones
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Clear phases,{' '}
              <span
                className="font-normal italic tracking-[-0.015em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                40 / 30 / 30
              </span>{' '}
              billing.
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#3F5296]">
            Select any phase to inspect deliverables and when each milestone invoice applies.
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[340px]">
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
                  stroke="#C5D4F8"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <circle
                  cx={center}
                  cy={center}
                  r="98"
                  fill="#F2F6FF"
                  stroke="#D3DFFA"
                  strokeWidth="1"
                />
              </svg>

              {/* HTML/CSS rotating arm — guaranteed exact center pivot in every browser */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: activeIdx * 90 }}
                transition={{ type: 'spring', damping: 28, stiffness: 180 }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  className="absolute left-1/2 -translate-x-1/2 bg-[#0A26C7]"
                  style={{
                    bottom: '50%',
                    width: '2px',
                    height: `${(radius / 360) * 100}%`,
                  }}
                />
                <span
                  className="absolute left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FEFEFE] bg-[#0A26C7]"
                  style={{ top: `${((center - radius) / 360) * 100}%` }}
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-[156px] w-[156px] flex-col items-center justify-center rounded-full border border-[#C5D4F8] bg-[#FEFEFE] p-4 text-center shadow-[0_14px_34px_-18px_rgba(10,38,199,0.28)]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#3F5296]">
                    Phase
                  </span>
                  <div className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-[#0A26C7]">
                    {current.number}
                  </div>
                  <div className="mt-1 font-mono text-[10.5px] font-semibold text-[#3F5296]">
                    {current.duration}
                  </div>
                </div>
              </div>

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
                    aria-label={`Select step ${step.number}: ${step.title}`}
                    aria-pressed={active}
                    className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-[11.5px] font-bold transition-colors ${
                      active
                        ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE]'
                        : 'border-[#C5D4F8] bg-[#FEFEFE] text-[#0A26C7] hover:border-[#0A26C7]'
                    }`}
                  >
                    {step.number}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#D3DFFA] overflow-hidden rounded-xl border border-[#C5D4F8] bg-[#FEFEFE] lg:col-span-7">
            {PROCESS_STEPS.map((step, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full cursor-pointer flex-col gap-2.5 p-5 text-left transition-colors ${
                    active ? 'bg-[#F0F5FF]' : 'bg-[#FEFEFE] hover:bg-[#F7F9FF]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                          active
                            ? 'bg-[#0A26C7] text-[#FEFEFE]'
                            : 'bg-[#E9F0FF] text-[#0A26C7]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#0B1A5B] sm:text-xl">
                        {step.title}
                      </h3>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#3F5296]">
                      {step.duration}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  {active && (
                    <div className="pl-10">
                      <p className="text-[14px] leading-relaxed text-[#3F5296]">
                        {step.summary}
                      </p>
                      <p className="mt-2.5 font-mono text-[11px] font-semibold text-[#0A26C7]">
                        Outputs: {step.outputs.join(' · ')}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
