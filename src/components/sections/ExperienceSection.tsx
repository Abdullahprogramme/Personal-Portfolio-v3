import { useRef } from "react";
import { SectionHeading, ScrollRule, VelocitySkew } from "../ui/ScrollPrimitives";
import Timeline from "../ui/Timeline";
import { EXPERIENCE_DATA } from "../../data/experience";

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="04" label="EXPERIENCE" title="WHERE I WORKED" />
        <VelocitySkew intensity={0.04} maxSkew={1.4}>
          <Timeline type="experience" items={EXPERIENCE_DATA} />
        </VelocitySkew>
      </div>
    </section>
  );
}
