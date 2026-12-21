import { useRef } from "react";
import { motion, type Variants } from "motion/react";
import { HiAcademicCap } from "react-icons/hi";
import { VscMultipleWindows } from "react-icons/vsc";
import { MdCollections } from "react-icons/md";
import { GiBrain } from "react-icons/gi";
import { SectionHeading, ScrollRule, VelocitySkew, EASE_EXPO, VIEWPORT_ONCE } from "../ui/ScrollPrimitives";

const features = [
  {
    name: 'Easy to understand code',
    description: 'Code is written in a way that is easy to understand and maintain. This makes it easier for other developers to work on the project.',
    icon: GiBrain,
  },
  {
    name: 'Vast variety of codes',
    description: 'From Data structures to basics of programming, you will find a vast variety of code snippets here.',
    icon: MdCollections,
  },
  {
    name: 'Multiple languages',
    description: 'Code is written in mutliple languages like C, C++, Python and JavaScript. Some codes are written in more than one language.',
    icon: VscMultipleWindows,
  },
  {
    name: 'Most help to beginners like College students',
    description: 'Most of the code snippets are written keeping in mind the beginners like college students who are new to programming. This will help them to understand the basics of programming.',
    icon: HiAcademicCap,
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 44, rotateX: 12 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: Math.min(0.08 + i * 0.08, 0.3),
      duration: 0.8,
      ease: EASE_EXPO,
    }
  }),
  hover: {
    scale: 1.02,
    y: -4,
    x: -4,
    boxShadow: "8px 8px 0px rgba(232, 255, 0, 1)",
    borderColor: "var(--accent)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 20
    }
  }
};

export default function GithubInfoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="github-info"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg-base)",
        padding: "clamp(64px, 8vw, 96px) clamp(16px, 5vw, 40px)",
        perspective: "1000px" // For 3D transforms
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollRule style={{ marginBottom: "48px" }} />
        
        {/* Header Content - Left Aligned */}
        <SectionHeading
          number="11"
          label="ABOUT GITHUB"
          title="A COLLECTION OF CODE SNIPPETS"
          marginBottom="64px"
          maxWidth="800px"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.72, delay: 0.16, ease: EASE_EXPO }}
            style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "32px", marginTop: "24px" }}
          >
            Here you will find a collection of code snippets that I have written overtime my own journey of learning programming. Much of these code snippets were written when I was learning programming and I have tried to keep them as simple as possible so that beginners can understand them easily. Hope you find them helpful. Happy coding!
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_EXPO }}
            href="https://github.com/Abdullahprogramme"
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "14px",
              color: "var(--bg-surface)",
              backgroundColor: "var(--accent)",
              padding: "16px 32px",
              textDecoration: "none",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid var(--accent)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--accent)";
              e.currentTarget.style.color = "var(--bg-surface)";
            }}
          >
            VISIT GITHUB
          </motion.a>
        </SectionHeading>

        {/* Epic Feature Grid */}
        <VelocitySkew intensity={0.035} maxSkew={1.2}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.name}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              whileHover="hover"
              style={{ 
                backgroundColor: "var(--bg-surface)", 
                border: "2px solid var(--border-strong)",
                boxShadow: "4px 4px 0px var(--border-strong)",
                padding: "40px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                cursor: "pointer",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease"
              }}
              className="group"
            >
              <div 
                style={{ 
                  width: "56px", 
                  height: "56px", 
                  backgroundColor: "var(--bg-base)", 
                  border: "1px solid var(--border-strong)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "border-color 0.3s ease"
                }}
                className="group-hover:border-[var(--accent)]"
              >
                <feature.icon size={28} color="var(--accent)" />
              </div>
              
              <div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", color: "var(--text-primary)", marginBottom: "12px", fontWeight: 700 }}>
                  {feature.name}
                </h3>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        </VelocitySkew>
      </div>
    </section>
  );
}
