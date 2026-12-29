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
  'Local SEO & Google Maps',
  'Custom Admin / Dashboard',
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
  const [features, setFeatures] = useState<string[]>(['Local SEO & Google Maps']);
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
      'Hi Studio Aisehi! I want to build a WEBSITE.',
      '',
      `Name: ${name.trim() || '—'}`,
      `Brand / IG Handle: ${business.trim() || '—'}`,
      `Business Type: ${businessType}`,
      `Package: ${activePackage.label} (${activePackage.range})`,
      `Features: ${features.length > 0 ? features.join(', ') : 'To be discussed'}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }, [name, business, businessType, activePackage, features, notes]);

  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    briefText
  )}`;
  const mailtoUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `New Website Inquiry — ${business.trim() || activePackage.label}`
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
            className="fixed inset-0 cursor-pointer bg-[#0B1A5B]/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#C5D4F8] bg-[#FEFEFE] text-[#0B1A5B] shadow-[0_32px_90px_-24px_rgba(10,38,199,0.38)]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#CBD3F6] bg-[#FEFEFE]/95 px-5 py-3 backdrop-blur-md sm:px-6">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                  Studio Aisehi · Project Brief
                </p>
                <h2
                  id="brief-modal-title"
                  className="mt-0.5 text-xl font-extrabold tracking-[-0.03em] text-[#061882] sm:text-2xl"
                >
                  Tell us about your website
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#CBD3F6] text-[#0A26C7] transition-colors hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5 p-5 sm:px-6 sm:py-4.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[12px] font-bold text-[#061882]">Your Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="mt-1 w-full rounded-xl border border-[#CBD3F6] bg-[#F4F6FE] px-3.5 py-2 text-[14px] text-[#061882] placeholder:text-[#0A26C7]/40 focus:border-[#0A26C7] focus:bg-[#FEFEFE] focus:outline-none focus:ring-2 focus:ring-[#0A26C7]/15"
                  />
                </label>

                <label className="block">
                  <span className="text-[12px] font-bold text-[#061882]">
                    Brand Name / Instagram Handle
                  </span>
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. @yourbrand"
                    className="mt-1 w-full rounded-xl border border-[#CBD3F6] bg-[#F4F6FE] px-3.5 py-2 text-[14px] text-[#061882] placeholder:text-[#0A26C7]/40 focus:border-[#0A26C7] focus:bg-[#FEFEFE] focus:outline-none focus:ring-2 focus:ring-[#0A26C7]/15"
                  />
                </label>
              </div>

              <div>
                <span className="text-[12px] font-bold text-[#061882]">Business Type</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {BUSINESS_TYPES.map((type) => {
                    const active = businessType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setBusinessType(type)}
                        className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-semibold transition-all ${
                          active
                            ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE]'
                            : 'border-[#CBD3F6] bg-[#FEFEFE] text-[#061882] hover:border-[#0A26C7]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-[12px] font-bold text-[#061882]">
                  Target Package &amp; Budget
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PACKAGE_OPTIONS.map((pkg) => {
                    const active = selectedTier === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedTier(pkg.id)}
                        className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-2.5 text-left transition-all ${
                          active
                            ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE]'
                            : 'border-[#CBD3F6] bg-[#F4F6FE] text-[#061882] hover:border-[#0A26C7]'
                        }`}
                      >
                        <div className="whitespace-nowrap text-[12.5px] font-bold">
                          {pkg.label}
                        </div>
                        <div
                          className={`mt-1 font-mono text-[10.5px] font-semibold ${
                            active ? 'text-[#FEFEFE]/85' : 'text-[#0A26C7]'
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
                <span className="text-[12px] font-bold text-[#061882]">
                  Features Needed (optional)
                </span>
                <div className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
                  {FEATURE_OPTIONS.map((feature) => {
                    const checked = features.includes(feature);
                    return (
                      <button
                        key={feature}
                        type="button"
                        onClick={() => toggleFeature(feature)}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-1.5 text-left text-[12.5px] font-semibold transition-all ${
                          checked
                            ? 'border-[#0A26C7] bg-[#EEF1FD] text-[#0A26C7]'
                            : 'border-[#CBD3F6] bg-[#FEFEFE] text-[#2D40A6] hover:border-[#0A26C7]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE]'
                              : 'border-[#CBD3F6] bg-[#FEFEFE]'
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
                <span className="text-[12px] font-bold text-[#061882]">
                  Reference links or goals
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share any inspiration site, deadline, or goals..."
                  className="mt-1 w-full resize-none rounded-xl border border-[#CBD3F6] bg-[#F4F6FE] px-3.5 py-2 text-[13.5px] text-[#061882] placeholder:text-[#0A26C7]/40 focus:border-[#0A26C7] focus:bg-[#FEFEFE] focus:outline-none focus:ring-2 focus:ring-[#0A26C7]/15"
                />
              </label>

              {/* Light-blue framed cobalt action bar */}
              <div className="rounded-2xl bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] p-3.5 text-[#FEFEFE] sm:px-5 sm:py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.09em] text-[#FEFEFE]/80">
                      Ready to send · Custom Quote
                    </div>
                    <div className="mt-0.5 text-lg font-extrabold tracking-[-0.02em]">
                      {activePackage.label} — {activePackage.range}
                    </div>
                  </div>
                  <span className="rounded-full border border-[#FEFEFE]/35 bg-[#FEFEFE]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#FEFEFE]">
                    Direct developer reply
                  </span>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FEFEFE] px-3.5 py-2.5 text-[13px] font-bold text-[#0A26C7]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Send WhatsApp
                  </motion.a>

                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FEFEFE]/55 bg-[#FEFEFE]/15 px-3.5 py-2.5 text-[13px] font-bold text-[#FEFEFE] hover:bg-[#FEFEFE]/25"
                  >
                    {copied ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
                    {copied ? 'Copied!' : 'Copy IG Brief'}
                  </motion.button>

                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    href={mailtoUrl}
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FEFEFE]/40 px-3.5 py-2.5 text-[13px] font-bold text-[#FEFEFE] hover:bg-[#FEFEFE]/15"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    Send Email
                  </motion.a>
                </div>

                {copied && (
                  <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#FEFEFE]">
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
