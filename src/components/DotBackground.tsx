import { useEffect, useRef } from "react";

interface DotPoint {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function DotBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: DotPoint[] = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = 0;

    const initDots = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let x = 20; x < window.innerWidth; x += 34) {
        for (let y = 20; y < window.innerHeight; y += 34) {
          dots.push({ bx: x, by: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    initDots();
    const onResize = () => initDots();
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);

    const loopDots = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0.1) {
          const f = (1 - dist / 140) * 6.5;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.bx - d.x) * 0.08;
        d.vy += (d.by - d.y) * 0.08;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        const prox = Math.max(0, 1 - dist / 155);
        ctx.fillStyle =
          prox > 0.15
            ? `rgba(79,70,229,${(0.2 + prox * 0.65).toFixed(2)})`
            : "rgba(18,18,23,0.11)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.5 + prox * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(loopDots);
    };
    rafId = requestAnimationFrame(loopDots);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas id="dotCanvas" ref={canvasRef} />;
}
