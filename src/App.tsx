import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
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
  Search,
  TrendingUp,
} from 'lucide-react';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CompleteArchive } from './components/CompleteArchive';
import { Footer } from './components/Footer';
import { HeroShowcase } from './components/HeroShowcase';
import { InteractiveScopeLab } from './components/InteractiveScopeLab';
import { Reveal } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { OrbitalProcessDial } from './components/OrbitalProcessDial';
import { ProjectBriefModal } from './components/ProjectBriefModal';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './components/SocialIcons';
import { WorkShowcase } from './components/WorkShowcase';
import {
  ARCHIVE_PROJECTS,
  FAQS,
  FOUNDER_EXPERIENCE,
  GOOGLE_PROOF,
  PROJECTS,
  SERVICES,
  STUDIO_INFO,
} from './data/studioData';
import type { ProjectItem, ServiceItem } from './types';

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  const cls = 'h-4.5 w-4.5';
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
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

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
      'Dashboards & Portals': 'custom-app',
    };
    openBrief(
      tierMap[project.category],
      `Inspired by ${project.title} (${project.displayUrl})`
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#F7F9FF] text-[#0B1A5B]">
        <Navbar
          onOpenPalette={() => {
            setPaletteSeed((n) => n + 1);
            setPaletteOpen(true);
          }}
          onStartProject={(tier) => openBrief(tier)}
        />

        <main>
          {/* ─── EDITORIAL HERO (Light Blue & Paper White, Restrained Craft) ─── */}
          <section className="relative overflow-hidden border-b border-[#D3DFFA] bg-[#F7F9FF] pb-14 pt-28 sm:pb-20 sm:pt-36">
            <div
              aria-hidden="true"
              className="sa-grid-light sa-grid-fade pointer-events-none absolute inset-0"
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0A26C7]" aria-hidden="true" />
                    Nagpur Web Studio · Est. 2022
                  </p>

                  <h1 className="mt-5 text-[2.55rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#0B1A5B] sm:text-[3.55rem] xl:text-[4rem]">
                    Websites engineered
                    <br />
                    by developers who{' '}
                    <span
                      className="font-normal italic tracking-[-0.015em] text-[#0A26C7]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      ship.
                    </span>
                  </h1>

                  <p className="mt-5 max-w-[500px] text-[16px] leading-[1.66] text-[#3F5296]">
                    Studio Aisehi builds WordPress portals, Shopify stores, React ordering menus,
                    and internal dashboards. Direct developer communication, full code ownership,
                    and transparent 40 / 30 / 30 milestone billing.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openBrief('growth')}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0A26C7] px-5 py-3 text-[14.5px] font-semibold text-[#FEFEFE] transition-colors hover:bg-[#081FA6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A26C7] focus-visible:ring-offset-2"
                    >
                      Start a project brief
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <a
                      href="#work"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#C5D4F8] bg-[#FEFEFE] px-5 py-3 text-[14.5px] font-semibold text-[#0B1A5B] transition-colors hover:border-[#0A26C7] hover:text-[#0A26C7]"
                    >
                      View case studies
                      <ArrowDown className="h-4 w-4 text-[#0A26C7]" />
                    </a>
                  </div>

                  {/* Quiet inline spec ledger instead of uniform KPI card boxes */}
                  <div className="mt-8 grid max-w-md grid-cols-3 gap-2.5 border-t border-[#D3DFFA] pt-5 sm:gap-4">
                    <div>
                      <div className="font-display text-lg font-extrabold text-[#0B1A5B] sm:text-2xl">
                        {ARCHIVE_PROJECTS.length}
                      </div>
                      <div className="font-mono text-[10px] text-[#3F5296] sm:text-[10.5px]">
                        Audited live sites
                      </div>
                    </div>
                    <div className="border-l border-[#D3DFFA] pl-2.5 sm:pl-4">
                      <div className="whitespace-nowrap font-display text-lg font-extrabold text-[#0B1A5B] sm:text-2xl">
                        4+ yrs
                      </div>
                      <div className="font-mono text-[10px] text-[#3F5296] sm:text-[10.5px]">
                        Production dev
                      </div>
                    </div>
                    <div className="border-l border-[#D3DFFA] pl-2.5 sm:pl-4">
                      <div className="whitespace-nowrap font-display text-lg font-extrabold tracking-[-0.02em] text-[#0B1A5B] sm:text-2xl">
                        40/30/30
                      </div>
                      <div className="font-mono text-[10px] text-[#3F5296] sm:text-[10.5px]">
                        Milestone billing
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#3F5296]">
                    <a
                      href={STUDIO_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#0A26C7] hover:underline"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {STUDIO_INFO.handle}
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#0A26C7]" />
                      Nagpur, India · Remote worldwide
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPaletteSeed((n) => n + 1);
                        setPaletteOpen(true);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-medium text-[#3F5296] hover:text-[#0A26C7]"
                    >
                      <Search className="h-3 w-3" />
                      ⌘K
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
            </div>
          </section>

          {/* ─── 01 / SELECTED CASE STUDIES (Flagship .com/.in/verified first) ─── */}
          <WorkShowcase onSelectProject={(project) => setActiveProject(project)} />

          {/* ─── 02 / COMPLETE DEDUPLICATED DIRECTORY ─── */}
          <CompleteArchive />

          {/* ─── 03 / CAPABILITIES + 40/30/30 MILESTONE BILLING ─── */}
          <section
            id="services"
            className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#FEFEFE] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-col justify-between gap-6 border-b border-[#D3DFFA] pb-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                    03 / Capabilities
                  </span>
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#0B1A5B] sm:text-5xl">
                    Honest engineering,{' '}
                    <span
                      className="font-normal italic tracking-[-0.015em] text-[#0A26C7]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      right tool
                    </span>{' '}
                    per build.
                  </h2>
                </div>
                <p className="max-w-sm text-[14.5px] leading-relaxed text-[#3F5296]">
                  We pick WordPress, Shopify, or React based on who maintains the site after launch — not hype.
                </p>
              </Reveal>

              {/* Editorial divided list instead of uniform floating card boxes */}
              <div className="divide-y divide-[#D3DFFA] border-b border-[#D3DFFA]">
                {SERVICES.map((service) => (
                  <Reveal key={service.index}>
                    <div className="grid gap-6 py-8 md:grid-cols-12 md:items-start">
                      <div className="flex items-start gap-4 md:col-span-4">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C5D4F8] bg-[#F4F7FF] text-[#0A26C7]">
                          <ServiceIcon name={service.icon} />
                        </span>
                        <div>
                          <div className="font-mono text-[10.5px] font-semibold text-[#0A26C7]">
                            {service.index} · {service.timeline}
                          </div>
                          <h3 className="mt-1 font-display text-xl font-bold text-[#0B1A5B]">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <div className="md:col-span-4">
                        <p className="text-[13.5px] font-semibold text-[#0B1A5B]">
                          {service.subtitle}
                        </p>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#3F5296]">
                          {service.description}
                        </p>
                      </div>

                      <ul className="space-y-2 text-[13px] text-[#1D3078] md:col-span-4">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A26C7]" strokeWidth={2.75} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Clean 40 / 30 / 30 billing terms strip (no public price grid) */}
              <Reveal className="mt-10 grid gap-6 rounded-xl border border-[#C5D4F8] bg-[#F7F9FF] p-6 sm:p-7 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A26C7]">
                    Standard Payment Terms
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0B1A5B]">
                    40 / 30 / 30 Milestones
                  </h3>
                  <p className="mt-1 text-[13px] text-[#3F5296]">
                    Custom quotes based on scope — zero hidden retainers or surprise fees.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 md:col-span-8">
                  <div className="border-l-2 border-[#0A26C7] pl-4">
                    <div className="font-display text-2xl font-extrabold text-[#0A26C7]">40%</div>
                    <div className="text-[13px] font-bold text-[#0B1A5B]">Kickoff &amp; Scope</div>
                    <p className="text-[12px] text-[#3F5296]">Locks timeline, sitemap &amp; build start.</p>
                  </div>
                  <div className="border-l-2 border-[#0A26C7]/55 pl-4">
                    <div className="font-display text-2xl font-extrabold text-[#0A26C7]">30%</div>
                    <div className="text-[13px] font-bold text-[#0B1A5B]">Staging Approval</div>
                    <p className="text-[12px] text-[#3F5296]">Paid once you test the working site.</p>
                  </div>
                  <div className="border-l-2 border-[#0A26C7]/30 pl-4">
                    <div className="font-display text-2xl font-extrabold text-[#0A26C7]">30%</div>
                    <div className="text-[13px] font-bold text-[#0B1A5B]">Launch &amp; Handover</div>
                    <p className="text-[12px] text-[#3F5296]">DNS, SSL, code ownership &amp; 30d care.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ─── 04 / INTERACTIVE SCOPE LAB ─── */}
          <InteractiveScopeLab
            onLaunchScope={(tierId, note) => openBrief(tierId, note)}
          />

          {/* ─── 05 / BUILD PROCESS & MILESTONES ─── */}
          <OrbitalProcessDial />

          {/* ─── 06 / VERIFIED GOOGLE PROOF ─── */}
          <section
            id="proof"
            className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#F7F9FF] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-col justify-between gap-4 border-b border-[#D3DFFA] pb-8 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                    06 / Verified Google Proof
                  </span>
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#0B1A5B] sm:text-5xl">
                    Verifiable listings over{' '}
                    <span
                      className="font-normal italic tracking-[-0.015em] text-[#0A26C7]"
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                      anonymous
                    </span>{' '}
                    quotes.
                  </h2>
                </div>
                <p className="max-w-sm text-[14px] leading-relaxed text-[#3F5296]">
                  Click through to inspect each business directly on its live domain and Google profile.
                </p>
              </Reveal>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {GOOGLE_PROOF.map((item) => (
                  <a
                    key={item.brand}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-[#D3DFFA] bg-[#FEFEFE] p-4.5 transition-colors hover:border-[#0A26C7]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-extrabold text-[#0A26C7]">
                          {item.rating}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#3F5296] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A26C7]" />
                      </div>
                      <div className="mt-1.5 text-[14.5px] font-bold text-[#0B1A5B]">
                        {item.brand}
                      </div>
                      <div className="text-[12.5px] text-[#3F5296]">{item.detail}</div>
                    </div>
                    <div className="mt-3 font-mono text-[10.5px] text-[#0A26C7]">
                      {item.domain}
                    </div>
                  </a>
                ))}
              </div>

              <p className="mt-6 rounded-lg border border-dashed border-[#B5C6F3] bg-[#FEFEFE] px-4 py-3 text-[13px] leading-relaxed text-[#3F5296]">
                <strong className="font-semibold text-[#0B1A5B]">Audit note on client quotes:</strong>{' '}
                Earlier text quotes from the personal portfolio lacked verified business-ownership
                attributions (one matched a chemical engineering profile rather than a dessert brand),
                so they were removed here until signed client reviews are collected directly.
              </p>
            </div>
          </section>

          {/* ─── 07 / LEAD DEVELOPER & FAQ ─── */}
          <section
            id="faq"
            className="scroll-mt-28 border-t border-[#D3DFFA] bg-[#FEFEFE] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                {/* Real portrait + concise engineering proof */}
                <Reveal className="lg:col-span-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]">
                    07 / Lead Developer &amp; FAQ
                  </span>

                  <div className="mt-4 rounded-2xl border border-[#C5D4F8] bg-[#F7F9FF] p-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={STUDIO_INFO.founderPortrait}
                        alt="Portrait of Sachin Bandebuche, Lead Developer at Studio Aisehi"
                        width={420}
                        height={420}
                        loading="lazy"
                        className="h-20 w-20 shrink-0 rounded-full border-2 border-[#0A26C7]/20 object-cover object-top"
                      />
                      <div>
                        <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#0B1A5B]">
                          {STUDIO_INFO.founderName}
                        </h3>
                        <p className="font-mono text-[11px] font-medium text-[#0A26C7]">
                          Founder &amp; Lead Dev · {STUDIO_INFO.founderHandle}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-[14px] leading-relaxed text-[#3F5296]">
                      4+ years building production WordPress, Shopify, and React web projects
                      from Nagpur. Diploma in Computer Science (Govt. Polytechnic Sakoli);
                      B.Tech pursuing (RTMNU Nagpur). Speaks English, Hindi &amp; Marathi.
                    </p>

                    <ul className="mt-5 divide-y divide-[#D3DFFA] border-y border-[#D3DFFA] text-[13px]">
                      {FOUNDER_EXPERIENCE.map((exp) => (
                        <li
                          key={`${exp.company}-${exp.period}`}
                          className="flex items-baseline justify-between gap-3 py-2.5"
                        >
                          <div>
                            <div className="font-semibold text-[#0B1A5B]">{exp.role}</div>
                            <div className="text-[12px] text-[#3F5296]">{exp.company}</div>
                          </div>
                          <span className="shrink-0 font-mono text-[10.5px] text-[#3F5296]">
                            {exp.period}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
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
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C5D4F8] bg-[#FEFEFE] px-3 py-1.5 text-[12.5px] font-semibold text-[#0B1A5B] transition-colors hover:border-[#0A26C7] hover:text-[#0A26C7]"
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.05} className="lg:col-span-7 lg:pt-8">
                  <h2 className="text-3xl font-extrabold tracking-[-0.035em] text-[#0B1A5B] sm:text-4xl">
                    Straight answers before kickoff.
                  </h2>

                  <div className="mt-6 divide-y divide-[#D3DFFA] border-y border-[#D3DFFA]">
                    {FAQS.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 py-4.5 text-left transition-colors hover:text-[#0A26C7]"
                            aria-expanded={isOpen}
                          >
                            <span className="font-display text-[16.5px] font-bold text-[#0B1A5B]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-[#0A26C7] transition-transform duration-200 ${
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
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <p className="pb-5 text-[14.5px] leading-relaxed text-[#3F5296]">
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

          {/* ─── QUIET DIRECT CTA BAND ─── */}
          <section className="bg-[#FEFEFE] px-4 pb-16 sm:px-6 sm:pb-20">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl border border-[#0A26C7] bg-[#0A26C7] px-6 py-10 text-[#FEFEFE] sm:px-10 sm:py-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#FEFEFE]/75">
                  Direct Developer Line · Nagpur, IN
                </p>
                <h2 className="mt-2 text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-4xl">
                  Ready to scope your website?
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#FEFEFE]/85">
                  Send a short brief with your Instagram handle or live link. Replies come
                  directly from Sachin with realistic timeline and milestone terms.
                </p>
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={() => openBrief('growth')}
                  className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FEFEFE] px-5 py-3 text-[14.5px] font-bold text-[#0A26C7] hover:bg-[#EDF2FE]"
                >
                  Build Project Brief
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hi Studio Aisehi! I would like to discuss a website project.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#FEFEFE]/45 px-5 py-3 text-[14.5px] font-semibold text-[#FEFEFE] hover:bg-[#FEFEFE]/12"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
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
