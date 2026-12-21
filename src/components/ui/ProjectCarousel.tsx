import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { PROJECTS_DATA, type ProjectItem } from "../../data/projects";
import { FiGithub, FiExternalLink, FiGrid, FiMaximize } from "react-icons/fi";

type Category = "All" | "Frontend" | "Full Stack" | "Python" | "React Native" | "Flutter" | "Other";
const CATEGORIES: Category[] = ["All", "Frontend", "Full Stack", "Python", "React Native", "Flutter"];

export default function ProjectCarousel() {
  const [activeCategory, setActiveCategory] = useState<Category>("Frontend");
  const [viewMode, setViewMode] = useState<"grid" | "scroll">("grid");

  const filteredProjects = PROJECTS_DATA.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Top Bar: Filter and View Toggle */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "24px" }}>
        
        {/* Filter Bar */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12px",
                  padding: "8px 16px",
                  backgroundColor: isActive ? "var(--accent)" : "var(--bg-surface)",
                  border: "2px solid",
                  borderColor: isActive ? "var(--accent)" : "var(--border-strong)",
                  color: isActive ? "var(--bg-base)" : "var(--text-muted)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  textTransform: "uppercase"
                }}
              >
                <motion.div
                  style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: isActive ? "var(--bg-base)" : "var(--border-strong)",
                  transition: "background-color 0.2s"
                }} />
                {cat}
              </button>
            );
          })}
        </div>

        {/* View Toggle */}
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setViewMode("grid")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              padding: "8px 12px",
              backgroundColor: viewMode === "grid" ? "var(--bg-elevated)" : "transparent",
              border: "1px solid var(--border-strong)",
              color: viewMode === "grid" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            <FiGrid size={14} /> GRID
          </button>
          <button
            onClick={() => setViewMode("scroll")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              padding: "8px 12px",
              backgroundColor: viewMode === "scroll" ? "var(--bg-elevated)" : "transparent",
              border: "1px solid var(--border-strong)",
              color: viewMode === "scroll" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            <FiMaximize size={14} /> SCROLL
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ position: "relative", minHeight: "600px" }}>
        {viewMode === "grid" ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
              gap: "24px",
            }}
            className="project-grid"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} isFeatured={project.featured && i === 0} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="scroll"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: "relative" }}
          >
            <ScrollDrivenProjects projects={filteredProjects} />
          </motion.div>
        )}
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .project-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}

function ScrollDrivenProjects({ projects }: { projects: ProjectItem[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const trackX = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.round(progress * Math.max(0, projects.length - 1));
    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
  });

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const measure = () => {
      setScrollDistance(Math.max(0, track.scrollWidth - stage.clientWidth));
      setViewportHeight(window.innerHeight);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(track);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [projects]);

  return (
    <div
      ref={sectionRef}
      style={{
        position: "relative",
        height: scrollDistance > 0 && viewportHeight > 0 ? `${scrollDistance + viewportHeight}px` : undefined,
      }}
    >
      <div
        ref={stageRef}
        style={{
          position: "sticky",
          top: "72px",
          height: "calc(100svh - 128px)",
          minHeight: "460px",
          maxHeight: "720px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          backgroundColor: "var(--bg-base)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "0 4px 20px" }}>
          <div>
            <span style={{ display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "0.16em", color: "var(--text-subtle)", marginBottom: "6px" }}>
              SCROLL TO EXPLORE
            </span>
            <span style={{ display: "block", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(18px, 2.8vw, 28px)", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.1 }}>
              {projects[activeIndex]?.title ?? "Selected work"}
            </span>
          </div>
          <span style={{ flexShrink: 0, fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "var(--accent)" }}>
            {String(activeIndex + 1).padStart(2, "0")} <span style={{ color: "var(--text-muted)" }}>/ {String(projects.length).padStart(2, "0")}</span>
          </span>
        </div>

        <div style={{ flex: 1, minHeight: 0, overflow: "hidden", display: "flex", alignItems: "center" }}>
          <motion.div
            ref={trackRef}
            style={{
              x: trackX,
              display: "flex",
              alignItems: "center",
              gap: "clamp(20px, 4vw, 48px)",
              width: "max-content",
              height: "100%",
              paddingLeft: "max(20px, calc((100vw - clamp(280px, 76vw, 760px)) / 2))",
              paddingRight: "max(20px, calc((100vw - clamp(280px, 76vw, 760px)) / 2))",
              willChange: "transform",
            }}
          >
            {projects.map((project, index) => (
              <FocalProjectCard
                key={project.id}
                project={project}
                index={index}
                progress={scrollYProgress}
                count={projects.length}
              />
            ))}
          </motion.div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "20px 4px 0" }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "var(--text-muted)", whiteSpace: "nowrap" }}>PROJECT INDEX</span>
          <div style={{ flex: 1, height: "2px", backgroundColor: "var(--border-default)", overflow: "hidden" }}>
            <motion.div style={{ width: "100%", height: "100%", backgroundColor: "var(--accent)", scaleX: scrollYProgress, transformOrigin: "left" }} />
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "var(--text-muted)", whiteSpace: "nowrap" }}>VERTICAL / HORIZONTAL</span>
        </div>
      </div>
    </div>
  );
}

