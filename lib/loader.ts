import { getSectionFromPath } from "@/lib/navigation";

/** Route-appropriate loader durations, in milliseconds. */
export const LOADER_DURATIONS = {
  /** Full branded intro on `/`. */
  home: 800,
  /** Snappier load when landing directly on a section route like `/projects`. */
  section: 300,
  /** Brief loader on unknown/404 routes. */
  notFound: 300,
} as const;

export function getLoaderDuration(pathname: string | null): number {
  if (!pathname || pathname === "/") return LOADER_DURATIONS.home;
  if (getSectionFromPath(pathname) !== null) return LOADER_DURATIONS.section;
  return LOADER_DURATIONS.notFound;
}
