import { CheckList, MetaLabel, ProjectIcon, TechChips } from "@/components/ProjectMeta";
import type { Project } from "@/lib/portfolio";

interface ProjectCardProps {
  project: Project;
  number: string;
  onViewDetails: () => void;
}

export default function ProjectCard({ project, number, onViewDetails }: ProjectCardProps) {
  const { title, category, summary, highlights, stack, icon } = project;

  return (
    <article className="glass-card card-lift group flex h-full flex-col rounded-2xl p-6 sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <ProjectIcon name={icon} />
        <span className="font-mono text-sm font-semibold tracking-wider text-primary/70">{number}</span>
      </div>

      {category && (
        <p className="mt-5">
          <MetaLabel>{category}</MetaLabel>
        </p>
      )}
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h3>
      {summary && <p className="mt-3 text-sm leading-relaxed text-text-secondary">{summary}</p>}
      {highlights.length > 0 && <CheckList items={highlights} className="mt-5" />}

      <div className="mt-auto pt-6">
        <div className="flex flex-col gap-5 border-t border-border pt-5">
          {stack.length > 0 && <TechChips items={stack} />}
          <button
            type="button"
            onClick={onViewDetails}
            aria-haspopup="dialog"
            className="group/btn inline-flex w-fit items-center gap-1.5 rounded-md py-1 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:text-emerald-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            View details
            <span className="sr-only">: {title}</span>
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1 motion-reduce:transition-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
