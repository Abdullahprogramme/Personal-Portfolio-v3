import { useRef } from "react";
import CertCarousel from "../ui/CertCarousel";
import { SectionHeading, ScrollRule, ScrollReveal } from "../ui/ScrollPrimitives";

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="05" label="CERTIFICATIONS" title="WHAT I EARNED" />
        <ScrollReveal y={28} delay={0.1}>
          <CertCarousel />
        </ScrollReveal>
      </div>
    </section>
  );
}
