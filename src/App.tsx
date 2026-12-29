import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  MapPin,
  MessageCircle,
  Palette,
  Quote,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CustomCursor } from './components/CustomCursor';
import { DotMatrixCanvas } from './components/DotMatrixCanvas';
import { Footer } from './components/Footer';
import { HeroShowcase } from './components/HeroShowcase';
import { InteractiveScopeLab } from './components/InteractiveScopeLab';
import { Navbar } from './components/Navbar';
import { OrbitalProcessDial } from './components/OrbitalProcessDial';
import { ProjectBriefModal } from './components/ProjectBriefModal';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './components/SocialIcons';
import { StudioBadge } from './components/StudioLogo';
import { WorkShowcase } from './components/WorkShowcase';
import {
  FAQS,
  GOOGLE_PROOF,
  HERO_METRICS,
  MARQUEE_ITEMS,
  PRICING_TIERS,
  PROJECTS,
  SERVICES,
  STUDIO_INFO,
  TESTIMONIALS,
} from './data/studioData';
import type { ProjectItem, ServiceItem } from './types';

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'palette':
      return <Palette className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
  }
}

export function App() {
  const [mode, setMode] = useState<'paper' | 'cobalt'>('paper');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteSeed, setPaletteSeed] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefSeed, setBriefSeed] = useState(0);
  const [briefTier, setBriefTier] = useState<string | undefined>(undefined);
  const [briefNote, setBriefNote] = useState<string | undefined>(undefined);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const watermarkX = useTransform(heroScroll, [0, 1], ['0%', '-12%']);
  const ringScale = useTransform(heroScroll, [0, 1], [1, 1.18]);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => {
          if (!prev) setPaletteSeed((n) => n + 1);
          return !prev;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openBrief = (tier?: string, note?: string) => {
    setBriefTier(tier);
    setBriefNote(note);
    setBriefSeed((n) => n + 1);
    setBriefOpen(true);
  };

  const handleRequestSimilar = (project: ProjectItem) => {
    const tierMap: Record<ProjectItem['category'], string> = {
      'Cafes & Hospitality': 'growth',
      'E-Commerce': 'ecommerce',
      'AI & SaaS': 'ai-app',
      Websites: 'growth',
    };
    openBrief(
      tierMap[project.category],
      `Inspired by ${project.title} (${project.displayUrl})`
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[var(--sa-bg)] text-[var(--sa-fg)]">
        <CustomCursor />

        <Navbar
          mode={mode}
          onToggleMode={() => setMode((prev) => (prev === 'paper' ? 'cobalt' : 'paper'))}
          onOpenPalette={() => {
            setPaletteSeed((n) => n + 1);
            setPaletteOpen(true);
          }}
          onStartProject={(tier) => openBrief(tier)}
        />

        <main>
          {/* ─── FULL-BLEED EXACT LOGO COBALT HERO (#0A26C7) ─── */}
          <section
            ref={heroRef}
            data-surface="cobalt"
            className="relative overflow-hidden bg-[#0A26C7] pb-14 pt-28 text-[#FEFEFE] sm:pb-20 sm:pt-36 lg:pt-40"
          >
            {/* Interactive cursor-reactive dot matrix canvas */}
            <DotMatrixCanvas variant="white" />

            {/* Subtle concentric circular radar inspired by the logo circle */}
            <motion.div
              aria-hidden="true"
              style={{ scale: ringScale }}
              className="pointer-events-none absolute -right-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full border border-[#FEFEFE]/14"
            >
              <div className="absolute inset-16 rounded-full border border-dashed border-[#FEFEFE]/16" />
              <div className="absolute inset-36 rounded-full border border-[#FEFEFE]/14" />
            </motion.div>

            {/* Giant scroll-linked watermark behind hero content */}
            <motion.div
              aria-hidden="true"
              style={{ x: watermarkX }}
              className="pointer-events-none absolute -bottom-10 left-0 select-none whitespace-nowrap font-display text-[19vw] font-extrabold leading-none tracking-[-0.06em] text-[#FEFEFE]/[0.055]"
            >
              studi● Aisehi
            </motion.div>

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#FEFEFE]/30 bg-[#061882]/60 px-3.5 py-1 backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-[#FEFEFE]" />
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#FEFEFE]">
                      Design · Development · SEO
                    </span>
                  </div>

                  <h1 className="mt-6 text-[2.9rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#FEFEFE] sm:text-[3.85rem] xl:text-[4.35rem]">
                    Modern websites
                    <br />
                    for{' '}
                    <span
                      className="font-normal italic tracking-[-0.02em]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      startups
                    </span>{' '}
                    &amp; brands
                    <span
                      aria-hidden="true"
                      className="ml-1 inline-block h-[0.22em] w-[0.22em] rounded-full bg-[#FEFEFE] align-baseline"
                    />
                  </h1>

                  <p className="mt-5 max-w-[500px] text-[16px] leading-[1.65] text-[#FEFEFE]/85 sm:text-[17.5px]">
                    Fast, mobile-first websites, e-commerce stores &amp; AI web apps built
                    to turn Instagram visitors into bookings, orders, and clients.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openBrief('growth')}
                      data-cursor="START"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#FEFEFE] px-6 py-3.5 text-[15px] font-bold text-[#0A26C7] shadow-[0_16px_38px_-14px_rgba(3,12,71,0.55)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      Start Your Website
                      <ArrowUpRight className="h-4.5 w-4.5" />
                    </button>

                    <a
                      href="#work"
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#FEFEFE]/45 bg-[#061882]/40 px-5 py-3.5 text-[15px] font-semibold text-[#FEFEFE] backdrop-blur-sm transition-colors hover:bg-[#FEFEFE]/15"
                    >
                      Explore Work
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#FEFEFE]/80">
                    <a
                      href={STUDIO_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#FEFEFE] hover:underline"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {STUDIO_INFO.handle}
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      Nagpur, IN · Worldwide
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPaletteSeed((n) => n + 1);
                        setPaletteOpen(true);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-semibold text-[#FEFEFE]/80 transition-colors hover:text-[#FEFEFE]"
                    >
                      <Search className="h-3 w-3" />
                      Press ⌘K
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <HeroShowcase
                    projects={PROJECTS}
                    onSelectProject={(project) => setActiveProject(project)}
                  />
                </div>
              </div>

              {/* Clean Metrics Bar strictly in #FEFEFE + #0A26C7 */}
              <div className="mt-14 grid grid-cols-2 gap-4 rounded-3xl border border-[#FEFEFE]/25 bg-[#061882]/65 p-6 backdrop-blur-sm sm:mt-16 sm:grid-cols-4 sm:gap-6 sm:p-7">
                {HERO_METRICS.map((item, idx) => (
                  <div
                    key={item.label}
                    className={
                      idx !== 0 ? 'sm:border-l sm:border-[#FEFEFE]/20 sm:pl-6' : ''
                    }
                  >
                    <div className="font-display text-3xl font-extrabold tracking-[-0.04em] text-[#FEFEFE] sm:text-[2.25rem]">
                      {item.value}
                    </div>
                    <div className="mt-1 font-mono text-[11.5px] font-medium text-[#FEFEFE]/75">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── INVERTED PURE LOGO MARQUEE ─── */}
          <div className="overflow-hidden border-b border-[#0A26C7]/20 bg-[#FEFEFE] py-3.5 text-[#0A26C7]">
            <div className="sa-marquee flex items-center gap-8">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-8 font-display text-[15px] font-extrabold uppercase tracking-[0.04em]"
                >
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 rounded-full bg-[#0A26C7]"
                  />
                </span>
              ))}
            </div>
          </div>

          {/* ─── 01 / DUAL-MODE WORK SHOWCASE ─── */}
          <WorkShowcase onSelectProject={(project) => setActiveProject(project)} />

          {/* ─── 02 / CAPABILITIES BENTO ─── */}
          <section
            id="services"
            className="scroll-mt-24 border-t border-[var(--sa-border)] bg-[var(--sa-bg)] py-20 sm:py-28"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--sa-accent)]">
                    02 / Capabilities
                  </span>
                  <h2 className="mt-2.5 text-4xl font-extrabold tracking-[-0.04em] text-[var(--sa-fg)] sm:text-5xl">
                    Everything a brand needs{' '}
                    <span
                      className="font-normal italic tracking-[-0.02em] text-[var(--sa-accent)]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      online.
                    </span>
                  </h2>
                </div>
                <p className="max-w-sm text-[14.5px] leading-relaxed text-[var(--sa-fg-soft)]">
                  Design, engineering, e-commerce, and technical SEO crafted in one tight studio loop.
                </p>
              </div>

              <div className="mt-12 grid gap-5 md:grid-cols-2">
                {SERVICES.map((service, idx) => {
                  const highlight = idx === 0;
                  return (
                    <div
                      key={service.index}
                      data-surface={highlight ? 'cobalt' : undefined}
                      className={`group flex flex-col justify-between rounded-[26px] border p-6 transition-[transform,border-color,box-shadow] duration-200 sm:p-8 ${
                        highlight
                          ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE]'
                          : 'border-[var(--sa-border)] bg-[var(--sa-card)] text-[var(--sa-fg)] hover:border-[var(--sa-accent)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <span
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                              highlight
                                ? 'bg-[#FEFEFE] text-[#0A26C7]'
                                : 'bg-[var(--sa-accent)] text-[var(--sa-accent-fg)]'
                            }`}
                          >
                            <ServiceIcon name={service.icon} />
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold ${
                              highlight
                                ? 'border-[#FEFEFE]/35 text-[#FEFEFE]'
                                : 'border-[var(--sa-border)] text-[var(--sa-fg-soft)]'
                            }`}
                          >
                            {service.index} · {service.timeline}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em]">
                          {service.title}
                        </h3>
                        <p
                          className={`mt-1 text-[13.5px] font-semibold ${
                            highlight ? 'text-[#FEFEFE]/85' : 'text-[var(--sa-accent)]'
                          }`}
                        >
                          {service.subtitle}
                        </p>
                        <p
                          className={`mt-3 text-[14.5px] leading-relaxed ${
                            highlight ? 'text-[#FEFEFE]/80' : 'text-[var(--sa-fg-soft)]'
                          }`}
                        >
                          {service.description}
                        </p>
                      </div>

                      <ul
                        className={`mt-6 grid gap-2 border-t pt-5 sm:grid-cols-2 ${
                          highlight ? 'border-[#FEFEFE]/20' : 'border-[var(--sa-border)]'
                        }`}
                      >
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[13px]">
                            <Check
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                highlight ? 'text-[#FEFEFE]' : 'text-[var(--sa-accent)]'
                              }`}
                              strokeWidth={2.75}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ─── 03 / INTERACTIVE SCOPE & BLUEPRINT LAB ─── */}
          <InteractiveScopeLab
            currency={currency}
            onLaunchScope={(tierId, note) => openBrief(tierId, note)}
          />

          {/* ─── 04 / INTERACTIVE ORBITAL PROCESS DIAL ─── */}
          <OrbitalProcessDial />

          {/* ─── 05 / VERIFIED PROOF & TESTIMONIALS ─── */}
          <section className="bg-[var(--sa-bg)] py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--sa-accent)]">
                    05 / Verified Proof
                  </span>
                  <h2 className="mt-2.5 text-4xl font-extrabold tracking-[-0.04em] text-[var(--sa-fg)] sm:text-5xl">
                    Trusted by real brands.
                  </h2>
                </div>
                <p className="max-w-sm text-[14.5px] text-[var(--sa-fg-soft)]">
                  Live Google ratings &amp; verbatim client feedback from shipped platforms.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {GOOGLE_PROOF.map((item) => (
                  <a
                    key={item.brand}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[var(--sa-border)] bg-[var(--sa-card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[#0A26C7] hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-lg font-extrabold text-[var(--sa-accent)] group-hover:text-[#FEFEFE]">
                        {item.rating.replace('★', '')}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                    </div>
                    <div className="mt-1.5 text-[13px] font-bold">{item.brand}</div>
                    <div className="font-mono text-[10.5px] text-[var(--sa-fg-soft)] group-hover:text-[#FEFEFE]/80">
                      {item.detail}
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {TESTIMONIALS.map((t) => (
                  <figure
                    key={t.name}
                    className="flex flex-col justify-between rounded-[26px] border border-[var(--sa-border)] bg-[var(--sa-card)] p-6 sm:p-7"
                  >
                    <div>
                      <Quote className="h-7 w-7 text-[var(--sa-accent)] opacity-35" />
                      <blockquote className="mt-4 text-[14.5px] leading-[1.68] text-[var(--sa-fg)]">
                        “{t.quote}”
                      </blockquote>
                    </div>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--sa-border)] pt-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--sa-accent)] font-display text-sm font-extrabold text-[var(--sa-accent-fg)]">
                        {t.name
                          .split(' ')
                          .map((p) => p[0])
                          .join('')}
                      </span>
                      <div>
                        <div className="font-display text-[14.5px] font-bold text-[var(--sa-fg)]">
                          {t.name}
                        </div>
                        <div className="font-mono text-[10.5px] text-[var(--sa-fg-soft)]">
                          {t.role}
                        </div>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* ─── 06 / PACKAGES & PRICING ─── */}
          <section
            id="pricing"
            className="scroll-mt-24 border-y border-[var(--sa-border)] bg-[var(--sa-bg-alt)] py-20 sm:py-28"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--sa-accent)]">
                    06 / Investment
                  </span>
                  <h2 className="mt-2.5 text-4xl font-extrabold tracking-[-0.04em] text-[var(--sa-fg)] sm:text-5xl">
                    Clear, honest{' '}
                    <span
                      className="font-normal italic tracking-[-0.02em] text-[var(--sa-accent)]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      packages.
                    </span>
                  </h2>
                  <p className="mt-3 max-w-xl text-[15.5px] text-[var(--sa-fg-soft)]">
                    40 / 30 / 30 milestone billing, 100% source ownership &amp; 30 days launch support.
                  </p>
                </div>

                <div className="inline-flex rounded-full border border-[var(--sa-border-strong)]/40 bg-[var(--sa-card)] p-1">
                  {(['INR', 'USD'] as const).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[12px] font-semibold transition-all ${
                        currency === cur
                          ? 'bg-[var(--sa-accent)] text-[var(--sa-accent-fg)]'
                          : 'text-[var(--sa-fg)] hover:opacity-75'
                      }`}
                    >
                      {cur === 'INR' ? 'INR ₹' : 'USD $'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {PRICING_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    data-surface={tier.popular ? 'cobalt' : undefined}
                    className={`relative flex flex-col justify-between rounded-[26px] border p-6 transition-[transform,border-color,box-shadow] duration-200 ${
                      tier.popular
                        ? 'border-[#0A26C7] bg-[#0A26C7] text-[#FEFEFE] shadow-[0_24px_55px_-22px_rgba(10,38,199,0.6)]'
                        : 'border-[var(--sa-border)] bg-[var(--sa-card)] text-[var(--sa-fg)] hover:border-[var(--sa-accent)]'
                    }`}
                  >
                    {tier.popular && (
                      <span className="absolute -top-3 left-6 rounded-full border-2 border-[#0A26C7] bg-[#FEFEFE] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.07em] text-[#0A26C7]">
                        Most Popular
                      </span>
                    )}

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                        <span
                          className={`font-mono text-[10.5px] ${
                            tier.popular ? 'text-[#FEFEFE]/75' : 'text-[var(--sa-fg-soft)]'
                          }`}
                        >
                          {tier.timeline}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-[12.5px] font-medium ${
                          tier.popular ? 'text-[#FEFEFE]/85' : 'text-[var(--sa-fg-soft)]'
                        }`}
                      >
                        {tier.tagline}
                      </p>

                      <div className="mt-5 font-display text-[1.45rem] font-extrabold tracking-[-0.03em]">
                        {currency === 'INR' ? tier.priceInr : tier.priceUsd}
                      </div>
                      <p
                        className={`mt-1.5 text-[12.5px] leading-snug ${
                          tier.popular ? 'text-[#FEFEFE]/80' : 'text-[var(--sa-fg-soft)]'
                        }`}
                      >
                        {tier.idealFor}
                      </p>

                      <ul
                        className={`mt-5 space-y-2.5 border-t pt-5 ${
                          tier.popular ? 'border-[#FEFEFE]/20' : 'border-[var(--sa-border)]'
                        }`}
                      >
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-[13px]">
                            <Check
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                tier.popular ? 'text-[#FEFEFE]' : 'text-[var(--sa-accent)]'
                              }`}
                              strokeWidth={2.75}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openBrief(tier.id)}
                      className={`mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-[13.5px] font-bold transition-transform hover:-translate-y-0.5 ${
                        tier.popular
                          ? 'bg-[#FEFEFE] text-[#0A26C7]'
                          : 'bg-[var(--sa-accent)] text-[var(--sa-accent-fg)]'
                      }`}
                    >
                      {tier.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── 07 / FOUNDER & FAQ ─── */}
          <section id="faq" className="scroll-mt-24 bg-[var(--sa-bg)] py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="rounded-[28px] border border-[var(--sa-border)] bg-[var(--sa-card)] p-6 sm:p-8 lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <StudioBadge size={56} variant="cobalt" />
                    <div>
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--sa-accent)]">
                        Behind Studio Aisehi
                      </span>
                      <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--sa-fg)]">
                        {STUDIO_INFO.founderName}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-[14.5px] leading-relaxed text-[var(--sa-fg-soft)]">
                    WordPress, Shopify &amp; AI Agentic Developer with 4+ years shipping 38+
                    live websites, SaaS dashboards &amp; conversion systems from Nagpur for
                    brands worldwide.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {['English', 'Hindi', 'Marathi', 'Remote Worldwide'].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-[var(--sa-border)] bg-[var(--sa-card-alt)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--sa-accent)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--sa-border)] pt-5">
                    {[
                      { label: '@sachin_xxiv', href: STUDIO_INFO.founderInstagram, Icon: InstagramIcon },
                      { label: 'LinkedIn', href: STUDIO_INFO.linkedin, Icon: LinkedInIcon },
                      { label: 'GitHub', href: STUDIO_INFO.github, Icon: GitHubIcon },
                    ].map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--sa-border)] bg-[var(--sa-bg-alt)] px-3 py-2 text-[12.5px] font-bold text-[var(--sa-fg)] transition-colors hover:border-[#0A26C7] hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--sa-accent)]">
                    07 / FAQ
                  </span>
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[var(--sa-fg)] sm:text-4xl">
                    Quick answers before we start.
                  </h2>

                  <div className="mt-7 divide-y divide-[var(--sa-border)] overflow-hidden rounded-[26px] border border-[var(--sa-border)] bg-[var(--sa-card)]">
                    {FAQS.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-[var(--sa-bg-alt)] sm:px-6 sm:py-5"
                            aria-expanded={isOpen}
                          >
                            <span className="font-display text-[16px] font-bold text-[var(--sa-fg)]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-4.5 w-4.5 shrink-0 text-[var(--sa-accent)] transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-[var(--sa-fg-soft)] sm:px-6">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ─── MONUMENTAL EXACT LOGO COBALT CTA ─── */}
          <section className="bg-[var(--sa-bg)] px-4 pb-20 sm:px-6 sm:pb-28">
            <div
              data-surface="cobalt"
              className="relative mx-auto max-w-6xl overflow-hidden rounded-[34px] border-2 border-[#FEFEFE]/20 bg-[#0A26C7] px-6 py-14 text-[#FEFEFE] shadow-[0_34px_90px_-30px_rgba(3,12,71,0.55)] sm:px-12 sm:py-20"
            >
              <div className="sa-dots-white pointer-events-none absolute inset-0 opacity-60" />

              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#FEFEFE]/35 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em]">
                    <Sparkles className="h-3 w-3" />
                    Ready to launch?
                  </span>
                  <h2 className="mt-4 text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
                    DM &ldquo;WEBSITE&rdquo; — or architect your brief in{' '}
                    <span
                      className="font-normal italic tracking-[-0.02em]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      60 seconds.
                    </span>
                  </h2>
                  <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#FEFEFE]/85">
                    Share your brand, Instagram handle, and goals. Direct reply with scope,
                    timeline, and honest pricing.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[260px]">
                  <button
                    type="button"
                    onClick={() => openBrief('growth')}
                    data-cursor="LAUNCH"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FEFEFE] px-6 py-4 text-[15px] font-bold text-[#0A26C7] transition-transform hover:-translate-y-0.5"
                  >
                    Build Project Brief
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </button>
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                      'Hi Studio Aisehi! I saw your website and want to discuss a WEBSITE project.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#FEFEFE]/45 bg-[#061882]/50 px-6 py-3.5 text-[14.5px] font-semibold text-[#FEFEFE] backdrop-blur-sm transition-colors hover:bg-[#FEFEFE]/15"
                  >
                    <MessageCircle className="h-4.5 w-4.5" />
                    WhatsApp Us
                  </a>
                  <a
                    href={STUDIO_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#FEFEFE]/85 hover:text-[#FEFEFE] hover:underline"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    Message @studioaisehi on Instagram
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer onStartProject={(tier) => openBrief(tier)} />

        <CommandPalette
          key={paletteSeed}
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={(project) => setActiveProject(project)}
          onStartBrief={(tier) => openBrief(tier)}
          mode={mode}
          onToggleMode={() => setMode((prev) => (prev === 'paper' ? 'cobalt' : 'paper'))}
          currency={currency}
          onToggleCurrency={() => setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'))}
        />

        <CaseStudyDrawer
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onRequestSimilar={handleRequestSimilar}
        />

        <ProjectBriefModal
          key={briefSeed}
          open={briefOpen}
          initialTier={briefTier}
          initialNote={briefNote}
          onClose={() => setBriefOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
