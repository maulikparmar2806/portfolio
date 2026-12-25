import React from "react";
import {
  siArgo,
  siDjango,
  siDocker,
  siFastapi,
  siFlask,
  siGit,
  siGo,
  siKubernetes,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siTailwindcss,
  siTerraform,
  siTypescript,
} from "simple-icons";
import type { SkillIconName } from "@/lib/portfolio";

const BRAND_ICON_PATHS: Partial<Record<SkillIconName, string>> = {
  django: siDjango.path,
  fastapi: siFastapi.path,
  flask: siFlask.path,
  springboot: siSpringboot.path,
  python: siPython.path,
  go: siGo.path,
  react: siReact.path,
  nextjs: siNextdotjs.path,
  typescript: siTypescript.path,
  tailwindcss: siTailwindcss.path,
  docker: siDocker.path,
  kubernetes: siKubernetes.path,
  argocd: siArgo.path,
  terraform: siTerraform.path,
  linux: siLinux.path,
  git: siGit.path,
  postgresql: siPostgresql.path,
  mysql: siMysql.path,
  mongodb: siMongodb.path,
  redis: siRedis.path,
};

const GENERIC_SKILL_PATHS: Record<"cloud" | "pipeline" | "spark", string> = {
  cloud: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
  pipeline:
    "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  spark:
    "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
};

interface SkillIconProps {
  icon: SkillIconName;
  className?: string;
}

export default function SkillIcon({ icon, className = "h-3.5 w-3.5" }: SkillIconProps) {
  const brandPath = BRAND_ICON_PATHS[icon];
  if (brandPath) {
    return (
      <svg className={`${className} shrink-0 fill-current`} viewBox="0 0 24 24" aria-hidden="true">
        <path d={brandPath} />
      </svg>
    );
  }
  const strokePath =
    icon === "pipeline"
      ? GENERIC_SKILL_PATHS.pipeline
      : icon === "spark"
        ? GENERIC_SKILL_PATHS.spark
        : GENERIC_SKILL_PATHS.cloud;
  return (
    <svg className={`${className} shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={strokePath} />
    </svg>
  );
}
