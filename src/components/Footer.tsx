import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { STUDIO_INFO, STUDIO_PLATFORMS } from '../data/studioData';
import { LiveClock } from './LiveClock';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';
import { StudioBadge, StudioWordmark } from './StudioLogo';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onStartProject: (presetTier?: string) => void;
}

export function Footer({ onStartProject }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-[#D3DFFA] bg-gradient-to-b from-[#EDF2FF] to-[#E2EBFF] text-[#0B1A5B]">
      <div className="sa-dots-light pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:pt-20">
        <div className="grid gap-12 border-b border-[#C5D4F8] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <StudioBadge size={56} variant="cobalt" />
              <div className="text-4xl sm:text-5xl">
                <StudioWordmark tone="cobalt" showBadge={false} size="poster" />
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-[#3F5296]">
              Web design &amp; development studio crafting fast WordPress websites, Shopify
              stores, SaaS dashboards &amp; custom web applications — built by real developers.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <LiveClock />
              <span className="text-[#0A26C7]/30">•</span>
              <span className="font-mono text-[11.5px] font-medium text-[#3F5296]">
                Led by{' '}
                <a
                  href={STUDIO_INFO.founderInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0A26C7] underline decoration-[#0A26C7]/35 underline-offset-4 hover:decoration-[#0A26C7]"
                >
                  @sachin_xxiv
                </a>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[0.85fr_1fr_1.45fr] lg:col-span-7">
            <div>
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-[#1B2F7A]">
                <li><a href="#work" className="hover:text-[#0A26C7] hover:underline">Featured Work</a></li>
                <li><a href="#archive" className="hover:text-[#0A26C7] hover:underline">All 38+ Projects</a></li>
                <li><a href="#services" className="hover:text-[#0A26C7] hover:underline">Capabilities</a></li>
                <li><a href="#lab" className="hover:text-[#0A26C7] hover:underline">Scope Lab</a></li>
                <li><a href="#pricing" className="hover:text-[#0A26C7] hover:underline">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
                Studio Network
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-[#1B2F7A]">
                {STUDIO_PLATFORMS.map((p) => (
                  <li key={p.url}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#0A26C7] hover:underline"
                    >
                      {p.displayUrl}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#0A26C7]" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={STUDIO_INFO.linktree}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#0A26C7] hover:underline"
                  >
                    Linktree Hub
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0A26C7]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A26C7]">
                Direct Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-[#1B2F7A]">
                <li>
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#0A26C7] hover:underline"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#0A26C7]" />
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] hover:text-[#0A26C7] hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#0A26C7]" />
                    {STUDIO_INFO.email}
                  </a>
                </li>
                <li>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onStartProject()}
                    className="sa-btn-shine mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0A26C7] to-[#2F5BFF] px-4 py-2 text-[13px] font-bold text-[#FEFEFE] shadow-[0_10px_22px_-10px_rgba(10,38,199,0.55)]"
                  >
                    DM &ldquo;WEBSITE&rdquo;
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </motion.button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[12px] text-[#3F5296]">
            © {CURRENT_YEAR} Studio Aisehi · Crafted by Developers in Nagpur, India.
          </p>

          <div className="flex items-center gap-2">
            {[
              { label: 'Studio Aisehi Instagram', href: STUDIO_INFO.instagram, Icon: InstagramIcon },
              { label: 'WhatsApp', href: `https://wa.me/${STUDIO_INFO.whatsappNumber}`, Icon: MessageCircle },
              { label: 'LinkedIn', href: STUDIO_INFO.linkedin, Icon: LinkedInIcon },
              { label: 'GitHub', href: STUDIO_INFO.github, Icon: GitHubIcon },
              { label: 'Email', href: `mailto:${STUDIO_INFO.email}`, Icon: Mail },
            ].map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C5D4F8] bg-[#FEFEFE] text-[#0A26C7] shadow-xs transition-colors hover:border-[#0A26C7] hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
