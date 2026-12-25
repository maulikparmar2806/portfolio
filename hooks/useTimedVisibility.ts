"use client";

import { useEffect, useState } from "react";

/**
 * Returns `true` for `durationMs`, then flips to `false`.
 * Pass `Infinity` (or a non-positive value) to stay visible indefinitely.
 */
export function useTimedVisibility(durationMs: number) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!Number.isFinite(durationMs) || durationMs <= 0) return;
    const timer = setTimeout(() => setVisible(false), durationMs);
    return () => clearTimeout(timer);
  }, [durationMs]);

  return visible;
}
