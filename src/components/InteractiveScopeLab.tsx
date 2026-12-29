import { useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface InteractiveScopeLabProps {
  onLaunchScope: (tierId: string, summaryNote: string) => void;
}

interface LabModule {
  id: string;
  label: string;
  desc: string;
  days: number;
}

const LAB_MODULES: LabModule[] = [
  { id: 'brand-ui', label: 'Custom Layout & UI Specs', desc: 'Mobile-first hierarchy, typography & real content structure', days: 4 },
  { id: 'menu-booking', label: 'Searchable Menu / Booking', desc: 'Categorized catalog, Veg/Non-Veg filters & table form', days: 3 },
  { id: 'whatsapp', label: 'WhatsApp Pre-Order Flow', desc: 'Bill estimator & pre-filled WhatsApp checkout handoff', days: 2 },
  { id: 'ecommerce', label: 'Store & UPI / Razorpay', desc: 'Shopify or WooCommerce catalog, cart & GST invoice setup', days: 5 },
  { id: 'seo', label: 'Technical SEO & Vitals', desc: 'WebP media, canonical, OG tags, JSON-LD & Search Console', days: 2 },
  { id: 'custom-portal', label: 'Internal Dashboard / Sync', desc: 'Staff auth portal, ticket views & Google Sheets API sync', days: 6 },
];

/**
 * Interactive Scope Lab preserved from core Studio Aisehi offering:
 * lets prospective clients assemble required modules and launch a pre-filled brief
 * tied to 40 / 30 / 30 milestone billing.
 */
export function InteractiveScopeLab({ onLaunchScope }: InteractiveScopeLabProps) {
  const [viewMode, setViewMode] = useState<'after' | 'before'>('after');
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'brand-ui',
    'menu-booking',
    'whatsapp',
    'seo',
  ]);

  const toggleModule = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const calc = useMemo(() => {
    const active = LAB_MODULES.filter((m) => selectedIds.includes(m.id));
    const days = Math.max(5, active.reduce((sum, m) => sum + m.days, 0));

    let tierId = 'starter';
    let tierLabel = 'Starter Build';
    if (selectedIds.includes('custom-portal')) {
      tierId = 'custom-app';
      tierLabel = 'Custom App';
    } else if (selectedIds.includes('ecommerce')) {
      tierId = 'ecommerce';
      tierLabel = 'E-Commerce Store';
    } else if (active.length >= 3) {
      tierId = 'growth';
      tierLabel = 'Growth Website';
    }

    return {
      active,
      tierLabel,
      daysLabel: `${days}–${days + 3} days`,
      tierId,
    };
  }, [selectedIds]);

  const handleLaunch = () => {
    const lines = [
      `Scope Lab Summary — ${calc.tierLabel}`,
      `Estimated timeline: ${calc.daysLabel}`,
      `Billing: 40% kickoff / 30% staging / 30% launch`,
      `Selected modules: ${calc.active.map((m) => m.label).join(', ')}`,
    ];
    onLaunchScope(calc.tierId, lines.join('\n'));
  };

  return (
    <section
      id="lab"
      className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#EEF2FE] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#C5D4F8] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
              04 / Interactive Scope Lab
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#0B1A5B] sm:text-5xl">
              Pick the modules you{' '}
              <span
                className="font-normal italic tracking-[-0.015em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                actually
              </span>{' '}
              need.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F5296]">
              Assemble a realistic build list, see the estimated timeline, and send it
              straight into WhatsApp, Instagram DM, or email.
            </p>
          </div>

          <div
            className="inline-flex w-fit rounded-lg border border-[#C5D4F8] bg-[#FEFEFE] p-1"
            role="tablist"
            aria-label="Compare Instagram bio vs dedicated website"
          >
            {(
              [
                { id: 'before', label: 'IG Bio Only' },
                { id: 'after', label: 'With Dedicated Site' },
              ] as const
            ).map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(tab.id)}
                  className={`cursor-pointer rounded-md px-3.5 py-1.5 font-mono text-[11.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#0A26C7] text-[#FEFEFE]'
                      : 'text-[#1D3078] hover:text-[#0A26C7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Quiet editorial comparison strip */}
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {(viewMode === 'before'
            ? [
                { n: '01', title: 'Repeated DM replies', body: 'Visitors ask for prices, menu images, or hours manually and drop off while waiting.' },
                { n: '02', title: 'Hard to find on Google', body: 'Local searches for your cafe or service rarely rank an Instagram handle alone.' },
                { n: '03', title: 'Incomplete orders', body: 'Screenshots and back-and-forth chats miss quantities, timing, or delivery notes.' },
              ]
            : [
                { n: '01', title: 'Self-serve menu & info', body: 'Prices, photos, hours, and directions open directly from the bio link.' },
                { n: '02', title: 'Searchable domain', body: 'Canonical pages, schema markup, and fast WebP assets make Google indexing straightforward.' },
                { n: '03', title: 'Structured WhatsApp handoff', body: 'Pre-filled order trays and reservation requests arrive ready to confirm.' },
              ]
          ).map((card) => (
            <div
              key={`${viewMode}-${card.n}`}
              className={`rounded-xl border p-4.5 ${
                viewMode === 'after'
                  ? 'border-[#0A26C7]/25 bg-[#FEFEFE]'
                  : 'border-[#C5D4F8] bg-[#F7F9FF]'
              }`}
            >
              <div className="font-mono text-[10.5px] font-semibold text-[#0A26C7]">
                {viewMode === 'after' ? 'AFTER' : 'BEFORE'} · {card.n}
              </div>
              <h3 className="mt-1.5 font-display text-[17px] font-bold text-[#0B1A5B]">
                {card.title}
              </h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#3F5296]">{card.body}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric 7 + 5 Configurator */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="divide-y divide-[#D3DFFA] overflow-hidden rounded-xl border border-[#C5D4F8] bg-[#FEFEFE] lg:col-span-7">
            {LAB_MODULES.map((mod) => {
              const active = selectedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  aria-pressed={active}
                  className={`flex w-full cursor-pointer items-start justify-between gap-4 p-4.5 text-left transition-colors ${
                    active ? 'bg-[#F0F5FF]' : 'bg-[#FEFEFE] hover:bg-[#F7F9FF]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        active
                          ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE]'
                          : 'border-[#B5C6F3] bg-[#FEFEFE] text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <div>
                      <div className="font-display text-[15.5px] font-bold text-[#0B1A5B]">
                        {mod.label}
                      </div>
                      <p className="mt-0.5 text-[13px] text-[#3F5296]">{mod.desc}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#0A26C7]">
                    +{mod.days}d
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#0A26C7] bg-[#0A26C7] p-6 text-[#FEFEFE] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#FEFEFE]/75">
                <span>Selected Scope</span>
                <span>{calc.active.length} modules</span>
              </div>

              <div className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em]">
                {calc.tierLabel}
              </div>
              <div className="mt-1 font-mono text-[12px] text-[#FEFEFE]/85">
                Estimated timeline: {calc.daysLabel}
              </div>

              <ul className="mt-5 space-y-2 border-t border-[#FEFEFE]/20 pt-4 text-[13.5px]">
                {calc.active.map((mod) => (
                  <li key={mod.id} className="flex items-center justify-between gap-2">
                    <span className="truncate">{mod.label}</span>
                    <span className="shrink-0 font-mono text-[11px] text-[#FEFEFE]/75">
                      {mod.days}d
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid grid-cols-3 gap-2 rounded-lg border border-[#FEFEFE]/20 bg-[#FEFEFE]/10 p-3 text-center font-mono text-[11px]">
                <div>
                  <div className="text-[15px] font-bold">40%</div>
                  <div className="text-[#FEFEFE]/75">Kickoff</div>
                </div>
                <div className="border-x border-[#FEFEFE]/20">
                  <div className="text-[15px] font-bold">30%</div>
                  <div className="text-[#FEFEFE]/75">Staging</div>
                </div>
                <div>
                  <div className="text-[15px] font-bold">30%</div>
                  <div className="text-[#FEFEFE]/75">Launch</div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleLaunch}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FEFEFE] px-5 py-3.5 text-[14px] font-bold text-[#0A26C7] transition-colors hover:bg-[#EDF2FE]"
              >
                <span>Send This Scope</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <p className="mt-2.5 text-center font-mono text-[10.5px] text-[#FEFEFE]/75">
                Pre-fills WhatsApp, Instagram DM, or Email with your selection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
