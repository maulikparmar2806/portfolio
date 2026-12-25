"use client";

import Image from "next/image";
import {
  siDjango,
  siDocker,
  siFastapi,
  siGo,
  siKubernetes,
  siLinux,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
} from "simple-icons";
import { INNER_ORBIT_ITEMS, ORBIT_ITEMS, type OrbitIconName } from "@/lib/portfolio";
import { useOrbitRotation } from "@/hooks/useOrbitRotation";

const ICON_PATHS: Record<OrbitIconName, string> = {
  python: siPython.path,
  docker: siDocker.path,
  postgresql: siPostgresql.path,
  linux: siLinux.path,
  django: siDjango.path,
  fastapi: siFastapi.path,
  redis: siRedis.path,
  go: siGo.path,
  react: siReact.path,
  kubernetes: siKubernetes.path,
};

const orbitPosition = (index: number, total: number) => {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  return {
    left: `${50 + 50 * Math.cos(angle)}%`,
    top: `${50 + 50 * Math.sin(angle)}%`,
  };
};

export default function HeroOrbit() {
  const { stageRef, reverseRef, setBadgeRef, setInnerBadgeRef, isDragging, handlers } = useOrbitRotation();

  return (
    <div className="group w-full max-w-[520px] flex flex-col items-center">
      {/* Top status cards */}
      <div className="hidden sm:flex w-full items-start justify-between gap-3 mb-10">
        <div className="animate-float motion-reduce:animate-none">
          <div className="glass-card bg-zinc-950/90 rounded-xl px-4 py-2.5 font-mono text-[11px] shadow-2xl">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              API ONLINE
            </div>
            <div className="text-zinc-400 mt-1 whitespace-nowrap">GET /v1/health · 200 OK · 42ms</div>
          </div>
        </div>

        <div className="animate-float-delayed motion-reduce:animate-none">
          <div className="glass-card bg-zinc-950/90 rounded-xl px-4 py-2.5 font-mono text-[11px] shadow-2xl">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3 4.5 6.5v5.5c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6.5L12 3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              SECURITY · ACTIVE
            </div>
            <div className="text-zinc-400 mt-1 whitespace-nowrap">JWT · TLS 1.3 · RBAC · IAM</div>
          </div>
        </div>
      </div>

      <div
        {...handlers}
        aria-label="Technology orbit. Drag to rotate, or use the arrow keys."
        className={`relative h-[260px] w-[260px] touch-pan-y select-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 sm:h-[320px] sm:w-[320px] lg:h-[340px] lg:w-[340px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div className="absolute inset-[18%] bg-primary/25 rounded-full blur-3xl animate-pulse" />

        {/* HUD corner brackets */}
        <div aria-hidden="true" className="pointer-events-none absolute -inset-6 sm:-inset-8">
          <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-emerald-400/35" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-emerald-400/35" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-emerald-400/35" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-emerald-400/35" />
        </div>

        {/* Cardinal crosshair marks */}
        <span aria-hidden="true" className="absolute top-1/2 -left-4 -translate-y-1/2 font-mono text-[10px] text-emerald-400/50 select-none">+</span>
        <span aria-hidden="true" className="absolute top-1/2 -right-4 -translate-y-1/2 font-mono text-[10px] text-emerald-400/50 select-none">+</span>

        {/* Inner counter-rotating ring with mixed tech icons & compact pills */}
        <div ref={reverseRef} className="absolute inset-[11%] rounded-full border border-emerald-500/20 will-change-transform">
          {INNER_ORBIT_ITEMS.map((item, i) => (
            <div
              key={item.kind === "label" ? item.text : item.icon}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={orbitPosition(i, INNER_ORBIT_ITEMS.length)}
            >
              <div ref={setInnerBadgeRef(i)} className="will-change-transform">
                {item.kind === "label" ? (
                  <span className="glass-card flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[9px] font-medium text-zinc-300 sm:text-[10px]">
                    <span className="text-[7px] text-emerald-400">◆</span>
                    {item.text}
                  </span>
                ) : (
                  <span
                    role="img"
                    aria-label={item.label}
                    title={item.label}
                    className="glass-card flex h-7 w-7 items-center justify-center rounded-full text-emerald-500 shadow-md shadow-emerald-500/15 sm:h-9 sm:w-9"
                  >
                    <svg className="h-3.5 w-3.5 drop-shadow-[0_0_6px_rgba(16,185,129,0.25)] sm:h-[18px] sm:w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={ICON_PATHS[item.icon]} />
                    </svg>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Profile photo */}
        <div className="absolute inset-[22%] rounded-full p-1.5 bg-gradient-to-br from-emerald-400/60 via-emerald-500/10 to-transparent">
          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-surface shadow-2xl">
            <Image src="/profile.jpeg" alt="Professional Portrait" fill draggable={false} className="object-cover" priority />
          </div>
        </div>

        {/* Rotating stage: outer dashed ring + alternating label pills / icon circles */}
        <div ref={stageRef} className="absolute inset-0 will-change-transform">
          <div className="absolute inset-0 rounded-full border border-dashed border-emerald-500/25" />
          {ORBIT_ITEMS.map((item, i) => (
            <div
              key={item.kind === "label" ? item.text : item.icon}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={orbitPosition(i, ORBIT_ITEMS.length)}
            >
              <div ref={setBadgeRef(i)} className="will-change-transform">
                {item.kind === "label" ? (
                  <span className="glass-card flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] font-medium text-zinc-300 sm:text-[11px]">
                    <span className="text-[8px] text-emerald-400">◆</span>
                    {item.text}
                  </span>
                ) : (
                  <span
                    role="img"
                    aria-label={item.label}
                    title={item.label}
                    className="glass-card flex h-9 w-9 items-center justify-center rounded-full text-emerald-500 shadow-lg shadow-emerald-500/10 sm:h-10 sm:w-10"
                  >
                    <svg className="h-4 w-4 sm:h-[18px] sm:w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={ICON_PATHS[item.icon]} />
                    </svg>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deploy terminal card */}
      <div className="hidden sm:flex w-full justify-end mt-10">
        <div className="animate-float-delayed motion-reduce:animate-none">
          <div className="glass-card bg-zinc-950/90 rounded-xl px-4 py-2.5 font-mono text-[11px] shadow-2xl">
            <div className="text-zinc-400 whitespace-nowrap">$ docker compose up -d</div>
            <div className="text-emerald-400 mt-1 whitespace-nowrap">✓ deployed to AWS · ap-south-1</div>
          </div>
        </div>
      </div>

      {/* System label */}
      <div className="mt-10 sm:mt-6 flex flex-col items-center gap-2 font-mono whitespace-nowrap">
        <p className="text-[10px] tracking-[0.25em] text-zinc-300">BACKEND · AI/ML · DEVOPS · CLOUD</p>
        <p className="inline-flex items-center gap-2 text-[9px] tracking-[0.2em] text-zinc-500">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.75)] animate-dot-heartbeat" aria-hidden="true" />
          MAULIK.SYS — ALL SERVICES OPERATIONAL
        </p>
      </div>
    </div>
  );
}
