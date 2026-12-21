import { useRef } from "react";
import ProjectCarousel from "../ui/ProjectCarousel";
import { SectionHeading, ScrollRule, ScrollReveal, VelocitySkew } from "../ui/ScrollPrimitives";

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="06" label="WORK" title="WHAT I BUILT" />
        <ScrollReveal y={28} delay={0.1}>
          <VelocitySkew intensity={0.035} maxSkew={1.2}>
            <ProjectCarousel />
          </VelocitySkew>
        </ScrollReveal>
      </div>
    </section>
  );
}
