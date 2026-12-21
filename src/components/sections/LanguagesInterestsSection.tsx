import { useRef } from "react";
import { motion } from "motion/react";
import { LANGUAGE_DATA } from "../../data/languages";
import { INTERESTS_DATA, CURRENTLY_DATA } from "../../data/interests";
import { SectionHeading, ScrollRule, VelocitySkew, EASE_EXPO, VIEWPORT_ONCE } from "../ui/ScrollPrimitives";

export default function LanguagesInterestsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="more"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="11" label="MORE" title="BEYOND CODE" marginBottom="64px" />

        <VelocitySkew intensity={0.03} maxSkew={1.1}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1: Languages */}
          <motion.div
            initial={{ opacity: 0, y: 36, clipPath: "inset(0% 0% 14% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.78, delay: 0.0, ease: EASE_EXPO }}
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "2px solid var(--border-strong)",
              boxShadow: "6px 6px 0px var(--border-strong)",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "32px"
            }}
          >
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", color: "var(--text-primary)", marginBottom: "8px" }}>Languages</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {LANGUAGE_DATA.map((lang, idx) => (
                <div key={lang.name} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-primary)" }}>{lang.name}</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "var(--text-muted)" }}>{lang.level}</span>
                  </div>
                  {/* Progress bar container */}
                  <div style={{ width: "100%", height: "4px", backgroundColor: "var(--border-default)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 1.0, delay: 0.12 * idx, ease: EASE_EXPO }}
                      style={{ height: "100%", backgroundColor: "var(--accent)" }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Fun Fact / Fandom */}
            <div style={{ width: "100%", height: "1px", backgroundColor: "var(--border-default)", marginTop: "auto" }} />
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "16px", color: "var(--text-primary)" }}>Fan of</h4>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                I am a huge fan of <span style={{ color: "var(--accent)" }}>Lord of the Rings</span> and the <span style={{ color: "var(--accent)" }}>Marvel</span> cinematic universe. Always up for a good fantasy or superhero adventure!
              </p>
            </div>
          </motion.div>

          {/* Column 2: Interests */}
          <motion.div
            initial={{ opacity: 0, y: 36, clipPath: "inset(0% 0% 14% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.78, delay: 0.1, ease: EASE_EXPO }}
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "2px solid var(--border-strong)",
              boxShadow: "6px 6px 0px var(--border-strong)",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", color: "var(--text-primary)", marginBottom: "32px" }}>Interests</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px", flex: 1 }}>
              {INTERESTS_DATA.map((interest, idx) => (
                <motion.div
                  key={interest.id}
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, delay: 0.15 + (idx * 0.05), ease: EASE_EXPO }}
                  whileHover={{ scale: 1.05, y: -4, boxShadow: "4px 4px 0px var(--accent)", borderColor: "var(--accent)", color: "var(--bg-surface)", backgroundColor: "var(--accent)" }}
                  whileTap={{ scale: 0.95, y: 0, boxShadow: "0px 0px 0px var(--accent)" }}
                  className="interest-box"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "var(--bg-base)",
                    border: "2px solid var(--border-strong)",
                    padding: "24px",
                    gap: "12px",
                    cursor: "default",
                    transition: "color 0.2s, background-color 0.2s, border-color 0.2s"
                  }}
                >
                  <div className="interest-icon" style={{ color: "var(--text-secondary)", transition: "color 0.15s ease" }}>
                    <interest.icon size={24} />
                  </div>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "inherit", textAlign: "center" }}>
                    {interest.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Column 3: Currently */}
          <motion.div
            initial={{ opacity: 0, y: 36, clipPath: "inset(0% 0% 14% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.78, delay: 0.2, ease: EASE_EXPO }}
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "2px solid var(--border-strong)",
              boxShadow: "6px 6px 0px var(--border-strong)",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "32px"
            }}
          >
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", color: "var(--text-primary)", marginBottom: "8px" }}>Currently</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {CURRENTLY_DATA.map((curr) => (
                <div key={curr.category} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--accent)", textTransform: "uppercase" }}>
                    {curr.category}
                  </span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)" }}>
                    {curr.item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        </VelocitySkew>

        <style>{`
          .interest-box:hover .interest-icon {
            color: var(--bg-surface) !important;
          }
        `}</style>
      </div>
    </section>
  );
}