function FocalProjectCard({
  project,
  index,
  progress,
  count,
}: {
  project: ProjectItem;
  index: number;
  progress: MotionValue<number>;
  count: number;
}) {
  const center = count <= 1 ? 0 : index / (count - 1);
  const focus = (value: number) => Math.max(0, 1 - Math.abs(value - center) * Math.max(1, count - 1));
  const scale = useTransform(progress, (value) => 0.94 + focus(value) * 0.06);
  const opacity = useTransform(progress, (value) => 0.72 + focus(value) * 0.28);

  return (
    <motion.div
      style={{
        width: "clamp(280px, 76vw, 760px)",
        height: "min(100%, 620px)",
        flexShrink: 0,
        scale,
        opacity,
        transformOrigin: "center center",
        willChange: "transform, opacity",
      }}
    >
      <ProjectPanel project={project} />
    </motion.div>
  );
}

// ─── Grid Card Component ────────────────────────────────────────────────────────

function ProjectCard({ project, index, isFeatured }: { project: ProjectItem; index: number; isFeatured?: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        height: "100%", 
        backgroundColor: "var(--bg-surface)",
        border: "2px solid var(--border-strong)",
        boxShadow: isHovered ? "8px 8px 0px var(--accent)" : "4px 4px 0px var(--border-strong)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        gridColumn: isFeatured ? "1 / -1" : "auto",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
        borderColor: isHovered ? "var(--accent)" : "var(--border-strong)",
        transform: isHovered ? "translate(-4px, -4px)" : "translate(0px, 0px)"
      }}
    >
      {/* Featured Accent Bar */}
      {isFeatured && (
        <motion.div
          animate={{ width: isHovered ? "100%" : "0%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "3px",
            backgroundColor: "var(--accent)",
            zIndex: 10,
          }}
        />
      )}

      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Content Area */}
        <div style={{ padding: "32px", display: "flex", flexDirection: "column", flexGrow: 1, width: "100%", boxSizing: "border-box" }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "16px" }}>
            {project.title}
          </h3>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "32px", flexGrow: 1 }}>
            {project.description}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "auto", marginBottom: "24px" }}>
            {project.tags.map((tag) => (
              <span key={tag} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--text-muted)", backgroundColor: "var(--bg-base)", border: "1px solid var(--border-default)", padding: "4px 8px" }}>
                {tag}
              </span>
            ))}
          </div>
          
          <div style={{ display: "flex", gap: "24px" }}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent)", textDecoration: "none", fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", fontWeight: 700, transition: "opacity 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.opacity = "0.7"} onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}>
                VIEW LIVE <FiExternalLink size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", textDecoration: "none", fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--text-primary)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}>
                GITHUB <FiGithub size={16} />
              </a>
            )}
          </div>
        </div>
      </div>

    </motion.div>
  );
}

// ─── Scroll Panel Component ─────────────────────────────────────────────────────

function ProjectPanel({ project }: { project: ProjectItem }) {
  return (
    <div 
      style={{ 
        backgroundColor: "var(--bg-surface)", 
        border: "2px solid var(--border-strong)",
        boxShadow: "6px 6px 0px var(--border-strong)",
        display: "flex", 
        flexDirection: "row", 
        height: "100%",
        overflow: "hidden"
      }}
    >
      {/* Text Side */}
      <div style={{ width: "100%", padding: "clamp(32px, 5vw, 64px)", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--accent)", marginBottom: "16px", textTransform: "uppercase" }}>
          {project.category}
        </div>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.1, marginBottom: "24px" }}>
          {project.title}
        </h2>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "32px", maxWidth: "800px" }}>
          {project.description}
        </p>
        
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "48px" }}>
          {project.tags.map((tag) => (
            <span key={tag} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-secondary)", backgroundColor: "var(--bg-base)", border: "1px solid var(--border-strong)", padding: "6px 12px" }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: "24px", marginTop: "auto" }}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent)", textDecoration: "none", fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", fontWeight: 700 }}>
              VIEW LIVE <FiExternalLink size={16} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", textDecoration: "none", fontFamily: "'JetBrains Mono', monospace", fontSize: "14px" }}>
              GITHUB <FiGithub size={16} />
            </a>
          )}
        </div>
      </div>

    </div>
  );
}
