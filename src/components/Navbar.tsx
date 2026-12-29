import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { StudioBadge } from './StudioLogo';

interface NavbarProps {
  onOpenPalette: () => void;
  onStartProject: (presetTier?: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Directory', href: '#archive' },
  { label: 'Capabilities', href: '#services' },
  { label: 'Scope Lab', href: '#lab' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenPalette, onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3.5">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3.5 py-2 transition-[box-shadow,background-color,border-color] duration-200 sm:px-4.5 ${
          scrolled
            ? 'border-[#C2D2F7] bg-[#FEFEFE]/96 shadow-[0_10px_28px_-20px_rgba(10,38,199,0.28)] backdrop-blur-md'
            : 'border-[#D3DFFA] bg-[#FEFEFE]/90 backdrop-blur-sm'
        }`}
      >
        {/* Spacious 42px circular emblem only (no side text per user preference) */}
        <a
          href="#top"
          className="inline-flex items-center rounded-full transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A26C7] focus-visible:ring-offset-2"
          aria-label="Studio Aisehi home"
        >
          <StudioBadge size={42} variant="cobalt" />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-[#1D3078] transition-colors duration-150 hover:bg-[#EBF1FF] hover:text-[#0A26C7]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Search site and projects (Ctrl+K)"
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-[#D3DFFA] bg-[#F7F9FF] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#3F5296] transition-colors hover:border-[#0A26C7] hover:text-[#0A26C7] lg:inline-flex"
          >
            <Search className="h-3 w-3" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => onStartProject()}
            className="group hidden cursor-pointer items-center gap-1.5 rounded-lg bg-[#0A26C7] px-4 py-2 text-[13px] font-semibold text-[#FEFEFE] transition-colors hover:bg-[#081FA6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A26C7] focus-visible:ring-offset-2 sm:inline-flex"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D3DFFA] bg-[#F7F9FF] text-[#0A26C7] md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[#C5D4F8] bg-[#FEFEFE] p-3 text-[#0B1A5B] shadow-lg md:hidden">
          <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3.5 py-2.5 text-[15px] font-medium text-[#0B1A5B] hover:bg-[#EBF1FF] hover:text-[#0A26C7]"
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
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2.5 text-left text-[15px] font-medium text-[#0A26C7] hover:bg-[#EBF1FF]"
            >
              <Search className="h-4 w-4" />
              Search directory (⌘K)
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onStartProject();
              }}
              className="mt-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#0A26C7] px-4 py-3 text-[14px] font-semibold text-[#FEFEFE]"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
