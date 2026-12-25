"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const BASE_SPEED_DEG_PER_SEC = 9; // default cruise speed (~40s per revolution)
const MAX_FLICK_SPEED = 240; // cap so fast flicks feel energetic, not chaotic
const COAST_DAMPING = 1.4; // exponential friction back toward cruise speed (~2–3s)
const IDLE_LERP = 0.08;
const KEYBOARD_STEP_DEG = 15;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Drives a double-ring orbit with Ferris wheel physics:
 * - Cruises at a gentle default speed (pauses on hover when not coasting).
 * - Pointer drag tracks angular velocity; releasing flings the wheel with
 *   momentum and smoothly coasts back to the default cruise speed.
 * - Direct DOM transforms keep React out of the 60fps loop.
 */
export function useOrbitRotation() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reverseRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLElement | null)[]>([]);
  const innerBadgeRefs = useRef<(HTMLElement | null)[]>([]);

  const angleRef = useRef(0);
  const velocityRef = useRef(BASE_SPEED_DEG_PER_SEC);
  const dragVelocityRef = useRef(0);
  const draggingRef = useRef(false);
  const hoveredRef = useRef(false);
  const lastPointerAngleRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const reducedMotionRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotionRef.current) velocityRef.current = 0;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!draggingRef.current) {
        const isCoasting = Math.abs(velocityRef.current - BASE_SPEED_DEG_PER_SEC) > 4;
        const target =
          reducedMotionRef.current || (hoveredRef.current && !isCoasting)
            ? 0
            : BASE_SPEED_DEG_PER_SEC;

        if (isCoasting) {
          const factor = 1 - Math.exp(-COAST_DAMPING * dt);
          velocityRef.current += (target - velocityRef.current) * factor;
        } else {
          velocityRef.current += (target - velocityRef.current) * IDLE_LERP;
        }

        angleRef.current += velocityRef.current * dt;
      }

      const deg = angleRef.current;
      const innerDeg = deg * 0.6;
      if (stageRef.current) stageRef.current.style.transform = `rotate(${deg}deg)`;
      if (reverseRef.current) reverseRef.current.style.transform = `rotate(${-innerDeg}deg)`;
      badgeRefs.current.forEach((el) => {
        if (el) el.style.transform = `rotate(${-deg}deg)`;
      });
      innerBadgeRefs.current.forEach((el) => {
        if (el) el.style.transform = `rotate(${innerDeg}deg)`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const setBadgeRef = useCallback(
    (index: number) =>
      (el: HTMLElement | null) => {
        badgeRefs.current[index] = el;
      },
    []
  );

  const setInnerBadgeRef = useCallback(
    (index: number) =>
      (el: HTMLElement | null) => {
        innerBadgeRefs.current[index] = el;
      },
    []
  );

  const pointerAngle = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return (
      (Math.atan2(event.clientY - (rect.top + rect.height / 2), event.clientX - (rect.left + rect.width / 2)) *
        180) /
      Math.PI
    );
  };

  const handlePointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
    if (event.button > 0) return;
    draggingRef.current = true;
    setIsDragging(true);
    lastPointerAngleRef.current = pointerAngle(event);
    lastMoveTimeRef.current = performance.now();
    dragVelocityRef.current = 0;
    velocityRef.current = 0;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is a progressive enhancement; dragging still works without it.
    }
  }, []);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const dt = Math.max((now - lastMoveTimeRef.current) / 1000, 0.008);
    const current = pointerAngle(event);
    const delta = ((current - lastPointerAngleRef.current + 540) % 360) - 180;

    lastPointerAngleRef.current = current;
    lastMoveTimeRef.current = now;
    angleRef.current += delta;

    const instantSpeed = clamp(delta / dt, -MAX_FLICK_SPEED, MAX_FLICK_SPEED);
    dragVelocityRef.current = dragVelocityRef.current * 0.4 + instantSpeed * 0.6;
  }, []);

  const endDrag = useCallback(() => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);

    // Only carry momentum if the user was still moving right before release.
    const recent = performance.now() - lastMoveTimeRef.current < 100;
    velocityRef.current = recent ? dragVelocityRef.current : 0;
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLElement>) => {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? KEYBOARD_STEP_DEG
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -KEYBOARD_STEP_DEG
          : 0;
    if (!step) return;
    event.preventDefault();
    angleRef.current += step;
    velocityRef.current = step * 4;
  }, []);

  return {
    stageRef,
    reverseRef,
    setBadgeRef,
    setInnerBadgeRef,
    isDragging,
    handlers: {
      tabIndex: 0,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onKeyDown: handleKeyDown,
      onMouseEnter: () => {
        hoveredRef.current = true;
      },
      onMouseLeave: () => {
        hoveredRef.current = false;
      },
    },
  };
}
