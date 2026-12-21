import { motion, useMotionValue, useSpring, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { FiGithub, FiLinkedin, FiInstagram, FiFacebook, FiArrowRight } from "react-icons/fi";
import { HiOutlineChevronDown } from "react-icons/hi";
import TypewriterHeadline from "../ui/TypewriterHeadline";
import AnimatedHeroBackground from "../ui/AnimatedHeroBackground";
import { scrollToTarget } from "../../lib/lenis";
import { EASE_EXPO } from "../ui/ScrollPrimitives";

/**
 * HeroSection.tsx
 * Full-viewport hero with staggered page-load animation sequence
 * and additional Motion.dev decorative animations.
 */

const ROLES = [
  "Quantum Enthusiast",
  "Full-Stack Developer",
  "Android Developer",
  "Tech Savvy"
];

const SOCIAL_LINKS = [
  { icon: FiGithub, href: "https://github.com/Abdullahprogramme", label: "GitHub" },
  { icon: FiLinkedin, href: "https://www.linkedin.com/in/abdullahtariq78/", label: "LinkedIn" },
  { icon: FiInstagram, href: "https://www.instagram.com/abdullahtariq62/?next=%2F&hl=en", label: "Instagram" },
  { icon: FiFacebook, href: "https://www.facebook.com/abdullah.tariq.7262", label: "Facebook" },
];

const enterVariant = (delay: number) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: EASE_EXPO },
});

/**
 * AnimatedLine — a horizontal accent line that draws itself in.
 */
function AnimatedLine({
  delay,
  width,
  top,
  left,
}: {
  delay: number;
  width: string;
  top: string;
  left: string;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 1.2, delay, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        position: "absolute",
        top,
        left,
        width,
        height: "1px",
        backgroundColor: "var(--accent)",
        opacity: 0.12,
        transformOrigin: "left center",
        zIndex: 5,
        pointerEvents: "none",
      }}
    />
  );
}

/**
 * FloatingBracket — a decorative corner bracket that fades in and floats.
 */
