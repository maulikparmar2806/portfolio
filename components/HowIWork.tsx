"use client";

import React from "react";
import DeployFinale from "./DeployFinale";
import { DEPLOY_FINALE, SOFT_SKILLS, type SoftSkillIcon } from "@/lib/portfolio";
import { useInView } from "@/hooks/useInView";
import { useDeploySequence } from "@/hooks/useDeploySequence";

const ICON_PATHS: Record<SoftSkillIcon, string> = {
  spark:
    "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  users:
    "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  refresh:
    "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
};

const STAGE_STEP_MS = 450;
const STAGE_START_MS = 250;
const RUN_DURATION_MS = STAGE_START_MS + STAGE_STEP_MS * (SOFT_SKILLS.length - 1) + 300;

export default function HowIWork() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const total = SOFT_SKILLS.length;
  const deployment = useDeploySequence(DEPLOY_FINALE.logs.length + 1);

  return (
    <div ref={ref} className="glass-card rounded-2xl overflow-hidden">
      {/* Run header */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-hover/40 px-5 sm:px-6 py-3 font-mono text-[11px] text-text-secondary">
        <span className="truncate">
          <span className="text-primary font-semibold">run</span> pipeline/how-i-work
        </span>
        <span className="relative inline-flex h-5 shrink-0 items-center text-[10px] uppercase tracking-[0.2em]">
          <span
            className={`inline-flex items-center gap-2 transition-opacity motion-reduce:transition-none duration-300 ${inView ? "opacity-0" : "opacity-100"}`}
            style={{ transitionDelay: inView ? `${RUN_DURATION_MS}ms` : "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-dot-hop" aria-hidden="true" />
            running
          </span>
          <span
            className={`absolute right-0 inline-flex items-center gap-2 whitespace-nowrap text-primary transition-opacity motion-reduce:transition-none duration-300 ${inView ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: inView ? `${RUN_DURATION_MS}ms` : "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {total}/{total} passed
          </span>
        </span>
      </div>

      {/* Pipeline */}
      <div className="relative p-6 sm:p-8">
        {/* Desktop track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[calc(2rem+22px)] top-[calc(2rem+21px)] hidden h-0.5 rounded-full w-[calc((100%-4rem)*0.75)] bg-border lg:block"
        >
          <div
            className={`h-full origin-left bg-gradient-to-r from-emerald-500 to-teal-400 transition-transform motion-reduce:transition-none ease-out ${inView ? "scale-x-100" : "scale-x-0"}`}
            style={{ transitionDuration: `${RUN_DURATION_MS - STAGE_START_MS}ms`, transitionDelay: `${STAGE_START_MS}ms` }}
          />
        </div>

        <div className="relative">
          {/* Desktop return rail: stage 04 → right edge → down to deploy */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 bottom-0 left-[calc(75%+22px)] top-[21px] hidden lg:block"
          >
            <div className="absolute inset-0 rounded-tr-2xl border-r-2 border-t-2 border-border" />
            <div
              className={`absolute inset-0 rounded-tr-2xl border-r-2 border-t-2 border-emerald-500 transition-opacity duration-500 motion-reduce:transition-none ${inView ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: inView ? `${RUN_DURATION_MS}ms` : "0ms" }}
            />
          </div>

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-0">
            {SOFT_SKILLS.map((skill, index) => {
              const delay = `${STAGE_START_MS + index * STAGE_STEP_MS}ms`;
              const isLast = index === total - 1;
              return (
                <li key={skill.name} className="relative flex gap-4 lg:flex-col lg:gap-5 lg:pr-6">
                  {/* Mobile connector */}
                  {!isLast && (
                    <span aria-hidden="true" className="absolute left-[21.5px] top-11 -bottom-8 w-px bg-border lg:hidden">
                      <span
                        className={`block h-full origin-top bg-emerald-500 transition-transform motion-reduce:transition-none duration-500 ease-out ${inView ? "scale-y-100" : "scale-y-0"}`}
                        style={{ transitionDelay: delay }}
                      />
                    </span>
                  )}

                  <span
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-surface transition-all motion-reduce:transition-none duration-500 ${
                      inView
                        ? "border-emerald-500 text-primary shadow-[0_0_0_5px_rgba(16,185,129,0.12)]"
                        : "border-border text-text-secondary"
                    }`}
                    style={{ transitionDelay: delay }}
                  >
                    <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={ICON_PATHS[skill.icon]} />
                    </svg>
                  </span>

                  <div className="min-w-0 space-y-2">
                    <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
                      stage {String(index + 1).padStart(2, "0")} · <span className="text-primary">{skill.stage}</span>
                    </div>
                    <h4 className="text-base font-semibold text-white">{skill.name}</h4>
                    <p className="text-sm text-text-secondary leading-relaxed">{skill.detail}</p>
                    <div
                      className={`inline-flex items-center gap-1.5 pt-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-all motion-reduce:transition-none duration-500 ${
                        inView ? "text-primary opacity-100" : "text-text-secondary opacity-60"
                      }`}
                      style={{ transitionDelay: delay }}
                    >
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                      passed
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <DeployFinale
          ready={inView}
          revealDelayMs={RUN_DURATION_MS}
          status={deployment.status}
          visibleSteps={deployment.visibleSteps}
          runId={deployment.runId}
          stageNumber={total + 1}
          onDeploy={deployment.deploy}
        />
      </div>
    </div>
  );
}
