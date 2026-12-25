import React from "react";
import SectionLink from "@/components/SectionLink";
import { DEPLOY_FINALE } from "@/lib/portfolio";
import type { DeployStatus } from "@/hooks/useDeploySequence";

const PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const distance = i % 2 === 0 ? 62 : 46;
  return {
    tx: `${Math.round(Math.cos(angle) * distance)}px`,
    ty: `${Math.round(Math.sin(angle) * distance)}px`,
    size: i % 3 === 0 ? 6 : 4,
    delay: `${(i % 4) * 40}ms`,
  };
});

interface DeployFinaleProps {
  ready: boolean;
  revealDelayMs: number;
  status: DeployStatus;
  visibleSteps: number;
  runId: number;
  stageNumber: number;
  onDeploy: () => void;
}

export default function DeployFinale({
  ready,
  revealDelayMs,
  status,
  visibleSteps,
  runId,
  stageNumber,
  onDeploy,
}: DeployFinaleProps) {
  const isIdle = status === "idle";
  const isSuccess = status === "success";
  const lines = [DEPLOY_FINALE.command, ...DEPLOY_FINALE.logs];

  return (
    <div
      className={`relative mt-10 flex flex-col items-center text-center transition-opacity duration-500 motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDelay: ready ? `${revealDelayMs}ms` : "0ms" }}
    >
      {/* Desktop return rail: right edge → back into the deploy node */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-10 left-[calc(50%+28px)] hidden h-[calc(2.5rem+29px)] lg:block"
      >
        <div className="absolute inset-0 rounded-br-2xl border-b-2 border-r-2 border-border" />
        <div
          className={`absolute inset-0 rounded-br-2xl border-b-2 border-r-2 border-emerald-500 transition-opacity duration-500 motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: ready ? `${revealDelayMs + 300}ms` : "0ms" }}
        />
      </div>

      {/* Mobile merge line + centre drop */}
      <div aria-hidden="true" className="absolute -top-10 left-0 right-0 h-px bg-border lg:hidden">
        <div
          className={`h-full origin-center bg-gradient-to-r from-transparent via-emerald-500 to-transparent transition-transform duration-700 ease-out motion-reduce:transition-none ${ready ? "scale-x-100" : "scale-x-0"}`}
          style={{ transitionDelay: ready ? `${revealDelayMs}ms` : "0ms" }}
        />
      </div>
      <span aria-hidden="true" className="absolute -top-10 left-1/2 h-10 w-0.5 -translate-x-1/2 bg-border lg:hidden">
        <span
          className={`block h-full origin-top bg-emerald-500 transition-transform duration-500 ease-out motion-reduce:transition-none ${ready ? "scale-y-100" : "scale-y-0"}`}
          style={{ transitionDelay: ready ? `${revealDelayMs + 400}ms` : "0ms" }}
        />
      </span>

      {/* Deploy node */}
      <div className="relative">
        {isIdle && (
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping motion-reduce:animate-none" />
        )}
        {isSuccess && (
          <>
            <span aria-hidden="true" className="animate-success-ripple absolute inset-0 rounded-full border-2 border-emerald-500/60" />
            <span
              aria-hidden="true"
              className="animate-success-ripple absolute inset-0 rounded-full border-2 border-emerald-500/60"
              style={{ animationDelay: "0.15s" }}
            />
          </>
        )}
        {isSuccess && (
          <span key={runId} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2">
            {PARTICLES.map((p, i) => (
              <span
                key={i}
                className="animate-burst absolute rounded-full bg-emerald-400"
                style={
                  {
                    width: p.size,
                    height: p.size,
                    marginLeft: -p.size / 2,
                    marginTop: -p.size / 2,
                    animationDelay: p.delay,
                    "--tx": p.tx,
                    "--ty": p.ty,
                  } as React.CSSProperties
                }
              />
            ))}
          </span>
        )}
        <button
          type="button"
          onClick={onDeploy}
          disabled={!isIdle}
          aria-label={isIdle ? "Deploy the pipeline" : isSuccess ? "Deployed successfully" : "Deploying"}
          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-500 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
            isSuccess
              ? "border-emerald-500 bg-emerald-500 !text-white shadow-[0_0_0_8px_rgba(16,185,129,0.15),0_0_32px_rgba(16,185,129,0.45)]"
              : "cursor-pointer border-emerald-500 bg-surface text-primary hover:bg-emerald-500/10 disabled:cursor-wait"
          }`}
        >
          {status === "deploying" ? (
            <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
              <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
            </svg>
          ) : isSuccess ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path className="animate-tick-draw" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
              />
            </svg>
          )}
        </button>
      </div>

      <div className="mt-4 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
        stage {String(stageNumber).padStart(2, "0")} · <span className="text-primary">{DEPLOY_FINALE.stage}</span>
      </div>
      {isIdle && <div className="mt-1.5 text-xs text-text-secondary">{DEPLOY_FINALE.hint}</div>}

      {/* Deploy log */}
      {!isIdle && (
        <div className="mt-5 w-full max-w-sm space-y-1.5 rounded-xl border border-border bg-surface-hover/40 px-4 py-3 text-left font-mono text-xs">
          {lines.slice(0, visibleSteps).map((line, i) => (
            <div key={`${runId}-${line}`} className="animate-log-in flex items-center gap-2 text-text-secondary">
              {i === 0 ? (
                <span className="text-primary">$</span>
              ) : (
                <span className="text-primary">✓</span>
              )}
              <span className={i === 0 ? "text-white" : ""}>{line}</span>
            </div>
          ))}
          {!isSuccess && <span className="inline-block h-3.5 w-1.5 animate-pulse bg-emerald-500 align-middle" />}
        </div>
      )}

      {/* Success reveal */}
      {isSuccess && (
        <div key={runId} className="animate-log-in mt-6 space-y-2">
          <h4 className="text-2xl sm:text-3xl font-bold text-gradient">{DEPLOY_FINALE.headline}</h4>
          <p className="text-sm text-text-secondary">{DEPLOY_FINALE.subtext}</p>
          <div className="pt-3">
            <SectionLink
              section={DEPLOY_FINALE.cta.section}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-medium !text-white shadow-lg shadow-emerald-500/20 transition-all hover:from-emerald-400 hover:to-teal-400 hover:shadow-emerald-500/30 hover:-translate-y-0.5 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>{DEPLOY_FINALE.cta.label}</span>
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </SectionLink>
          </div>
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {status === "deploying" ? "Deploying…" : isSuccess ? `${DEPLOY_FINALE.headline} ${DEPLOY_FINALE.subtext}` : ""}
      </p>
    </div>
  );
}
