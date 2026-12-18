const D = window.PORTFOLIO_DATA;

    // Tactile Pop Sound (Web Audio)
    let soundOn = true, audioCtx = null;
    window.playPop = function (f = 520) {
      if (!soundOn) return;
      try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(f * 1.55, audioCtx.currentTime + 0.05);
        g.gain.setValueAtTime(0.055, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + 0.065);
      } catch {}
    };
    window.toggleSound = () => {
      soundOn = !soundOn;
      document.getElementById("soundToggle").textContent = soundOn ? "🔊 Pop FX: ON" : "🔇 Pop FX: OFF";
      if (soundOn) playPop(680);
    };
    window.toggleFontStyle = () => {
      const root = document.documentElement;
      const isTimes = root.dataset.font === "times";
      root.dataset.font = isTimes ? "noto" : "times";
      document.getElementById("fontToggle").textContent = isTimes ? "Aa Noto Condensed" : "Aa Times New Roman";
      playPop(620);
    };

    // Holographic Glare Tracking + Real 3D Tilt on Vault Cards
    document.querySelectorAll(".pop-surface").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
        if (card.classList.contains("tilt-3d")) {
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-10px) scale(1.03)`;
        }
      });
      card.addEventListener("mouseleave", () => {
        if (card.classList.contains("tilt-3d")) card.style.transform = "";
      });
    });

    // Live RPS Ticker + Cycling AI Twin Mini Reply + Cursor-Dodging Pills in Section 02
    setInterval(() => {
      const rps = document.getElementById("liveRps");
      if (rps) rps.textContent = (12200 + Math.floor(Math.random() * 680)).toLocaleString();
    }, 900);

    const miniReplies = ["Upcoming BIT Mesra coding hub 🚀", "Gambit C++ chess engine on GH Pages ♟️", "MathBridge: 2,812 tests passing 🧮"];
    let mrIdx = 0;
    setInterval(() => {
      const el = document.getElementById("miniTwinReply");
      if (el) { mrIdx = (mrIdx + 1) % miniReplies.length; el.textContent = miniReplies[mrIdx]; }
    }, 2400);

    document.querySelectorAll(".dodge-pill").forEach((pill) => {
      pill.addEventListener("mouseenter", () => {
        const rx = (Math.random() * 28 - 14).toFixed(0);
        const ry = (-12 - Math.random() * 14).toFixed(0);
        const rot = (Math.random() * 16 - 8).toFixed(0);
        pill.style.transform = `translate(${rx}px, ${ry}px) rotate(${rot}deg) scale(1.14)`;
        pill.style.background = "var(--indigo)";
        pill.style.color = "#fff";
        playPop(640);
      });
      pill.addEventListener("mouseleave", () => {
        pill.style.transform = "";
        pill.style.background = "";
        pill.style.color = "";
      });
    });

    // Spring Pop-In Observer (Re-pops smoothly!)
    const popObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) en.target.classList.add("popped");
      });
    }, { threshold: 0.14 });
    document.querySelectorAll(".pop-in").forEach((el) => popObs.observe(el));

    // Interactive Dot Matrix Background
    const canvas = document.getElementById("dotCanvas");
    const ctx = canvas.getContext("2d");
    let dots = [], mouse = { x: -9999, y: -9999 };
    function initDots() {
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      dots = [];
      for (let x = 20; x < window.innerWidth; x += 34) {
        for (let y = 20; y < window.innerHeight; y += 34) {
          dots.push({ bx: x, by: y, x, y, vx: 0, vy: 0 });
        }
      }
    }
    initDots();
    window.addEventListener("resize", initDots);
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

    function loopDots() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const d of dots) {
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0.1) {
          const f = (1 - dist / 140) * 6.5;
          d.vx += (dx / dist) * f; d.vy += (dy / dist) * f;
        }
        d.vx += (d.bx - d.x) * 0.08; d.vy += (d.by - d.y) * 0.08;
        d.vx *= 0.82; d.vy *= 0.82;
        d.x += d.vx; d.y += d.vy;
        const prox = Math.max(0, 1 - dist / 155);
        ctx.fillStyle = prox > 0.15 ? `rgba(79,70,229,${(0.2 + prox * 0.65).toFixed(2)})` : "rgba(18,18,23,0.11)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.5 + prox * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(loopDots);
    }
    loopDots();

    // Scroll Choreography: Progress Bar + Spacious 3D Pipeline + Finale Zoom
    const layers = ["L0", "L1", "L2", "L3"].map((id) => document.getElementById(id));
    const layerInfo = [
      { tag: "LAYER 01 • VOICE & HUD", title: "Next.js + Arc Reactor HUD", desc: "Captures continuous speech via Web Speech API and animates real-time HUD states." },
      { tag: "LAYER 02 • API ROUTE", title: "Server AI Proxy (/api/ai)", desc: "Keeps Gemini & OpenAI tokens strictly server-side with fast multi-provider switching." },
      { tag: "LAYER 03 • CORE ENGINE", title: "Python 3 OS & SymPy Core", desc: "Handles native OS commands, voice automation, and symbolic mathematical verification." },
      { tag: "LAYER 04 • TELEMETRY", title: "Live RAM, CPU & Battery", desc: "Streams real-time host diagnostics, ping, and system uptime directly to the UI." }
    ];
    let manualCollapse = false;

    window.inspectLayer = function (idx) {
      playPop(540 + idx * 60);
      layers.forEach((L, i) => L.classList.toggle("lit-layer", i === idx));
      const info = layerInfo[idx];
      document.getElementById("inspTag").textContent = info.tag;
      document.getElementById("inspTitle").textContent = info.title;
      document.getElementById("inspDesc").textContent = info.desc;
      const box = document.getElementById("layerInspector");
      box.style.transform = "scale(1.03)";
      setTimeout(() => (box.style.transform = ""), 180);
    };

    window.toggleExplodeManual = function () {
      manualCollapse = !manualCollapse;
      playPop(620);
      onScroll();
    };

    window.traceLiveRequest = function () {
      const pkt = document.getElementById("beamPacket");
      pkt.animate([
        { top: "4%", opacity: 1, transform: "translate(-50%,-50%) scale(1)" },
        { top: "96%", opacity: 1, transform: "translate(-50%,-50%) scale(1.25)" },
        { top: "100%", opacity: 0, transform: "translate(-50%,-50%) scale(0.6)" }
      ], { duration: 1100, easing: "cubic-bezier(0.22,1,0.36,1)" });
      [0, 1, 2, 3].forEach((idx) => {
        setTimeout(() => inspectLayer(idx), idx * 240);
      });
    };

    function onScroll() {
      const y = window.scrollY;
      const maxS = document.documentElement.scrollHeight - window.innerHeight;
      document.getElementById("scrollProgress").style.width = (maxS > 0 ? Math.min(100, (y / maxS) * 100) : 0).toFixed(2) + "%";

      // Spacious 3D Exploding Layers (Desktop > 880px)
      const run = document.getElementById("explode");
      if (run && window.innerWidth > 880) {
        const rr = run.getBoundingClientRect();
        const span = Math.max(1, run.offsetHeight - window.innerHeight);
        const p = manualCollapse ? 0.08 : Math.max(0.15, Math.min(1, (-rr.top + 180) / span));
        const yOffsets = [-188, -62, 62, 188];
        const xOffsets = [-26, -9, 9, 26];
        layers.forEach((L, i) => {
          const ty = yOffsets[i] * p;
          const tx = xOffsets[i] * p;
          const rx = (1 - p) * 20;
          const sc = 0.94 + 0.06 * p;
          L.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        });
      }

      // Finale Card Zoom-Pop on Scroll
      const fin = document.getElementById("finaleCard");
      if (fin) {
        const fr = fin.getBoundingClientRect();
        const fp = Math.max(0, Math.min(1, (window.innerHeight - fr.top) / (window.innerHeight * 0.65)));
        fin.style.transform = `scale(${(0.84 + fp * 0.16).toFixed(3)}) translateY(${((1 - fp) * 40).toFixed(1)}px)`;
      }

      // Chapter indicator
      const ch = [["hero","01 Hero"],["vault","02 Projects"],["explode","03 3D Stack"],["apps","04 Sandboxes"],["proof","05 Coding Proof"],["photos","06 Photos"],["games","07 Games"],["contact","08 Connect"]];
      let label = "01 Hero";
      for (const [id, t] of ch) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) label = t;
      }
      document.getElementById("hdrChapter").textContent = label;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Live Mini-Apps (Supercharged Interactive Sandboxes)
    let currentApp = 0;
    let pbStreamTimer = null;
    window.currentAppName = () => D.projects[currentApp].title;
    window.selectApp = function (idx, card) {
      currentApp = idx;
      if (pbStreamTimer) { clearInterval(pbStreamTimer); pbStreamTimer = null; }
      playPop(560);
      document.querySelectorAll(".story-card").forEach((c, i) => c.classList.toggle("active", i === idx));
      document.querySelectorAll("#vpTabs .vp-tab").forEach((t, i) => t.classList.toggle("active", i === idx));
      if (card) card.classList.add("active");
      document.getElementById("vpTitle").textContent = `LIVE • ${D.projects[idx].title.toUpperCase()}`;
      const vp = document.getElementById("appViewport");
      vp.classList.remove("pop-switch");
      void vp.offsetWidth;
      vp.classList.add("pop-switch");
      renderApp(idx);
    };

    function renderApp(idx) {
      const body = document.getElementById("vpBody");
      if (idx === 0) {
        // 1. GAMBIT ENGINE: Interactive C++ Chess Search Simulator + GH Pages Link
        const lines = [
          { depth: 2, move: "1. e4 e5 2. Nf3", eval: "+0.32", nodes: "1,420", pv: "Nc6 3. Bb5 a6" },
          { depth: 4, move: "2. Nf3 Nc6 3. Bb5", eval: "+0.44", nodes: "18,940", pv: "a6 4. Ba4 Nf6" },
          { depth: 6, move: "4. O-O Nxe4 5. d4", eval: "+0.68", nodes: "242,100", pv: "b5 6. Bb3 d5" }
        ];
        let depth = 4;
        const drawGambit = () => {
          const cur = lines.find((l) => l.depth === depth) || lines[1];
          body.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div style="display:flex;gap:6px;">
                ${[2, 4, 6].map((d) => `<button class="pb-btn ${depth===d?'active':''}" data-d="${d}">Depth ${d}</button>`).join("")}
              </div>
              <a href="https://jaivardhansingh0502.github.io/gambit-engine/" target="_blank" rel="noopener" class="pb-btn mint" style="text-decoration:none;">Play Live on GH Pages ↗</a>
            </div>
            <div style="padding:14px;border-radius:16px;background:#faf9f6;border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <div style="font-size:11px;font-weight:700;color:var(--indigo);">ALPHA-BETA PRINCIPAL VARIATION</div>
                <strong style="font-family:'JetBrains Mono',monospace;font-size:14px;">${cur.move} ${cur.pv}</strong>
              </div>
              <span class="pop-stat" style="margin:0;background:#eef2ff;color:var(--indigo);">Eval ${cur.eval}</span>
            </div>
            <div class="log-list">
              <div class="log-row"><div class="log-top"><span>Search Depth</span><strong>${cur.depth} ply</strong></div></div>
              <div class="log-row"><div class="log-top"><span>Nodes Evaluated</span><strong>${cur.nodes} nodes</strong></div></div>
              <div class="log-row"><div class="log-top"><span>Engine Core</span><strong>C++ MoveGen + Alpha-Beta</strong></div></div>
            </div>`;
          body.querySelectorAll("[data-d]").forEach((b) => {
            b.onclick = () => { depth = Number(b.dataset.d); playPop(640); drawGambit(); };
          });
        };
        drawGambit();

      } else if (idx === 1) {
        // 2. MATHBRIDGE AI: Interactive Step-by-Step Symbolic Math Tutor
        const problems = [
          {
            expr: "diff x^3 * sin(x)",
            tag: "Product Rule • Verified",
            steps: [
              "Apply Product Rule: d/dx[u·v] = u'·v + u·v'",
              "u = x³ → u' = 3x²  |  v = sin(x) → v' = cos(x)",
              "Result: 3x²·sin(x) + x³·cos(x)"
            ],
            verify: "✓ Finite-difference check passed (error < 1e-9)"
          },
          {
            expr: "integrate x*cos(x)",
            tag: "Integration by Parts (LIATE)",
            steps: [
              "Choose u = x (Algebraic), dv = cos(x) dx (Trig)",
              "du = dx  |  v = sin(x)",
              "∫ x·cos(x) dx = x·sin(x) + cos(x) + C"
            ],
            verify: "✓ FTC derivative check passed"
          },
          {
            expr: "det [[4, 7], [2, 6]]",
            tag: "Linear Algebra • 2×2 Matrix",
            steps: [
              "Formula: det(A) = a·d − b·c",
              "= (4 × 6) − (7 × 2) = 24 − 14",
              "Result: 10 (Matrix is invertible)"
            ],
            verify: "✓ SymPy + NumPy cross-check passed"
          }
        ];
        let pIdx = 0;
        const drawMB = () => {
          const p = problems[pIdx];
          body.innerHTML = `
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${problems.map((pr, i) => `<button class="pb-btn ${pIdx===i?'active':''}" data-p="${i}">${pr.expr}</button>`).join("")}
            </div>
            <div style="padding:12px 14px;border-radius:14px;background:#faf9f6;border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-family:'JetBrains Mono',monospace;font-size:13px;color:var(--indigo);">${p.expr}</strong>
              <span style="font-size:11px;font-weight:700;color:var(--coral);">${p.tag}</span>
            </div>
            <div class="log-list">
              ${p.steps.map((s, si) => `<div class="log-row"><div class="log-top"><span>Step ${si + 1}: ${s}</span></div></div>`).join("")}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:12px;">
              <span style="color:var(--mint);font-weight:700;">${p.verify} • Co-dev w/ Priyansh Tiwari</span>
              <a href="https://github.com/jaivardhansingh0502/MathBridge" target="_blank" rel="noopener" class="pb-btn" style="text-decoration:none;color:var(--ink);">2,812 Tests on GitHub ↗</a>
            </div>`;
          body.querySelectorAll("[data-p]").forEach((b) => {
            b.onclick = () => { pIdx = Number(b.dataset.p); playPop(660); drawMB(); };
          });
        };
        drawMB();

      } else {
        // 3. J.A.R.V.I.S. MARK VII: Interactive Hybrid Command HUD
        const cmds = [
          { cmd: "telemetry", state: "SPEAKING", out: "Host RAM: 9.4 / 16 GB • CPU: 12 Threads • Battery: 88% (AC) • Ping: 14ms" },
          { cmd: "who is Jaivardhan", state: "PROCESSING", out: "Wikipedia & Local Intel: 4th Sem B.Tech CSE student at BIT Mesra, builder of Gambit, MathBridge & Jarvis." },
          { cmd: "play sunsetz", state: "ACOUSTIC MATRIX", out: "Now queueing 'Sunsetz' in Acoustic Matrix • Audio visualizer synced." },
          { cmd: "open calculator", state: "PYTHON CORE", out: "Dispatched to Python 3 OS Core → Launching native system calculator." }
        ];
        let cIdx = 0;
        const drawJarvis = () => {
          const cur = cmds[cIdx];
          body.innerHTML = `
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${cmds.map((c, i) => `<button class="pb-btn ${cIdx===i?'active':''}" data-c="${i}">&gt; ${c.cmd}</button>`).join("")}
            </div>
            <div style="padding:14px;border-radius:16px;background:#141418;color:#f4f4f5;font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.6;">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <span style="color:#34d399;font-weight:700;">● ARC REACTOR: ${cur.state}</span>
                <span style="color:#94a3b8;">Gemini + Python Core</span>
              </div>
              <div><span style="color:#818cf8;">$ jarvis</span> "${cur.cmd}"</div>
              <div style="color:#e4e4e7;margin-top:6px;">→ ${cur.out}</div>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <a href="https://github.com/jaivardhansingh0502/jarvis-virtual-assistant" target="_blank" rel="noopener" class="pb-btn" style="text-decoration:none;color:var(--ink);">View Jarvis Repo ↗</a>
            </div>`;
          body.querySelectorAll("[data-c]").forEach((b) => {
            b.onclick = () => { cIdx = Number(b.dataset.c); playPop(700); drawJarvis(); };
          });
        };
        drawJarvis();
      }
    }
    renderApp(0);

    // Confetti High-Five
    let claps = 24;
    window.doClap = function () {
      claps++;
      document.getElementById("clapCount").textContent = claps;
      playPop(820);
      const btn = document.getElementById("clapBtn");
      const r = btn.getBoundingClientRect();
      for (let i = 0; i < 22; i++) {
        const s = document.createElement("div");
        s.style.cssText = `position:fixed;left:${r.left + r.width/2}px;top:${r.top}px;width:9px;height:9px;border-radius:3px;z-index:9999;pointer-events:none;background:${['#4f46e5','#f43f5e','#10b981','#f59e0b'][i%4]};`;
        document.body.appendChild(s);
        const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 110;
        s.animate([
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          { transform: `translate(${Math.cos(a)*d}px,${Math.sin(a)*d - 35}px) rotate(${Math.random()*360}deg) scale(0)`, opacity: 0 }
        ], { duration: 750, easing: "cubic-bezier(0.22,1,0.36,1)" }).onfinish = () => s.remove();
      }
    };

    // Gaussian Dock
    const dock = document.getElementById("dock"), dockItems = [...dock.querySelectorAll(".dock-item")];
    dock.addEventListener("mousemove", (e) => {
      dockItems.forEach((item) => {
        const r = item.getBoundingClientRect();
        const dist = Math.abs(e.clientX - (r.left + r.width/2));
        const sc = 1 + 0.48 * Math.exp(-(dist * dist) / 3600);
        item.style.transform = `scale(${sc.toFixed(3)}) translateY(${-((sc - 1) * 15).toFixed(1)}px)`;
      });
    });
    dock.addEventListener("mouseleave", () => dockItems.forEach((it) => (it.style.transform = "scale(1) translateY(0)")));

    // Coding Proof: GitHub Commits Heatmap & LeetCode Triple Ring
    const ghGrid = document.getElementById("ghGrid");
    const ghLevels = ["", "l1", "l2", "l3", "l4"];
    const ghProjects = ["Gambit Engine", "MathBridge AI", "J.A.R.V.I.S.", "CodeBIT"];
    if (D.github) {
      document.getElementById("ghStreakBadge").textContent = `${D.github.streakDays}-Day Streak`;
      document.getElementById("ghCommitsVal").textContent = D.github.commits2026.toLocaleString();
      document.getElementById("ghPrsVal").textContent = D.github.mergedPRs;
      document.getElementById("ghStarsVal").textContent = D.github.stars + " ★";
    }
    const ghCells = [];
    for (let i = 0; i < 112; i++) {
      const lvl = (i * 5 + (i % 7)) % 5;
      const commits = lvl === 0 ? 0 : lvl * 3 + (i % 4);
      const cell = document.createElement("div");
      cell.className = `gh-cell ${ghLevels[lvl]}`;
      cell.addEventListener("mouseenter", () => {
        document.getElementById("ghHoverInfo").textContent = `${commits} commits • ${ghProjects[i % ghProjects.length]} (Day -${112 - i})`;
      });
      ghGrid.appendChild(cell);
      ghCells.push(cell);
    }
    window.replayStreakWave = function () {
      playPop(720);
      ghCells.forEach((c, idx) => {
        setTimeout(() => c.classList.add("wave-pop"), idx * 7);
        setTimeout(() => c.classList.remove("wave-pop"), idx * 7 + 220);
      });
    };

    // LeetCode Donut & Interactive Filter
    const LC = D.leetcode;
    if (LC) {
      document.getElementById("lcBadgeText").textContent = `${LC.badge} • ${LC.rating.toLocaleString()}`;
      document.getElementById("lcRecent").innerHTML = LC.recent.map((r) => `
        <div class="lc-row">
          <span><strong>${r.title}</strong></span>
          <span style="color:${r.diff==='Hard'?'var(--coral)':'var(--amber)'};font-weight:700;">${r.runtime}</span>
        </div>`).join("");
    }
    const CIRC = 339.3;
    function setLeetRings(focus) {
      if (!LC) return;
      const total = LC.solvedTotal;
      const eLen = (LC.easy.solved / total) * CIRC;
      const mLen = (LC.medium.solved / total) * CIRC;
      const hLen = (LC.hard.solved / total) * CIRC;
      const segE = document.getElementById("lcSegEasy");
      const segM = document.getElementById("lcSegMed");
      const segH = document.getElementById("lcSegHard");
      segE.style.strokeDasharray = `${eLen - 6} ${CIRC}`;
      segE.style.strokeDashoffset = "0";
      segM.style.strokeDasharray = `${mLen - 6} ${CIRC}`;
      segM.style.strokeDashoffset = `${-eLen}`;
      segH.style.strokeDasharray = `${hLen - 6} ${CIRC}`;
      segH.style.strokeDashoffset = `${-(eLen + mLen)}`;

      segE.style.opacity = focus === "all" || focus === "easy" ? "1" : "0.22";
      segM.style.opacity = focus === "all" || focus === "medium" ? "1" : "0.22";
      segH.style.opacity = focus === "all" || focus === "hard" ? "1" : "0.22";
    }
    window.focusLeet = function (diff, btn) {
      playPop(600);
      document.querySelectorAll("#lcPills .pb-btn").forEach((b) => b.classList.remove("active"));
      if (btn) btn.classList.add("active");
      setLeetRings(diff);
      if (diff === "all") {
        document.getElementById("lcCenterVal").textContent = LC.solvedTotal;
        document.getElementById("lcCenterSub").textContent = "Solved";
        document.getElementById("lcTopicInfo").textContent = `${LC.topPercent} • Graphs, DP, Trees & Tries`;
      } else {
        document.getElementById("lcCenterVal").textContent = LC[diff].solved;
        document.getElementById("lcCenterSub").textContent = diff.toUpperCase();
        document.getElementById("lcTopicInfo").textContent = `Topics: ${LC[diff].topics}`;
      }
    };
    const lcObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setLeetRings("all"); });
    }, { threshold: 0.3 });
    const lcCard = document.getElementById("lcCard");
    if (lcCard) lcObs.observe(lcCard);

    // Hydrate Live GitHub API Profile & Repo Stats (with graceful fallback)
    if (D.github && D.github.username) {
      Promise.all([
        fetch(`https://api.github.com/users/${D.github.username}`).then((r) => (r.ok ? r.json() : null)),
        fetch(`https://api.github.com/users/${D.github.username}/repos?sort=updated&per_page=12`).then((r) => (r.ok ? r.json() : null))
      ]).then(([user, repos]) => {
        if (user && typeof user.public_repos === "number") {
          const prsEl = document.getElementById("ghPrsVal");
          const prsLbl = document.getElementById("ghPrsLabel");
          if (prsEl) prsEl.textContent = user.public_repos;
          if (prsLbl) prsLbl.textContent = "Public Repos (Live)";
        }
        if (Array.isArray(repos) && repos.length) {
          const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
          const starsEl = document.getElementById("ghStarsVal");
          if (starsEl) starsEl.textContent = `${totalStars} ★`;
        }
      }).catch(() => {});
    }

    // Photography Showcase: Shutter Accordion Slices + Cursor Photo Trail
    const photos = D.photos || [
      { src: "assets/photo-desk.jpg", title: "Window Light & Coffee", exif: "35mm • f/1.8", frame: "01" },
      { src: "assets/photo-street.jpg", title: "Golden Hour Walk", exif: "50mm • f/2.0", frame: "02" },
      { src: "assets/photo-lake.jpg", title: "Chasing Quiet Hills", exif: "28mm • f/4.0", frame: "03" }
    ];
    let activeSlice = 1;
    window.openLightbox = (idx) => {
      const p = photos[idx];
      playPop(680);
      document.getElementById("lbImg").src = p.src;
      document.getElementById("lbTitle").textContent = p.title;
      document.getElementById("lbExif").textContent = `${p.exif} • Shot by ${D.name}`;
      document.getElementById("lbBg").classList.add("open");
    };
    window.setPhotoMode = (mode, btn) => {
      if (btn) {
        playPop(600);
        document.querySelectorAll("#photoModes .pb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      }
      const stage = document.getElementById("photoStage");
      if (mode === "shutter") {
        stage.innerHTML = `<div class="shutter-stage" id="shutterStage">${photos.map((p, i) => `
          <div class="shutter-slice ${i === activeSlice ? 'active' : ''}" data-idx="${i}" onclick="openLightbox(${i})">
            <img src="${p.src}" alt="${p.title}" />
            <span class="slice-vert-num">${p.frame}</span>
            <div class="vf-corners">
              <span class="vf-c vf-tl"></span><span class="vf-c vf-tr"></span>
              <span class="vf-c vf-bl"></span><span class="vf-c vf-br"></span>
            </div>
            <div class="slice-pill">
              <strong>${p.title}</strong>
              <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--indigo);font-weight:700;">[AF-C] ${p.exif}</span>
            </div>
          </div>`).join("")}</div>`;
        stage.querySelectorAll(".shutter-slice").forEach((sl) => {
          sl.addEventListener("mouseenter", () => {
            activeSlice = Number(sl.dataset.idx);
            stage.querySelectorAll(".shutter-slice").forEach((s, idx) => s.classList.toggle("active", idx === activeSlice));
            playPop(540 + activeSlice * 65);
          });
        });
      } else {
        stage.innerHTML = `
          <div class="trail-pad" id="trailPad">
            <div class="trail-hint">
              <div>
                <div style="font-size:28px;margin-bottom:8px;">📸✨</div>
                <strong style="font-size:18px;display:block;margin-bottom:4px;">Move your cursor across this canvas</strong>
                <span style="font-size:13px;color:var(--muted);">Snapshots pop out along your trail • Click anywhere to stamp</span>
              </div>
            </div>
          </div>`;
        const pad = document.getElementById("trailPad");
        let lastX = 0, lastY = 0, tIdx = 0;
        const spawnSnap = (cx, cy, force = false) => {
          const r = pad.getBoundingClientRect();
          const x = cx - r.left, y = cy - r.top;
          if (!force && Math.hypot(x - lastX, y - lastY) < 62) return;
          lastX = x; lastY = y;
          const p = photos[tIdx++ % photos.length];
          const rot = (Math.random() * 22 - 11).toFixed(1) + "deg";
          const snap = document.createElement("div");
          snap.className = "trail-snap";
          snap.style.left = x + "px";
          snap.style.top = y + "px";
          snap.style.setProperty("--rot", rot);
          snap.innerHTML = `<img src="${p.src}" alt="${p.title}" /><div style="font-size:11px;font-weight:700;margin-top:6px;text-align:center;">${p.title}</div>`;
          pad.appendChild(snap);
          playPop(600 + (tIdx % 3) * 70);
          setTimeout(() => snap.remove(), 2200);
        };
        pad.addEventListener("mousemove", (e) => spawnSnap(e.clientX, e.clientY, false));
        pad.addEventListener("click", (e) => spawnSnap(e.clientX, e.clientY, true));
      }
    };
    setPhotoMode("shutter");

    // Spotlight AI Twin
    const spotBg = document.getElementById("spotBg"), spotMsgs = document.getElementById("spotMsgs");
    function addSpot(role, html) {
      const div = document.createElement("div");
      div.className = `s-msg ${role}`;
      div.innerHTML = html;
      spotMsgs.appendChild(div);
      spotMsgs.scrollTop = spotMsgs.scrollHeight;
    }
    addSpot("bot", `Hey! I'm <strong>${D.name}'s AI Twin</strong> (${D.role}). Ask about my BIT Mesra journey, projects, GitHub/LeetCode, or internship availability.`);
    function twinReply(q) {
      const l = q.toLowerCase();
      if (l.includes("bit") || l.includes("college") || l.includes("mesra") || l.includes("who") || l.includes("bio")) {
        return `<strong>${D.name}</strong> is a <strong>${D.college.semester} ${D.college.degree}</strong> student at <strong>${D.college.fullName}</strong> (${D.location}) and is currently <strong>${D.status}</strong>.`;
      }
      if (l.includes("gambit") || l.includes("chess")) return `<strong>Gambit</strong> is a chess engine built from scratch in <strong>C++</strong> (board representation, legal move generation &amp; alpha-beta search), deployed live on GitHub Pages at <strong>jaivardhansingh0502.github.io/gambit-engine/</strong>.`;
      if (l.includes("math") || l.includes("sympy") || l.includes("bridge") || l.includes("priyansh")) return `<strong>MathBridge AI</strong> is a symbolic math solver &amp; step-by-step tutor in <strong>Python + SymPy</strong>—currently in active development with <strong>Priyansh Tiwari</strong>—with <strong>2,812 passing tests</strong> across calculus, ODEs, linear algebra &amp; 2D/3D plots.`;
      if (l.includes("jarvis") || l.includes("assistant") || l.includes("voice")) return `<strong>J.A.R.V.I.S. Mark VII</strong> is a hybrid virtual assistant combining a <strong>Next.js / TypeScript</strong> Arc Reactor HUD with a <strong>Python 3 Core</strong> for voice commands, Gemini AI, and live PC hardware telemetry.`;
      if (l.includes("codebit") || l.includes("upcoming")) return `<strong>CodeBIT</strong> is Jaivardhan's upcoming project—a campus coding &amp; competitive programming hub tailored for <strong>BIT Mesra</strong>.`;
      if (l.includes("game") || l.includes("bored") || l.includes("stone") || l.includes("paper")) return `Scroll to <strong>07 / Game Break</strong> to play Cyber Stone-Paper-Scissors or try the Gambit Mate-in-1 puzzle, or launch full Gambit on GitHub Pages!`;
      if (l.includes("leetcode") || l.includes("commit") || l.includes("github") || l.includes("dsa")) {
        return `<strong>${D.leetcode.solvedTotal} LeetCode problems</strong> solved (${D.leetcode.badge} rating <strong>${D.leetcode.rating}</strong>, ${D.leetcode.topPercent}) + live GitHub profile <strong>@${D.github.username}</strong>.`;
      }
      if (l.includes("hire") || l.includes("avail") || l.includes("intern")) return `Yes! <strong>${D.status}</strong> — 4th Sem B.Tech CSE at BIT Mesra. Reach out at <strong>${D.email}</strong>.`;
      return `${D.name} (${D.role}) builds interactive web products, core algorithms, and AI tools. Try asking about <strong>BIT Mesra</strong>, <strong>internship availability</strong>, or <strong>GitHub</strong>!`;
    }
    window.openSpotlight = () => { spotBg.classList.add("open"); setTimeout(() => document.getElementById("spotInput").focus(), 40); };
    window.closeSpotlight = () => spotBg.classList.remove("open");
    spotBg.onclick = (e) => { if (e.target === spotBg) closeSpotlight(); };
    window.askSpotlight = (q) => { openSpotlight(); addSpot("user", q); playPop(660); setTimeout(() => addSpot("bot", twinReply(q)), 180); };
    document.getElementById("spotInput").onkeydown = (e) => {
      if (e.key === "Enter" && e.target.value.trim()) { const q = e.target.value.trim(); e.target.value = ""; askSpotlight(q); }
      else if (e.key === "Escape") closeSpotlight();
    };
    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); spotBg.classList.contains("open") ? closeSpotlight() : openSpotlight(); }
    });
    window.scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.copyEmail = () => { navigator.clipboard?.writeText(D.email); playPop(760); addSpot("bot", `Copied <strong>${D.email}</strong> to clipboard!`); openSpotlight(); };

    // Stacked Intro Deck: click any card underneath to bring it straight to front
    const stackCards = [...document.querySelectorAll(".stack-intro-card")];
    let stackFront = 0;
    function layoutIntroStack() {
      const n = stackCards.length;
      if (!n) return;
      stackCards.forEach((c, idx) => {
        const slot = (idx - stackFront + n) % n;
        c.dataset.slot = String(slot);
      });
      const cycleBtn = document.querySelector("#intro-cards button[onclick='cycleIntroDeck()']");
      if (cycleBtn) cycleBtn.textContent = `↻ Cycle Cards (${stackFront + 1}/${n})`;
    }
    stackCards.forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.idx);
        if (idx !== stackFront) {
          stackFront = idx;
          playPop(640);
          layoutIntroStack();
        } else {
          cycleIntroDeck();
        }
      });
    });
    window.cycleIntroDeck = () => {
      if (!stackCards.length) return;
      stackFront = (stackFront + 1) % stackCards.length;
      playPop(620);
      layoutIntroStack();
    };
    layoutIntroStack();

    // Section 07 Games: Cyber Stone-Paper-Scissors & Gambit Quick Puzzle
    let rpsWins = 0, rpsBot = 0, rpsStreak = 0;
    window.playRPS = function (userMove) {
      const moves = ["Stone", "Paper", "Scissor"];
      const botMove = moves[Math.floor(Math.random() * 3)];
      let msg = "";
      if (userMove === botMove) {
        rpsStreak = 0;
        msg = `Draw! Both picked ${userMove}.`;
        playPop(520);
      } else if (
        (userMove === "Stone" && botMove === "Scissor") ||
        (userMove === "Paper" && botMove === "Stone") ||
        (userMove === "Scissor" && botMove === "Paper")
      ) {
        rpsWins++; rpsStreak++;
        msg = `You Win! ${userMove} beats ${botMove} ⚡`;
        playPop(780);
      } else {
        rpsBot++; rpsStreak = 0;
        msg = `AI Wins! ${botMove} beats ${userMove}.`;
        playPop(380);
      }
      document.getElementById("rpsStatus").textContent = msg;
      document.getElementById("rpsWins").textContent = rpsWins;
      document.getElementById("rpsBot").textContent = rpsBot;
      document.getElementById("rpsStreak").textContent = `${rpsStreak} 🔥`;
    };

    window.checkGambitMove = function (move) {
      const hint = document.getElementById("puzzleHint");
      if (move === "Qh7#") {
        playPop(820);
        hint.innerHTML = `<strong style="color:var(--mint);">✓ Checkmate! Qh7# wins on the spot. Play the full C++ engine on GitHub Pages!</strong>`;
      } else {
        playPop(420);
        hint.innerHTML = `<strong style="color:var(--coral);">Not mate — Black's king escapes! Try the Queen move.</strong>`;
      }
    };
