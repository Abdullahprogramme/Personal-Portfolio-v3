import { useEffect, useRef } from "react";

/**
 * AnimatedLightningBackground.tsx
 * Optimized canvas background where invisible nodes drift and connect
 * with subtle jagged var(--accent) lightning arcs.
 *
 * Performance upgrades:
 * - IntersectionObserver pauses RAF completely when offscreen (5 instances mounted on page!)
 * - Pauses when tab is hidden
 * - Zero expensive ctx.shadowBlur (uses crisp layered alpha stroke instead)
 * - Uses ResizeObserver + capped DPR for sharp rendering with minimal fill cost
 */

export default function AnimatedLightningBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let isVisible = false;
    let running = false;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    class Node {
      x: number;
      y: number;
      vx: number;
      vy: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.1;
        this.vy = (Math.random() - 0.5) * 1.1;
      }

      update(dt: number) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;

        if (this.x < 0) {
          this.x = 0;
          this.vx = Math.abs(this.vx);
        } else if (this.x > width) {
          this.x = width;
          this.vx = -Math.abs(this.vx);
        }
        if (this.y < 0) {
          this.y = 0;
          this.vy = Math.abs(this.vy);
        } else if (this.y > height) {
          this.y = height;
          this.vy = -Math.abs(this.vy);
        }
      }
    }

    const maxNodes = width < 768 ? 9 : 18;
    const numNodes = Math.max(4, Math.min(Math.floor((width * height) / 36000), maxNodes));
    const nodes: Node[] = [];
    for (let i = 0; i < numNodes; i++) {
      nodes.push(new Node());
    }

    const drawLightning = (x1: number, y1: number, x2: number, y2: number, opacity: number) => {
      const segments = 5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);

      for (let i = 1; i <= segments; i++) {
        const t = i / segments;
        let tx = x1 + (x2 - x1) * t;
        let ty = y1 + (y2 - y1) * t;
        if (i < segments) {
          tx += (Math.random() - 0.5) * 14;
          ty += (Math.random() - 0.5) * 14;
        }
        ctx.lineTo(tx, ty);
      }

      // Soft wide halo pass (MUCH faster than shadowBlur)
      ctx.strokeStyle = `rgba(232, 255, 0, ${(opacity * 0.14).toFixed(3)})`;
      ctx.lineWidth = 5;
      ctx.stroke();

      // Crisp inner bolt pass
      ctx.strokeStyle = `rgba(232, 255, 0, ${(opacity * 0.48).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    let lastTime = performance.now();
    const connectionDistSq = 290 * 290;

    const animate = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update(dt);
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < connectionDistSq && Math.random() > 0.62) {
            const opacity = 1 - Math.sqrt(distSq) / 290;
            drawLightning(a.x, a.y, b.x, b.y, opacity);
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (running || !isVisible || document.hidden) return;
      running = true;
      lastTime = performance.now();
      animationFrameId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(animationFrameId);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.72,
      }}
    />
  );
}
