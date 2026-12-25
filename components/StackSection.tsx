import React from "react";
import Section from "./Section";
import StackExplorer from "./StackExplorer";
import HowIWork from "./HowIWork";

export default function StackSection() {
  return (
    <div className="section-band">
    <Section
      id="stack"
      index="03"
      eyebrow="Stack"
      title="Technology Stack"
      subtitle="The languages, frameworks, cloud infrastructure, and engineering workflow I rely on to ship production systems."
    >
      <div className="space-y-10">
        {/* Technology Stack Explorer */}
        <div id="skills" className="scroll-mt-24 space-y-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
            <span className="text-primary">$</span> technology_stack
          </div>
          <StackExplorer />
        </div>

        {/* How I Work pipeline */}
        <div className="space-y-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary">
            <span className="text-primary">$</span> how_i_work
          </div>
          <HowIWork />
        </div>
      </div>
    </Section>
    </div>
  );
}
