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

    const miniReplies = ["4th Sem • Open to Internships ✨", "B.Tech CSE @ BIT Mesra 🏛️", "@jaivardhansingh0502 on GitHub 🚀"];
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
      { tag: "LAYER 01 • 4ms RENDER", title: "Next.js + Motion UI", desc: "Streams live telemetry deltas into a 60fps canvas without layout thrashing." },
      { tag: "LAYER 02 • 9ms ROUTING", title: "WebSocket Edge Hub", desc: "Maintains persistent multiplexed channels with automatic backpressure control." },
      { tag: "LAYER 03 • 14ms INGEST", title: "Go Ring-Buffer Pool", desc: "Zero-allocation worker pool batching 12,000+ structured events per second." },
      { tag: "LAYER 04 • 11ms QUERY", title: "ClickHouse + SQLite-vec", desc: "Columnar OLAP aggregations paired with local vector embeddings for 38ms total p95." }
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
      const ch = [["hero","01 Hero"],["vault","02 Vault"],["explode","03 3D Stack"],["apps","04 Mini-Apps"],["proof","05 Coding Proof"],["photos","06 Photos"],["contact","07 Connect"]];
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
        // 1. PULSEBOARD: Live Auto-Stream + Interactive Bar Chart + Chaos Spike + Expandable Trace Waterfall
        let logs = [
          { id: 1, route: "POST /v1/ingest", ms: 21, ok: true, auth: 4, worker: 8, db: 9 },
          { id: 2, route: "GET /traces/live", ms: 34, ok: true, auth: 5, worker: 11, db: 18 },
          { id: 3, route: "QUERY clickhouse.spans", ms: 62, ok: false, auth: 4, worker: 14, db: 44 },
          { id: 4, route: "WS /stream/alerts", ms: 16, ok: true, auth: 3, worker: 6, db: 7 }
        ];
        let filter = "all";
        let streaming = false;
        let spiked = false;
        let expandedId = 1;
        let nextId = 5;

        const pushReq = (forceSlow = false) => {
          const ms = forceSlow ? Math.floor(145 + Math.random() * 60) : Math.floor(12 + Math.random() * 44);
          const auth = Math.max(2, Math.floor(ms * 0.14));
          const worker = Math.max(4, Math.floor(ms * 0.28));
          const db = Math.max(4, ms - auth - worker);
          logs.unshift({
            id: nextId++,
            route: ["POST /v1/ingest", "GET /api/metrics", "QUERY clickhouse.agg", "WS /stream/hub"][Math.floor(Math.random() * 4)],
            ms, ok: ms < 50, auth, worker, db
          });
          logs = logs.slice(0, 10);
        };

        const draw = () => {
          const shown = filter === "all" ? logs : logs.filter((l) => (filter === "slow" ? !l.ok : l.ok));
          const p95 = Math.max(...logs.map((l) => l.ms));
          body.innerHTML = `
            <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;align-items:center;">
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button class="pb-btn ${filter==='all'?'active':''}" id="fAll">All</button>
                <button class="pb-btn ${filter==='ok'?'active':''}" id="fOk">Fast</button>
                <button class="pb-btn ${filter==='slow'?'active':''}" id="fSlow">Slow</button>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="pb-btn ${streaming?'mint':''}" id="streamBtn">${streaming ? '⏸ Pause Stream' : '▶ Live Stream'}</button>
                <button class="pb-btn danger" id="spikeBtn">🔥 Inject Spike</button>
                <button class="pb-btn active" id="simBtn">+ Burst</button>
              </div>
            </div>

            ${spiked ? `<div class="pb-alert"><span>⚠ Latency spike detected (${p95}ms p95) on ClickHouse worker</span><button class="pb-btn mint" id="mitigateBtn">🛠 Auto-Mitigate</button></div>` : ""}

            <div class="pb-chart" title="Click any bar to inspect trace">
              ${logs.slice().reverse().map((l) => `
                <div class="pb-col" data-id="${l.id}" style="height:${Math.min(100, Math.max(16, Math.round(l.ms * 0.65)))}%;background:${l.ok ? 'linear-gradient(180deg,var(--indigo),var(--sky))' : 'var(--coral)'};outline:${expandedId===l.id?'2px solid var(--ink)':'none'};"></div>
              `).join("")}
            </div>

            <div class="log-list">
              ${shown.map((l) => `
                <div class="log-row" data-id="${l.id}">
                  <div class="log-top">
                    <span>${l.route}</span>
                    <strong style="color:${l.ok ? '#059669' : '#e11d48'}">${l.ms}ms ${expandedId === l.id ? '▾' : '▸'}</strong>
                  </div>
                  ${expandedId === l.id ? `<div class="span-trace"><span>Auth: <b>${l.auth}ms</b></span><span>Go Pool: <b>${l.worker}ms</b></span><span>ClickHouse: <b>${l.db}ms</b></span></div>` : ''}
                </div>`).join("")}
            </div>`;

          document.getElementById("fAll").onclick = () => { filter = "all"; draw(); };
          document.getElementById("fOk").onclick = () => { filter = "ok"; draw(); };
          document.getElementById("fSlow").onclick = () => { filter = "slow"; draw(); };
          document.getElementById("simBtn").onclick = () => { playPop(700); pushReq(false); pushReq(false); draw(); };
          document.getElementById("spikeBtn").onclick = () => {
            playPop(340); spiked = true; pushReq(true); pushReq(true); draw();
          };
          const mit = document.getElementById("mitigateBtn");
          if (mit) mit.onclick = () => {
            playPop(820); spiked = false;
            logs = logs.map((l) => ({ ...l, ms: Math.min(l.ms, 28), ok: true, db: Math.min(l.db, 12) }));
            draw();
          };
          document.getElementById("streamBtn").onclick = () => {
            streaming = !streaming;
            playPop(620);
            if (streaming) {
              pbStreamTimer = setInterval(() => { if (currentApp === 0) { pushReq(false); draw(); } }, 1100);
            } else if (pbStreamTimer) {
              clearInterval(pbStreamTimer); pbStreamTimer = null;
            }
            draw();
          };
          body.querySelectorAll(".log-row, .pb-col").forEach((el) => {
            el.onclick = () => { expandedId = Number(el.dataset.id); playPop(520); draw(); };
          });
        };
        draw();

      } else if (idx === 1) {
        // 2. CANVASFLOW: Add Nodes + Drag Nodes + Click Node to Toggle Model + Animated Packet Along Wires
        let nodeList = [
          { id: "n1", title: "1. Prompt", sub: "Input tokens", x: 18, y: 28, tokens: 120, ms: 20 },
          { id: "n2", title: "2. Vector RAG", sub: "SQLite-vec", x: 168, y: 128, tokens: 240, ms: 45 },
          { id: "n3", title: "3. Gemini Eval", sub: "CRDT Sync", x: 318, y: 38, tokens: 180, ms: 95 }
        ];
        const extras = [
          { title: "4. Guardrail", sub: "PII Check", tokens: 60, ms: 18 },
          { title: "5. Cache Hit", sub: "Redis Edge", tokens: 30, ms: 6 },
          { title: "6. Webhook", sub: "Stream Out", tokens: 40, ms: 15 }
        ];
        let extraIdx = 0;
        let selectedId = "n2";

        const renderCF = () => {
          const totalTokens = nodeList.reduce((a, n) => a + n.tokens, 0);
          const totalMs = nodeList.reduce((a, n) => a + n.ms, 0);
          body.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="pb-btn" id="addNodeBtn">+ Add Node</button>
                <button class="pb-btn" id="tidyBtn">✨ Tidy</button>
              </div>
              <button class="pb-btn active" id="pulseFlowBtn">⚡ Run Flow</button>
            </div>
            <div class="cf-stage" id="cfStage">
              <svg class="cf-svg" id="cfSvg"></svg>
              ${nodeList.map((n) => `
                <div class="cf-node ${selectedId===n.id?'selected':''}" id="${n.id}" style="left:${n.x}px;top:${n.y}px;">
                  <strong>${n.title}</strong>
                  <span style="color:var(--muted);font-size:11px;">${n.sub} • ${n.ms}ms</span>
                </div>`).join("")}
            </div>
            <div class="cf-meter">
              <span><strong>${nodeList.length} Nodes</strong> • Est: <b>${totalTokens} tokens</b> • ~<b>${totalMs}ms</b></span>
              <span style="color:var(--mint);font-weight:700;" id="cfStatus">● Ready (Drag or click nodes)</span>
            </div>`;

          const stage = document.getElementById("cfStage"), svg = document.getElementById("cfSvg");
          const drawWires = (glow = false) => {
            if (currentApp !== 1 || !document.getElementById("cfSvg")) return;
            const pts = nodeList.map((nd) => {
              const el = document.getElementById(nd.id);
              return el ? { x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 } : null;
            }).filter(Boolean);
            let paths = "";
            for (let i = 0; i < pts.length - 1; i++) {
              const a = pts[i], b = pts[i + 1];
              const d = `M ${a.x} ${a.y} C ${a.x + 55} ${a.y}, ${b.x - 55} ${b.y}, ${b.x} ${b.y}`;
              paths += `<path d="${d}" fill="none" stroke="${glow ? '#4f46e5' : '#94a3b8'}" stroke-width="${glow ? 3.5 : 2}" stroke-dasharray="${glow ? '6 4' : 'none'}"/>`;
            }
            svg.innerHTML = paths;
          };
          drawWires();

          nodeList.forEach((nd) => {
            const n = document.getElementById(nd.id);
            let dr = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;
            n.onpointerdown = (e) => { dr = true; moved = false; sx = e.clientX; sy = e.clientY; ox = n.offsetLeft; oy = n.offsetTop; n.setPointerCapture(e.pointerId); };
            n.onpointermove = (e) => {
              if (!dr) return;
              if (Math.hypot(e.clientX - sx, e.clientY - sy) > 4) moved = true;
              nd.x = Math.max(6, Math.min(stage.clientWidth - 134, ox + e.clientX - sx));
              nd.y = Math.max(6, Math.min(stage.clientHeight - 54, oy + e.clientY - sy));
              n.style.left = nd.x + "px"; n.style.top = nd.y + "px";
              drawWires();
            };
            n.onpointerup = () => {
              dr = false;
              if (!moved) { selectedId = nd.id; playPop(580); renderCF(); }
            };
          });

          document.getElementById("addNodeBtn").onclick = () => {
            if (nodeList.length >= 6) { playPop(400); return; }
            const ex = extras[extraIdx++ % extras.length];
            nodeList.push({
              id: "n" + (nodeList.length + 1),
              title: ex.title, sub: ex.sub, tokens: ex.tokens, ms: ex.ms,
              x: Math.min(stage.clientWidth - 140, 40 + nodeList.length * 68),
              y: 45 + (nodeList.length % 2) * 105
            });
            playPop(740);
            renderCF();
          };
          document.getElementById("tidyBtn").onclick = () => {
            nodeList.forEach((n, i) => { n.x = 18 + (i % 3) * 145; n.y = i < 3 ? 34 + (i % 2) * 86 : 165; });
            playPop(620);
            renderCF();
          };
          document.getElementById("pulseFlowBtn").onclick = () => {
            playPop(780);
            drawWires(true);
            document.getElementById("cfStatus").textContent = "⚡ Streaming through " + nodeList.length + " nodes...";
            nodeList.forEach((nd, i) => {
              setTimeout(() => {
                const el = document.getElementById(nd.id);
                if (el) { el.style.borderColor = "var(--indigo)"; el.style.transform = "scale(1.1)"; }
                setTimeout(() => { if (el) { el.style.transform = ""; } }, 240);
              }, i * 210);
            });
            setTimeout(() => {
              drawWires(false);
              const st = document.getElementById("cfStatus");
              if (st) st.textContent = `✓ Completed in ${totalMs}ms`;
            }, nodeList.length * 230 + 250);
          };
        };
        renderCF();

      } else {
        // 3. GITWHISPER: Quick Topic Chips + Interactive File Preview + AI Twin Explain
        const samples = [
          {
            path: "src/auth/refresh.ts", score: "98%", snippet: "Rotates refresh token atomically with Redis lock.",
            code: `export async function rotateRefreshToken(uid: string) {\n  const lock = await redis.set(\`lock:\${uid}\`, "1", { NX: true, EX: 5 });\n  if (!lock) throw new RetryableConflictError();\n  return issueSignedPair(uid);\n}`
          },
          {
            path: "internal/ws/broadcaster.go", score: "94%", snippet: "Fans out live trace batches across WebSocket rooms.",
            code: `func (h *Hub) BroadcastBatch(events []TraceEvent) {\n  for client := range h.rooms[events[0].OrgID] {\n    select { case client.send <- encode(events): default: close(client.send) }\n  }\n}`
          },
          {
            path: "crates/indexer/src/ast.rs", score: "91%", snippet: "Tree-sitter semantic chunker indexing 90k LOC in 2.1s.",
            code: `pub fn chunk_syntax_tree(tree: &Tree, src: &str) -> Vec<CodeChunk> {\n  let mut cursor = tree.walk();\n  collect_fn_nodes(&mut cursor, src.as_bytes())\n}`
          }
        ];
        let activeFile = samples[0].path;
        let query = "auth";

        const renderGW = () => {
          const lq = query.toLowerCase();
          const matched = samples.filter((s) => !lq || s.path.includes(lq) || s.snippet.toLowerCase().includes(lq) || s.code.toLowerCase().includes(lq));
          const list = matched.length ? matched : samples;
          const current = list.find((s) => s.path === activeFile) || list[0];
          activeFile = current.path;

          body.innerHTML = `
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${["auth", "ws", "ast", "all"].map((q) => `<button class="pb-btn ${query===q?'active':''}" data-q="${q}">${q}</button>`).join("")}
            </div>
            <div class="gw-search"><input id="gwInp" placeholder="Search codebase semantically..." value="${query==='all'?'':query}" /></div>
            <div id="gwOut">
              ${list.map((s) => `
                <div class="gw-result ${s.path===activeFile?'active':''}" data-path="${s.path}">
                  <div style="font-family:'JetBrains Mono',monospace;font-weight:700;color:var(--indigo);margin-bottom:2px;">${s.path} (${s.score})</div>
                  <div style="color:var(--muted);">${s.snippet}</div>
                </div>`).join("")}
            </div>
            <div class="gw-code">${current.code.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
            <div style="display:flex;justify-content:flex-end;">
              <button class="pb-btn active" onclick="askSpotlight('Explain ${current.path} in GitWhisper')">✦ Explain ${current.path.split('/').pop()} with AI Twin</button>
            </div>`;

          body.querySelectorAll("[data-q]").forEach((b) => {
            b.onclick = () => { query = b.dataset.q === "all" ? "" : b.dataset.q; playPop(580); renderGW(); };
          });
          body.querySelectorAll(".gw-result").forEach((el) => {
            el.onclick = () => { activeFile = el.dataset.path; playPop(640); renderGW(); };
          });
          const inp = document.getElementById("gwInp");
          inp.oninput = (e) => { query = e.target.value; renderGW(); const ni = document.getElementById("gwInp"); ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); };
        };
        renderGW();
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
    const ghProjects = ["PulseBoard", "CanvasFlow", "GitWhisper", "Portfolio Studio"];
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
      if (l.includes("pulse")) return `<strong>PulseBoard</strong> ingests 12k events/sec in Go, batches into ClickHouse for 38ms p95 queries, and streams live trace waterfalls over WebSockets.`;
      if (l.includes("canvas") || l.includes("60fps")) return `<strong>CanvasFlow</strong> uses a custom spatial quadtree on HTML5 Canvas + Yjs CRDTs so 500+ interactive nodes run at a locked 60fps.`;
      if (l.includes("layer") || l.includes("stack")) return `The 4 layers combine a <strong>Next.js + Motion UI</strong> frontend, <strong>WebSocket</strong> real-time edge, <strong>Go ring-buffer workers</strong>, and <strong>ClickHouse / SQLite-vec</strong> storage.`;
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
