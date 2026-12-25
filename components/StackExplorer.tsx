"use client";

import React from "react";
import SkillIcon from "./SkillIcon";
import { SKILL_CATEGORIES } from "@/lib/portfolio";
import { useRovingTabs } from "@/hooks/useRovingTabs";

const CATEGORY_IDS = SKILL_CATEGORIES.map((category) => category.id);

const FOLDER_PATH =
  "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z";

export default function StackExplorer() {
  const { activeId, setActiveId, registerTab, handleKeyDown } = useRovingTabs(CATEGORY_IDS);
  const active = SKILL_CATEGORIES.find((category) => category.id === activeId) ?? SKILL_CATEGORIES[0];
  const primaryCount = active.skills.filter((skill) => skill.core).length;

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {/* Editor tab bar */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-hover/40 px-5 py-3 font-mono text-[11px] text-text-secondary">
        <div className="flex items-center gap-3 min-w-0">
          <span aria-hidden="true" className="flex gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </span>
          <span className="truncate">
            <span className="text-primary">~/skills</span> — explorer
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.2em]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Primary stack
        </span>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Folder sidebar */}
        <div className="md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-border bg-surface-hover/20 p-3">
          <div className="hidden md:block px-3 pb-2 pt-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
            Explorer
          </div>
          <div
            role="tablist"
            aria-label="Technology categories"
            aria-orientation="vertical"
            className="flex md:flex-col gap-1 overflow-x-auto"
          >
            {SKILL_CATEGORIES.map((category) => {
              const selected = category.id === activeId;
              return (
                <button
                  key={category.id}
                  ref={registerTab(category.id)}
                  type="button"
                  role="tab"
                  id={`stack-tab-${category.id}`}
                  aria-selected={selected}
                  aria-controls="stack-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(category.id)}
                  onKeyDown={handleKeyDown}
                  className={`relative flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 font-mono text-xs outline-none focus-visible:ring-1 focus-visible:ring-emerald-500/40 transition-colors ${
                    selected
                      ? "bg-emerald-500/10 text-emerald-300"
                      : "text-text-secondary hover:bg-surface-hover/60 hover:text-white"
                  }`}
                >
                  {selected && (
                    <span aria-hidden="true" className="absolute left-0 top-1.5 bottom-1.5 hidden w-0.5 rounded-full bg-emerald-500 md:block" />
                  )}
                  <span className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0" fill={selected ? "currentColor" : "none"} fillOpacity={selected ? 0.2 : undefined} stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d={FOLDER_PATH} />
                    </svg>
                    {category.path}
                  </span>
                  <span className="text-[10px] tabular-nums opacity-70">{category.skills.length}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools panel */}
        <div
          id="stack-panel"
          role="tabpanel"
          aria-labelledby={`stack-tab-${active.id}`}
          className="flex-1 p-5 sm:p-6"
        >
          <div key={active.id} className="animate-log-in space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
                  ~/skills/{active.path}
                </div>
                <h3 className="mt-1 text-lg font-semibold text-white">{active.title}</h3>
              </div>
              <span className="font-mono text-[10px] text-text-secondary">
                {active.skills.length} tools{primaryCount > 0 && ` · ${primaryCount} primary`}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {active.skills.map((skill) => (
                <div
                  key={skill.name}
                  className={`group relative flex flex-col gap-3 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 ${
                    skill.core
                      ? "border-emerald-500/35 bg-emerald-500/[0.07]"
                      : "border-border bg-surface-hover/40"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                      skill.core
                        ? "border-emerald-500/30 bg-emerald-500/10 text-primary"
                        : "border-border bg-surface text-text-secondary group-hover:text-primary"
                    }`}
                  >
                    <SkillIcon icon={skill.icon} className="h-5 w-5" />
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-white truncate">{skill.name}</span>
                    {skill.core && (
                      <span className="shrink-0 rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                        Primary
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
