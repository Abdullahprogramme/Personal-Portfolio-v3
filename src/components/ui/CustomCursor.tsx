import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  hue: number;
  vx: number;
  vy: number;
}

const MAX_TRAIL_AGE = 36; // frames (~600ms at 60fps)
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="interactive"]';

/**
 * CustomCursor.tsx
 * Lightweight, zero-rerender custom cursor tracker inspired by Lenis/editorial portfolios:
 *  - Thin hollow circular ring following mouse with damped inertia (matching the reference ring)
 *  - Crisp micro center dot tightly tracking pointer
 *  - Interactive morph (expands + subtle accent glow on links/buttons, compresses on press)
 *  - Integrated background color trail canvas softly blended onto var(--bg-base)
 *  - Auto-sleeps its RAF loop when idle and disables on touch devices / reduced motion
 */
export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const canvas = canvasRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!canvas || !ring || !dot) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pointer & ring physics state (no React state -> zero re-renders)
    let targetX = width / 2;
    let targetY = height / 2;
    let ringX = targetX;
    let ringY = targetY;
    let lastEmitX = targetX;
    let lastEmitY = targetY;
    let currentScale = 1;
    let targetScale = 1;
    let ringOpacity = 0;
    let targetOpacity = 0;
    let isHovered = false;
    let isPressed = false;
    let isTextInput = false;
    let huePhase = 58; // Starts near var(--accent) electric lime-yellow (HSL ~64)

    const trail: TrailPoint[] = [];
    let rafId: number | null = null;
    let isVisible = false;

    const applyRingStyle = () => {
      if (isPressed) {
        ring.style.borderColor = "rgba(232, 255, 0, 0.9)";
        ring.style.backgroundColor = "rgba(232, 255, 0, 0.08)";
        dot.style.backgroundColor = "var(--accent)";
      } else if (isHovered) {
        ring.style.borderColor = "rgba(232, 255, 0, 0.72)";
        ring.style.backgroundColor = "rgba(232, 255, 0, 0.06)";
        dot.style.backgroundColor = "var(--accent)";
      } else {
        // Subtle warm muted rose-ivory tint echoing the reference ring & dark theme
        ring.style.borderColor = "rgba(214, 152, 156, 0.58)";
        ring.style.backgroundColor = "transparent";
        dot.style.backgroundColor = "rgba(232, 255, 0, 0.85)";
      }
    };
    applyRingStyle();

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    const render = () => {
      // Smooth damped interpolation for ring
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      ringX += dx * 0.14;
      ringY += dy * 0.14;

      // Subtle velocity stretch & angle for organic Lenis feel
      const speed = Math.hypot(dx, dy);
      const stretch = Math.min(speed * 0.008, 0.22);
      const angle = speed > 0.4 ? Math.atan2(dy, dx) : 0;

      currentScale += (targetScale - currentScale) * 0.16;
      ringOpacity += (targetOpacity - ringOpacity) * 0.14;

      const scaleX = currentScale * (1 + stretch);
      const scaleY = currentScale * (1 - stretch * 0.55);

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      ring.style.opacity = ringOpacity.toFixed(3);

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.65 : isHovered ? 0.45 : 1})`;
      dot.style.opacity = (ringOpacity * (isTextInput ? 0.35 : 0.95)).toFixed(3);

      // Draw integrated soft background color trail
      ctx.clearRect(0, 0, width, height);

      if (trail.length > 0) {
        // Age points & prune expired
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].age += 1;
          trail[i].x += trail[i].vx * 0.18;
          trail[i].y += trail[i].vy * 0.18;
          trail[i].vx *= 0.9;
          trail[i].vy *= 0.9;
          if (trail[i].age >= MAX_TRAIL_AGE) {
            trail.splice(i, 1);
          }
        }

        if (trail.length > 1) {
          ctx.save();
          ctx.globalCompositeOperation = "screen";
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          // Soft ambient color wash behind the ribbon
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const life = 1 - p1.age / MAX_TRAIL_AGE;
            if (life <= 0) continue;

            // Blend smoothly between warm rose/coral and electric lime-yellow
            const color = `hsla(${p1.hue.toFixed(1)}, 82%, 66%, ${(life * life * 0.12).toFixed(4)})`;
            const glowColor = `hsla(${p1.hue.toFixed(1)}, 90%, 62%, ${(life * life * 0.045).toFixed(4)})`;

            // Outer soft integrated halo
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = glowColor;
            ctx.lineWidth = Math.max(2, life * 48);
            ctx.stroke();

            // Inner crisp color ribbon
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = color;
            ctx.lineWidth = Math.max(0.8, life * 10);
            ctx.stroke();
          }

          ctx.restore();
        }
      }

      // Stop loop automatically when settled & trail fully faded
      const settled =
        Math.abs(dx) < 0.08 &&
        Math.abs(dy) < 0.08 &&
        Math.abs(targetScale - currentScale) < 0.005 &&
        Math.abs(targetOpacity - ringOpacity) < 0.005 &&
        trail.length === 0;

      if (settled) {
        rafId = null;
      } else {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = targetX;
        ringY = targetY;
        lastEmitX = targetX;
        lastEmitY = targetY;
        targetOpacity = 1;
      }

      const moveDx = targetX - lastEmitX;
      const moveDy = targetY - lastEmitY;
      const dist = Math.hypot(moveDx, moveDy);

      if (dist > 3) {
        // Gentle harmonic color shift: electric lime (var(--accent) ≈ 64°) <-> warm rose/amber (350°..68°)
        huePhase = (huePhase + Math.min(dist * 0.12, 4.5)) % 360;
        // Map smoothly into an aesthetic curated band: 64° (lime-gold) -> 22° (amber) -> 346° (muted rose) -> back
        const wave = (Math.sin((huePhase * Math.PI) / 180) + 1) * 0.5;
        const curatedHue = wave < 0.55 ? 64 - (wave / 0.55) * 44 : 358 - ((wave - 0.55) / 0.45) * 18;

        trail.push({
          x: targetX,
          y: targetY,
          age: 0,
          hue: curatedHue,
          vx: Math.max(-10, Math.min(10, moveDx * 0.25)),
          vy: Math.max(-10, Math.min(10, moveDy * 0.25)),
        });

        // Keep trail bounded for guaranteed 60fps
        if (trail.length > 48) {
          trail.shift();
        }

        lastEmitX = targetX;
        lastEmitY = targetY;
      }

      startLoop();
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(INTERACTIVE_SELECTOR);
      const isInput = target.matches("input, textarea, select");
      const nextHovered = Boolean(interactive);
      if (nextHovered !== isHovered || isInput !== isTextInput) {
        isHovered = nextHovered;
        isTextInput = isInput;
        targetScale = isPressed ? 0.78 : isHovered ? 1.55 : 1;
        applyRingStyle();
        startLoop();
      }
    };

    const handleMouseDown = () => {
      isPressed = true;
      targetScale = isHovered ? 1.25 : 0.78;
      applyRingStyle();
      startLoop();
    };

    const handleMouseUp = () => {
      isPressed = false;
      targetScale = isHovered ? 1.55 : 1;
      applyRingStyle();
      startLoop();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      targetOpacity = 0;
      startLoop();
    };

    const handleMouseEnter = () => {
      isVisible = true;
      targetOpacity = 1;
      startLoop();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <>
      {/* Integrated background color trail — sits just above var(--bg-base) bg, softly behind content */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 45,
          mixBlendMode: "screen",
        }}
      />

      {/* Hollow circular ring cursor follower (matches reference screenshot style) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "1.5px solid rgba(214, 152, 156, 0.58)",
          backgroundColor: "transparent",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
          willChange: "transform, opacity",
          transition: "border-color 0.22s ease, background-color 0.22s ease",
        }}
      />

      {/* Tiny precision center dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "4px",
          height: "4px",
          borderRadius: "50%",
          backgroundColor: "rgba(232, 255, 0, 0.85)",
          pointerEvents: "none",
          zIndex: 10000,
          opacity: 0,
          willChange: "transform, opacity",
          transition: "background-color 0.22s ease",
        }}
      />
    </>
  );
}