function FloatingBracket({
  delay,
  top,
  right,
  bottom,
  left,
  rotate = 0,
}: {
  delay: number;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  rotate?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: rotate - 10 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      style={{
        position: "absolute",
        top,
        right,
        bottom,
        left,
        width: "48px",
        height: "48px",
        borderTop: "2px solid rgba(232, 255, 0, 0.1)",
        borderRight: "2px solid rgba(232, 255, 0, 0.1)",
        zIndex: 5,
        pointerEvents: "none",
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <motion.div
        animate={{ opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: "100%",
          height: "100%",
          borderTop: "2px solid var(--accent)",
          borderRight: "2px solid var(--accent)",
        }}
      />
    </motion.div>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Zero-rerender spring mouse parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 70, damping: 20, mass: 0.6 });
  const mouseY = useSpring(rawMouseY, { stiffness: 70, damping: 20, mass: 0.6 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      rawMouseX.set(((e.clientX / window.innerWidth) - 0.5) * -14);
      rawMouseY.set(((e.clientY / window.innerHeight) - 0.5) * -10);
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [rawMouseX, rawMouseY]);

  // Lenis-synced scroll choreography as you exit the hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  // Signature opposing horizontal display-type drift
  const firstNameX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const lastNameX = useTransform(scrollYProgress, [0, 1], [0, -56]);

  const bracketTopY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const bracketBottomY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  const handleScrollToWork = () => {
    scrollToTarget("#work", { offset: -56, duration: 1.35 });
  };

  const handleScrollDown = () => {
    scrollToTarget("#about", { offset: -56, duration: 1.2 });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden"
      style={{
        backgroundColor: "var(--bg-base)",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        paddingBottom: "72px",
      }}
    >
      {/* Animated geometric background with scroll depth parallax */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y: bgY,
          scale: bgScale,
          opacity: bgOpacity,
          willChange: "transform, opacity",
          zIndex: 0,
        }}
      >
        <AnimatedHeroBackground />
      </motion.div>

      {/* ── Decorative animated accent lines ── */}
      <AnimatedLine delay={1.2} width="clamp(80px, 15vw, 200px)" top="18%" left="0" />
      <AnimatedLine delay={1.5} width="clamp(40px, 8vw, 100px)" top="75%" left="0" />

      {/* Right-side accent line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          position: "absolute",
          top: "30%",
          right: 0,
          width: "clamp(60px, 10vw, 150px)",
          height: "1px",
          backgroundColor: "var(--accent)",
          opacity: 0.08,
          transformOrigin: "right center",
          zIndex: 5,
          pointerEvents: "none",
        }}
      />

      {/* ── Floating decorative brackets with scroll parallax ── */}
      <motion.div style={{ position: "absolute", inset: 0, y: bracketTopY, pointerEvents: "none", zIndex: 5, willChange: "transform" }}>
        <FloatingBracket delay={1.4} top="12%" right="8%" rotate={0} />
      </motion.div>
      <motion.div style={{ position: "absolute", inset: 0, y: bracketBottomY, pointerEvents: "none", zIndex: 5, willChange: "transform" }}>
        <FloatingBracket delay={1.7} bottom="15%" left="5%" rotate={180} />
      </motion.div>

      {/* ── Animated vertical line (left edge) ── */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          position: "absolute",
          left: "clamp(16px, 4vw, 40px)",
          top: "20%",
          height: "60%",
          width: "1px",
          backgroundColor: "rgba(232, 255, 0, 0.06)",
          transformOrigin: "top",
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        {/* Pulsing dot on the vertical line */}
        <motion.div
          animate={{ y: ["0%", "100%", "0%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: 0,
            left: "-3px",
            width: "7px",
            height: "7px",
            backgroundColor: "var(--accent)",
            opacity: 0.3,
          }}
        />
      </motion.div>

      {/* Content container — zero-rerender mouse parallax + scroll exit choreography */}
      <motion.div
        className="relative w-full"
        style={{
          zIndex: 10,
          maxWidth: "1200px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "clamp(20px, 5vw, 48px)",
          paddingRight: "clamp(20px, 5vw, 48px)",
          paddingTop: "100px",
          paddingBottom: "120px",
          x: mouseX,
          y: contentY,
          scale: contentScale,
          opacity: contentOpacity,
          willChange: "transform, opacity",
        }}
      >
        <motion.div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "640px",
            y: mouseY,
          }}
        >

          {/* Section label — with line drawing animation */}
          <motion.div {...enterVariant(0.1)}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "var(--text-muted)",
              }}
            >
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                style={{
                  height: "1px",
                  display: "inline-block",
                  backgroundColor: "var(--accent)",
                  overflow: "hidden",
                }}
              />
              <span style={{ color: "var(--accent)" }}>00</span> / HELLO
            </span>
          </motion.div>

          {/* Name — Line 1 with masked character stagger + opposing scroll drift */}
          <motion.div style={{ x: firstNameX, overflow: "hidden", willChange: "transform" }}>
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(36px, 10vw, 96px)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
                margin: 0,
                display: "flex",
              }}
            >
              {"ABDULLAH".split("").map((char, i) => (
                <motion.span
                  key={`a-${i}`}
                  initial={{ opacity: 0, y: "108%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.16 + i * 0.04,
                    ease: EASE_EXPO,
                  }}
                  style={{ display: "inline-block", willChange: "transform, opacity" }}
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          {/* Name — Line 2 with masked character stagger + opposing scroll drift */}
          <motion.div
            style={{ marginTop: "-8px", position: "relative", x: lastNameX, willChange: "transform" }}
          >
            <div style={{ overflow: "hidden" }}>
              <h1
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(36px, 10vw, 96px)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.02em",
                  color: "var(--accent)",
                  margin: 0,
                  display: "flex",
                  position: "relative",
                }}
              >
                {"TARIQ".split("").map((char, i) => (
                  <motion.span
                    key={`t-${i}`}
                    initial={{ opacity: 0, y: "108%" }}
                    animate={{ opacity: 1, y: "0%" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.28 + i * 0.05,
                      ease: EASE_EXPO,
                    }}
                    style={{ display: "inline-block", willChange: "transform, opacity" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
            </div>
            {/* Glow underline on TARIQ */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.0, delay: 0.65, ease: EASE_EXPO }}
              style={{
                position: "absolute",
                bottom: "-4px",
                left: 0,
                width: "100%",
                height: "3px",
                background: "linear-gradient(90deg, var(--accent) 0%, transparent 100%)",
                transformOrigin: "left",
                opacity: 0.45,
              }}
            />
          </motion.div>

          {/* Typewriter Role — styled as a premium compact Code Block */}
          <motion.div
            {...enterVariant(0.4)}
            style={{
              marginTop: "8px",
              backgroundColor: "var(--bg-surface)",
              border: "1px solid rgba(232, 255, 0, 0.15)",
              borderRadius: "6px",
              padding: "10px 14px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(12px, 1.8vw, 14px)",
              lineHeight: 1.4,
              color: "var(--text-secondary)",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.4)",
              position: "relative",
              overflow: "hidden",
              maxWidth: "400px",
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {/* Minimal glowing status indicator */}
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--accent)", opacity: 0.7 }} />
            
            {/* One-liner Code Representation */}
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "var(--accent)", opacity: 0.8 }}>const</span> <span style={{ color: "var(--text-primary)" }}>role</span> = <span style={{ color: "var(--success)" }}>"</span>
              <span style={{ display: "inline-flex", fontWeight: 600 }}>
                <TypewriterHeadline
                  strings={ROLES}
                  typingSpeed={60}
                  deleteSpeed={30}
                  pauseAt={2000}
                  style={{ color: "var(--accent)" }}
                />
              </span>
              <span style={{ color: "var(--success)" }}>"</span>;
            </div>
          </motion.div>

          {/* Bio */}
          <motion.p
            {...enterVariant(0.6)}
            style={{
              color: "var(--text-secondary)",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(13px, 2vw, 16px)",
              lineHeight: 1.7,
              maxWidth: "440px",
              margin: 0,
            }}
          >
            Building performant, accessible web experiences with modern
            tools and a focus on clean architecture.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...enterVariant(0.75)}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "8px",
            }}
          >
            {/* VIEW WORK — with animated border sweep on hover */}
            <motion.button
              onClick={handleScrollToWork}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ y: 1, scale: 0.98 }}
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--bg-base)",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                padding: "14px 28px",
                border: "none",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Animated shimmer effect */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "50%",
                  height: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                  pointerEvents: "none",
                }}
              />
              VIEW WORK
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <FiArrowRight size={15} />
              </motion.span>
            </motion.button>

            <motion.a
              href="https://drive.google.com/file/d/1IW1cE1LsxzGDrsRXFORUnoOcwqZPRugp/view?usp=sharing"
              whileHover={{ y: -3, borderColor: "var(--accent)" }}
              whileTap={{ y: 1, scale: 0.98 }}
              style={{
                backgroundColor: "transparent",
                color: "var(--text-primary)",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                padding: "14px 28px",
                border: "1px solid var(--border-strong)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                textDecoration: "none",
                transition: "border-color 0.2s",
              }}
            >
              DOWNLOAD CV
            </motion.a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            {...enterVariant(0.85)}
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "4px",
            }}
          >
            {SOCIAL_LINKS.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: 0.9 + i * 0.08,
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                style={{
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-muted)",
                  border: "1px solid var(--border-default)",
                  textDecoration: "none",
                  transition: "color 0.2s, border-color 0.2s",
                }}
                whileHover={{
                  borderColor: "var(--accent)",
                  color: "var(--text-primary)",
                  y: -2,
                  rotate: [0, -5, 5, 0],
                }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon size={17} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── Scroll Indicator — fades out smoothly as you begin scrolling ── */}
      <motion.div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          x: "-50%",
          opacity: indicatorOpacity,
          zIndex: 20,
          willChange: "opacity",
        }}
      >
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7, ease: EASE_EXPO }}
          onClick={handleScrollDown}
          whileHover={{ color: "var(--accent)" }}
          style={{
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            background: "none",
            border: "none",
            padding: "12px 20px",
            color: "var(--text-muted)",
          }}
          aria-label="Scroll to next section"
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "0.3em",
              color: "inherit",
              pointerEvents: "none",
            }}
          >
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ pointerEvents: "none" }}
          >
            <HiOutlineChevronDown size={18} style={{ color: "inherit" }} />
          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  );
}
