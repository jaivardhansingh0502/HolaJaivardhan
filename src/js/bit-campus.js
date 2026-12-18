// Full-Screen Interactive Halftone Dot-Matrix Reconstruction of the real BIT Mesra Photo
(function () {
  const canvas = document.getElementById("bitDotHero");
  const hero = document.getElementById("hero");
  if (!canvas || !hero) return;
  const ctx = canvas.getContext("2d", { alpha: true });

  const img = new Image();
  img.src = "assets/bit-mesra.jpg";

  const modes = [
    { label: "Fine Dots", gap: 6 },
    { label: "Medium Dots", gap: 8 },
    { label: "Bold Dots", gap: 11 }
  ];
  let modeIdx = 0; // Start crisp & photographic with Fine 6px dots
  let dots = [];
  let mouse = { x: -9999, y: -9999 };
  let animating = true;
  let settledFrames = 0;

  // Offscreen static snapshot when all dots are at rest for silky 60fps performance
  const staticCanvas = document.createElement("canvas");
  const staticCtx = staticCanvas.getContext("2d");
  let staticReady = false;

  function buildDotGrid(scatter = false) {
    if (!img.complete || !img.naturalWidth) return;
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

    // Offscreen sampling canvas matching hero viewport with cover framing
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const octx = off.getContext("2d");

    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (w - dw) * 0.48;
    const dy = (h - dh) * 0.35;
    octx.drawImage(img, dx, dy, dw, dh);

    const data = octx.getImageData(0, 0, w, h).data;
    const gap = modes[modeIdx].gap;
    dots = [];

    for (let y = Math.floor(gap / 2); y < h; y += gap) {
      for (let x = Math.floor(gap / 2); x < w; x += gap) {
        // Erase bottom-right mute button from source photo by cloning nearby lawn
        let sx = x;
        let sy = y;
        const nx = (x - dx) / dw;
        const ny = (y - dy) / dh;
        if (nx > 0.87 && ny > 0.74) {
          sx = Math.max(0, Math.floor(x - dw * 0.14));
        }

        const idx = (sy * w + sx) * 4;
        let r = data[idx];
        let g = data[idx + 1];
        let b = data[idx + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        // Deepen contrast & richness on building/foliage so the campus stands out boldly
        if (lum <= 0.85) {
          r = Math.max(0, Math.round((r - 128) * 1.18 + 110));
          g = Math.max(0, Math.round((g - 128) * 1.18 + 110));
          b = Math.max(0, Math.round((b - 128) * 1.18 + 110));
        }

        // Airy dots in bright sky, bold vivid dots across BIT Mesra building & lawn
        const radius = lum > 0.85
          ? gap * 0.25
          : gap * (0.49 - lum * 0.14);

        const alpha = lum > 0.88 ? 0.55 : 0.98;
        const startX = scatter ? x + (Math.random() - 0.5) * 90 : x;
        const startY = scatter ? y + (Math.random() - 0.5) * 90 : y;

        dots.push({
          bx: x, by: y,
          x: startX, y: startY,
          vx: 0, vy: 0,
          r: radius,
          col: `rgba(${r},${g},${b},${alpha})`
        });
      }
    }

    // Pre-render static settled snapshot
    staticCtx.clearRect(0, 0, w, h);
    for (const d of dots) {
      staticCtx.fillStyle = d.col;
      staticCtx.beginPath();
      staticCtx.arc(d.bx, d.by, d.r, 0, Math.PI * 2);
      staticCtx.fill();
    }
    staticReady = true;
    settledFrames = 0;
    animating = true;
  }

  window.cycleDotDensity = function () {
    modeIdx = (modeIdx + 1) % modes.length;
    const btn = document.getElementById("dotModeBtn");
    if (btn) btn.textContent = `⠿ ${modes[modeIdx].label}`;
    if (window.playPop) window.playPop(640);
    buildDotGrid(true);
  };

  window.reassembleBitDots = function () {
    if (window.playPop) window.playPop(720);
    buildDotGrid(true);
  };

  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    animating = true;
    settledFrames = 0;
  });
  hero.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener("resize", () => buildDotGrid(false));

  img.onload = () => buildDotGrid(true);
  if (img.complete && img.naturalWidth) buildDotGrid(true);

  function frame() {
    const hr = hero.getBoundingClientRect();
    if (hr.bottom > -40 && dots.length) {
      if (animating) {
        const w = hr.width;
        const h = hr.height;
        ctx.clearRect(0, 0, w, h);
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
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
