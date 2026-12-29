import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';
import { Reveal } from './MotionPrimitives';

export function OrbitalProcessDial() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx] ?? PROCESS_STEPS[0];

  const nodeAngles = [-90, 0, 90, 180];
  const radius = 140;
  const center = 180;

  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-[#DCD6CA] bg-[#F6F4EF] py-20 text-[#141413] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#DCD6CA] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
              05 / Build Process &amp; Milestones
            </span>
            <h2 className="font-kinetic-bold mt-2.5 text-3xl leading-[1.08] tracking-[-0.025em] sm:text-5xl">
              Clear phases, <span className="italic font-normal">40 / 30 / 30</span> billing.
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#5C5B56]">
            Select any phase to inspect exact deliverables and milestone checkpoints.
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[330px]">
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
                  stroke="#DCD6CA"
                  strokeWidth="1.25"
                  strokeDasharray="4 5"
                />
                <circle
                  cx={center}
                  cy={center}
                  r="96"
                  fill="#ECE8DF"
                  stroke="#DCD6CA"
                  strokeWidth="1"
                />
              </svg>

              <motion.div
                aria-hidden="true"
                animate={{ rotate: activeIdx * 90 }}
                transition={{ type: 'spring', damping: 28, stiffness: 180 }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  className="absolute left-1/2 -translate-x-1/2 bg-[#141413]"
                  style={{
                    bottom: '50%',
                    width: '1.5px',
                    height: `${(radius / 360) * 100}%`,
                  }}
                />
                <span
                  className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F6F4EF] bg-[#1E40AF]"
                  style={{ top: `${((center - radius) / 360) * 100}%` }}
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-[150px] w-[150px] flex-col items-center justify-center rounded-full border border-[#DCD6CA] bg-[#F6F4EF] p-4 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5C5B56]">
                    Phase
                  </span>
                  <div className="font-display text-5xl font-bold leading-none text-[#141413]">
                    {current.number}
                  </div>
                  <div className="mt-1 font-mono text-[10.5px] text-[#5C5B56]">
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
                    className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border font-mono text-[11.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] ${
                      active
                        ? 'border-[#1E40AF] bg-[#1E40AF] text-[#F6F4EF]'
                        : 'border-[#DCD6CA] bg-[#F6F4EF] text-[#141413] hover:border-[#141413]'
                    }`}
                  >
                    {step.number}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#DCD6CA] overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#F6F4EF] lg:col-span-7">
            {PROCESS_STEPS.map((step, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full cursor-pointer flex-col gap-2 p-5 text-left transition-colors ${
                    active ? 'bg-[#ECE8DF]/75' : 'bg-[#F6F4EF] hover:bg-[#ECE8DF]/35'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded border font-mono text-[11px] font-semibold ${
                          active
                            ? 'border-[#1E40AF] bg-[#1E40AF] text-[#F6F4EF]'
                            : 'border-[#DCD6CA] bg-[#ECE8DF] text-[#141413]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <h3 className="font-kinetic-bold text-lg text-[#141413] sm:text-xl">
                        {step.title}
                      </h3>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#5C5B56]">
                      {step.duration}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  {active && (
                    <div className="pl-10">
                      <p className="text-[14px] leading-relaxed text-[#5C5B56]">
                        {step.summary}
                      </p>
                      <p className="mt-2.5 font-mono text-[11px] font-medium text-[#141413]">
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
