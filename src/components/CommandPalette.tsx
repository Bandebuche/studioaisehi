import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  CornerDownLeft,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ARCHIVE_PROJECTS, PROJECTS, STUDIO_INFO } from '../data/studioData';
import type { ProjectItem } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onStartBrief: (tier?: string) => void;
  currency: 'INR' | 'USD';
  onToggleCurrency: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: 'jump' | 'project' | 'currency' | 'brief' | 'copy' | 'whatsapp' | 'mail' | 'globe';
  perform: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onStartBrief,
  currency,
  onToggleCurrency,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const actions = useMemo<PaletteAction[]>(() => {
    const jump = (href: string) => {
      onClose();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    const list: PaletteAction[] = [
      {
        id: 'brief',
        group: 'Quick Actions',
        label: 'Start a Website Project Brief',
        hint: 'Open builder',
        icon: 'brief',
        perform: () => {
          onClose();
          onStartBrief('growth');
        },
      },
      {
        id: 'currency',
        group: 'Quick Actions',
        label: `Switch Pricing Currency → ${currency === 'INR' ? 'USD ($)' : 'INR (₹)'}`,
        hint: 'Toggle',
        icon: 'currency',
        perform: () => {
          onToggleCurrency();
          onClose();
        },
      },
      {
        id: 'copy-dm',
        group: 'Quick Actions',
        label: 'Copy DM "WEBSITE" message for @studioaisehi',
        hint: copied ? 'Copied!' : 'Clipboard',
        icon: 'copy',
        perform: () => {
          void navigator.clipboard?.writeText(
            'Hi @studioaisehi! I want to build a WEBSITE for my brand.'
          );
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'wa',
        group: 'Quick Actions',
        label: 'Open WhatsApp Chat (+91 91687 27315)',
        hint: 'Direct',
        icon: 'whatsapp',
        perform: () => {
          window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}`, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'mail',
        group: 'Quick Actions',
        label: `Email ${STUDIO_INFO.email}`,
        hint: 'mailto',
        icon: 'mail',
        perform: () => {
          window.location.href = `mailto:${STUDIO_INFO.email}`;
          onClose();
        },
      },
      { id: 'sec-work', group: 'Navigate', label: 'Featured Case Studies', hint: '#work', icon: 'jump', perform: () => jump('#work') },
      { id: 'sec-archive', group: 'Navigate', label: `All ${ARCHIVE_PROJECTS.length}+ Projects Directory`, hint: '#archive', icon: 'jump', perform: () => jump('#archive') },
      { id: 'sec-services', group: 'Navigate', label: 'Capabilities', hint: '#services', icon: 'jump', perform: () => jump('#services') },
      { id: 'sec-lab', group: 'Navigate', label: 'Interactive Scope Lab', hint: '#lab', icon: 'jump', perform: () => jump('#lab') },
      { id: 'sec-process', group: 'Navigate', label: 'Development Process Dial', hint: '#process', icon: 'jump', perform: () => jump('#process') },
      { id: 'sec-pricing', group: 'Navigate', label: 'Packages & Pricing', hint: '#pricing', icon: 'jump', perform: () => jump('#pricing') },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: 'Featured Case Studies',
        label: `${project.title} — ${project.category}`,
        hint: project.displayUrl,
        icon: 'project' as const,
        perform: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      ...ARCHIVE_PROJECTS.filter(
        (a) => !PROJECTS.some((p) => p.url.replace(/\/$/, '') === a.url.replace(/\/$/, ''))
      ).map((item, idx) => ({
        id: `arch-${idx}-${item.displayUrl}`,
        group: 'All Studio Projects',
        label: `${item.title} — ${item.category}`,
        hint: item.displayUrl,
        icon: 'globe' as const,
        perform: () => {
          window.open(item.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return list.slice(0, 22);
    return list.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [query, currency, copied, onClose, onSelectProject, onStartBrief, onToggleCurrency]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => (prev + 1) % Math.max(actions.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) => (prev - 1 + Math.max(actions.length, 1)) % Math.max(actions.length, 1));
      } else if (e.key === 'Enter' && actions[activeIdx]) {
        e.preventDefault();
        actions[activeIdx].perform();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, actions, activeIdx, onClose]);

  const safeIdx = Math.min(activeIdx, Math.max(actions.length - 1, 0));

  const renderIcon = (icon: PaletteAction['icon']) => {
    const cls = 'h-4 w-4 shrink-0';
    switch (icon) {
      case 'brief':
        return <Sparkles className={cls} />;
      case 'copy':
        return copied ? <Check className={cls} /> : <Copy className={cls} />;
      case 'whatsapp':
        return <MessageCircle className={cls} />;
      case 'mail':
        return <Mail className={cls} />;
      case 'project':
        return <ExternalLink className={cls} />;
      case 'globe':
        return <Globe className={cls} />;
      default:
        return <ArrowUpRight className={cls} />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center px-3 pt-[10vh] sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Studio command palette"
        >
          <motion.button
            type="button"
            aria-label="Close command palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 cursor-pointer bg-[#0B1A5B]/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[#C5D4F8] bg-[#FEFEFE] text-[#0B1A5B] shadow-[0_32px_80px_-24px_rgba(10,38,199,0.38)]"
          >
            <div className="flex items-center gap-3 border-b border-[#D3DFFA] px-4 py-3.5 sm:px-5">
              <Search className="h-4.5 w-4.5 shrink-0 text-[#0A26C7]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                placeholder="Search 38+ projects, sections, or actions..."
                className="w-full bg-transparent text-[15px] font-medium text-[#0B1A5B] placeholder:text-[#5B6FA8] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D3DFFA] bg-[#F4F7FF] text-[#0A26C7] hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[54vh] overflow-y-auto p-2">
              {actions.length === 0 ? (
                <div className="px-4 py-10 text-center text-[14px] text-[#3F5296]">
                  No match for &ldquo;{query}&rdquo;. Try &ldquo;cafe&rdquo;, &ldquo;shopify&rdquo;, or &ldquo;pricing&rdquo;.
                </div>
              ) : (
                actions.map((action, idx) => {
                  const prevGroup = idx > 0 ? actions[idx - 1].group : null;
                  const showHeader = action.group !== prevGroup;
                  const isActive = idx === safeIdx;
                  return (
                    <div key={action.id}>
                      {showHeader && (
                        <div className="px-3 pb-1.5 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5B6FA8]">
                          {action.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={action.perform}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#0A26C7] text-[#FEFEFE]'
                            : 'text-[#0B1A5B] hover:bg-[#EDF2FF]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          {renderIcon(action.icon)}
                          <span className="truncate">{action.label}</span>
                        </span>
                        <span
                          className={`shrink-0 font-mono text-[10.5px] ${
                            isActive ? 'text-[#FEFEFE]/85' : 'text-[#3F5296]'
                          }`}
                        >
                          {action.hint}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#D3DFFA] bg-[#F4F7FF] px-4 py-2.5 font-mono text-[10.5px] text-[#3F5296] sm:px-5">
              <span>↑↓ Navigate · ESC Close</span>
              <span className="inline-flex items-center gap-1">
                <CornerDownLeft className="h-3 w-3" /> Select
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
