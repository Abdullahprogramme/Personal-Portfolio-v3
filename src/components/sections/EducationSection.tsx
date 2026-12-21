import { useRef } from "react";
import { SectionHeading, ScrollRule, VelocitySkew } from "../ui/ScrollPrimitives";
import Timeline from "../ui/Timeline";
import { EDUCATION_DATA } from "../../data/education";

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="education"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="03" label="EDUCATION" title="WHERE I STUDIED" />
        <VelocitySkew intensity={0.04} maxSkew={1.4}>
          <Timeline type="education" items={EDUCATION_DATA} />
        </VelocitySkew>
      </div>
    </section>
  );
}
