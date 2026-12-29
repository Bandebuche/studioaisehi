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
  Layers,
  MapPin,
  MessageCircle,
  Palette,
  Quote,
  Search,
  Sparkles,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CompleteArchive } from './components/CompleteArchive';
import { CustomCursor } from './components/CustomCursor';
import { DotMatrixCanvas } from './components/DotMatrixCanvas';
import { Footer } from './components/Footer';
import { HeroShowcase } from './components/HeroShowcase';
import { InteractiveScopeLab } from './components/InteractiveScopeLab';
import { IconChip, Reveal } from './components/MotionPrimitives';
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
    case 'layers':
      return <Layers className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
  }
}

export function App() {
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
  const watermarkX = useTransform(heroScroll, [0, 1], ['0%', '-10%']);
  const ringScale = useTransform(heroScroll, [0, 1], [1, 1.15]);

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
      'SaaS & Dashboards': 'custom-app',
      'WordPress & Web': 'growth',
    };
    openBrief(
      tierMap[project.category],
      `Inspired by ${project.title} (${project.displayUrl})`
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#F7F9FF] text-[#0B1A5B]">
        <CustomCursor />

        <Navbar
          onOpenPalette={() => {
            setPaletteSeed((n) => n + 1);
            setPaletteOpen(true);
          }}
          onStartProject={(tier) => openBrief(tier)}
        />

        <main>
          {/* ─── COOL LIGHT BLUE & WHITE HERO ─── */}
          <section
            ref={heroRef}
            className="relative overflow-hidden bg-gradient-to-b from-[#FEFEFE] via-[#F4F7FF] to-[#EBF1FF] pb-16 pt-28 text-[#0B1A5B] sm:pb-24 sm:pt-36 lg:pt-40"
          >
            {/* Interactive light cobalt dot matrix canvas */}
            <DotMatrixCanvas variant="cobalt" />

            {/* Subtle architectural grid fade */}
            <div
              aria-hidden="true"
              className="sa-grid-light sa-grid-fade pointer-events-none absolute inset-0"
            />

            {/* Soft cool sky-blue radial highlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 right-[5%] h-[420px] w-[420px] rounded-full bg-[#2F5BFF]/12 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full bg-[#0A26C7]/8 blur-[95px]"
            />

            {/* Concentric rotating circular motif echoing the Studio Aisehi logo */}
            <motion.div
              aria-hidden="true"
              style={{ scale: ringScale }}
              className="pointer-events-none absolute -right-40 top-1/2 hidden h-[620px] w-[620px] -translate-y-1/2 rounded-full border border-[#0A26C7]/10 lg:block"
            >
              <div className="absolute inset-16 rounded-full border border-dashed border-[#0A26C7]/12" />
              <div className="absolute inset-36 rounded-full border border-[#0A26C7]/10" />
            </motion.div>

            {/* Giant scroll-linked light watermark */}
            <motion.div
              aria-hidden="true"
              style={{ x: watermarkX }}
              className="pointer-events-none absolute -bottom-8 left-0 select-none whitespace-nowrap font-display text-[17vw] font-extrabold leading-none tracking-[-0.06em] text-[#0A26C7]/[0.04]"
            >
              studi● Aisehi
            </motion.div>

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <motion.div
                  initial={{ opacity: 1, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-6"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D4F8] bg-[#FEFEFE] px-3.5 py-1.5 shadow-[0_6px_18px_-12px_rgba(10,38,199,0.28)]">
                    <span className="relative flex h-2 w-2">
                      <span className="sa-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#0A26C7]" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0A26C7]" />
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                      Built by Real Web Developers
                    </span>
                  </div>

                  <h1 className="mt-6 text-[2.65rem] font-extrabold leading-[1.01] tracking-[-0.045em] text-[#0B1A5B] sm:text-[3.7rem] xl:text-[4.25rem]">
                    Crafted code.
                    <br />
                    Modern sites for{' '}
                    <span
                      className="font-normal italic tracking-[-0.02em] text-[#0A26C7]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      brands
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-1 inline-block h-[0.2em] w-[0.2em] rounded-full bg-[#0A26C7] align-baseline"
                    />
                  </h1>

                  <p className="mt-5 max-w-[515px] text-[15.5px] leading-[1.68] text-[#3F5296] sm:text-[17.5px]">
                    Studio Aisehi brings together 38+ live websites, Shopify stores, WordPress
                    portals, and SaaS dashboards — hand-coded by experienced developers for speed,
                    SEO, and real business results.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => openBrief('growth')}
                      data-cursor="START"
                      className="sa-btn-shine group inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0A26C7] to-[#2F5BFF] px-6 py-3.5 text-[15px] font-bold text-[#FEFEFE] shadow-[0_14px_32px_-12px_rgba(10,38,199,0.55)]"
                    >
                      <span>Start Your Website</span>
                      <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.button>

                    <motion.a
                      href="#archive"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="group inline-flex items-center gap-2 rounded-2xl border border-[#C5D4F8] bg-[#FEFEFE] px-5 py-3.5 text-[15px] font-semibold text-[#0B1A5B] shadow-[0_8px_22px_-14px_rgba(10,38,199,0.25)] transition-colors hover:border-[#0A26C7] hover:text-[#0A26C7]"
                    >
                      <span>Browse All Projects</span>
                      <ArrowDown className="h-4 w-4 text-[#0A26C7] transition-transform duration-200 group-hover:translate-y-0.5" />
                    </motion.a>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#3F5296]">
                    <a
                      href={STUDIO_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0A26C7] hover:underline"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {STUDIO_INFO.handle}
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#0A26C7]" />
                      Nagpur, IN · Worldwide
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPaletteSeed((n) => n + 1);
                        setPaletteOpen(true);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0A26C7] hover:underline"
                    >
                      <Search className="h-3 w-3" />
                      Search ⌘K
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 1, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-6"
                >
                  <HeroShowcase
                    projects={PROJECTS}
                    onSelectProject={(project) => setActiveProject(project)}
                  />
                </motion.div>
              </div>

              {/* Cool Light Blue & White Metrics Strip */}
              <Reveal delay={0.08}>
                <div className="mt-14 grid grid-cols-2 gap-4 rounded-3xl border border-[#C5D4F8] bg-[#FEFEFE]/95 p-6 shadow-[0_18px_46px_-28px_rgba(10,38,199,0.22)] backdrop-blur-sm sm:mt-16 sm:grid-cols-4 sm:gap-6 sm:p-7">
                  {HERO_METRICS.map((item, idx) => (
                    <div
                      key={item.label}
                      className={
                        idx !== 0 ? 'sm:border-l sm:border-[#D3DFFA] sm:pl-6' : ''
                      }
                    >
                      <div className="font-display text-3xl font-extrabold tracking-[-0.04em] text-[#0A26C7] sm:text-[2.25rem]">
                        {item.value}
                      </div>
                      <div className="mt-1 font-mono text-[11.5px] font-medium text-[#3F5296]">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* ─── CRISP COBALT MARQUEE STRIP ─── */}
          <div className="overflow-hidden border-y border-[#0A26C7]/15 bg-gradient-to-r from-[#0A26C7] via-[#1C3FE0] to-[#2F5BFF] py-3.5 text-[#FEFEFE]">
            <div className="sa-marquee flex items-center gap-8">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-8 font-display text-[14.5px] font-bold uppercase tracking-[0.045em] sm:text-[15.5px]"
                >
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-[#FEFEFE]"
                  />
                </span>
              ))}
            </div>
          </div>

          {/* ─── 01 / FEATURED CASE STUDIES ─── */}
          <WorkShowcase onSelectProject={(project) => setActiveProject(project)} />

          {/* ─── 02 / COMPLETE 38+ PROJECTS ECOSYSTEM UNDER STUDIO AISEHI ─── */}
          <CompleteArchive />

          {/* ─── 03 / CAPABILITIES BENTO ─── */}
          <section
            id="services"
            className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#F7F9FF] py-20 sm:py-28"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
                    03 / Capabilities
                  </span>
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1A5B] sm:text-5xl">
                    Built by{' '}
                    <span
                      className="font-normal italic tracking-[-0.02em] text-[#0A26C7]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      developers,
                    </span>{' '}
                    end to end.
                  </h2>
                </div>
                <p className="max-w-sm text-[14.5px] leading-relaxed text-[#3F5296]">
                  Design, clean engineering, e-commerce, and technical SEO under one unified studio.
                </p>
              </Reveal>

              <div className="mt-12 grid gap-5 md:grid-cols-2">
                {SERVICES.map((service, idx) => {
                  const highlight = idx === 0;
                  return (
                    <Reveal key={service.index} delay={idx * 0.06}>
                      <div
                        className={`group flex h-full flex-col justify-between rounded-[26px] border p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 sm:p-8 ${
                          highlight
                            ? 'border-[#0A26C7]/25 bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] text-[#FEFEFE] shadow-[0_22px_50px_-24px_rgba(10,38,199,0.5)]'
                            : 'border-[#D3DFFA] bg-[#FEFEFE] text-[#0B1A5B] shadow-[0_14px_38px_-28px_rgba(10,38,199,0.2)] hover:border-[#0A26C7]/60'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <IconChip variant={highlight ? 'white' : 'cobalt'}>
                              <ServiceIcon name={service.icon} />
                            </IconChip>
                            <span
                              className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold ${
                                highlight
                                  ? 'border-[#FEFEFE]/35 text-[#FEFEFE]'
                                  : 'border-[#D3DFFA] bg-[#F4F7FF] text-[#0A26C7]'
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
                              highlight ? 'text-[#FEFEFE]/85' : 'text-[#0A26C7]'
                            }`}
                          >
                            {service.subtitle}
                          </p>
                          <p
                            className={`mt-3 text-[14.5px] leading-relaxed ${
                              highlight ? 'text-[#FEFEFE]/85' : 'text-[#3F5296]'
                            }`}
                          >
                            {service.description}
                          </p>
                        </div>

                        <ul
                          className={`mt-6 grid gap-2 border-t pt-5 sm:grid-cols-2 ${
                            highlight ? 'border-[#FEFEFE]/25' : 'border-[#E6EDFC]'
                          }`}
                        >
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-[13px]">
                              <Check
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                  highlight ? 'text-[#FEFEFE]' : 'text-[#0A26C7]'
                                }`}
                                strokeWidth={2.75}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ─── 04 / INTERACTIVE SCOPE LAB ─── */}
          <InteractiveScopeLab
            currency={currency}
            onLaunchScope={(tierId, note) => openBrief(tierId, note)}
          />

          {/* ─── 05 / LIGHT ORBITAL DEVELOPMENT DIAL ─── */}
          <OrbitalProcessDial />

          {/* ─── 06 / VERIFIED GOOGLE PROOF & CLIENT FEEDBACK ─── */}
          <section className="bg-[#FEFEFE] py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
                    06 / Verified Proof
                  </span>
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1A5B] sm:text-5xl">
                    Trusted by real brands.
                  </h2>
                </div>
                <p className="max-w-sm text-[14.5px] text-[#3F5296]">
                  8 Google-verified brands &amp; real feedback from shipped client websites.
                </p>
              </Reveal>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {GOOGLE_PROOF.map((item, idx) => (
                  <Reveal key={item.brand} delay={idx * 0.04}>
                    <motion.a
                      whileHover={{ y: -3 }}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-2xl border border-[#D3DFFA] bg-[#F7F9FF] p-4 transition-colors hover:border-[#0A26C7] hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-lg font-extrabold text-[#0A26C7] group-hover:text-[#FEFEFE]">
                          {item.rating.replace('★', '')}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#0A26C7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FEFEFE]" />
                      </div>
                      <div className="mt-1.5 text-[13.5px] font-bold text-[#0B1A5B] group-hover:text-[#FEFEFE]">
                        {item.brand}
                      </div>
                      <div className="font-mono text-[10.5px] text-[#3F5296] group-hover:text-[#FEFEFE]/85">
                        {item.detail}
                      </div>
                    </motion.a>
                  </Reveal>
                ))}
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {TESTIMONIALS.map((t, idx) => (
                  <Reveal key={t.name} delay={idx * 0.07}>
                    <figure className="flex h-full flex-col justify-between rounded-[26px] border border-[#D3DFFA] bg-[#F7F9FF] p-6 sm:p-7">
                      <div>
                        <Quote className="h-7 w-7 text-[#0A26C7]/30" />
                        <blockquote className="mt-4 text-[15px] leading-[1.7] text-[#0B1A5B]">
                          “{t.quote}”
                        </blockquote>
                      </div>
                      <figcaption className="mt-6 flex items-center gap-3 border-t border-[#D3DFFA] pt-4">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] font-display text-sm font-extrabold text-[#FEFEFE]">
                          {t.name
                            .split(' ')
                            .map((p) => p[0])
                            .join('')}
                        </span>
                        <div>
                          <div className="font-display text-[15px] font-bold text-[#0B1A5B]">
                            {t.name}
                          </div>
                          <div className="font-mono text-[10.5px] text-[#3F5296]">{t.role}</div>
                        </div>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ─── 07 / PACKAGES & PRICING ─── */}
          <section
            id="pricing"
            className="scroll-mt-28 border-y border-[#D3DFFA] bg-[#F4F7FF] py-20 sm:py-28"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
                    07 / Investment
                  </span>
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1A5B] sm:text-5xl">
                    Clear, honest{' '}
                    <span
                      className="font-normal italic tracking-[-0.02em] text-[#0A26C7]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      packages.
                    </span>
                  </h2>
                  <p className="mt-3 max-w-xl text-[15px] text-[#3F5296]">
                    40 / 30 / 30 milestone billing, 100% source ownership &amp; 30 days direct developer support.
                  </p>
                </div>

                <div className="inline-flex w-fit rounded-full border border-[#C5D4F8] bg-[#FEFEFE] p-1">
                  {(['INR', 'USD'] as const).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[12px] font-semibold transition-colors duration-150 ${
                        currency === cur
                          ? 'bg-[#0A26C7] text-[#FEFEFE]'
                          : 'text-[#1B2F7A] hover:text-[#0A26C7]'
                      }`}
                    >
                      {cur === 'INR' ? 'INR ₹' : 'USD $'}
                    </button>
                  ))}
                </div>
              </Reveal>

              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {PRICING_TIERS.map((tier, idx) => (
                  <Reveal key={tier.id} delay={idx * 0.05}>
                    <div
                      className={`relative flex h-full flex-col justify-between rounded-[26px] border p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 ${
                        tier.popular
                          ? 'border-[#0A26C7]/30 bg-gradient-to-br from-[#0A26C7] to-[#2F5BFF] text-[#FEFEFE] shadow-[0_24px_55px_-22px_rgba(10,38,199,0.55)]'
                          : 'border-[#D3DFFA] bg-[#FEFEFE] text-[#0B1A5B] hover:border-[#0A26C7]/60'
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
                              tier.popular ? 'text-[#FEFEFE]/80' : 'text-[#3F5296]'
                            }`}
                          >
                            {tier.timeline}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-[12.5px] font-medium ${
                            tier.popular ? 'text-[#FEFEFE]/85' : 'text-[#3F5296]'
                          }`}
                        >
                          {tier.tagline}
                        </p>

                        <div className="mt-5 font-display text-[1.45rem] font-extrabold tracking-[-0.03em]">
                          {currency === 'INR' ? tier.priceInr : tier.priceUsd}
                        </div>
                        <p
                          className={`mt-1.5 text-[12.5px] leading-snug ${
                            tier.popular ? 'text-[#FEFEFE]/80' : 'text-[#3F5296]'
                          }`}
                        >
                          {tier.idealFor}
                        </p>

                        <ul
                          className={`mt-5 space-y-2.5 border-t pt-5 ${
                            tier.popular ? 'border-[#FEFEFE]/25' : 'border-[#E6EDFC]'
                          }`}
                        >
                          {tier.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-[13px]">
                              <Check
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                  tier.popular ? 'text-[#FEFEFE]' : 'text-[#0A26C7]'
                                }`}
                                strokeWidth={2.75}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => openBrief(tier.id)}
                        className={`group mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-[13.5px] font-bold ${
                          tier.popular
                            ? 'bg-[#FEFEFE] text-[#0A26C7]'
                            : 'sa-btn-shine bg-[#0A26C7] text-[#FEFEFE]'
                        }`}
                      >
                        <span>{tier.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.button>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ─── 08 / LEAD DEVELOPER & FAQ ─── */}
          <section id="faq" className="scroll-mt-28 bg-[#FEFEFE] py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <Reveal className="rounded-[28px] border border-[#D3DFFA] bg-[#F7F9FF] p-6 sm:p-8 lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <StudioBadge size={56} variant="cobalt" />
                    <div>
                      <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                        <Terminal className="h-3 w-3" />
                        Lead Developer · Studio Aisehi
                      </span>
                      <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B1A5B]">
                        {STUDIO_INFO.founderName}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-[14.5px] leading-relaxed text-[#3F5296]">
                    Full-stack WordPress, Shopify &amp; React developer with 4+ years of
                    production experience shipping 38+ live business websites, online stores,
                    and custom dashboards from Nagpur for clients worldwide.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {['WordPress', 'Shopify', 'React', 'TypeScript', 'Node.js', 'SEO'].map(
                      (chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-[#D3DFFA] bg-[#FEFEFE] px-3 py-1 font-mono text-[11px] font-semibold text-[#0A26C7]"
                        >
                          {chip}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#D3DFFA] pt-5">
                    {[
                      { label: '@sachin_xxiv', href: STUDIO_INFO.founderInstagram, Icon: InstagramIcon },
                      { label: 'LinkedIn', href: STUDIO_INFO.linkedin, Icon: LinkedInIcon },
                      { label: 'GitHub', href: STUDIO_INFO.github, Icon: GitHubIcon },
                    ].map(({ label, href, Icon }) => (
                      <motion.a
                        key={label}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#C5D4F8] bg-[#FEFEFE] px-3 py-2 text-[12.5px] font-bold text-[#0B1A5B] transition-colors hover:border-[#0A26C7] hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                      </motion.a>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.07} className="lg:col-span-7">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
                    08 / FAQ
                  </span>
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1A5B] sm:text-4xl">
                    Quick answers before we start.
                  </h2>

                  <div className="mt-7 divide-y divide-[#D3DFFA] overflow-hidden rounded-[26px] border border-[#D3DFFA] bg-[#F7F9FF]">
                    {FAQS.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-[#EDF2FF] sm:px-6 sm:py-5"
                            aria-expanded={isOpen}
                          >
                            <span className="font-display text-[16px] font-bold text-[#0B1A5B]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-4.5 w-4.5 shrink-0 text-[#0A26C7] transition-transform duration-200 ${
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
                                <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-[#3F5296] sm:px-6">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* ─── COOL BLUE & WHITE FINAL CTA BAND ─── */}
          <section className="bg-[#FEFEFE] px-4 pb-20 sm:px-6 sm:pb-24">
            <Reveal>
              <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[34px] bg-gradient-to-br from-[#0A26C7] via-[#1B3EE3] to-[#2F5BFF] px-6 py-14 text-[#FEFEFE] shadow-[0_30px_80px_-28px_rgba(10,38,199,0.55)] sm:px-12 sm:py-20">
                <div className="sa-dots-white pointer-events-none absolute inset-0 opacity-50" />

                <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FEFEFE]/35 bg-[#FEFEFE]/10 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em]">
                      <Sparkles className="h-3 w-3" />
                      Ready to launch?
                    </span>
                    <h2 className="mt-4 text-3xl font-extrabold leading-[1.03] tracking-[-0.04em] sm:text-5xl lg:text-[3.3rem]">
                      DM &ldquo;WEBSITE&rdquo; — talk directly with a{' '}
                      <span
                        className="font-normal italic tracking-[-0.02em]"
                        style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                      >
                        developer.
                      </span>
                    </h2>
                    <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#FEFEFE]/85 sm:text-[16px]">
                      Share your brand, Instagram handle, and goals. Get honest scope, clear
                      timeline, and production code built to last.
                    </p>
                  </div>

                  <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[260px]">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => openBrief('growth')}
                      className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FEFEFE] px-6 py-4 text-[15px] font-bold text-[#0A26C7] shadow-md"
                    >
                      <span>Build Project Brief</span>
                      <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.button>
                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                        'Hi Studio Aisehi! I saw your website and want to discuss a WEBSITE project.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#FEFEFE]/45 bg-[#FEFEFE]/12 px-6 py-3.5 text-[14.5px] font-semibold text-[#FEFEFE] backdrop-blur-sm transition-colors hover:bg-[#FEFEFE]/20"
                    >
                      <MessageCircle className="h-4.5 w-4.5" />
                      WhatsApp Us
                    </motion.a>
                    <a
                      href={STUDIO_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#FEFEFE]/90 hover:text-[#FEFEFE] hover:underline"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      Message @studioaisehi on Instagram
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </main>

        <Footer onStartProject={(tier) => openBrief(tier)} />

        <CommandPalette
          key={paletteSeed}
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={(project) => setActiveProject(project)}
          onStartBrief={(tier) => openBrief(tier)}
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
