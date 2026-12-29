import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Layers, Sparkles } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface InteractiveScopeLabProps {
  currency: 'INR' | 'USD';
  onLaunchScope: (tierId: string, summaryNote: string) => void;
}

interface LabModule {
  id: string;
  label: string;
  desc: string;
  inr: number;
  usd: number;
  days: number;
}

const LAB_MODULES: LabModule[] = [
  { id: 'brand-ui', label: 'Custom UI & Design System', desc: 'Handcrafted layout, typography & mobile UX', inr: 12000, usd: 170, days: 4 },
  { id: 'menu-booking', label: 'Interactive Menu / Booking', desc: 'Searchable catalog & reservation form', inr: 7000, usd: 100, days: 3 },
  { id: 'whatsapp', label: 'WhatsApp Ordering Flow', desc: 'Live pre-order tray & instant bill message', inr: 5000, usd: 70, days: 2 },
  { id: 'ecommerce', label: 'Store & UPI / Razorpay', desc: 'Shopify/WooCommerce cart + shipping sync', inr: 14000, usd: 195, days: 5 },
  { id: 'seo', label: 'Technical SEO & Schema', desc: 'Speed <1s, Google Maps & Search Console', inr: 4500, usd: 65, days: 2 },
  { id: 'custom-portal', label: 'Custom Dashboard & Portals', desc: 'Admin tools, Sheets API sync & workflow apps', inr: 18000, usd: 250, days: 6 },
];

/**
 * Light-mode Studio Scope Lab:
 * 1) IG Bio Only vs Studio Aisehi website comparison
 * 2) Live scope configurator computing timeline & range
 */
