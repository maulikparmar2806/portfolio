import Logo from "@/components/Logo";
import SectionLink from "@/components/SectionLink";
import { CONTACT } from "@/lib/portfolio";

export default function Footer() {
  return (
    <footer className="relative w-full mt-20 border-t border-border">
      {/* Subtle top emerald glow line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 py-8 sm:pr-20 grid grid-cols-[1fr_auto] md:grid-cols-3 items-center gap-y-5 gap-x-4">
        {/* Left: Logo + Name + Tagline */}
        <SectionLink
          aria-label="Maulik Parmar Home"
          className="order-1 justify-self-start inline-flex items-center gap-2.5 sm:gap-3 hover:opacity-90 transition-opacity"
        >
          <Logo showWordmark={false} size={32} />
          <div>
            <p className="text-sm font-bold text-white leading-tight">Maulik Parmar</p>
            <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-text-secondary mt-0.5">
              Backend · Cloud · DevOps · AI/LLM
            </p>
          </div>
        </SectionLink>

        {/* Center (desktop) / Second row centered (mobile): Copyright */}
        <p className="order-3 col-span-2 md:order-2 md:col-span-1 font-mono text-[11px] text-text-secondary text-center">
          © {new Date().getFullYear()} Maulik Parmar. Engineered for scale.
        </p>

        {/* Right: LinkedIn + Email icons horizontally */}
        <div className="order-2 md:order-3 justify-self-end flex items-center gap-2">
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="glass-card flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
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
            title="Email"
            className="glass-card flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
