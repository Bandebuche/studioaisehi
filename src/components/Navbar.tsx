import { useEffect, useState } from 'react';
import { ArrowUpRight, Contrast, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { StudioBadge } from './StudioLogo';

interface NavbarProps {
  mode: 'paper' | 'cobalt';
  onToggleMode: () => void;
  onOpenPalette: () => void;
  onStartProject: (presetTier?: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Lab', href: '#lab' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({
  mode,
  onToggleMode,
  onOpenPalette,
  onStartProject,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 260, damping: 32 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const overHero = !scrolled;
  const useLightInk = overHero || mode === 'cobalt';

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3.5 py-2 transition-[box-shadow,backdrop-filter] duration-200 sm:px-4.5 ${
          overHero
            ? 'border-[#FEFEFE]/25 bg-[#0A26C7]/75 text-[#FEFEFE] backdrop-blur-md'
            : mode === 'cobalt'
              ? 'border-[#FEFEFE]/30 bg-[#061882]/95 text-[#FEFEFE] backdrop-blur-xl'
              : 'border-[#0A26C7]/20 bg-[#FEFEFE]/95 text-[#0A26C7] shadow-[0_14px_38px_-22px_rgba(3,12,71,0.35)] backdrop-blur-xl'
        }`}
      >
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
            aria-label="Studio Aisehi home"
          >
            <StudioBadge size={38} variant={useLightInk ? 'white' : 'cobalt'} />
          </a>

          {/* Tiny live SVG scroll progress ring */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="hidden shrink-0 sm:block"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform="rotate(-90 12 12)"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
        </div>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-1.5 text-[13.5px] font-semibold ${
                useLightInk
                  ? 'text-[#FEFEFE]/90 hover:bg-[#FEFEFE]/14 hover:text-[#FEFEFE]'
                  : 'text-[#061882] hover:bg-[#EEF1FD] hover:text-[#0A26C7]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className={`hidden cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-[11px] font-semibold lg:inline-flex ${
              useLightInk
                ? 'border-[#FEFEFE]/25 bg-[#FEFEFE]/10 text-[#FEFEFE] hover:bg-[#FEFEFE]/20'
                : 'border-[#CBD3F6] bg-[#F4F6FE] text-[#0A26C7] hover:border-[#0A26C7]'
            }`}
          >
            <Search className="h-3 w-3" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggleMode}
            title={`Switch to ${mode === 'paper' ? 'Cobalt Immersion' : 'Blueprint White'} mode`}
            aria-label={`Switch canvas theme to ${mode === 'paper' ? 'cobalt' : 'paper'} mode`}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border ${
              useLightInk
                ? 'border-[#FEFEFE]/25 bg-[#FEFEFE]/10 text-[#FEFEFE] hover:bg-[#FEFEFE]/20'
                : 'border-[#CBD3F6] bg-[#F4F6FE] text-[#0A26C7] hover:bg-[#0A26C7] hover:text-[#FEFEFE]'
            }`}
          >
            <Contrast className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onStartProject()}
            className={`hidden cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-transform hover:-translate-y-0.5 sm:inline-flex ${
              useLightInk
                ? 'bg-[#FEFEFE] text-[#0A26C7]'
                : 'bg-[#0A26C7] text-[#FEFEFE]'
            }`}
          >
            Start Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border md:hidden ${
              useLightInk
                ? 'border-[#FEFEFE]/30 bg-[#FEFEFE]/10 text-[#FEFEFE]'
                : 'border-[#CBD3F6] bg-[#FEFEFE] text-[#0A26C7]'
            }`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[#0A26C7]/20 bg-[#FEFEFE] p-3 text-[#061882] shadow-2xl md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-[#061882] transition-colors hover:bg-[#EEF1FD] hover:text-[#0A26C7]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPalette();
                }}
                className="flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-[15px] font-semibold text-[#0A26C7] hover:bg-[#EEF1FD]"
              >
                <Search className="h-4 w-4" />
                Search &amp; Commands (⌘K)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onStartProject();
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0A26C7] px-4 py-3 text-[14px] font-bold text-[#FEFEFE]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
