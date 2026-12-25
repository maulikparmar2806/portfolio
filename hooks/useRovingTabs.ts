"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";

const NEXT_KEYS = new Set(["ArrowDown", "ArrowRight"]);
const PREV_KEYS = new Set(["ArrowUp", "ArrowLeft"]);

export function useRovingTabs<T extends string>(ids: readonly T[]) {
  const [activeId, setActiveId] = useState<T>(ids[0]);
  const tabRefs = useRef(new Map<T, HTMLButtonElement>());

  const registerTab = useCallback(
    (id: T) => (node: HTMLButtonElement | null) => {
      if (node) tabRefs.current.set(id, node);
      else tabRefs.current.delete(id);
    },
    []
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      const index = ids.indexOf(activeId);
      let nextIndex = index;
      if (NEXT_KEYS.has(e.key)) nextIndex = (index + 1) % ids.length;
      else if (PREV_KEYS.has(e.key)) nextIndex = (index - 1 + ids.length) % ids.length;
      else if (e.key === "Home") nextIndex = 0;
      else if (e.key === "End") nextIndex = ids.length - 1;
      else return;

      e.preventDefault();
      const nextId = ids[nextIndex];
      setActiveId(nextId);
      tabRefs.current.get(nextId)?.focus();
    },
    [activeId, ids]
  );

  return { activeId, setActiveId, registerTab, handleKeyDown };
}
