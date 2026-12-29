import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { StudioBadge } from './StudioLogo';

interface NavbarProps {
  onOpenPalette: () => void;
  onStartProject: (presetTier?: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'All Projects', href: '#archive' },
  { label: 'Services', href: '#services' },
  { label: 'Lab', href: '#lab' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ onOpenPalette, onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 260, damping: 32 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3.5 py-2 transition-[box-shadow,background-color,border-color] duration-200 sm:px-4.5 ${
          scrolled
            ? 'border-[#C5D4F8] bg-[#FEFEFE]/95 shadow-[0_14px_40px_-22px_rgba(10,38,199,0.28)] backdrop-blur-xl'
            : 'border-[#D3DFFA] bg-[#FEFEFE]/85 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center gap-2.5">
          {/* Circular Studio Aisehi logo only (no side text per user request) */}
          <motion.a
            href="#top"
            whileHover={{ scale: 1.07, rotate: -6 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="inline-flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A26C7]"
            aria-label="Studio Aisehi home"
          >
            <StudioBadge size={38} variant="cobalt" />
          </motion.a>

          {/* Live SVG Scroll Progress Ring */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="hidden shrink-0 text-[#0A26C7] sm:block"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.18"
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
              className="rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-[#1B2F7A] transition-colors duration-150 hover:bg-[#EBF1FF] hover:text-[#0A26C7]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="hidden cursor-pointer items-center gap-1.5 rounded-xl border border-[#D3DFFA] bg-[#F4F7FF] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#0A26C7] transition-colors hover:border-[#0A26C7] lg:inline-flex"
          >
            <Search className="h-3 w-3" />
            <span>⌘K</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onStartProject()}
            className="sa-btn-shine group hidden cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0A26C7] to-[#2F5BFF] px-4 py-2 text-[13px] font-bold text-[#FEFEFE] shadow-[0_10px_24px_-10px_rgba(10,38,199,0.55)] sm:inline-flex"
          >
            <span>Start Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#D3DFFA] bg-[#F4F7FF] text-[#0A26C7] md:hidden"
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
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[#C5D4F8] bg-[#FEFEFE] p-3 text-[#0B1A5B] shadow-[0_22px_50px_-24px_rgba(10,38,199,0.3)] md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-[#0B1A5B] transition-colors hover:bg-[#EBF1FF] hover:text-[#0A26C7]"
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
                className="flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-[15px] font-semibold text-[#0A26C7] hover:bg-[#EBF1FF]"
              >
                <Search className="h-4 w-4" />
                Search All 38+ Projects (⌘K)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onStartProject();
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0A26C7] to-[#2F5BFF] px-4 py-3 text-[14px] font-bold text-[#FEFEFE]"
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
