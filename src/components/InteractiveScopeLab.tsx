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
      className="scroll-mt-24 border-b border-[#DCD6CA] bg-[#ECE8DF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#DCD6CA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
              04 / Interactive Scope Lab
            </span>
            <h2 className="font-kinetic-bold mt-2.5 text-3xl leading-[1.08] tracking-[-0.025em] text-[#141413] sm:text-5xl">
              Pick the modules you <span className="italic font-normal">actually</span> need.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C5B56]">
              Assemble a realistic scope, review the estimated delivery window, and send it
              straight into WhatsApp, Instagram DM, or email.
            </p>
          </div>

          <div
            className="inline-flex w-fit rounded-md border border-[#DCD6CA] bg-[#F6F4EF] p-0.5"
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
                  className={`cursor-pointer rounded px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? 'bg-[#141413] text-[#F6F4EF]'
                      : 'text-[#5C5B56] hover:text-[#141413]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {(viewMode === 'before'
            ? [
                { n: '01', title: 'Repeated DM replies', body: 'Visitors ask for prices, menu images, or hours manually and drop off while waiting.' },
                { n: '02', title: 'Hard to find on Google', body: 'Local searches for your cafe or service rarely rank an Instagram handle alone.' },
                { n: '03', title: 'Incomplete orders', body: 'Screenshots and back-and-forth chats miss quantities, timing, or delivery notes.' },
              ]
            : [
                { n: '01', title: 'Self-serve menu & info', body: 'Prices, photos, hours, and directions open directly from the bio link.' },
                { n: '02', title: 'Searchable domain', body: 'Canonical pages, schema markup, and compressed WebP assets index cleanly.' },
                { n: '03', title: 'Structured WhatsApp handoff', body: 'Pre-filled order trays and reservation requests arrive ready to confirm.' },
              ]
          ).map((card) => (
            <div
              key={`${viewMode}-${card.n}`}
              className={`rounded-lg border p-4.5 ${
                viewMode === 'after'
                  ? 'border-[#141413]/25 bg-[#F6F4EF]'
                  : 'border-[#DCD6CA] bg-[#ECE8DF]'
              }`}
            >
              <div className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#5C5B56]">
                {viewMode === 'after' ? 'After' : 'Before'} · {card.n}
              </div>
              <h3 className="font-kinetic-bold mt-1.5 text-[17px] text-[#141413]">
                {card.title}
              </h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#5C5B56]">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="divide-y divide-[#DCD6CA] overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#F6F4EF] lg:col-span-7">
            {LAB_MODULES.map((mod) => {
              const active = selectedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  aria-pressed={active}
                  className={`flex w-full cursor-pointer items-start justify-between gap-4 p-4.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF] ${
                    active ? 'bg-[#ECE8DF]/75' : 'bg-[#F6F4EF] hover:bg-[#ECE8DF]/40'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        active
                          ? 'border-[#1E40AF] bg-[#1E40AF] text-[#F6F4EF]'
                          : 'border-[#DCD6CA] bg-[#F6F4EF] text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                    </span>
                    <div>
                      <div className="font-sans text-[15px] font-semibold text-[#141413]">
                        {mod.label}
                      </div>
                      <p className="mt-0.5 text-[13px] text-[#5C5B56]">{mod.desc}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#5C5B56]">
                    +{mod.days}d
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#141413] bg-[#141413] p-6 text-[#F6F4EF] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#DCD6CA]">
                <span>Selected Scope</span>
                <span>{calc.active.length} modules</span>
              </div>

              <div className="font-kinetic-bold mt-4 text-3xl tracking-[-0.025em]">
                {calc.tierLabel}
              </div>
              <div className="mt-1 font-mono text-[12px] text-[#DCD6CA]">
                Estimated launch: {calc.daysLabel}
              </div>

              <ul className="mt-5 space-y-2 border-t border-[#F6F4EF]/15 pt-4 text-[13.5px]">
                {calc.active.map((mod) => (
                  <li key={mod.id} className="flex items-center justify-between gap-2">
                    <span className="truncate text-[#F6F4EF]/95">{mod.label}</span>
                    <span className="shrink-0 font-mono text-[11px] text-[#DCD6CA]">
                      {mod.days}d
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid grid-cols-3 gap-2 rounded border border-[#F6F4EF]/20 bg-[#F6F4EF]/5 p-3 text-center font-mono text-[11px]">
                <div>
                  <div className="text-[15px] font-semibold">40%</div>
                  <div className="text-[#DCD6CA]">Kickoff</div>
                </div>
                <div className="border-x border-[#F6F4EF]/20">
                  <div className="text-[15px] font-semibold">30%</div>
                  <div className="text-[#DCD6CA]">Staging</div>
                </div>
                <div>
                  <div className="text-[15px] font-semibold">30%</div>
                  <div className="text-[#DCD6CA]">Launch</div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleLaunch}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1E40AF] px-5 py-3 text-[14px] font-semibold text-[#F6F4EF] transition-colors hover:bg-[#17338D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF]"
              >
                <span>Send This Scope</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <p className="mt-2.5 text-center font-mono text-[10.5px] text-[#DCD6CA]">
                Pre-fills WhatsApp, Instagram DM, or Email with your selection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
