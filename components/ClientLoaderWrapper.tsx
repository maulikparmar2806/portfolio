"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Loader from "./Loader";
import { useTimedVisibility } from "@/hooks/useTimedVisibility";
import { LoaderReadyContext } from "@/hooks/useLoaderReady";
import { getLoaderDuration } from "@/lib/loader";

interface ClientLoaderWrapperProps {
  children: ReactNode;
  /** Override the route-based duration in milliseconds. */
  durationMs?: number;
}

/**
 * Children are always rendered (so the page is in the server HTML for crawlers);
 * the loader covers them and their CSS animations stay paused until it hides.
 */
export default function ClientLoaderWrapper({
  children,
  durationMs,
}: ClientLoaderWrapperProps) {
  const pathname = usePathname();
  const resolvedDuration = durationMs ?? getLoaderDuration(pathname);
  const loading = useTimedVisibility(resolvedDuration);

  return (
    <LoaderReadyContext.Provider value={!loading}>
      <div className={loading ? "contents loader-pending" : "contents"}>{children}</div>
      {loading && <Loader />}
    </LoaderReadyContext.Provider>
  );
}
