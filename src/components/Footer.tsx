import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { STUDIO_INFO, STUDIO_PLATFORMS } from '../data/studioData';
import { LiveClock } from './LiveClock';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';
import { StudioBadge, StudioWordmark } from './StudioLogo';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onStartProject: (presetTier?: string) => void;
}

/**
 * Clean warm-paper footer with 1px hairline separation and NO background watermark.
 */
export function Footer({ onStartProject }: FooterProps) {
  return (
    <footer className="border-t border-[#DCD6CA] bg-[#ECE8DF] text-[#141413]">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 lg:pt-16">
        <div className="grid gap-10 border-b border-[#DCD6CA] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <StudioBadge size={50} variant="accent" />
              <div className="text-3xl sm:text-4xl">
                <StudioWordmark size="poster" />
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#5C5B56]">
              Independent web design &amp; development studio in Nagpur. WordPress portals,
              Shopify stores, React web apps, and internal dashboards shipped with 40 / 30 / 30
              milestone billing.
            </p>
            <div className="mt-4">
              <LiveClock />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[0.85fr_1.05fr_1.45fr] lg:col-span-7">
            <div>
              <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                Sections
              </h3>
              <ul className="mt-3.5 space-y-2 text-[14px] font-medium text-[#141413]">
                <li><a href="#work" className="hover:text-[#1E40AF] hover:underline">Case Studies</a></li>
                <li><a href="#archive" className="hover:text-[#1E40AF] hover:underline">Directory</a></li>
                <li><a href="#services" className="hover:text-[#1E40AF] hover:underline">Capabilities</a></li>
                <li><a href="#lab" className="hover:text-[#1E40AF] hover:underline">Scope Lab</a></li>
                <li><a href="#faq" className="hover:text-[#1E40AF] hover:underline">Developer &amp; FAQ</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                Studio Network
              </h3>
              <ul className="mt-3.5 space-y-2 text-[13.5px] font-medium text-[#141413]">
                {STUDIO_PLATFORMS.map((p) => (
                  <li key={p.url}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1E40AF] hover:underline"
                    >
                      {p.displayUrl}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#5C5B56]" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={STUDIO_INFO.linktree}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#1E40AF] hover:underline"
                  >
                    linktr.ee/sachin_bandebuche
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#5C5B56]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[#5C5B56]">
                Contact
              </h3>
              <ul className="mt-3.5 space-y-2 text-[14px] font-medium text-[#141413]">
                <li>
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#1E40AF] hover:underline"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#5C5B56]" />
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] hover:text-[#1E40AF] hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#5C5B56]" />
                    {STUDIO_INFO.email}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onStartProject()}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#1E40AF] px-4 py-2 text-[13px] font-semibold text-[#F6F4EF] transition-colors hover:bg-[#17338D]"
                  >
                    Open Project Brief
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[11.5px] text-[#5C5B56]">
            © {CURRENT_YEAR} Studio Aisehi · Nagpur, India · Led by{' '}
            <a
              href={STUDIO_INFO.founderInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#141413] underline decoration-[#DCD6CA] underline-offset-4 hover:text-[#1E40AF]"
            >
              @sachin_xxiv
            </a>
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DCD6CA] bg-[#F6F4EF] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F4EF]"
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
