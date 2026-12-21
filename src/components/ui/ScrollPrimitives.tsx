import { useRef, useEffect, type ReactNode, type CSSProperties } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { subscribeLenisScroll } from "../../lib/lenis";

/**
 * Shared Lenis-inspired motion curves & scroll-linked primitives.
 * All animations strictly target compositor-only properties (transform, opacity, clip-path).
 */
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
export const VIEWPORT_ONCE = { once: true, amount: "some" as const };

/**
 * SectionHeading — signature editorial masked heading reveal
 * with drawing accent rule and optional continuous scroll parallax drift.
 */
export function SectionHeading({
  number,
  label,
  title,
  subtitle,
  marginBottom = "48px",
  maxWidth,
  titleStyle,
  children,
}: {
  number: string;
  label: string;
  title: ReactNode;
  subtitle?: string;
  marginBottom?: string;
  maxWidth?: string;
  titleStyle?: CSSProperties;
  children?: ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  // Subtle depth drift while scrolling past heading
  const driftY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const smoothY = useSpring(driftY, { stiffness: 120, damping: 24, mass: 0.35 });

  return (
    <motion.div
      ref={wrapperRef}
      style={{
        marginBottom,
        maxWidth,
        y: smoothY,
        willChange: "transform",
      }}
    >
      {/* Eyebrow row with drawing accent hairline */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, ease: EASE_EXPO }}
          style={{
            display: "inline-block",
            width: "28px",
            height: "1px",
            backgroundColor: "var(--accent)",
            transformOrigin: "left center",
          }}
        />
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_EXPO }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            color: "var(--accent)",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
          }}
        >
          {number}
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.4, delay: 0.14 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            color: "var(--text-muted)",
            letterSpacing: "0.2em",
          }}
        >
          /
        </motion.span>
        <motion.span
          initial={{ opacity: 0, x: -6 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE_EXPO }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
          }}
        >
          {label}
        </motion.span>
      </div>

      {/* Masked rising title */}
      <div style={{ overflow: "hidden" }}>
        <motion.h2
          initial={{ y: "105%", opacity: 0.001 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, delay: 0.1, ease: EASE_EXPO }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(28px, 4vw, 36px)",
            color: "var(--text-primary)",
            lineHeight: 1.1,
            margin: 0,
            willChange: "transform, opacity",
            ...titleStyle,
          }}
        >
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, delay: 0.22, ease: EASE_EXPO }}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "16px",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            margin: "20px 0 0",
            maxWidth: "560px",
          }}
        >
          {subtitle}
        </motion.p>
      )}

      {children}
    </motion.div>
  );
}

/**
 * ScrollReveal — smooth expo-out reveal with optional clip-path wipe.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 32,
  x = 0,
  duration = 0.78,
  clip = false,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  clip?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      initial={
        clip
          ? { opacity: 0, y, x, clipPath: "inset(0% 0% 18% 0%)" }
          : { opacity: 0, y, x }
      }
      whileInView={
        clip
          ? { opacity: 1, y: 0, x: 0, clipPath: "inset(0% 0% 0% 0%)" }
          : { opacity: 1, y: 0, x: 0 }
      }
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_EXPO }}
      style={{ willChange: "transform, opacity", ...style }}
    >
      {children}
    </motion.div>
  );
}

/**
 * ScrollParallax — continuous Lenis-synced depth parallax layer.
 */
export function ScrollParallax({
  children,
  offset = 36,
  className,
  style,
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 100, damping: 24, mass: 0.3 });

  return (
    <div ref={ref} className={className} style={style}>
      <motion.div style={{ y, willChange: "transform", height: "100%" }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * ScrollRule — subtle full-width horizontal rule that expands with scroll progress.
 */
export function ScrollRule({
  color = "rgba(232, 255, 0, 0.22)",
  style,
}: {
  color?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 45%"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        width: "100%",
        height: "1px",
        backgroundColor: "rgba(255, 255, 255, 0.06)",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: color,
          scaleX,
          transformOrigin: "left center",
          willChange: "transform",
        }}
      />
    </div>
  );
}

/**
 * VelocitySkew — subtle signature Lenis.dev velocity-reactive skew.
 * Uses direct DOM transforms via subscription — zero React re-renders!
 */
export function VelocitySkew({
  children,
  intensity = 0.065,
  maxSkew = 2.6,
  className,
  style,
}: {
  children: ReactNode;
  intensity?: number;
  maxSkew?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let current = 0;
    let target = 0;
    let rafId: number | null = null;

    const tick = () => {
      current += (target - current) * 0.14;
      // Decay target gently back to rest even between scroll ticks
      target *= 0.86;

      if (Math.abs(current) < 0.015 && Math.abs(target) < 0.015) {
        el.style.transform = "skewY(0deg)";
        current = 0;
        target = 0;
        rafId = null;
        return;
      }

      el.style.transform = `skewY(${current.toFixed(3)}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    const unsub = subscribeLenisScroll(({ velocity }) => {
      target = Math.max(-maxSkew, Math.min(maxSkew, velocity * intensity));
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    });

    return () => {
      unsub();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [intensity, maxSkew]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ willChange: "transform", transformOrigin: "center center", ...style }}
    >
      {children}
    </div>
  );
}

/**
 * ScrollProgressBar — razor-thin top reading/scroll progress bar
 * directly updated by Lenis scroll progress (zero re-renders).
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const unsub = subscribeLenisScroll(({ progress }) => {
      const p = Math.max(0, Math.min(1, progress));
      el.style.transform = `scaleX(${p.toFixed(4)})`;
    });

    return unsub;
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: "2px",
        backgroundColor: "rgba(255, 255, 255, 0.04)",
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <div
        ref={barRef}
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(90deg, rgba(232,255,0,0.45) 0%, var(--accent) 65%, var(--text-primary) 100%)",
          boxShadow: "0 0 10px rgba(232, 255, 0, 0.45)",
          transform: "scaleX(0)",
          transformOrigin: "left center",
          willChange: "transform",
        }}
      />
    </div>
  );
}
