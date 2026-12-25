"use client";

import { useId, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CheckList, MetaLabel, ProjectIcon, TechChips } from "@/components/ProjectMeta";
import { useDialog } from "@/hooks/useDialog";
import type { Project } from "@/lib/portfolio";

interface ProjectDetailsModalProps {
  project: Project;
  number: string;
  onClose: () => void;
}

function DetailBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-primary">{label}</h3>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

export default function ProjectDetailsModal({ project, number, onClose }: ProjectDetailsModalProps) {
  const dialogRef = useDialog<HTMLDivElement>(true, onClose);
  const titleId = useId();
  const { title, category, problem, solution, keyFeatures, stack, icon } = project;

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[120] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="animate-log-in flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-border bg-surface shadow-2xl outline-none sm:max-h-[85vh] sm:rounded-2xl"
      >
        <header className="flex items-start gap-4 border-b border-border p-5 sm:p-7">
          <ProjectIcon name={icon} />
          <div className="min-w-0 flex-1">
            <p>
              <MetaLabel>
                <span className="text-primary">{number}</span>
                {category && <> / {category}</>}
              </MetaLabel>
            </p>
            <h2 id={titleId} className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="-mr-1 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="themed-scrollbar space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-7">
          {problem && (
            <DetailBlock label="Problem">
              <p className="text-sm leading-relaxed text-text-secondary">{problem}</p>
            </DetailBlock>
          )}
          {solution && (
            <DetailBlock label="Solution">
              <p className="text-sm leading-relaxed text-text-secondary">{solution}</p>
            </DetailBlock>
          )}
          {keyFeatures.length > 0 && (
            <DetailBlock label="Key features">
              <CheckList items={keyFeatures} className="sm:grid-cols-2 sm:gap-x-5" />
            </DetailBlock>
          )}
          {stack.length > 0 && (
            <DetailBlock label="Tech stack">
              <TechChips items={stack} />
            </DetailBlock>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
