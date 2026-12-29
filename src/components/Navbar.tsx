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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#DCD6CA] bg-[#F6F4EF]/95 backdrop-blur-sm'
          : 'border-[#DCD6CA]/70 bg-[#F6F4EF]/90 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        {/* Generous 44px circular emblem only (no cramped text beside it) */}
        <a
          href="#top"
          className="inline-flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF]"
          aria-label="Studio Aisehi home"
        >
          <StudioBadge size={44} variant="accent" />
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#5C5B56] transition-colors duration-150 hover:text-[#141413] focus:outline-none focus-visible:text-[#1E40AF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Search site and projects (Ctrl+K)"
            className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-[#DCD6CA] bg-[#F6F4EF] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#5C5B56] transition-colors hover:border-[#141413] hover:text-[#141413] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] lg:inline-flex"
          >
            <Search className="h-3 w-3" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => onStartProject()}
            className="group hidden cursor-pointer items-center gap-1.5 rounded-md bg-[#1E40AF] px-4 py-2 text-[13px] font-semibold text-[#F6F4EF] transition-colors hover:bg-[#17338D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] sm:inline-flex"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#DCD6CA] bg-[#F6F4EF] text-[#141413] md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#DCD6CA] bg-[#F6F4EF] px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col divide-y divide-[#DCD6CA]" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[15px] font-medium text-[#141413] hover:text-[#1E40AF]"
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
              className="flex cursor-pointer items-center gap-2 py-3 text-left text-[15px] font-medium text-[#5C5B56] hover:text-[#141413]"
            >
              <Search className="h-4 w-4" />
              Search directory (⌘K)
            </button>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onStartProject();
            }}
            className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#1E40AF] px-4 py-3 text-[14px] font-semibold text-[#F6F4EF]"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
