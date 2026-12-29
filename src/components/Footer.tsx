import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { LiveClock } from './LiveClock';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';
import { StudioBadge, StudioWordmark } from './StudioLogo';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onStartProject: (presetTier?: string) => void;
}

export function Footer({ onStartProject }: FooterProps) {
  return (
    <footer
      data-surface="cobalt"
      className="relative overflow-hidden bg-[#030C47] text-[#FEFEFE]"
    >
      <div className="sa-dots-white pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:pt-20">
        <div className="grid gap-12 border-b border-[#FEFEFE]/18 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <StudioBadge size={58} variant="cobalt" className="ring-2 ring-[#FEFEFE]/25" />
              <div className="text-4xl sm:text-5xl">
                <StudioWordmark tone="white" showBadge={false} size="poster" />
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-[#FEFEFE]/75">
              Modern websites for startups, cafés &amp; brands. Strictly engineered with speed,
              SEO, and conversion clarity from Nagpur for the world.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <LiveClock />
              <span className="text-[#FEFEFE]/30">•</span>
              <span className="font-mono text-[11.5px] text-[#FEFEFE]/75">
                Managed by{' '}
                <a
                  href={STUDIO_INFO.founderInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FEFEFE] underline decoration-[#FEFEFE]/40 underline-offset-4 hover:decoration-[#FEFEFE]"
                >
                  @sachin_xxiv
                </a>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[0.85fr_0.95fr_1.45fr] lg:col-span-7">
            <div>
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#FEFEFE]/55">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#FEFEFE]/85">
                <li><a href="#work" className="hover:text-[#FEFEFE] hover:underline">Selected Work</a></li>
                <li><a href="#services" className="hover:text-[#FEFEFE] hover:underline">Capabilities</a></li>
                <li><a href="#lab" className="hover:text-[#FEFEFE] hover:underline">Scope Lab</a></li>
                <li><a href="#process" className="hover:text-[#FEFEFE] hover:underline">Process</a></li>
                <li><a href="#pricing" className="hover:text-[#FEFEFE] hover:underline">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#FEFEFE]/55">
                Archive
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#FEFEFE]/85">
                <li>
                  <a
                    href={STUDIO_INFO.archiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    Full Archive (38+) <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.personalSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    Founder Site <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.galleryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    UI Index <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.linktree}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    Linktree Hub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#FEFEFE]/55">
                Direct Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#FEFEFE]/85">
                <li>
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:underline"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    {STUDIO_INFO.email}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onStartProject()}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FEFEFE] px-4 py-2 text-[13px] font-bold text-[#0A26C7] transition-transform hover:-translate-y-0.5"
                  >
                    DM &ldquo;WEBSITE&rdquo;
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[12px] text-[#FEFEFE]/60">
            © {CURRENT_YEAR} Studio Aisehi · Palette #0A26C7 / #FEFEFE
          </p>

          <div className="flex items-center gap-2">
            {[
              { label: 'Studio Aisehi Instagram', href: STUDIO_INFO.instagram, Icon: InstagramIcon },
              { label: 'WhatsApp', href: `https://wa.me/${STUDIO_INFO.whatsappNumber}`, Icon: MessageCircle },
              { label: 'LinkedIn', href: STUDIO_INFO.linkedin, Icon: LinkedInIcon },
              { label: 'GitHub', href: STUDIO_INFO.github, Icon: GitHubIcon },
              { label: 'Email', href: `mailto:${STUDIO_INFO.email}`, Icon: Mail },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#FEFEFE]/20 bg-[#0A26C7] text-[#FEFEFE] transition-all hover:border-[#FEFEFE] hover:bg-[#FEFEFE] hover:text-[#0A26C7]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
