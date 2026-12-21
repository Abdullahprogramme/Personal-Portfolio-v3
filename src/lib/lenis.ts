import type Lenis from "lenis";

export interface ScrollState {
  scroll: number;
  limit: number;
  progress: number;
  velocity: number;
  direction: number;
}

type ScrollListener = (state: ScrollState) => void;

declare global {
  interface Window {
    __lenis?: Lenis;
    __lenisListeners?: Set<ScrollListener>;
    __lenisState?: ScrollState;
  }
}

const DEFAULT_STATE: ScrollState = {
  scroll: 0,
  limit: 1,
  progress: 0,
  velocity: 0,
  direction: 0,
};

export function getLenis(): Lenis | undefined {
  if (typeof window === "undefined") return undefined;
  return window.__lenis;
}

export function getScrollState(): ScrollState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  return window.__lenisState ?? DEFAULT_STATE;
}

export function subscribeLenisScroll(listener: ScrollListener): () => void {
  if (typeof window === "undefined") return () => {};
  if (!window.__lenisListeners) {
    window.__lenisListeners = new Set();
  }
  window.__lenisListeners.add(listener);
  // Immediately emit current state once
  listener(getScrollState());
  return () => {
    window.__lenisListeners?.delete(listener);
  };
}

export function scrollToTarget(
  target: string | number | HTMLElement,
  options?: { offset?: number; duration?: number }
) {
  const lenis = getLenis();
  const offset = options?.offset ?? -56;

  if (lenis) {
    lenis.scrollTo(target, {
      offset,
      duration: options?.duration ?? 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  // Native fallback when Lenis is disabled (e.g., reduced motion)
  if (typeof target === "number") {
    window.scrollTo({ top: Math.max(0, target + offset), behavior: "smooth" });
  } else if (typeof target === "string") {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
