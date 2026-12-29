import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Contrast,
  Copy,
  CornerDownLeft,
  ExternalLink,
  Mail,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS, STUDIO_INFO } from '../data/studioData';
import type { ProjectItem } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onStartBrief: (tier?: string) => void;
  mode: 'paper' | 'cobalt';
  onToggleMode: () => void;
  currency: 'INR' | 'USD';
  onToggleCurrency: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: 'jump' | 'project' | 'mode' | 'brief' | 'copy' | 'whatsapp' | 'mail';
  perform: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onStartBrief,
  mode,
  onToggleMode,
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
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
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
        id: 'mode',
        group: 'Quick Actions',
        label: `Switch Canvas Polarity → ${mode === 'paper' ? 'Cobalt Immersion' : 'Blueprint White'}`,
        hint: 'Logo mode',
        icon: 'mode',
        perform: () => {
          onToggleMode();
          onClose();
        },
      },
      {
        id: 'currency',
        group: 'Quick Actions',
        label: `Switch Pricing Currency → ${currency === 'INR' ? 'USD ($)' : 'INR (₹)'}`,
        hint: 'Toggle',
        icon: 'mode',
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
      { id: 'sec-work', group: 'Navigate', label: 'Selected Work', hint: '#work', icon: 'jump', perform: () => jump('#work') },
      { id: 'sec-services', group: 'Navigate', label: 'Capabilities', hint: '#services', icon: 'jump', perform: () => jump('#services') },
      { id: 'sec-lab', group: 'Navigate', label: 'Interactive Scope Lab', hint: '#lab', icon: 'jump', perform: () => jump('#lab') },
      { id: 'sec-process', group: 'Navigate', label: 'Orbital Process Dial', hint: '#process', icon: 'jump', perform: () => jump('#process') },
      { id: 'sec-pricing', group: 'Navigate', label: 'Packages & Pricing', hint: '#pricing', icon: 'jump', perform: () => jump('#pricing') },
      { id: 'sec-faq', group: 'Navigate', label: 'Founder & FAQ', hint: '#faq', icon: 'jump', perform: () => jump('#faq') },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: 'Case Studies',
        label: `${project.title} — ${project.category}`,
        hint: project.displayUrl,
        icon: 'project' as const,
        perform: () => {
          onClose();
          onSelectProject(project);
        },
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [query, mode, currency, copied, onClose, onSelectProject, onStartBrief, onToggleMode, onToggleCurrency]);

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
      case 'mode':
        return <Contrast className={cls} />;
      case 'copy':
        return copied ? <Check className={cls} /> : <Copy className={cls} />;
      case 'whatsapp':
        return <MessageCircle className={cls} />;
      case 'mail':
        return <Mail className={cls} />;
      case 'project':
        return <ExternalLink className={cls} />;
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
            className="fixed inset-0 cursor-pointer bg-[#030C47]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.12 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[#0A26C7]/25 bg-[#FEFEFE] text-[#061882] shadow-[0_32px_90px_-25px_rgba(3,12,71,0.55)]"
          >
            <div className="flex items-center gap-3 border-b border-[#CBD3F6] px-4 py-3.5 sm:px-5">
              <Search className="h-4.5 w-4.5 shrink-0 text-[#0A26C7]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                placeholder="Search case studies, actions, sections..."
                className="w-full bg-transparent text-[15px] font-medium text-[#061882] placeholder:text-[#0A26C7]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#CBD3F6] text-[#0A26C7] transition-colors hover:bg-[#0A26C7] hover:text-[#FEFEFE]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {actions.length === 0 ? (
                <div className="px-4 py-10 text-center text-[14px] text-[#0A26C7]/70">
                  No match for &ldquo;{query}&rdquo;. Try &ldquo;cafe&rdquo;, &ldquo;pricing&rdquo;, or &ldquo;mode&rdquo;.
                </div>
              ) : (
                actions.map((action, idx) => {
                  const prevGroup = idx > 0 ? actions[idx - 1].group : null;
                  const showHeader = action.group !== prevGroup;
                  const isActive = idx === safeIdx;
                  return (
                    <div key={action.id}>
                      {showHeader && (
                        <div className="px-3 pb-1.5 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#0A26C7]/55">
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
                            : 'text-[#061882] hover:bg-[#EEF1FD]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          {renderIcon(action.icon)}
                          <span className="truncate">{action.label}</span>
                        </span>
                        <span
                          className={`shrink-0 font-mono text-[10.5px] ${
                            isActive ? 'text-[#FEFEFE]/80' : 'text-[#0A26C7]/60'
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

            <div className="flex items-center justify-between border-t border-[#CBD3F6] bg-[#F4F6FE] px-4 py-2.5 font-mono text-[10.5px] text-[#0A26C7]/75 sm:px-5">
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
