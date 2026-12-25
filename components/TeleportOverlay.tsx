"use client";

import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { TELEPORT_TIMING, type TeleportPhase, type TeleportState } from "@/hooks/useTeleport";

const PHASE_STATUS: Record<TeleportPhase, string> = {
  connecting: "connecting",
  handshake: "secure",
  landing: "arrived",
};

function TypedLine({ text, durationMs }: { text: string; durationMs: number }) {
  const style = {
    maxWidth: `${text.length}ch`,
    "--type-steps": text.length,
    "--type-duration": `${durationMs}ms`,
  } as CSSProperties;

  return (
    <span className="animate-type-in" style={style}>
      {text}
    </span>
  );
}

export default function TeleportOverlay({ state }: { state: TeleportState | null }) {
  if (!state || typeof document === "undefined") return null;

  const { path, label, target, phase } = state;
  const command = `ssh maulik@portfolio/${path}`;
  const isLanding = phase === "landing";
  const showHandshake = phase !== "connecting";
  const destination = target ? `#${target}` : "/";

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[140] flex items-center justify-center bg-black/55 px-5 backdrop-blur-md transition-opacity duration-300 ${
        isLanding ? "opacity-0" : "animate-in fade-in duration-200 opacity-100"
      }`}
    >
      <span className="sr-only">Teleporting to {label}</span>

      <div
        aria-hidden="true"
        className={`relative w-full max-w-md transition-all duration-300 ease-out ${isLanding ? "scale-95 opacity-0" : "scale-100 opacity-100"}`}
      >
        <div className="pointer-events-none absolute -inset-10 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-surface shadow-2xl shadow-emerald-500/10">
          {/* Title bar */}
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 font-mono text-[11px] text-text-secondary">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400/70" />
              <span className="ml-2 truncate">ssh — maulik@portfolio</span>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 uppercase tracking-[0.18em] text-primary">
              <span className="relative flex h-1.5 w-1.5">
                {!showHandshake && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-reduce:animate-none" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              {PHASE_STATUS[phase]}
            </span>
          </div>

          {/* Body */}
          <div className="space-y-2.5 px-5 py-5 font-mono text-[13px] sm:text-sm">
            <p className="flex items-center gap-2 text-white">
              <span className="text-primary">→</span>
              <TypedLine text={command} durationMs={TELEPORT_TIMING.handshakeMs - 150} />
              {!showHandshake && (
                <span className="inline-block h-4 w-2 animate-pulse bg-primary motion-reduce:animate-none" />
              )}
            </p>

            <p
              className={`flex items-center gap-2 text-primary transition-all duration-300 ${
                showHandshake ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              <span>✓</span>
              <span>
                handshake ok <span className="text-text-secondary">·</span> teleporting
                <span className="animate-pulse motion-reduce:animate-none">...</span>
              </span>
            </p>

            {/* Progress */}
            <div className="pt-2">
              <div className="relative h-1.5 overflow-hidden rounded-full bg-border">
                <div
                  className="animate-teleport-fill relative h-full overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.7)]"
                  style={{ "--fill-duration": `${TELEPORT_TIMING.jumpMs}ms` } as CSSProperties}
                >
                  <span className="animate-teleport-scan absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                <span>
                  dest <span className="normal-case tracking-normal text-white">{destination}</span>
                </span>
                <span>encrypted · tls 1.3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
