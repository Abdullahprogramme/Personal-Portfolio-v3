import { useRef } from "react";
import { motion } from "motion/react";
import { ARTICLES_DATA } from "../../data/articles";
import { FiArrowUpRight } from "react-icons/fi";
import { SectionHeading, ScrollRule, VelocitySkew, EASE_EXPO, VIEWPORT_ONCE } from "../ui/ScrollPrimitives";

export default function ArticlesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="articles"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        <SectionHeading number="09" label="ARTICLES" title="WHAT I WROTE" marginBottom="64px" />

        {/* Editorial List */}
        <VelocitySkew intensity={0.04} maxSkew={1.3}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {ARTICLES_DATA.map((article, index) => {
            const articleNumber = (index + 1).toString().padStart(2, '0');

            return (
              <motion.a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.72, delay: Math.min(index * 0.06, 0.25), ease: EASE_EXPO }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "32px 16px",
                  borderBottom: "1px solid var(--border-default)",
                  textDecoration: "none",
                  backgroundColor: "transparent",
                  transition: "background-color 0.15s ease, border-color 0.15s ease",
                  flexWrap: "wrap",
                  gap: "16px"
                }}
                className="article-row"
              >
                {/* Number */}
                <div style={{ minWidth: "48px", fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", color: "var(--text-muted)" }}>
                  {articleNumber}
                </div>

                {/* Title & Description */}
                <div style={{ flex: "1 1 300px" }}>
                  <h3 
                    className="article-title"
                    style={{ 
                      fontFamily: "'Space Grotesk', sans-serif", 
                      fontSize: "clamp(20px, 3vw, 24px)", 
                      color: "var(--text-primary)", 
                      fontWeight: 500,
                      transition: "color 0.15s ease",
                      margin: 0
                    }}
                  >
                    {article.title}
                  </h3>
                  
                  <div className="article-desc-grid">
                    <div className="article-desc-inner">
                      <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                        {article.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Meta & Icon */}
                <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)" }}>
                      {article.publication}
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-muted)" }}>
                      {article.date}
                    </span>
                  </div>
                  
                  <motion.div
                    className="article-icon"
                    variants={{
                      rest: { x: 0, color: "var(--text-muted)" },
                      hover: { x: 4, color: "var(--accent)" }
                    }}
                    initial="rest"
                    whileHover="hover"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <FiArrowUpRight size={24} />
                  </motion.div>
                </div>
              </motion.a>
            );
          })}
        </div>
        </VelocitySkew>

        <style>{`
          .article-row:hover {
            background-color: var(--bg-surface) !important;
            border-bottom-color: var(--accent) !important;
          }
          .article-row:hover .article-title {
            color: var(--accent) !important;
          }
          .article-row:hover .article-icon {
            color: var(--accent) !important;
            transform: translateX(4px) !important;
          }
          .article-desc-grid {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.3s ease;
          }
          .article-row:hover .article-desc-grid {
            grid-template-rows: 1fr;
          }
          .article-desc-inner {
            overflow: hidden;
            opacity: 0;
            transition: opacity 0.3s ease, margin-top 0.3s ease;
          }
          .article-row:hover .article-desc-inner {
            opacity: 1;
            margin-top: 12px;
          }
        `}</style>
      </div>
    </section>
  );
}
