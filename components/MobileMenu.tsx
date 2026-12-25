"use client";

import Link from "next/link";
import MeetIcon from "@/components/MeetIcon";
import { useDialog } from "@/hooks/useDialog";
import { scrollToSection, type NavLinkItem } from "@/lib/navigation";
import { CONTACT } from "@/lib/portfolio";

interface MobileMenuProps {
  id: string;
  links: NavLinkItem[];
  activeSection: string | null;
  isHome: boolean;
  isOpen: boolean;
  onClose: () => void;
}

const CLOSE_SCROLL_DELAY_MS = 180;

const STAGGER_BASE_MS = 90;
const STAGGER_STEP_MS = 55;

function revealStyle(isOpen: boolean, order: number) {
  return { transitionDelay: isOpen ? `${STAGGER_BASE_MS + order * STAGGER_STEP_MS}ms` : "0ms" };
}

const revealClass = (isOpen: boolean) =>
  `transition-all duration-500 ease-out motion-reduce:transition-none ${
    isOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
  }`;

function MenuLink({
  link,
  index,
  active,
  onNavigate,
}: {
  link: NavLinkItem;
  index: number;
  active: boolean;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, section: string) => void;
}) {
  return (
    <Link
      href={link.href}
      onClick={(e) => onNavigate(e, link.section)}
      aria-current={active ? "page" : undefined}
      className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-2.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
        active ? "border-emerald-500/30 bg-emerald-500/10" : "border-transparent hover:border-border hover:bg-surface-hover/60"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-2.5 left-0 w-[3px] rounded-r-full bg-primary transition-opacity ${active ? "opacity-100" : "opacity-0"}`}
      />
      <span className={`w-5 font-mono text-[10px] ${active ? "text-primary" : "text-text-secondary/70"}`}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-semibold tracking-tight text-white">{link.name}</span>
        <span className="block font-mono text-[10px] text-text-secondary">{link.tag}</span>
      </span>
      {active ? (
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-dot-beacon" aria-hidden="true" />
          here
        </span>
      ) : (
        <svg
          className="h-4 w-4 text-text-secondary transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      )}
    </Link>
  );
}

export default function MobileMenu({ id, links, activeSection, isHome, isOpen, onClose }: MobileMenuProps) {
  const panelRef = useDialog<HTMLDivElement>(isOpen, onClose);

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    if (isHome) {
      e.preventDefault();
      onClose();
      scrollToSection(section, CLOSE_SCROLL_DELAY_MS);
    } else {
      onClose();
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        id={id}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        tabIndex={-1}
        inert={!isOpen}
        className={`fixed inset-x-4 top-[5.25rem] bottom-4 z-[90] flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/95 shadow-2xl outline-none backdrop-blur-xl transition-all duration-300 ease-out motion-reduce:transition-none sm:left-auto sm:right-4 sm:w-[min(92vw,400px)] md:hidden ${
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-3 pointer-events-none opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <div className="relative flex h-full flex-col overflow-y-auto overscroll-contain px-5 py-5">
          <div className={revealClass(isOpen)} style={revealStyle(isOpen, 0)}>
            <div className="flex items-center gap-2 border-b border-border pb-3 font-mono text-[11px] text-text-secondary">
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-amber-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              <span className="ml-2 truncate">~/maulik/portfolio</span>
              <button
                type="button"
                onClick={onClose}
                className="ml-auto rounded-md border border-border px-1.5 py-0.5 text-[10px] uppercase tracking-wider transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              >
                esc
                <span className="sr-only"> — close menu</span>
              </button>
            </div>
            <p className="mt-4 font-mono text-xs text-text-secondary">
              <span className="text-primary">$</span> cd ./sections
            </p>
          </div>

          <nav aria-label="Mobile" className="mt-3">
            <ul className="flex flex-col gap-1">
              {links.map((link, i) => (
                <li key={link.section} className={revealClass(isOpen)} style={revealStyle(isOpen, i + 1)}>
                  <MenuLink link={link} index={i} active={activeSection === link.section} onNavigate={handleNavigate} />
                </li>
              ))}
            </ul>
          </nav>

          <div className={`mt-auto space-y-3 pt-6 ${revealClass(isOpen)}`} style={revealStyle(isOpen, links.length + 1)}>
            <Link
              href="/contact"
              onClick={(e) => handleNavigate(e, "contact")}
              className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-emerald-500/25 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 motion-reduce:transition-none"
            >
              <MeetIcon />
              Let&apos;s Meet
            </Link>
            <div className="flex items-center justify-center gap-2 pt-1">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:border-primary/40 hover:text-primary"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:border-primary/40 hover:text-primary"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
