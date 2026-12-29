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
  const cls = 'h-4 w-4';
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
      <div id="top" className="min-h-screen bg-[#F6F4EF] text-[#141413]">
        <Navbar
          onOpenPalette={() => {
            setPaletteSeed((n) => n + 1);
            setPaletteOpen(true);
          }}
          onStartProject={(tier) => openBrief(tier)}
        />

        <main>
          {/* ─── WARM EDITORIAL HERO ─── */}
          <section className="border-b border-[#DCD6CA] bg-[#F6F4EF] pb-16 pt-28 sm:pb-20 sm:pt-36">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                    <span className="h-2 w-2 rounded-full bg-[#166534]" aria-hidden="true" />
                    Nagpur Web Studio · Est. 2022
                  </p>

                  <h1 className="animate-headline-in font-kinetic-bold mt-5 text-[2.65rem] leading-[1.03] tracking-[-0.03em] text-[#141413] sm:text-[3.6rem] xl:text-[4.15rem]">
                    Websites engineered
                    <br />
                    by developers who <span className="italic font-normal">ship.</span>
                  </h1>

                  <p className="mt-5 max-w-[500px] text-[15.5px] leading-[1.68] text-[#5C5B56]">
                    Studio Aisehi builds WordPress portals, Shopify stores, React ordering menus,
                    and internal dashboards. Direct developer communication, full code ownership,
                    and transparent 40 / 30 / 30 milestone billing.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openBrief('growth')}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#1E40AF] px-5 py-3 text-[14.5px] font-semibold text-[#F6F4EF] transition-colors hover:bg-[#17338D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF]"
                    >
                      Start a project brief
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <a
                      href="#work"
                      className="inline-flex items-center gap-2 rounded-md border border-[#DCD6CA] bg-[#F6F4EF] px-5 py-3 text-[14.5px] font-medium text-[#141413] transition-colors hover:border-[#141413]"
                    >
                      View case studies
                      <ArrowDown className="h-4 w-4 text-[#5C5B56]" />
                    </a>
                  </div>

                  {/* Clean hairline spec row */}
                  <div className="mt-9 grid max-w-md grid-cols-3 gap-2.5 border-t border-[#DCD6CA] pt-5 sm:gap-4">
                    <div>
                      <div className="font-display text-lg font-bold text-[#141413] sm:text-2xl">
                        {ARCHIVE_PROJECTS.length}
                      </div>
                      <div className="font-mono text-[10px] text-[#5C5B56] sm:text-[10.5px]">
                        Audited live sites
                      </div>
                    </div>
                    <div className="border-l border-[#DCD6CA] pl-2.5 sm:pl-4">
                      <div className="whitespace-nowrap font-display text-lg font-bold text-[#141413] sm:text-2xl">
                        4+ yrs
                      </div>
                      <div className="font-mono text-[10px] text-[#5C5B56] sm:text-[10.5px]">
                        Production dev
                      </div>
                    </div>
                    <div className="border-l border-[#DCD6CA] pl-2.5 sm:pl-4">
                      <div className="whitespace-nowrap font-display text-lg font-bold tracking-[-0.02em] text-[#141413] sm:text-2xl">
                        40/30/30
                      </div>
                      <div className="font-mono text-[10px] text-[#5C5B56] sm:text-[10.5px]">
                        Milestone billing
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#5C5B56]">
                    <a
                      href={STUDIO_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#141413] hover:text-[#1E40AF] hover:underline"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {STUDIO_INFO.handle}
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#5C5B56]" />
                      Nagpur, India · Remote worldwide
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPaletteSeed((n) => n + 1);
                        setPaletteOpen(true);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-medium text-[#5C5B56] hover:text-[#141413]"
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

          {/* ─── 01 / SELECTED CASE STUDIES ─── */}
          <WorkShowcase onSelectProject={(project) => setActiveProject(project)} />

          {/* ─── 02 / COMPLETE DEDUPLICATED DIRECTORY ─── */}
          <CompleteArchive />

          {/* ─── 03 / CAPABILITIES + 40/30/30 MILESTONE BILLING ─── */}
          <section
            id="services"
            className="scroll-mt-24 border-b border-[#DCD6CA] bg-[#F6F4EF] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-col justify-between gap-6 border-b border-[#DCD6CA] pb-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                    03 / Capabilities
                  </span>
                  <h2 className="font-kinetic-bold mt-2.5 text-3xl leading-[1.08] tracking-[-0.025em] text-[#141413] sm:text-5xl">
                    Honest engineering, <span className="italic font-normal">right tool</span> per
                    build.
                  </h2>
                </div>
                <p className="max-w-sm text-[14.5px] leading-relaxed text-[#5C5B56]">
                  We pick WordPress, Shopify, or React based on who maintains the site after
                  launch — not hype.
                </p>
              </Reveal>

              <div className="divide-y divide-[#DCD6CA] border-b border-[#DCD6CA]">
                {SERVICES.map((service) => (
                  <Reveal key={service.index}>
                    <div className="group grid gap-6 py-8 md:grid-cols-12 md:items-start">
                      <div className="flex items-start gap-4 md:col-span-4">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#DCD6CA] bg-[#ECE8DF] text-[#141413]">
                          <ServiceIcon name={service.icon} />
                        </span>
                        <div>
                          <div className="font-mono text-[10.5px] text-[#5C5B56]">
                            {service.index} · {service.timeline}
                          </div>
                          <h3 className="font-kinetic-bold mt-1 text-xl text-[#141413]">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <div className="md:col-span-4">
                        <p className="text-[13.5px] font-semibold text-[#141413]">
                          {service.subtitle}
                        </p>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#5C5B56]">
                          {service.description}
                        </p>
                      </div>

                      <ul className="space-y-2 text-[13px] text-[#141413] md:col-span-4">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E40AF]" strokeWidth={2.5} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-10 grid gap-6 rounded-lg border border-[#DCD6CA] bg-[#ECE8DF] p-6 sm:p-7 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                    Standard Payment Terms
                  </div>
                  <h3 className="font-kinetic-bold mt-1 text-2xl text-[#141413]">
                    40 / 30 / 30 Milestones
                  </h3>
                  <p className="mt-1 text-[13px] text-[#5C5B56]">
                    Custom quotes based on scope — zero hidden retainers.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 md:col-span-8">
                  <div className="border-l border-[#141413] pl-4">
                    <div className="font-display text-2xl font-bold text-[#141413]">40%</div>
                    <div className="text-[13px] font-semibold text-[#141413]">Kickoff &amp; Scope</div>
                    <p className="text-[12px] text-[#5C5B56]">Locks timeline, sitemap &amp; build start.</p>
                  </div>
                  <div className="border-l border-[#141413]/50 pl-4">
                    <div className="font-display text-2xl font-bold text-[#141413]">30%</div>
                    <div className="text-[13px] font-semibold text-[#141413]">Staging Approval</div>
                    <p className="text-[12px] text-[#5C5B56]">Paid once you test the working site.</p>
                  </div>
                  <div className="border-l border-[#DCD6CA] pl-4">
                    <div className="font-display text-2xl font-bold text-[#141413]">30%</div>
                    <div className="text-[13px] font-semibold text-[#141413]">Launch &amp; Handover</div>
                    <p className="text-[12px] text-[#5C5B56]">DNS, SSL, code ownership &amp; 30d care.</p>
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
            className="scroll-mt-24 border-b border-[#DCD6CA] bg-[#ECE8DF] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-col justify-between gap-4 border-b border-[#DCD6CA] pb-8 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                    06 / Verified Google Proof
                  </span>
                  <h2 className="font-kinetic-bold mt-2.5 text-3xl leading-[1.08] tracking-[-0.025em] text-[#141413] sm:text-5xl">
                    Verifiable listings over{' '}
                    <span className="italic font-normal">anonymous</span> quotes.
                  </h2>
                </div>
                <p className="max-w-sm text-[14px] leading-relaxed text-[#5C5B56]">
                  Click through to inspect each business directly on its live domain and Google
                  profile.
                </p>
              </Reveal>

              <div className="mt-8 grid overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#F6F4EF] sm:grid-cols-2 lg:grid-cols-4">
                {GOOGLE_PROOF.map((item) => (
                  <a
                    key={item.brand}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between border-b border-r border-[#DCD6CA] p-5 transition-colors hover:bg-[#ECE8DF]/55"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-bold text-[#141413]">
                          {item.rating}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#5C5B56] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E40AF]" />
                      </div>
                      <div className="mt-1.5 text-[14.5px] font-semibold text-[#141413]">
                        {item.brand}
                      </div>
                      <div className="text-[12.5px] text-[#5C5B56]">{item.detail}</div>
                    </div>
                    <div className="mt-3 font-mono text-[10.5px] text-[#5C5B56] group-hover:text-[#1E40AF]">
                      {item.domain}
                    </div>
                  </a>
                ))}
              </div>

              <p className="mt-6 border-l-2 border-[#DCD6CA] pl-4 text-[13px] leading-relaxed text-[#5C5B56]">
                <strong className="font-semibold text-[#141413]">Audit note on client quotes:</strong>{' '}
                Earlier text quotes from the personal portfolio lacked verified business-ownership
                attributions (one matched a chemical engineering profile rather than a dessert
                brand), so they were removed here until signed client reviews are collected.
              </p>
            </div>
          </section>

          {/* ─── 07 / LEAD DEVELOPER & FAQ ─── */}
          <section id="faq" className="scroll-mt-24 bg-[#F6F4EF] py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                <Reveal className="lg:col-span-5">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                    07 / Lead Developer &amp; FAQ
                  </span>

                  <div className="mt-4 rounded-lg border border-[#DCD6CA] bg-[#ECE8DF]/55 p-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={STUDIO_INFO.founderPortrait}
                        alt="Portrait of Sachin Bandebuche, Lead Developer at Studio Aisehi"
                        width={420}
                        height={420}
                        loading="lazy"
                        className="preview-editorial-img h-20 w-20 shrink-0 rounded-full border border-[#DCD6CA] object-cover object-top"
                      />
                      <div>
                        <h3 className="font-kinetic-bold text-2xl tracking-[-0.02em] text-[#141413]">
                          {STUDIO_INFO.founderName}
                        </h3>
                        <p className="font-mono text-[11px] text-[#5C5B56]">
                          Founder &amp; Lead Dev · {STUDIO_INFO.founderHandle}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-[14px] leading-relaxed text-[#5C5B56]">
                      4+ years building production WordPress, Shopify, and React web projects
                      from Nagpur. Diploma in Computer Science (Govt. Polytechnic Sakoli); B.Tech
                      pursuing (RTMNU Nagpur). Speaks English, Hindi &amp; Marathi.
                    </p>

                    <ul className="mt-5 divide-y divide-[#DCD6CA] border-y border-[#DCD6CA] text-[13px]">
                      {FOUNDER_EXPERIENCE.map((exp) => (
                        <li
                          key={`${exp.company}-${exp.period}`}
                          className="flex items-baseline justify-between gap-3 py-2.5"
                        >
                          <div>
                            <div className="font-semibold text-[#141413]">{exp.role}</div>
                            <div className="text-[12px] text-[#5C5B56]">{exp.company}</div>
                          </div>
                          <span className="shrink-0 font-mono text-[10.5px] text-[#5C5B56]">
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
                          className="inline-flex items-center gap-1.5 rounded border border-[#DCD6CA] bg-[#F6F4EF] px-3 py-1.5 text-[12.5px] font-medium text-[#141413] transition-colors hover:border-[#141413]"
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.04} className="lg:col-span-7 lg:pt-8">
                  <h2 className="font-kinetic-bold text-3xl leading-[1.08] tracking-[-0.025em] text-[#141413] sm:text-4xl">
                    Straight answers before kickoff.
                  </h2>

                  <div className="mt-6 divide-y divide-[#DCD6CA] border-y border-[#DCD6CA]">
                    {FAQS.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 py-4.5 text-left transition-colors hover:text-[#1E40AF]"
                            aria-expanded={isOpen}
                          >
                            <span className="font-sans text-[16px] font-semibold text-[#141413]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-[#5C5B56] transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-[#1E40AF]' : ''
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
                                <p className="pb-5 text-[14.5px] leading-relaxed text-[#5C5B56]">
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

          {/* ─── QUIET EDITORIAL CTA BAND ─── */}
          <section className="bg-[#F6F4EF] px-4 pb-16 sm:px-6 sm:pb-20">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-lg border border-[#141413] bg-[#141413] px-6 py-10 text-[#F6F4EF] sm:px-10 sm:py-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.09em] text-[#DCD6CA]">
                  <span className="h-2 w-2 rounded-full bg-[#166534]" aria-hidden="true" />
                  Direct Developer Line · Nagpur, IN
                </p>
                <h2 className="font-kinetic-bold mt-2.5 text-3xl leading-[1.06] tracking-[-0.025em] sm:text-4xl">
                  Ready to scope your website?
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#DCD6CA]">
                  Send a short brief with your Instagram handle or live link. Replies come
                  directly from Sachin with timeline and 40 / 30 / 30 milestone terms.
                </p>
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={() => openBrief('growth')}
                  className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1E40AF] px-5 py-3 text-[14.5px] font-semibold text-[#F6F4EF] transition-colors hover:bg-[#17338D]"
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
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#F6F4EF]/30 px-5 py-3 text-[14.5px] font-medium text-[#F6F4EF] hover:bg-[#F6F4EF]/10"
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
