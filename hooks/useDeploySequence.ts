"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type DeployStatus = "idle" | "deploying" | "success";

export function useDeploySequence(stepCount: number, stepMs = 550) {
  const [status, setStatus] = useState<DeployStatus>("idle");
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [runId, setRunId] = useState(0);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const deploy = useCallback(() => {
    clearTimers();
    setRunId((id) => id + 1);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleSteps(stepCount);
      setStatus("success");
      return;
    }

    setStatus("deploying");
    setVisibleSteps(0);
    for (let step = 1; step <= stepCount; step++) {
      timers.current.push(window.setTimeout(() => setVisibleSteps(step), step * stepMs));
    }
    timers.current.push(window.setTimeout(() => setStatus("success"), (stepCount + 1) * stepMs));
  }, [clearTimers, stepCount, stepMs]);

  return { status, visibleSteps, runId, deploy };
}