export function InteractiveScopeLab({
  currency,
  onLaunchScope,
}: InteractiveScopeLabProps) {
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
    const minInr = active.reduce((sum, m) => sum + m.inr, 0);
    const maxInr = Math.round((minInr * 1.25) / 1000) * 1000;
    const minUsd = active.reduce((sum, m) => sum + m.usd, 0);
    const maxUsd = Math.round((minUsd * 1.25) / 10) * 10;
    const days = Math.max(5, active.reduce((sum, m) => sum + m.days, 0));

    let tierId = 'starter';
    if (selectedIds.includes('custom-portal')) tierId = 'custom-app';
    else if (selectedIds.includes('ecommerce')) tierId = 'ecommerce';
    else if (minInr >= 19000) tierId = 'growth';

    return {
      active,
      priceLabel:
        currency === 'INR'
          ? `₹${minInr.toLocaleString('en-IN')} – ₹${maxInr.toLocaleString('en-IN')}`
          : `$${minUsd} – $${maxUsd}`,
      daysLabel: `${days}–${days + 3} Days`,
      tierId,
    };
  }, [selectedIds, currency]);

  const handleLaunch = () => {
    const names = calc.active.map((m) => m.label).join(', ');
    onLaunchScope(
      calc.tierId,
      `Scope Lab Selection (${calc.priceLabel}, ${calc.daysLabel}): ${names}`
    );
  };

  return (
    <section
      id="lab"
      className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#FEFEFE] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
              04 / Studio Scope Lab
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1A5B] sm:text-5xl">
              Architect your{' '}
              <span
                className="font-normal italic tracking-[-0.02em] text-[#0A26C7]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                blueprint
              </span>{' '}
              live.
            </h2>
          </div>

          <div
            className="inline-flex w-fit rounded-full border border-[#C5D4F8] bg-[#F4F7FF] p-1"
            role="tablist"
            aria-label="Compare Instagram bio vs Studio Aisehi website"
          >
            {(
              [
                { id: 'before', label: 'IG Bio Only' },
                { id: 'after', label: 'With Studio Aisehi' },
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
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11.5px] font-semibold transition-colors ${
                    active ? 'text-[#FEFEFE]' : 'text-[#0B1A5B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sa-lab-toggle"
                      className="absolute inset-0 rounded-full bg-[#0A26C7]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Before / After Comparison Cards */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {(viewMode === 'before'
            ? [
                { step: '01', title: '“Price? Menu?” DMs', body: 'Visitors ask the same questions manually and drop off if replies take hours.' },
                { step: '02', title: 'Invisible on Google', body: 'People searching “best café / brand near me” never discover your Instagram page.' },
                { step: '03', title: 'Messy Order Flow', body: 'Screenshots, missing details, and no clear bill estimate or reservation slot.' },
              ]
            : [
                { step: '01', title: 'Instant Bio-to-Action', body: 'Interactive menu, real reels, offers & pricing load fast on every phone.' },
                { step: '02', title: 'Google + Maps Ready', body: 'Clean schema, fast Core Web Vitals & local SEO bring steady organic traffic.' },
                { step: '03', title: '2-Tap Bookings & Orders', body: 'Pre-filled WhatsApp orders, table reservations & live payment flows run 24/7.' },
              ]
          ).map((card) => (
            <motion.div
              key={`${viewMode}-${card.step}`}
              initial={{ opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`rounded-2xl border p-5 ${
                viewMode === 'after'
                  ? 'border-[#0A26C7]/25 bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] text-[#FEFEFE] shadow-[0_16px_34px_-22px_rgba(10,38,199,0.55)]'
                  : 'border-[#D3DFFA] bg-[#F4F7FF] text-[#0B1A5B]'
              }`}
            >
              <div
                className={`font-mono text-[11px] font-bold ${
                  viewMode === 'after' ? 'text-[#FEFEFE]/80' : 'text-[#0A26C7]'
                }`}
              >
                {viewMode === 'after' ? 'AFTER · ' : 'BEFORE · '}
                {card.step}
              </div>
              <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em]">
                {card.title}
              </h3>
              <p
                className={`mt-1.5 text-[13.5px] leading-relaxed ${
                  viewMode === 'after' ? 'text-[#FEFEFE]/90' : 'text-[#3F5296]'
                }`}
              >
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Live Configurator Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {LAB_MODULES.map((mod) => {
              const active = selectedIds.includes(mod.id);
              return (
                <motion.button
                  key={mod.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleModule(mod.id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4.5 text-left transition-colors ${
                    active
                      ? 'border-[#0A26C7] bg-[#EBF1FF] text-[#0B1A5B] shadow-[0_12px_28px_-20px_rgba(10,38,199,0.45)]'
                      : 'border-[#D3DFFA] bg-[#FEFEFE] text-[#0B1A5B] hover:border-[#0A26C7]/60 hover:bg-[#F7F9FF]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-display text-[16px] font-bold tracking-[-0.02em]">
                        {mod.label}
                      </div>
                      <p className="mt-1 text-[12.5px] leading-snug text-[#3F5296]">
                        {mod.desc}
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        active
                          ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE]'
                          : 'border-[#C5D4F8] bg-[#FEFEFE] text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#D3DFFA] pt-2.5 font-mono text-[11px] font-semibold text-[#0A26C7]">
                    <span>
                      {currency === 'INR'
                        ? `+₹${mod.inr.toLocaleString('en-IN')}`
                        : `+$${mod.usd}`}
                    </span>
                    <span className="text-[#3F5296]">+{mod.days}d</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Crisp Light-Framed Cobalt Blueprint Receipt */}
          <div className="flex flex-col justify-between rounded-[26px] border border-[#0A26C7]/25 bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] p-6 text-[#FEFEFE] shadow-[0_24px_56px_-26px_rgba(10,38,199,0.55)] lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#FEFEFE]/80">
                  <Layers className="h-3.5 w-3.5" />
                  Live Blueprint
                </span>
                <span className="rounded-full border border-[#FEFEFE]/30 bg-[#FEFEFE]/10 px-2.5 py-0.5 font-mono text-[10px]">
                  {calc.active.length} modules
                </span>
              </div>

              <div className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em]">
                {calc.priceLabel}
              </div>
              <div className="mt-1 font-mono text-[12px] text-[#FEFEFE]/80">
                Estimated launch: {calc.daysLabel}
              </div>

              <ul className="mt-5 space-y-2 border-t border-[#FEFEFE]/25 pt-4">
                {calc.active.map((mod) => (
                  <li
                    key={mod.id}
                    className="flex items-center justify-between text-[13px] text-[#FEFEFE]/95"
                  >
                    <span className="truncate pr-2">● {mod.label}</span>
                    <span className="shrink-0 font-mono text-[11px] text-[#FEFEFE]/75">
                      {mod.days}d
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleLaunch}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FEFEFE] px-5 py-3.5 text-[14px] font-bold text-[#0A26C7] shadow-md"
              >
                <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                <span>Send This Scope</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>
              <p className="mt-2.5 text-center font-mono text-[10px] text-[#FEFEFE]/80">
                40 / 30 / 30 milestones · 100% source ownership
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
