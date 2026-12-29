import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle, Send, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface ProjectBriefModalProps {
  open: boolean;
  initialTier?: string;
  initialNote?: string;
  onClose: () => void;
}

const BUSINESS_TYPES = [
  'Cafe / Restaurant',
  'Startup / SaaS',
  'Local Business',
  'E-Commerce',
  'Personal Brand',
  'Other',
];

const PACKAGE_OPTIONS = [
  { id: 'starter', label: 'Starter', range: 'Landing / Menu' },
  { id: 'growth', label: 'Growth', range: 'Brand Website' },
  { id: 'ecommerce', label: 'E-Commerce', range: 'Online Store' },
  { id: 'custom-app', label: 'Custom App', range: 'Portal / SaaS' },
];

const FEATURE_OPTIONS = [
  'Online Menu / Catalog',
  'WhatsApp Ordering',
  'Table / Call Booking',
  'Razorpay / UPI Payments',
  'Technical SEO & Schema',
  'Staff Dashboard / Sheets Sync',
];

export function ProjectBriefModal({
  open,
  initialTier,
  initialNote,
  onClose,
}: ProjectBriefModalProps) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [selectedTier, setSelectedTier] = useState(initialTier ?? 'growth');
  const [features, setFeatures] = useState<string[]>(['Technical SEO & Schema']);
  const [notes, setNotes] = useState(initialNote ?? '');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  const toggleFeature = (feature: string) => {
    setFeatures((prev) =>
      prev.includes(feature) ? prev.filter((item) => item !== feature) : [...prev, feature]
    );
  };

  const activePackage =
    PACKAGE_OPTIONS.find((pkg) => pkg.id === selectedTier) ?? PACKAGE_OPTIONS[1];

  const briefText = useMemo(() => {
    const lines = [
      'Hi Studio Aisehi! I would like to scope a WEBSITE project.',
      '',
      `Name: ${name.trim() || '—'}`,
      `Brand / IG Handle: ${business.trim() || '—'}`,
      `Business Type: ${businessType}`,
      `Build Track: ${activePackage.label} (${activePackage.range})`,
      `Billing Terms: 40% kickoff / 30% staging / 30% launch`,
      `Features: ${features.length > 0 ? features.join(', ') : 'To be discussed'}`,
      notes.trim() ? `\nScope Details:\n${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }, [name, business, businessType, activePackage, features, notes]);

  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    briefText
  )}`;
  const mailtoUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Website Project Brief — ${business.trim() || activePackage.label}`
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
        >
          <motion.button
            type="button"
            aria-label="Close project brief modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 cursor-pointer bg-[#141413]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#DCD6CA] bg-[#F6F4EF] text-[#141413]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#DCD6CA] bg-[#F6F4EF]/96 px-5 py-3.5 backdrop-blur-xs sm:px-6">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                  Studio Aisehi · Project Brief (40 / 30 / 30 Milestones)
                </p>
                <h2
                  id="brief-modal-title"
                  className="font-kinetic-bold mt-0.5 text-xl tracking-[-0.02em] text-[#141413] sm:text-2xl"
                >
                  Tell us what you are building
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded border border-[#DCD6CA] text-[#141413] transition-colors hover:border-[#141413]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5 p-5 sm:px-6 sm:py-4.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[12px] font-semibold text-[#141413]">Your Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="mt-1 w-full rounded border border-[#DCD6CA] bg-[#ECE8DF]/50 px-3.5 py-2 text-[14px] text-[#141413] placeholder:text-[#5C5B56]/70 focus:border-[#1E40AF] focus:bg-[#F6F4EF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF]"
                  />
                </label>

                <label className="block">
                  <span className="text-[12px] font-semibold text-[#141413]">
                    Brand Name / Instagram Handle
                  </span>
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. @yourbrand"
                    className="mt-1 w-full rounded border border-[#DCD6CA] bg-[#ECE8DF]/50 px-3.5 py-2 text-[14px] text-[#141413] placeholder:text-[#5C5B56]/70 focus:border-[#1E40AF] focus:bg-[#F6F4EF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF]"
                  />
                </label>
              </div>

              <div>
                <span className="text-[12px] font-semibold text-[#141413]">Business Type</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {BUSINESS_TYPES.map((type) => {
                    const active = businessType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setBusinessType(type)}
                        className={`cursor-pointer rounded border px-3 py-1 text-[12px] font-medium transition-colors ${
                          active
                            ? 'border-[#141413] bg-[#141413] text-[#F6F4EF]'
                            : 'border-[#DCD6CA] bg-[#F6F4EF] text-[#5C5B56] hover:border-[#141413] hover:text-[#141413]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-[12px] font-semibold text-[#141413]">Build Track</span>
                <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PACKAGE_OPTIONS.map((pkg) => {
                    const active = selectedTier === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedTier(pkg.id)}
                        className={`flex cursor-pointer flex-col justify-between rounded border p-2.5 text-left transition-colors ${
                          active
                            ? 'border-[#1E40AF] bg-[#1E40AF] text-[#F6F4EF]'
                            : 'border-[#DCD6CA] bg-[#ECE8DF]/55 text-[#141413] hover:border-[#141413]'
                        }`}
                      >
                        <div className="whitespace-nowrap text-[12.5px] font-semibold">
                          {pkg.label}
                        </div>
                        <div
                          className={`mt-0.5 font-mono text-[10.5px] ${
                            active ? 'text-[#F6F4EF]/85' : 'text-[#5C5B56]'
                          }`}
                        >
                          {pkg.range}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-[12px] font-semibold text-[#141413]">
                  Key Features Needed
                </span>
                <div className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
                  {FEATURE_OPTIONS.map((feature) => {
                    const checked = features.includes(feature);
                    return (
                      <button
                        key={feature}
                        type="button"
                        onClick={() => toggleFeature(feature)}
                        className={`flex cursor-pointer items-center gap-2.5 rounded border px-3 py-1.5 text-left text-[12.5px] font-medium transition-colors ${
                          checked
                            ? 'border-[#1E40AF]/60 bg-[#ECE8DF] text-[#141413]'
                            : 'border-[#DCD6CA] bg-[#F6F4EF] text-[#5C5B56] hover:border-[#141413]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#1E40AF] bg-[#1E40AF] text-[#F6F4EF]'
                              : 'border-[#DCD6CA] bg-[#F6F4EF]'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                        {feature}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block">
                <span className="text-[12px] font-semibold text-[#141413]">
                  Scope Notes / Reference Links
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share reference sites, deadlines, or existing domain..."
                  className="mt-1 w-full resize-none rounded border border-[#DCD6CA] bg-[#ECE8DF]/50 px-3.5 py-2 text-[13px] text-[#141413] placeholder:text-[#5C5B56]/70 focus:border-[#1E40AF] focus:bg-[#F6F4EF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF]"
                />
              </label>

              <div className="rounded-lg border border-[#141413] bg-[#141413] p-4 text-[#F6F4EF]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DCD6CA]">
                      Ready to send · Custom quote
                    </div>
                    <div className="font-kinetic-bold mt-0.5 text-[17px]">
                      {activePackage.label} — {activePackage.range}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#DCD6CA]">
                    <span className="h-2 w-2 rounded-full bg-[#166534]" aria-hidden="true" />
                    Direct developer reply
                  </span>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded bg-[#1E40AF] px-3.5 py-2.5 text-[13px] font-semibold text-[#F6F4EF] hover:bg-[#17338D]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Send WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded border border-[#F6F4EF]/30 bg-[#F6F4EF]/10 px-3.5 py-2.5 text-[13px] font-semibold text-[#F6F4EF] hover:bg-[#F6F4EF]/20"
                  >
                    {copied ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
                    {copied ? 'Copied!' : 'Copy IG Brief'}
                  </button>

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded border border-[#F6F4EF]/25 px-3.5 py-2.5 text-[13px] font-semibold text-[#F6F4EF] hover:bg-[#F6F4EF]/10"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    Send Email
                  </a>
                </div>

                {copied && (
                  <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#F6F4EF]">
                    <Send className="h-3.5 w-3.5" />
                    Copied! Paste in a DM to{' '}
                    <a
                      href={STUDIO_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2"
                    >
                      @studioaisehi
                    </a>
                    .
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
