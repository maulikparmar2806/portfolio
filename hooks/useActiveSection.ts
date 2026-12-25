"use client";

import { useEffect, useState } from "react";

const ACTIVATION_LINE = 0.35;

export function useActiveSection(sectionIds: string[], enabled = true) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const idsKey = sectionIds.join(",");

  useEffect(() => {
    if (!enabled) return;

    const ids = idsKey.split(",").filter(Boolean);

    const update = () => {
      const line = window.innerHeight * ACTIVATION_LINE;
      let current: string | null = null;

      for (const id of ids) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= line && rect.bottom > line) {
          current = id;
          break;
        }
      }

      setActiveId(current);
    };

    const initial = window.setTimeout(update, 0);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.clearTimeout(initial);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [idsKey, enabled]);

  return enabled ? activeId : null;
}
