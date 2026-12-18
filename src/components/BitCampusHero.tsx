import { useEffect, useRef, useState } from "react";
import { playPop } from "../utils/sound";

interface CampusDot {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  col: string;
}

const DOT_MODES = [
  { label: "Solid Dots", gap: 5 },
  { label: "Medium Dots", gap: 7 },
  { label: "Bold Dots", gap: 10 }
] as const;

interface BitCampusHeroProps {
  onOpenSpotlight: () => void;
}

export function BitCampusHero({ onOpenSpotlight }: BitCampusHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rebuildRef = useRef<(scatter?: boolean) => void>(() => {});
  const modeIdxRef = useRef(0);
  const [modeIdx, setModeIdx] = useState(0);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const img = new Image();
    img.src = "assets/bit-mesra.jpg";

    let dots: CampusDot[] = [];
    const mouse = { x: -9999, y: -9999 };
    let animating = true;
    let settledFrames = 0;
    const staticCanvas = document.createElement("canvas");
    const staticCtx = staticCanvas.getContext("2d");
    const basePhotoCanvas = document.createElement("canvas");
    const basePhotoCtx = basePhotoCanvas.getContext("2d");
    let staticReady = false;
    let rafId = 0;

    const buildDotGrid = (scatter = false) => {
      if (!img.complete || !img.naturalWidth || !staticCtx || !basePhotoCtx) return;
      const rect = hero.getBoundingClientRect();
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(480, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      staticCanvas.width = w * dpr;
      staticCanvas.height = h * dpr;
      staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      basePhotoCanvas.width = w;
      basePhotoCanvas.height = h;

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;

      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (w - dw) * 0.48;
      const dy = (h - dh) * 0.35;
      octx.drawImage(img, dx, dy, dw, dh);

      const imgData = octx.getImageData(0, 0, w, h);
      const data = imgData.data;

      // Paint out the bottom-right mute widget on the underlying photo & darken tone for realism
      const graded = basePhotoCtx.createImageData(w, h);
      const gd = graded.data;
      for (let py = 0; py < h; py++) {
        for (let px = 0; px < w; px++) {
          let sx = px;
          const nx = (px - dx) / dw;
          const ny = (py - dy) / dh;
          if (nx > 0.87 && ny > 0.74) {
            sx = Math.max(0, Math.floor(px - dw * 0.14));
          }
          const srcI = (py * w + sx) * 4;
          const dstI = (py * w + px) * 4;
          const sr = data[srcI];
          const sg = data[srcI + 1];
          const sb = data[srcI + 2];
          const lum = (0.299 * sr + 0.587 * sg + 0.114 * sb) / 255;
          const mult = lum > 0.84 ? 0.86 : 0.76;
          gd[dstI] = Math.max(0, Math.min(255, Math.round(((sr - 128) * 1.24 + 128) * mult)));
          gd[dstI + 1] = Math.max(0, Math.min(255, Math.round(((sg - 128) * 1.24 + 128) * mult)));
          gd[dstI + 2] = Math.max(0, Math.min(255, Math.round(((sb - 128) * 1.24 + 128) * mult)));
          gd[dstI + 3] = 255;
        }
      }
      basePhotoCtx.putImageData(graded, 0, 0);

      const gap = DOT_MODES[modeIdxRef.current].gap;
      dots = [];

      for (let y = Math.floor(gap / 2); y < h; y += gap) {
        for (let x = Math.floor(gap / 2); x < w; x += gap) {
          const idx = (y * w + x) * 4;
          const r = gd[idx];
          const g = gd[idx + 1];
          const b = gd[idx + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          const radius = lum > 0.82 ? gap * 0.42 : gap * (0.58 - lum * 0.08);
          const alpha = lum > 0.84 ? 0.72 : 0.98;
          dots.push({
            bx: x,
            by: y,
            x: scatter ? x + (Math.random() - 0.5) * 90 : x,
            y: scatter ? y + (Math.random() - 0.5) * 90 : y,
            vx: 0,
            vy: 0,
            r: radius,
            col: `rgba(${r},${g},${b},${alpha})`
          });
        }
      }

      staticCtx.clearRect(0, 0, w, h);
      staticCtx.globalAlpha = 0.78;
      staticCtx.drawImage(basePhotoCanvas, 0, 0, w, h);
      staticCtx.globalAlpha = 1;
      for (const d of dots) {
        staticCtx.fillStyle = d.col;
        staticCtx.beginPath();
        staticCtx.arc(d.bx, d.by, d.r, 0, Math.PI * 2);
        staticCtx.fill();
      }
      staticReady = true;
      settledFrames = 0;
      animating = true;
    };

    rebuildRef.current = buildDotGrid;

    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      animating = true;
      settledFrames = 0;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onResize = () => buildDotGrid(false);

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    img.onload = () => buildDotGrid(true);
    if (img.complete && img.naturalWidth) buildDotGrid(true);

    const frame = () => {
      const hr = hero.getBoundingClientRect();
      if (hr.bottom > -40 && dots.length && animating) {
        const w = hr.width;
        const h = hr.height;
        ctx.clearRect(0, 0, w, h);
        ctx.globalAlpha = 0.78;
        ctx.drawImage(basePhotoCanvas, 0, 0, w, h);
        ctx.globalAlpha = 1;
        let moving = false;
        const radius = 115;

        for (const d of dots) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.1) {
            const f = (1 - dist / radius) * 7.2;
            d.vx += (dx / dist) * f;
            d.vy += (dy / dist) * f;
          }
          d.vx += (d.bx - d.x) * 0.12;
          d.vy += (d.by - d.y) * 0.12;
          d.vx *= 0.8;
          d.vy *= 0.8;
          d.x += d.vx;
          d.y += d.vy;
          if (Math.abs(d.x - d.bx) > 0.15 || Math.abs(d.y - d.by) > 0.15 || dist < radius) {
            moving = true;
          }
          ctx.fillStyle = d.col;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
        if (!moving) {
          settledFrames++;
          if (settledFrames > 4 && staticReady) {
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(staticCanvas, 0, 0, w, h);
            animating = false;
          }
        } else {
          settledFrames = 0;
        }
      }
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const cycleDensity = () => {
    const next = (modeIdx + 1) % DOT_MODES.length;
    modeIdxRef.current = next;
    setModeIdx(next);
    playPop(640);
    rebuildRef.current(true);
  };

  const reassemble = () => {
    playPop(720);
    rebuildRef.current(true);
  };

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <canvas id="bitDotHero" ref={canvasRef} />
      <div className="hero-scrim" />

      <div className="hero-content">
        <div className="eyebrow">🎓 4th Sem B.Tech CSE • BIT Mesra • Open to Internships</div>
        <h1>
          Hola, I'm <span className="serif">Jaivardhan</span> Singh.
        </h1>
        <p>
          4th semester Computer Science &amp; Engineering student at BIT Mesra—building tactile web interfaces, core
          algorithms, and AI-powered tools. Currently open to Software Engineering internships.
        </p>
        <div className="hero-ctas">
          <button type="button" className="btn-primary" onClick={onOpenSpotlight}>
            <span>✦ Ask My AI Twin</span>
            <span className="kbd">⌘K</span>
          </button>
          <a className="btn-glass" href="#vault">
            Explore My Work ↓
          </a>
        </div>
      </div>

      <div className="campus-corner-hud">
        <span>🏛️ BIT Mesra • Main Building</span>
        <button type="button" className="pb-btn" id="dotModeBtn" onClick={cycleDensity}>
          ⠿ {DOT_MODES[modeIdx].label}
        </button>
        <button type="button" className="pb-btn active" onClick={reassemble}>
          ✦ Re-Assemble
        </button>
      </div>
    </section>
  );
}
