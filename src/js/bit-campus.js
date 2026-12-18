// Faithful Animated 16-bit Pixel-Art Canvas of BIT Mesra Main Building
(function () {
  const canvas = document.getElementById("bitCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // 160x88 logical pixel grid matching the wide card aspect ratio
  const W = 160;
  const H = 88;
  canvas.width = W;
  canvas.height = H;

  const modes = [
    {
      name: "Morning", icon: "☀️",
      skyTop: "#9bd1eb", skyMid: "#cfe8f5", skyBot: "#f3ead8",
      wall: "#ecd59c", wallSide: "#d4b779", wallDeep: "#bfa163",
      terra: "#9e4637", terraDark: "#7a3226", dome: "#d48c68",
      win: "#3b3e47", winGlow: false, lawn: "#76894b", lawnLit: "#8b9d59",
      starAlpha: 0
    },
    {
      name: "Sunset", icon: "🌇",
      skyTop: "#e87975", skyMid: "#f6b27f", skyBot: "#fde6a2",
      wall: "#ebc48c", wallSide: "#cc9d66", wallDeep: "#b18451",
      terra: "#8e392d", terraDark: "#6a271f", dome: "#c97455",
      win: "#fbbf24", winGlow: true, lawn: "#66783e", lawnLit: "#7a8d4a",
      starAlpha: 0.25
    },
    {
      name: "Night", icon: "🌙",
      skyTop: "#15193b", skyMid: "#242c5c", skyBot: "#374178",
      wall: "#b7ab94", wallSide: "#928671", wallDeep: "#766b58",
      terra: "#6e332b", terraDark: "#52231d", dome: "#935a46",
      win: "#fcd34d", winGlow: true, lawn: "#2b4228", lawnLit: "#365231",
      starAlpha: 0.95
    }
  ];
  let modeIdx = 0;

  const stars = Array.from({ length: 28 }, (_, i) => ({
    x: (i * 23 + 11) % W,
    y: (i * 13 + 5) % 34,
    phase: i * 0.65
  }));
  const clouds = [
    { x: 16, y: 11, w: 22 },
    { x: 96, y: 16, w: 26 },
    { x: 132, y: 8, w: 18 }
  ];

  const px = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const drawCupola = (cx, baseY, m, small = false) => {
    const rw = small ? 8 : 16;
    const rh = small ? 2 : 2;
    // Overhanging chhatri canopy
    px(cx - rw / 2, baseY - 4, rw, rh, m.wallSide);
    px(cx - rw / 2 + 1, baseY - 4, rw - 2, 1, m.wall);
    // Support pillars under canopy
    px(cx - rw / 2 + 2, baseY - 2, 1, 2, m.terraDark);
    px(cx + rw / 2 - 3, baseY - 2, 1, 2, m.terraDark);
    // Dome & pointed spire
    const dw = small ? 4 : 8;
    px(cx - dw / 2, baseY - 6, dw, 2, m.dome);
    px(cx - dw / 2 + 1, baseY - 8, dw - 2, 2, m.terra);
    px(cx, baseY - 10, 1, 2, m.terraDark);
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
    tick += 0.045;
    const m = modes[modeIdx];

    // Banded pixel sky
    px(0, 0, W, 18, m.skyTop);
    px(0, 18, W, 16, m.skyMid);
    px(0, 34, W, 24, m.skyBot);

    // Stars at Sunset / Night
    if (m.starAlpha > 0) {
      stars.forEach((s) => {
        const tw = 0.4 + 0.6 * Math.sin(tick * 1.9 + s.phase);
        ctx.fillStyle = `rgba(255,255,255,${(m.starAlpha * tw).toFixed(2)})`;
        ctx.fillRect(s.x, s.y, 1, 1);
      });
    }

    // Drifting soft pixel clouds
    clouds.forEach((c, idx) => {
      c.x += 0.06 + idx * 0.015;
      if (c.x > W + 10) c.x = -c.w - 6;
      const cc = modeIdx === 2 ? "rgba(199,210,254,0.16)" : "rgba(255,255,255,0.72)";
      px(c.x, c.y, c.w, 3, cc);
      px(c.x + 4, c.y - 2, c.w - 8, 2, cc);
    });

    // Background campus trees on far right & horizon
    px(136, 36, 24, 24, modeIdx === 2 ? "#162d20" : "#2f5739");
    px(142, 30, 18, 28, modeIdx === 2 ? "#112419" : "#23472c");
    px(148, 26, 12, 30, modeIdx === 2 ? "#0d1b13" : "#1c3823");

    // 1. TALL CENTRAL SQUARE TOWER (3/4 perspective matching reference photo)
    px(42, 20, 12, 26, m.wallSide); // Shaded left face
    px(54, 20, 20, 26, m.wall);     // Lit front face
    px(42, 19, 32, 1, m.terra);     // Top terracotta cornice
    // Subtle grid paneling on tower left face
    for (let gy = 23; gy <= 35; gy += 3) {
      px(45, gy, 6, 1, m.wallDeep);
    }
    // 3 vertical terracotta-framed slit window bays on front face
    [57, 62, 67].forEach((wx) => {
      px(wx - 1, 23, 4, 15, m.terra);
      px(wx, 24, 2, 13, m.win);
    });
    // Central tower chhatri canopy + spire
    drawCupola(62, 19, m, false);

    // 2. RIGHT WING ROOFTOP SMALLER CUPOLA
    drawCupola(123, 44, m, true);

    // 3. MAIN BUILDING: LEFT WING + CENTER PORTICO + LONG RIGHT WING
    // Left Wing (x: 0..50, y: 40..66)
    px(0, 40, 52, 26, m.wall);
    px(0, 39, 52, 2, m.terra);      // Roof terracotta trim
    px(0, 42, 52, 2, m.terraDark);  // Upper shadow band
    px(0, 52, 52, 2, m.terra);      // Mid-floor band
    for (let wx = 2; wx < 48; wx += 6) {
      px(wx, 45, 3, 6, m.win);      // Upper floor window
      px(wx, 55, 3, 7, m.win);      // Ground floor window
      px(wx + 4, 43, 1, 22, m.terra); // Vertical terracotta pilaster
    }

    // Center Projecting Portico (x: 50..86, y: 37..65)
    px(50, 37, 36, 28, m.wall);
    px(50, 36, 36, 2, m.terra);     // Raised portico roof edge
    px(50, 39, 36, 1, m.terraDark);
    // 5 small square windows above facade title
    [54, 59, 64, 69, 74].forEach((sx) => {
      px(sx, 41, 2, 2, m.win);
    });
    // "BIRLA INSTITUTE" subtle pixel inscription
    px(57, 45, 18, 1, m.terraDark);
    // Portico window bays + central recessed entrance
    [52, 56, 76, 80].forEach((pxx) => {
      px(pxx, 47, 2, 6, m.win);
      px(pxx, 55, 2, 7, m.win);
    });
    px(60, 48, 14, 15, m.terra);    // Portico arch frame
    px(62, 50, 10, 13, "#1f242d");  // Deep recessed entry

    // Long Right Wing tapering in perspective (x: 86..142, y: 44..62)
    px(86, 44, 54, 20, m.wallSide);
    px(86, 43, 54, 2, m.terra);
    px(86, 52, 54, 1, m.terraDark);
    for (let rx = 89; rx < 137; rx += 5) {
      px(rx, 46, 2, 5, m.win);
      px(rx, 54, 2, 6, m.win);
      px(rx + 3, 45, 1, 17, m.terra);
    }

    // White Globe Lamp Post in front of Entrance
    px(67, 57, 1, 8, "#334155");
    px(66, 55, 3, 2, "#ffffff");

    // 4. FOREGROUND LAWN, CURVED DRIVEWAY, IRON FENCE, TOPIARIES & FLOWERBED
    // Sloped green campus lawn
    for (let x = 0; x < W; x++) {
      const lawnTop = x < 80 ? 74 - Math.floor(x * 0.14) : 63 - Math.floor((x - 80) * 0.06);
      px(x, lawnTop, 1, H - lawnTop, x % 3 === 0 ? m.lawnLit : m.lawn);
    }

    // Curved driveway / road strip peeking behind fence
    for (let x = 0; x < 72; x++) {
      const roadY = 72 - Math.floor(x * 0.13);
      px(x, roadY - 4, 1, 4, modeIdx === 2 ? "#334155" : "#9ca3af");
    }

    // Curved Black Iron Fence + Neatly Trimmed Rounded Green Topiaries
    for (let x = 0; x < 126; x++) {
      const fy = Math.round(78 - x * 0.19);
      px(x, fy, 1, 1, "#1e293b");
      px(x, fy + 4, 1, 1, "#1e293b");
      if (x % 3 === 0) px(x, fy, 1, 6, "#1e293b");
    }

    // Iconic rounded green topiary bushes along the fence
    const bushes = [
      { x: 4, y: 74, w: 6, h: 10 },
      { x: 18, y: 71, w: 7, h: 11 },
      { x: 31, y: 68, w: 6, h: 10 },
      { x: 44, y: 66, w: 6, h: 9 },
      { x: 56, y: 64, w: 5, h: 8 },
      { x: 67, y: 62, w: 5, h: 7 },
      { x: 78, y: 60, w: 4, h: 6 },
      { x: 92, y: 58, w: 4, h: 5 },
      { x: 105, y: 56, w: 4, h: 5 }
    ];
    bushes.forEach((b, bi) => {
      const sway = bi % 2 === 0 ? 0 : Math.round(Math.sin(tick * 0.8 + bi) * 0.4);
      const darkG = modeIdx === 2 ? "#14532d" : "#2e5e1e";
      const midG = modeIdx === 2 ? "#166534" : "#4d7c2b";
      const litG = modeIdx === 2 ? "#15803d" : "#74a83b";
      px(b.x + sway, b.y - b.h, b.w, b.h, darkG);
      px(b.x + 1 + sway, b.y - b.h - 1, b.w - 2, b.h, midG);
      px(b.x + 1 + sway, b.y - b.h, Math.max(2, b.w - 3), Math.max(2, Math.floor(b.h / 2)), litG);
    });

    // Curved Bright Red Flowerbed in Foreground Lawn
    for (let i = 0; i < 16; i++) {
      const fx = 62 + i * 2;
      const fy = Math.round(86 - Math.sin(i * 0.14) * 14);
      const flCol = (i + Math.floor(tick)) % 4 === 0 ? "#f87171" : "#dc2626";
      px(fx, fy, 2, 2, flCol);
      px(fx + 1, fy + 1, 2, 1, "#991b1b");
    }

    requestAnimationFrame(draw);
  }
  draw();
})();
