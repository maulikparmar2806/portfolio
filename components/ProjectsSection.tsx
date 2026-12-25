import Section from "@/components/Section";
import ProjectsGrid from "@/components/ProjectsGrid";

export default function ProjectsSection() {
  return (
    <Section
      id="projects"
      index="05"
      raisedIndex
      eyebrow="Projects"
      title="Selected Projects"
      subtitle="Selected work across AI, backend engineering and knowledge platforms."
    >
      <ProjectsGrid />
    </Section>
  );
}
