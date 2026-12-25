"use client";

import React from "react";
import { EXPERIENCE } from "@/lib/portfolio";
import { useRovingTabs } from "@/hooks/useRovingTabs";

const ROLE_IDS = EXPERIENCE.map((exp) => exp.company);

function getInitials(company: string) {
  return company
    .replace(/(Pvt\.?|Ltd\.?|Private|Limited|Inc\.?)/gi, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function toSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const pattern = new RegExp(`\\b(${terms.map(escapeRegExp).join("|")})\\b`, "g");
  return (
    <>
      {text.split(pattern).map((part, i) =>
        terms.includes(part) ? (
          <span key={i} className="font-medium text-white">
            {part}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export default function ExperienceSwitcher() {
  const { activeId, setActiveId, registerTab, handleKeyDown } = useRovingTabs(ROLE_IDS);
  const activeIndex = Math.max(0, EXPERIENCE.findIndex((exp) => exp.company === activeId));
  const active = EXPERIENCE[activeIndex];

  return (
    <div className="glass-card overflow-hidden rounded-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr]">
        {/* Role tabs */}
        <div className="border-b border-border bg-surface-hover/30 p-3 lg:border-b-0 lg:border-r lg:p-4">
          <div className="mb-3 hidden px-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary lg:block">
            Roles
          </div>
          <div
            role="tablist"
            aria-label="Work experience"
            aria-orientation="vertical"
            className="grid grid-cols-2 gap-2 lg:flex lg:flex-col"
          >
            {EXPERIENCE.map((exp) => {
              const selected = exp.company === active.company;
              const slug = toSlug(exp.company);
              return (
                <button
                  key={exp.company}
                  ref={registerTab(exp.company)}
                  type="button"
                  role="tab"
                  id={`experience-tab-${slug}`}
                  aria-selected={selected}
                  aria-controls="experience-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(exp.company)}
                  onKeyDown={handleKeyDown}
                  className={`relative flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-1 focus-visible:ring-emerald-500/40 lg:py-3 ${
                    selected
                      ? "border-primary/30 bg-primary/10"
                      : "border-transparent hover:border-border hover:bg-surface-hover/60"
                  }`}
                >
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-3 bottom-3 hidden w-[3px] rounded-r-full bg-emerald-500 lg:block"
                    />
                  )}
                  <span
                    className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors sm:flex ${
                      selected
                        ? "border-primary/30 bg-primary/15 text-primary"
                        : "border-border bg-surface text-text-secondary"
                    }`}
                  >
                    {getInitials(exp.company)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start gap-2">
                      <span
                        className={`text-[13px] font-medium leading-snug sm:text-sm lg:truncate ${selected ? "text-white" : "text-text-secondary"}`}
                      >
                        {exp.company}
                      </span>
                      {exp.current && (
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 animate-dot-flicker"
                          aria-label="Current role"
                        />
                      )}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary sm:tracking-[0.15em]">
                      {exp.period}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Role details */}
        <div
          id="experience-panel"
          role="tabpanel"
          aria-labelledby={`experience-tab-${toSlug(active.company)}`}
          className="relative overflow-hidden p-5 sm:p-8 lg:p-10"
        >
          {active.current && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl"
            />
          )}

          <div key={active.company} className="animate-log-in relative">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary">
              <span>
                <span className="text-primary">{String(activeIndex + 1).padStart(2, "0")}</span> /{" "}
                {String(EXPERIENCE.length).padStart(2, "0")}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-border" />
              <span>{active.period}</span>
              {active.current && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.2em] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Current
                </span>
              )}
            </div>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{active.role}</h3>
            <p className="mt-1.5 text-base font-medium text-primary">@ {active.company}</p>

            <ul className="mt-6 space-y-4 border-t border-border pt-6 sm:mt-7 sm:pt-7">
              {active.impact.map((item) => (
                <li key={item} className="flex gap-3.5 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                  <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>
                    <HighlightedText text={item} terms={active.tech} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
