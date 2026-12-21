import { motion } from "motion/react";
import { useRef } from "react";
import { FiArrowUpRight, FiBriefcase, FiCheck } from "react-icons/fi";
import { SiUpwork } from "react-icons/si";
import AnimatedLightningBackground from "../ui/AnimatedLightningBackground";
import { SectionHeading, ScrollRule, VelocitySkew, EASE_EXPO, VIEWPORT_ONCE } from "../ui/ScrollPrimitives";

const PROFILES = [
  {
    name: "Upwork",
    icon: SiUpwork,
    logoSrc: undefined,
    brandBackground: "#14A800",
    brandColor: "#FFFFFF",
    eyebrow: "OPEN FOR PROJECTS",
    description: "Available for thoughtful web products, full-stack builds, and long-term engineering partnerships.",
    href: "https://www.upwork.com/freelancers/~014b72e4e0a5441439?mp_source=share",
    accent: "#14A800",
    services: ["Full-stack development", "React and Next.js", "TypeScript architecture"],
  },
  {
    name: "Contra",
    icon: undefined,
    logoSrc: "/Contra.png",
    brandBackground: "var(--text-primary)",
    brandColor: "var(--bg-base)",
    eyebrow: "INDEPENDENT TALENT",
    description: "A direct line for ambitious digital work where product thinking and clean execution matter.",
    href: "https://contra.com/abdullah_tariq_tmvafb71?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=abdullah_tariq_tmvafb71",
    accent: "var(--text-primary)",
    services: ["Frontend experiences", "Performance-focused builds", "Design systems"],
  },
];

export default function FreelanceProfilesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="freelance"
      ref={sectionRef}
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <AnimatedLightningBackground />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading
          number="12"
          label="FREELANCE"
          maxWidth="720px"
          titleStyle={{
            fontSize: "clamp(32px, 6vw, 64px)",
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
          }}
          title={
            <>
              LET&apos;S MAKE<br />
              <span style={{ color: "var(--accent)" }}>GOOD WORK.</span>
            </>
          }
          subtitle="Find me where independent builders and serious products meet."
        />

        <VelocitySkew intensity={0.035} maxSkew={1.2}>
        <div className="freelance-profile-grid" style={{ display: "grid", gap: "24px" }}>
          {PROFILES.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 40, clipPath: "inset(0% 0% 14% 0%)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.8, delay: 0.08 + index * 0.1, ease: EASE_EXPO }}
              whileHover={{ y: -6, x: -6, boxShadow: "10px 10px 0px var(--accent)", borderColor: "var(--accent)" }}
              whileTap={{ y: -2, x: -2 }}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                minHeight: "330px",
                padding: "clamp(24px, 4vw, 40px)",
                backgroundColor: "var(--bg-surface)",
                border: "2px solid var(--border-strong)",
                boxShadow: "5px 5px 0px var(--border-strong)",
                color: "inherit",
                textDecoration: "none",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ width: "56px", height: "56px", display: "grid", placeItems: "center", backgroundColor: profile.brandBackground, color: profile.brandColor, border: "2px solid var(--text-primary)", boxShadow: profile.name === "Upwork" ? "0 0 24px rgba(20, 168, 0, 0.35)" : "none" }}>
                    {profile.logoSrc ? (
                      <img src={profile.logoSrc} alt="" style={{ width: "34px", height: "34px", objectFit: "contain" }} />
                    ) : profile.icon ? (
                      <profile.icon size={28} />
                    ) : null}
                  </div>
                  <div>
                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "0.16em", color: profile.accent, margin: "0 0 6px" }}>{profile.eyebrow}</p>
                    <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1, color: "var(--text-primary)", margin: 0 }}>{profile.name}</h3>
                  </div>
                </div>
                <FiArrowUpRight size={24} color="var(--accent)" />
              </div>

              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.65, maxWidth: "440px", margin: "32px 0 24px" }}>{profile.description}</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
                {profile.services.map((service) => (
                  <div key={service} style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--text-primary)" }}>
                    <FiCheck size={14} color="var(--accent)" />
                    {service}
                  </div>
                ))}
              </div>

              <div style={{ position: "absolute", right: "24px", bottom: "18px", color: "var(--border-strong)" }}>
                <FiBriefcase size={44} />
              </div>
            </motion.a>
          ))}
        </div>
        </VelocitySkew>
      </div>

      <style>{`
        .freelance-profile-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .freelance-profile-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}