import { useEffect } from "react";
import Lenis from "lenis";

/**
 * SmoothScroll.tsx
 * Global Lenis smooth scroll engine for Astro + React islands.
 * Exposes the singleton instance on `window.__lenis` and broadcasts scroll state
 * (progress, velocity, direction) to zero-rerender subscribers (`ScrollProgressBar`,
 * `VelocitySkew`, etc.).
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: true,
      anchors: {
        offset: -56,
      },
    });

    window.__lenis = lenis;
    window.__lenisState = {
      scroll: lenis.scroll,
      limit: lenis.limit || 1,
      progress: lenis.progress || 0,
      velocity: lenis.velocity || 0,
      direction: lenis.direction || 0,
    };

    const emit = () => {
      const state = {
        scroll: lenis.scroll,
        limit: lenis.limit || 1,
        progress: lenis.progress || 0,
        velocity: lenis.velocity || 0,
        direction: lenis.direction || 0,
      };
      window.__lenisState = state;
      window.__lenisListeners?.forEach((listener) => listener(state));
    };

    lenis.on("scroll", emit);

    // Subtle CSS custom property for scroll velocity (handy for any CSS-driven micro-effects)
    let velRaf: number | null = null;
    const syncBodyClass = () => {
      const v = Math.abs(lenis.velocity);
      document.documentElement.classList.toggle("is-scrolling-fast", v > 2.2);
      velRaf = null;
    };
    const onVel = () => {
      if (velRaf === null) velRaf = requestAnimationFrame(syncBodyClass);
    };
    lenis.on("scroll", onVel);

    // Keep Lenis synced when dynamic content changes height (tabs, project grid/scroll toggle, GitHub calendar)
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    resizeObserver.observe(document.body);

    return () => {
      resizeObserver.disconnect();
      if (velRaf !== null) cancelAnimationFrame(velRaf);
      lenis.off("scroll", emit);
      lenis.off("scroll", onVel);
      lenis.destroy();
      delete window.__lenis;
      document.documentElement.classList.remove("is-scrolling-fast");
    };
  }, []);

  return null;
}
