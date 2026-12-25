"use client";

import { useCallback, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectDetailsModal from "@/components/ProjectDetailsModal";
import { PROJECTS } from "@/lib/portfolio";

const toNumber = (index: number) => String(index + 1).padStart(2, "0");

export default function ProjectsGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeDetails = useCallback(() => setOpenIndex(null), []);
  const openProject = openIndex === null ? null : PROJECTS[openIndex];

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            number={toNumber(index)}
            onViewDetails={() => setOpenIndex(index)}
          />
        ))}
      </div>

      {openProject && openIndex !== null && (
        <ProjectDetailsModal project={openProject} number={toNumber(openIndex)} onClose={closeDetails} />
      )}
    </>
  );
}
