import { useRef } from "react";
import TestimonialStack from "../ui/TestimonialStack";
import { SectionHeading, ScrollRule, ScrollReveal } from "../ui/ScrollPrimitives";

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="08" label="TESTIMONIALS" title="WHAT PEOPLE SAY" />
        <ScrollReveal y={36} delay={0.12}>
          <TestimonialStack />
        </ScrollReveal>
      </div>
    </section>
  );
}
