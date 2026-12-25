"use client";

import { useEffect, useState } from "react";

interface UseLogStreamOptions {
  intervalMs?: number;
  paused?: boolean;
}

/**
 * Advances a monotonically increasing sequence number on an interval.
 * Consumers map the sequence onto a rotating window of log lines.
 * Stays static when paused or when the user prefers reduced motion.
 */
export function useLogStream({ intervalMs = 1300, paused = false }: UseLogStreamOptions = {}) {
  const [seq, setSeq] = useState(2);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => setSeq((current) => current + 1), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, paused]);

  return seq;
}
