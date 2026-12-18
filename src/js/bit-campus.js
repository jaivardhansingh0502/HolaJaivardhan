// Animated 16-bit Pixel-Art Canvas of BIT Mesra's Arched Main Building Facade
(function () {
  const canvas = document.getElementById("bitCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // Logical low-res pixel grid (upscaled via CSS image-rendering: pixelated)
  const W = 128;
  const H = 64;
  canvas.width = W;
  canvas.height = H;

  const modes = [
    { name: "Morning", icon: "☀️", skyTop: "#7dd3fc", skyBot: "#fef3c7", wall: "#efe7d8", wallShade: "#d6cab5", arch: "#473f36", windowGlow: false, starAlpha: 0 },
    { name: "Sunset", icon: "🌇", skyTop: "#fb7185", skyBot: "#fde68a", wall: "#eddac6", wallShade: "#cfb49b", arch: "#3e332b", windowGlow: true, starAlpha: 0.25 },
    { name: "Night", icon: "🌙", skyTop: "#1e1b4b", skyBot: "#312e81", wall: "#cfc8bc", wallShade: "#a89f91", arch: "#1f1d28", windowGlow: true, starAlpha: 0.95 }
  ];
  let modeIdx = 0;

  const stars = Array.from({ length: 24 }, (_, i) => ({
    x: (i * 19 + 7) % W,
    y: (i * 11 + 3) % 28,
    phase: i * 0.7
  }));
  const clouds = [
    { x: 14, y: 8, w: 16 },
    { x: 64, y: 12, w: 20 },
    { x: 102, y: 6, w: 14 }
  ];

  const px = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  window.cycleBitCampusSky = function (e) {
    if (e) e.stopPropagation();
    modeIdx = (modeIdx + 1) % modes.length;
    const label = document.getElementById("bitSkyLabel");
    if (label) label.textContent = `${modes[modeIdx].icon} ${modes[modeIdx].name}`;
    if (window.playPop) window.playPop(660);
  };

  let tick = 0;
  function draw() {
    tick += 0.05;
    const m = modes[modeIdx];

    // Sky gradient bands (pixel-style)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 48);
    skyGrad.addColorStop(0, m.skyTop);
    skyGrad.addColorStop(1, m.skyBot);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // Stars (at Sunset/Night)
    if (m.starAlpha > 0) {
      stars.forEach((s) => {
        const twinkle = 0.45 + 0.55 * Math.sin(tick * 1.8 + s.phase);
        ctx.fillStyle = `rgba(255,255,255,${(m.starAlpha * twinkle).toFixed(2)})`;
        ctx.fillRect(s.x, s.y, 1, 1);
      });
    }

    // Sun / Moon orb
    px(104, 8, 8, 8, modeIdx === 2 ? "#f8fafc" : "#fde047");
    px(105, 7, 6, 10, modeIdx === 2 ? "#e2e8f0" : "#fef08a");

    // Drifting pixel clouds
    clouds.forEach((c, idx) => {
      c.x += 0.08 + idx * 0.02;
      if (c.x > W + 8) c.x = -c.w - 4;
      const col = modeIdx === 2 ? "rgba(199,210,254,0.22)" : "rgba(255,255,255,0.86)";
      px(c.x, c.y, c.w, 4, col);
      px(c.x + 3, c.y - 2, c.w - 6, 2, col);
    });

    // Campus Lawn & Path
    px(0, 50, W, 14, modeIdx === 2 ? "#14532d" : "#22c55e");
    px(0, 53, W, 11, modeIdx === 2 ? "#064e3b" : "#16a34a");
    px(56, 50, 16, 14, "#d6d3d1"); // Central walkway

    // BIT Mesra Left & Right Two-Story Arched Wings
    px(12, 30, 104, 20, m.wall);
    px(12, 28, 104, 2, m.wallShade); // Parapet roof trim
    px(12, 39, 104, 2, m.wallShade); // Mid cornice

    // Repeating corridor arches on Left Wing (x: 15..45) & Right Wing (x: 82..112)
    const archCols = [16, 23, 30, 37, 85, 92, 99, 106];
    const winCol = m.windowGlow ? "#fbbf24" : m.arch;
    archCols.forEach((ax) => {
      // Upper floor arched windows
      px(ax, 32, 4, 6, winCol);
      px(ax + 1, 31, 2, 1, winCol);
      // Ground floor arched corridor
      px(ax, 42, 4, 8, m.arch);
      px(ax + 1, 41, 2, 1, m.arch);
    });

    // Central Iconic Tower & Entrance Portico (x: 47..81)
    px(48, 22, 32, 28, m.wall);
    px(47, 20, 34, 2, m.wallShade);
    px(54, 15, 20, 7, m.wall); // Upper central block
    px(53, 14, 22, 2, m.wallShade);

    // Central Tower Clock / Emblem + Portico Arches
    px(61, 16, 6, 4, m.windowGlow ? "#fef08a" : "#334155");
    px(52, 25, 24, 3, "#4f46e5"); // "BIT MESRA" banner band
    // 3 Grand Portico Entrance Arches
    [52, 61, 70].forEach((pxx) => {
      px(pxx, 32, 5, 6, winCol);
      px(pxx + 1, 31, 3, 1, winCol);
      px(pxx, 41, 5, 9, m.arch);
      px(pxx + 1, 40, 3, 1, m.arch);
    });

    // Flagpole & Fluttering Campus Flag atop Central Tower
    px(63, 4, 1, 10, "#64748b");
    const wave = Math.round(Math.sin(tick * 2.5));
    px(64, 5, 4, 3, "#f43f5e");
    px(68, 5 + wave, 3, 2, "#fb923c");

    // Swaying Pixel Trees flanking the building
    const sway = Math.round(Math.sin(tick * 0.9));
    [5, 118].forEach((tx) => {
      px(tx + 2, 43, 2, 7, "#78350f");
      px(tx + sway, 35, 6, 8, modeIdx === 2 ? "#065f46" : "#15803d");
      px(tx + 1 + sway, 33, 4, 3, modeIdx === 2 ? "#047857" : "#22c55e");
    });

    requestAnimationFrame(draw);
  }
  draw();
})();
