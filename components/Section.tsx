import React from "react";

interface SectionProps {
  id?: string;
  index?: string;
  raisedIndex?: boolean;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

function renderAccentTitle(title: string) {
  const parts = title.trim().split(/\s+/);
  if (parts.length < 2) {
    return <span className="text-gradient">{title}</span>;
  }
  const last = parts.pop();
  return (
    <>
      {parts.join(" ")} <span className="text-gradient">{last}</span>
    </>
  );
}

export default function Section({
  id,
  index,
  raisedIndex = false,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  dark = false,
}: SectionProps) {
  const label = eyebrow ?? title;
  const indexSpacing = raisedIndex ? "mt-1 pt-20 sm:pt-28" : "mt-1 pt-12 sm:pt-16";

  return (
    <section
      id={id}
      className={`w-full scroll-mt-24 ${dark ? "bg-white/[0.015] md:rounded-3xl" : ""} ${className}`}
    >
      {title && (
        <header className="mb-12">
          {label && (
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-primary" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-primary">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 max-w-xs bg-gradient-to-r from-border to-transparent"
              />
            </div>
          )}

          <div className={`relative ${index ? indexSpacing : "mt-4"}`}>
            {index && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-1 top-0 select-none font-extrabold leading-none tracking-tighter text-transparent text-[96px] sm:text-[128px] [-webkit-text-stroke:1.5px_rgba(16,185,129,0.3)] [mask-image:linear-gradient(to_bottom,black_30%,transparent_92%)]"
              >
                {index}
              </span>
            )}

            <h2 className="relative text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {renderAccentTitle(title)}
            </h2>

            {subtitle && (
              <p className="relative mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-text-secondary">
                {subtitle}
              </p>
            )}
          </div>
        </header>
      )}
      {children}
    </section>
  );
}
