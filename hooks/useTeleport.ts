"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type TeleportPhase = "connecting" | "handshake" | "landing";

export interface TeleportDestination {
  /** Path shown in `ssh maulik@portfolio/<path>`. */
  path: string;
  label: string;
  /** Element id to land on; `null` lands at the top of the page. */
  target: string | null;
}

export interface TeleportState extends TeleportDestination {
  phase: TeleportPhase;
}

export const TELEPORT_TIMING = {
  handshakeMs: 1100,
  jumpMs: 2300,
  landingMs: 2400,
  doneMs: 2750,
} as const;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function jumpTo(target: string | null) {
  (document.activeElement as HTMLElement | null)?.blur();
  if (target === null) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  document.getElementById(target)?.scrollIntoView({ behavior: "instant", block: "start" });
}

export function useTeleport() {
  const [state, setState] = useState<TeleportState | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const start = useCallback(
    (destination: TeleportDestination, onDone?: () => void) => {
      clearTimers();

      if (prefersReducedMotion()) {
        jumpTo(destination.target);
        onDone?.();
        return;
      }

      const at = (delayMs: number, fn: () => void) => timers.current.push(setTimeout(fn, delayMs));

      setState({ ...destination, phase: "connecting" });
      at(TELEPORT_TIMING.handshakeMs, () => setState((s) => (s ? { ...s, phase: "handshake" } : s)));
      at(TELEPORT_TIMING.jumpMs, () => jumpTo(destination.target));
      at(TELEPORT_TIMING.landingMs, () => setState((s) => (s ? { ...s, phase: "landing" } : s)));
      at(TELEPORT_TIMING.doneMs, () => {
        setState(null);
        onDone?.();
      });
    },
    [clearTimers]
  );

  return { state, start };
}
