"use client";

import React from "react";
import ContactForm from "./ContactForm";
import { CONTACT, CONTACT_FACTS, type ContactFactIcon } from "@/lib/portfolio";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useLocalTime } from "@/hooks/useLocalTime";

const FACT_ICON_PATHS: Record<ContactFactIcon, string> = {
  location:
    "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
  globe:
    "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
  chat:
    "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
};

function ArrowUpRight() {
  return (
    <svg className="w-4 h-4 text-text-secondary group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  );
}

export default function ContactSection() {
  const { copied, copy } = useCopyToClipboard();
  const localTime = useLocalTime(CONTACT.timeZone);

  return (
    <div className="section-band">
    <section id="contact" className="w-full scroll-mt-24 py-20 px-6 max-w-7xl mx-auto">
      <div className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl"
        />

        {/* Editorial Header */}
        <div className="relative mb-8 border-b border-border pb-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-dot-ripple absolute inline-flex h-full w-full rounded-full border border-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to Opportunities
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              Have something in mind?
              <span className="text-gradient block">Let&apos;s build it.</span>
            </h2>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed max-w-xl">
              Whether it&apos;s a scalable backend, cloud architecture, or a full-stack product — I&apos;d love to hear about it.
            </p>
          </div>
        </div>

        {/* Two-column body */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: channels, status, help areas */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="glass-card group flex items-center gap-3 p-5 rounded-2xl hover:-translate-y-0.5">
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label={`Email ${CONTACT.email}`}
                className="flex flex-1 items-center gap-4 min-w-0"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">Direct Email</div>
                  <div className="text-sm font-medium text-white truncate group-hover:text-primary transition-colors">
                    {CONTACT.email}
                  </div>
                </div>
                <ArrowUpRight />
              </a>
              <button
                type="button"
                onClick={() => copy(CONTACT.email, "Email copied to clipboard")}
                aria-label="Copy email address"
                title="Copy email address"
                className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-all ${
                  copied
                    ? "border-emerald-500/50 bg-emerald-500/15 text-primary"
                    : "border-border text-text-secondary hover:border-emerald-500/50 hover:text-primary"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {copied ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  )}
                </svg>
              </button>
            </div>

            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center justify-between gap-4 p-5 rounded-2xl hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">LinkedIn</div>
                  <div className="text-sm font-medium text-white truncate group-hover:text-primary transition-colors">
                    {CONTACT.linkedinHandle}
                  </div>
                </div>
              </div>
              <ArrowUpRight />
            </a>

            {/* Live status */}
            <div className="glass-card rounded-2xl p-5">
              <div className="grid grid-cols-3 divide-x divide-[var(--color-border)] text-center">
                <div className="px-2">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">Status</div>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-dot-shimmer" aria-hidden="true" />
                    Available
                  </div>
                </div>
                <div className="px-2">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">Local · IST</div>
                  <div className="mt-1.5 text-sm font-medium text-white tabular-nums">{localTime ?? "--:--"}</div>
                </div>
                <div className="px-2">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">Reply</div>
                  <div className="mt-1.5 text-sm font-medium text-white">{CONTACT.responseTime}</div>
                </div>
              </div>
            </div>

            {/* Good to know */}
            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <div className="mb-4 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
                <span className="text-primary">$</span> good_to_know
              </div>
              <ul className="space-y-4">
                {CONTACT_FACTS.map((fact) => (
                  <li key={fact.label} className="group flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={FACT_ICON_PATHS[fact.icon]} />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
                        {fact.label}
                      </div>
                      <div className="text-sm font-medium text-white">{fact.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
