import { useRef } from "react";
import SkillGrid from "../ui/SkillGrid";
import AnimatedLightningBackground from "../ui/AnimatedLightningBackground";
import { SectionHeading, ScrollRule, ScrollReveal, VelocitySkew } from "../ui/ScrollPrimitives";

/**
 * SkillsSection.tsx
 * Section "02 / SKILLS" — full-width section with tab-based skill grid.
 * Icon-focused design: large icons with hover-reveal names.
 */

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
        minHeight: "200px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <AnimatedLightningBackground />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading
          number="02"
          label="SKILLS"
          title="WHAT I WORK WITH"
          marginBottom="32px"
        />

        {/* Tab bar + Skill Grid */}
        <ScrollReveal y={28} delay={0.12}>
          <VelocitySkew intensity={0.03} maxSkew={1.0}>
            <SkillGrid />
          </VelocitySkew>
        </ScrollReveal>
      </div>
    </section>
  );
}
