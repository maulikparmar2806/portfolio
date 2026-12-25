"use client";

import { usePathname } from "next/navigation";

/** Renders the route the visitor actually tried to open. */
export default function RequestedPath({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  return <span className={`break-all ${className}`}>{pathname || "/unknown"}</span>;
}
