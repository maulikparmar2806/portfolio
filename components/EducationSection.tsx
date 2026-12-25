import React from "react";
import Section from "./Section";
import PenguinGuitar from "./PenguinGuitar";
import { EDUCATION, INTERESTS, INTERESTS_TAGLINE, type InterestIcon } from "@/lib/portfolio";

const INTEREST_ICON_PATHS: Record<InterestIcon, string> = {
  cap: "M12 14l9-5-9-5-9 5 9 5zm0 0v6m-6.16-9.42L12 14l6.16-3.42M5.84 10.58A12.08 12.08 0 006 14.5c0 1 2.69 2.5 6 2.5s6-1.5 6-2.5c0-1.37-.06-2.7-.16-3.92",
  book: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  mic: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z",
  globe:
    "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
};

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
      <span className="text-primary">$</span> {children}
    </div>
  );
}

export default function EducationSection() {
  return (
    <Section
      id="education"
      index="06"
      eyebrow="Education"
      title="Education & Life"
      subtitle="My academic background and the things that keep me inspired outside of coding."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        {/* Learning path timeline */}
        <div className="space-y-5">
          <SectionLabel>learning_path</SectionLabel>
          <ol className="relative space-y-6">
            <span aria-hidden="true" className="absolute left-[11px] top-7 bottom-7 w-0.5 rounded-full bg-gradient-to-b from-emerald-500 via-emerald-500/40 to-border" />
            {EDUCATION.map((edu) => (
              <li key={edu.degree} className="relative pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-surface ${
                    edu.latest ? "border-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" : "border-emerald-500/50"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${edu.latest ? "bg-emerald-500" : "bg-emerald-500/50"}`} />
                </span>

                <article className="glass-card rounded-2xl p-6 hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] font-medium tracking-wider text-primary">{edu.period}</span>
                    {edu.latest && (
                      <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-primary">
                        Latest
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold text-white">{edu.degree}</h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-text-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-6.16-9.42L12 14l6.16-3.42M5.84 10.58A12.08 12.08 0 006 14.5c0 1 2.69 2.5 6 2.5s6-1.5 6-2.5c0-1.37-.06-2.7-.16-3.92" />
                      </svg>
                      {edu.institution}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {edu.location}
                    </span>
                  </div>

                  <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-text-secondary">
                    {edu.description}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Beyond the code */}
        <div>
          <SectionLabel>beyond_the_code</SectionLabel>
          <div className="relative mt-14 sm:mt-16">
            <span
              aria-hidden="true"
              className="animate-penguin-bob pointer-events-none absolute -top-[53px] right-5 z-10 block w-20 text-emerald-500 sm:-top-[63px] sm:right-8 sm:w-24"
            >
              <PenguinGuitar className="w-full" />
            </span>
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-white">Interests & Hobbies</h3>
              <p className="mt-1.5 text-sm text-text-secondary">What keeps me inspired away from the keyboard.</p>

              <ul className="mt-6 flex flex-wrap gap-3">
                {INTERESTS.map((interest) => (
                  <li
                    key={interest.name}
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface-hover/40 py-2 pl-2 pr-4 text-sm font-medium text-white transition-colors hover:border-primary/40 hover:bg-primary/10"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={INTEREST_ICON_PATHS[interest.icon]} />
                      </svg>
                    </span>
                    {interest.name}
                  </li>
                ))}
              </ul>

              <figure className="mt-7 flex items-start gap-3 border-t border-border pt-6">
                <span aria-hidden="true" className="font-serif text-3xl leading-none text-primary">
                  &ldquo;
                </span>
                <blockquote className="text-sm leading-relaxed text-text-secondary">{INTERESTS_TAGLINE}</blockquote>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
