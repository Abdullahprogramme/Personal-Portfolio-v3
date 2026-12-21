import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import type { EducationItem } from "../../data/education";
import type { ExperienceItem } from "../../data/experience";
import { EASE_EXPO, VIEWPORT_ONCE } from "./ScrollPrimitives";

export type TimelineType = "education" | "experience";

export interface TimelineProps {
  type: TimelineType;
  items: (EducationItem | ExperienceItem)[];
}

export default function Timeline({ type, items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  const tipTop = useTransform(lineScale, [0, 1], ["0%", "100%"]);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        position: "relative", 
        paddingLeft: "32px", 
        display: "flex", 
        flexDirection: "column", 
        gap: "48px" 
      }}
    >
      {/* Static track line */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "2px",
          backgroundColor: "var(--bg-box-track)",
        }}
      />

      {/* Scroll-linked drawing neon progress line */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "2px",
          background: "linear-gradient(180deg, rgba(232,255,0,0.4) 0%, var(--accent) 100%)",
          boxShadow: "0 0 12px rgba(232, 255, 0, 0.35)",
          transformOrigin: "top center",
          scaleY: lineScale,
          willChange: "transform",
        }}
      />

      {/* Glowing scroll head riding the active line */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-4px",
          top: tipTop,
          width: "10px",
          height: "10px",
          backgroundColor: "var(--accent)",
          boxShadow: "0 0 14px rgba(232, 255, 0, 0.85)",
          transform: "translateY(-50%)",
          willChange: "top",
          pointerEvents: "none",
        }}
      />
      
      {items.map((item, index) => (
        <TimelineEntry 
          key={item.id} 
          item={item} 
          index={index} 
          type={type} 
        />
      ))}
    </div>
  );
}

function TimelineEntry({ item, index, type }: { item: any; index: number; type: TimelineType }) {
  const isEducation = type === "education";
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 44, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.78, delay: Math.min(index * 0.08, 0.24), ease: EASE_EXPO }}
      style={{
        position: "relative",
        backgroundColor: "var(--bg-surface)",
        border: "2px solid",
        borderColor: isHovered ? "var(--accent)" : "var(--border-strong)",
        boxShadow: isHovered ? "6px 6px 0px var(--accent)" : "4px 4px 0px var(--border-strong)",
        padding: "clamp(20px, 4vw, 32px)",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
        willChange: "transform, opacity",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline Node (Square) */}
      <motion.div
        initial={{ scale: 0, rotate: 45 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.24) + 0.12, ease: EASE_EXPO }}
        style={{
          position: "absolute",
          left: "calc(-32px - 7px)",
          top: "32px",
          width: "12px",
          height: "12px",
          backgroundColor: isHovered ? "var(--text-primary)" : "var(--accent)",
          transition: "background-color 0.2s ease",
        }}
      />

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Header Area */}
        <div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              color: "var(--accent)",
              marginBottom: "8px",
            }}
          >
            {item.year}
          </div>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "24px",
                  color: isEducation ? "var(--text-primary)" : "var(--accent)",
                  lineHeight: 1.2,
                  marginBottom: "4px",
                }}
              >
                {isEducation ? item.degree : item.role}
              </h3>
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: isEducation ? "14px" : "18px",
                  color: "var(--text-secondary)",
                }}
              >
                {isEducation ? item.institution : item.company}
              </div>
            </div>
            
            {!isEducation && item.badge && (
              <Badge text={item.badge} />
            )}
          </div>
        </div>

        {/* Body Area */}
        {isEducation ? (
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "14px",
              color: "var(--text-muted)",
            }}
          >
            {item.gpa}
          </div>
        ) : (
          <ul
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "14px",
              color: "var(--text-secondary)",
              margin: 0,
              paddingLeft: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {item.bullets.map((bullet: string, i: number) => (
              <li key={i} style={{ listStyleType: "disc" }}>{bullet}</li>
            ))}
          </ul>
        )}

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
          {item.tags.map((tag: string) => (
            <span
              key={tag}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12px",
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-strong)",
                color: "var(--text-secondary)",
                padding: "4px 10px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Badge({ text }: { text: string }) {
  const [pulse, setPulse] = useState(false);
  
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "12px",
        backgroundColor: "var(--bg-base)",
        border: "2px solid",
        borderColor: pulse ? "rgba(232, 255, 0, 0.5)" : "var(--accent)",
        boxShadow: "2px 2px 0px var(--accent)",
        color: "var(--accent)",
        padding: "2px 8px",
        transition: "border-color 0.15s ease",
        cursor: "default",
      }}
      onMouseEnter={() => {
        setPulse(true);
        setTimeout(() => setPulse(false), 150);
        setTimeout(() => setPulse(true), 300);
        setTimeout(() => setPulse(false), 450);
      }}
    >
      {text}
    </div>
  );
}
