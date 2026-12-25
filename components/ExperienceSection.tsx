import Section from "@/components/Section";
import ExperienceSwitcher from "@/components/ExperienceSwitcher";

export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Experience"
      title="Professional Experience"
      subtitle="A track record of delivering high-quality software solutions in fast-paced environments."
    >
      <ExperienceSwitcher />
    </Section>
  );
}
