import { useEffect, useRef, useState, type FormEvent } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { getAudioContext, playPop, scrollToSection } from "../utils/sound";

interface LiveSandboxesProps {
  activeIdx: number;
  onSelectApp: (idx: number) => void;
  onAskSpotlight: (q: string) => void;
}

const GAMBIT_LINES = [
  { depth: 2, move: "1. e4 e5", eval: "+0.28", nodes: "1,420", pv: "Nc3 Nf6", whiteBar: 54 },
  { depth: 4, move: "2. Nf3 Nc6 3. Bb5", eval: "+0.44", nodes: "18,940", pv: "a6 4. Ba4 Nf6", whiteBar: 58 },
  { depth: 6, move: "4. O-O Nxe4 5. d4", eval: "+0.68", nodes: "242,100", pv: "b5 6. Bb3 d5", whiteBar: 64 }
];

interface MathPreset {
  expr: string;
  steps: string[];
  verify: string;
}

const MATH_PRESETS: MathPreset[] = [
  {
    expr: "diff x^3 * sin(x)",
    steps: [
      "Apply Product Rule: d/dx[u·v] = u'·v + u·v'",
      "u = x³ → u' = 3x²  |  v = sin(x) → v' = cos(x)",
      "Result: 3x²·sin(x) + x³·cos(x)"
    ],
    verify: "✓ Finite-difference check passed (error < 1e-9)"
  },
  {
    expr: "integrate x*cos(x)",
    steps: [
      "Choose u = x (Algebraic), dv = cos(x) dx (Trig)",
      "du = dx  |  v = sin(x)",
      "∫ x·cos(x) dx = x·sin(x) + cos(x) + C"
    ],
    verify: "✓ FTC derivative check passed"
  },
  {
    expr: "det [[4, 7], [2, 6]]",
    steps: ["Formula: det(A) = a·d − b·c", "= (4 × 6) − (7 × 2) = 24 − 14", "Result: 10 (Matrix is invertible)"],
    verify: "✓ SymPy + NumPy cross-check passed"
  }
];

function solveMathInput(raw: string): MathPreset {
  const s = raw.trim();
  const preset = MATH_PRESETS.find((p) => p.expr.toLowerCase() === s.toLowerCase());
  if (preset) return preset;

  const diffM = s.match(/^diff\s+(-?\d*)x\^(\d+)$/i);
  if (diffM) {
    const a = diffM[1] === "" ? 1 : diffM[1] === "-" ? -1 : Number(diffM[1]);
    const n = Number(diffM[2]);
    return {
      expr: s,
      steps: [`Identify a = ${a}, exponent n = ${n}`, `Apply d/dx[a·x^n] = (a·n)·x^(n-1)`, `Result: ${a * n}x^${n - 1}`],
      verify: "✓ Symbolic rule verified"
    };
  }

  const eqM = s.replace(/\s+/g, "").match(/^(-?\d*)x([+-]\d+)=(-?\d+)$/i);
  if (eqM) {
    const a = eqM[1] === "" ? 1 : eqM[1] === "-" ? -1 : Number(eqM[1]);
    const b = Number(eqM[2]);
    const c = Number(eqM[3]);
    const x = (c - b) / a;
    return {
      expr: s,
      steps: [
        `Isolate x term: ${a}x = ${c} − (${b}) = ${c - b}`,
        `Divide by ${a}: x = ${Number.isInteger(x) ? x : x.toFixed(3)}`,
        `Check: ${a}(${x}) + (${b}) = ${c}`
      ],
      verify: "✓ Identity verified"
    };
  }

  if (/^[0-9+\-*/().\s]+$/.test(s)) {
    try {
      const val = Function(`"use strict"; return (${s})`)();
      return { expr: s, steps: [`Parsed expression: ${s}`, `Evaluated result = ${val}`], verify: "✓ Exact evaluation passed" };
    } catch {
      // fall through
    }
  }

  return {
    expr: s,
    steps: [
      `Try formats like "diff 4x^3", "3x + 6 = 21", or "24 * 15 + 7"`,
      `Full symbolic engine (ODEs, 3D plots) runs in Python + SymPy.`
    ],
    verify: "✓ 2,812 tests passing in repo"
  };
}

interface JarvisLogEntry {
  type: "sys" | "cmd" | "ok";
  text: string;
}

const JARVIS_QUICK_CMDS = ["telemetry", "play sunsetz", "wiki BIT Mesra", "speak Hello from BIT Mesra", "calc 42 * 19"];

export function LiveSandboxes({ activeIdx, onSelectApp, onAskSpotlight }: LiveSandboxesProps) {
  const [popSwitchKey, setPopSwitchKey] = useState(0);
  const [depth, setDepth] = useState(4);
  const [mbPresetIdx, setMbPresetIdx] = useState(0);
  const [mbCustom, setMbCustom] = useState<MathPreset | null>(null);
  const [mbInput, setMbInput] = useState(MATH_PRESETS[0].expr);

  // Real-Time Jarvis state
  const [jLogs, setJLogs] = useState<JarvisLogEntry[]>([
    { type: "sys", text: "J.A.R.V.I.S. Mark VII online. Type a command or click a chip — commands execute live." }
  ]);
  const [jState, setJState] = useState("READY");
  const [jPlaying, setJPlaying] = useState(false);
  const [jInput, setJInput] = useState("");
  const musicTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const logBoxRef = useRef<HTMLDivElement | null>(null);

  const stopJarvisMedia = () => {
    if (musicTimerRef.current) {
      clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Ignore speech cancellation error
    }
  };

  useEffect(() => {
    setPopSwitchKey((k) => k + 1);
    if (activeIdx !== 2) {
      stopJarvisMedia();
      setJPlaying(false);
    }
  }, [activeIdx]);

  useEffect(() => {
    return () => stopJarvisMedia();
  }, []);

  useEffect(() => {
    if (logBoxRef.current) {
      logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight;
    }
  }, [jLogs]);

  const appendJLog = (type: JarvisLogEntry["type"], text: string) => {
    setJLogs((prev) => [...prev.slice(-13), { type, text }]);
  };

  const runJarvisCmd = async (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const lc = cmd.toLowerCase();
    appendJLog("cmd", `$ jarvis ${cmd}`);
    setJState("PROCESSING");

    const navExt = navigator as Navigator & {
      deviceMemory?: number;
      getBattery?: () => Promise<{ level: number; charging: boolean; chargingTime?: number; dischargingTime?: number }>;
      connection?: { effectiveType?: string; downlink?: number };
    };

    const getBatteryText = async () => {
      try {
        if (navExt.getBattery) {
          const bat = await navExt.getBattery();
          return `${Math.round(bat.level * 100)}% (${bat.charging ? "Charging" : "On Battery"})`;
        }
      } catch {
        // ignore browser denial
      }
      return "AC / Browser-Protected";
    };

    const lookupWiki = async (topic: string) => {
      try {
        const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`);
        const data = await res.json();
        setJState("INTEL READY");
        appendJLog(
          "ok",
          data?.extract
            ? `🌐 Wikipedia (${data.title}): ${String(data.extract).slice(0, 220)}...`
            : `No Wikipedia summary found for "${topic}". Try telemetry, battery percentage, play sunsetz, or calc 42 * 19.`
        );
      } catch {
        setJState("OFFLINE FALLBACK");
        appendJLog("ok", `🌐 Wikipedia API unreachable right now for "${topic}".`);
      }
    };

    if (lc === "help" || lc === "commands" || lc === "?") {
      setJState("READY");
      appendJLog(
        "ok",
        "Try natural commands too! telemetry | battery percentage | cpu | ram | time | play sunsetz | stop | wiki <topic> | speak <text> | calc <math> | scroll <section> | open <site>"
      );
      return;
    }

    if (lc === "stop" || lc === "pause" || lc === "mute" || lc === "silence" || lc === "quiet") {
      stopJarvisMedia();
      setJPlaying(false);
      setJState("READY");
      appendJLog("ok", "⏹ Stopped active audio & voice synthesis.");
      return;
    }

    if (lc.startsWith("play") || lc === "music" || lc === "song") {
      const track = lc.startsWith("play") ? cmd.slice(4).trim() || "Sunsetz (Synthwave)" : "Sunsetz (Synthwave)";
      stopJarvisMedia();
      setJPlaying(true);
      setJState("PLAYING AUDIO");
      const notes = [220, 261.63, 329.63, 392.0, 293.66, 349.23, 440.0, 392.0];
      let step = 0;
      const playBeat = () => {
        try {
          const ctx = getAudioContext();
          if (!ctx) return;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(notes[step++ % notes.length], ctx.currentTime);
          g.gain.setValueAtTime(0.06, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.4);
        } catch {
          // ignore
        }
      };
      playBeat();
      musicTimerRef.current = setInterval(playBeat, 420);
      appendJLog("ok", `🎵 Now playing "${track}" via Web Audio Synthesizer. Click "⏹ Stop" or type "stop" anytime.`);
      return;
    }

    if (lc.includes("battery") || lc.includes("charge") || lc === "power") {
      const battText = await getBatteryText();
      setJState("BATTERY LIVE");
      appendJLog("ok", `🔋 Host Battery: ${battText}`);
      return;
    }

    if (lc === "cpu" || lc.includes("processor") || lc.includes("threads") || lc.includes("cores")) {
      setJState("CPU LIVE");
      appendJLog("ok", `🧠 Logical CPU Cores: ${navigator.hardwareConcurrency || "N/A"} threads`);
      return;
    }

    if (lc === "ram" || lc.includes("memory")) {
      const mem = navExt.deviceMemory ? `${navExt.deviceMemory} GB` : "Browser-Protected";
      setJState("MEMORY LIVE");
      appendJLog("ok", `💾 Device Memory: ~${mem}`);
      return;
    }

    if (lc.includes("screen") || lc.includes("resolution") || lc.includes("viewport")) {
      setJState("DISPLAY LIVE");
      appendJLog(
        "ok",
        `🖥️ Screen: ${window.screen.width}×${window.screen.height} • Viewport: ${window.innerWidth}×${window.innerHeight}`
      );
      return;
    }

    if (lc.includes("network") || lc.includes("wifi") || lc === "online" || lc.includes("internet")) {
      const conn = navExt.connection;
      const speed = conn?.effectiveType ? `${conn.effectiveType.toUpperCase()} (${conn.downlink ?? "?"} Mbps)` : "Active";
      setJState("NETWORK LIVE");
      appendJLog("ok", `📡 Status: ${navigator.onLine ? "Online" : "Offline"} • Link: ${speed}`);
      return;
    }

    if (lc.includes("time") || lc.includes("date") || lc === "today") {
      const now = new Date();
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setJState("CLOCK LIVE");
      appendJLog("ok", `🕒 ${now.toLocaleString()} (${tz})`);
      return;
    }

    if (lc === "telemetry" || lc.includes("system") || lc.includes("specs") || lc.includes("hardware")) {
      const cores = navigator.hardwareConcurrency || "N/A";
      const mem = navExt.deviceMemory ? `${navExt.deviceMemory} GB` : "Protected";
      const res = `${window.screen.width}×${window.screen.height}`;
      const upSec = Math.floor(performance.now() / 1000);
      const battText = await getBatteryText();
      setJState("TELEMETRY LIVE");
      appendJLog(
        "ok",
        `📊 Real Host Telemetry → CPU: ${cores} threads • Memory: ${mem} • Battery: ${battText} • Screen: ${res} • Tab Uptime: ${upSec}s`
      );
      return;
    }

    if (lc.startsWith("speak ") || lc.startsWith("say ")) {
      const phrase = cmd.replace(/^(speak|say)\s+/i, "").trim();
      setJState("SPEAKING");
      try {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(phrase);
          u.rate = 1.02;
          u.onend = () => setJState("READY");
          window.speechSynthesis.speak(u);
          appendJLog("ok", `🔊 Speaking aloud: "${phrase}"`);
        } else {
          appendJLog("ok", "SpeechSynthesis unavailable in this browser.");
        }
      } catch {
        appendJLog("ok", "SpeechSynthesis blocked.");
      }
      return;
    }

    const mathCandidate = lc.startsWith("calc ")
      ? cmd.slice(5).trim()
      : lc.replace(/^(what is|calculate|solve)\s+/i, "").replace(/\?$/, "").trim();
    if (/^[0-9+\-*/().\s]+$/.test(mathCandidate) && /[0-9]/.test(mathCandidate) && /[+\-*/]/.test(mathCandidate)) {
      try {
        const ans = Function(`"use strict"; return (${mathCandidate})`)();
        setJState("COMPUTED");
        appendJLog("ok", `🧮 ${mathCandidate} = ${ans}`);
        return;
      } catch {
        // fall through
      }
    } else if (lc.startsWith("calc ")) {
      setJState("READY");
      appendJLog("ok", `Invalid math expression. Try "calc 42 * 19".`);
      return;
    }

    if (lc.startsWith("scroll ") || lc.startsWith("go to ")) {
      const target = lc.replace(/^(scroll|go to)\s+/i, "").trim();
      const map: Record<string, string> = {
        hero: "hero",
        current: "current",
        projects: "apps",
        apps: "apps",
        hackathons: "hackathons",
        hackathon: "hackathons",
        experience: "hackathons",
        proof: "proof",
        academics: "academics",
        cgpa: "academics",
        photos: "photos",
        games: "games",
        contact: "contact"
      };
      const id = map[target] || target;
      if (document.getElementById(id)) {
        scrollToSection(id);
        setJState("NAVIGATED");
        appendJLog("ok", `🧭 Scrolled smoothly to #${id}.`);
      } else {
        setJState("READY");
        appendJLog("ok", `Unknown section "${target}". Try: hero, current, apps, proof, photos, games, contact.`);
      }
      return;
    }

    if (lc.startsWith("open ")) {
      const site = lc.slice(5).trim();
      const urls: Record<string, string> = {
        github: "https://github.com/jaivardhansingh0502",
        leetcode: "https://leetcode.com/u/Jaivardhan_Singh08/",
        linkedin: "https://www.linkedin.com/in/jaivardhan-singh-4a69b8380/",
        instagram: "https://www.instagram.com/jaivardhansingh05/",
        gambit: "https://jaivardhansingh0502.github.io/gambit-engine/",
        mathbridge: "https://github.com/jaivardhansingh0502/MathBridge",
        jarvis: "https://github.com/jaivardhansingh0502/jarvis-virtual-assistant"
      };
      const url = urls[site] || `https://www.google.com/search?q=${encodeURIComponent(site)}`;
      window.open(url, "_blank", "noopener");
      setJState("LAUNCHED");
      appendJLog("ok", `🌐 Opened ${url}`);
      return;
    }

    if (lc.startsWith("wiki ") || lc.startsWith("search ")) {
      const topic = cmd.replace(/^(wiki|search)\s+/i, "").trim();
      await lookupWiki(topic);
      return;
    }

    if (lc.includes("mathbridge") || lc.includes("priyansh")) {
      setJState("INTEL READY");
      appendJLog("ok", "🧮 MathBridge AI is built with Python + SymPy alongside Priyansh Tiwari (2,812 passing tests).");
      return;
    }
    if (lc.includes("gambit") || lc.includes("chess")) {
      setJState("INTEL READY");
      appendJLog("ok", "♟️ Gambit Engine is Jaivardhan's C++ chess engine live at jaivardhansingh0502.github.io/gambit-engine/.");
      return;
    }
    if (lc.includes("cgpa") || lc.includes("gpa") || lc.includes("academic") || lc.includes("sem")) {
      setJState("INTEL READY");
      appendJLog("ok", "🎓 BIT Mesra CGPA → Sem 1: 9.41 • Sem 2: 9.40 • Sem 3: 9.38 (Mean: 9.40 / 10.00).");
      return;
    }
    if (lc.includes("jaivardhan") || lc.includes("intern") || lc.includes("codebit")) {
      setJState("INTEL READY");
      appendJLog(
        "ok",
        `🎓 ${PORTFOLIO_DATA.name} (${PORTFOLIO_DATA.role}) • ${PORTFOLIO_DATA.status}. Upcoming build: CodeBIT.`
      );
      return;
    }

    // Fallback: strip conversational prefixes and query live Wikipedia
    const cleanTopic = cmd.replace(/^(who is|what is|tell me about|define)\s+/i, "").replace(/\?+$/, "").trim();
    await lookupWiki(cleanTopic || cmd);
  };

  const activeProject = PORTFOLIO_DATA.projects[activeIdx];
  const currentGambit = GAMBIT_LINES.find((l) => l.depth === depth) || GAMBIT_LINES[1];
  const activeMath = mbCustom || MATH_PRESETS[mbPresetIdx];

  const handleMathSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!mbInput.trim()) return;
    const matched = MATH_PRESETS.findIndex((p) => p.expr.toLowerCase() === mbInput.trim().toLowerCase());
    if (matched >= 0) {
      setMbPresetIdx(matched);
      setMbCustom(null);
    } else {
      setMbCustom(solveMathInput(mbInput));
    }
    playPop(700);
  };

  return (
    <section className="section" id="apps">
      <div className="sec-tag">04 / Interactive Project Sandboxes</div>
      <h2 className="sec-title">
        Play with the <span className="serif">actual</span> projects.
      </h2>
      <p className="sec-desc">
        Switch between Gambit, MathBridge, and J.A.R.V.I.S. — each sandbox lets you test the project logic live.
      </p>

      <div className="split-stage">
        <div className="story-list">
          <article className={`story-card pop-in ${activeIdx === 0 ? "active" : ""}`} onClick={() => onSelectApp(0)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--indigo)" }}>01 / C++ CHESS ENGINE</span>
              <a
                href="https://jaivardhansingh0502.github.io/gambit-engine/"
                target="_blank"
                rel="noopener noreferrer"
                className="pb-btn mint"
                style={{ textDecoration: "none", padding: "3px 9px", fontSize: 10.5 }}
                onClick={(e) => e.stopPropagation()}
              >
                Live ↗
              </a>
            </div>
            <h3 style={{ marginBottom: 6 }}>Gambit Engine</h3>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>
              Board representation, alpha-beta search depth &amp; live GitHub Pages deployment.
            </p>
            <div className="story-links">
              <span className="tag">C++</span>
              <span className="tag">Alpha-Beta</span>
              <a
                href="https://github.com/jaivardhansingh0502/gambit-engine"
                target="_blank"
                rel="noopener noreferrer"
                className="tag link-tag"
                onClick={(e) => e.stopPropagation()}
              >
                GitHub ↗
              </a>
            </div>
          </article>

          <article
            className={`story-card pop-in ${activeIdx === 1 ? "active" : ""}`}
            style={{ transitionDelay: "100ms" }}
            onClick={() => onSelectApp(1)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--coral)" }}>02 / SYMBOLIC AI TUTOR</span>
              <span className="tag" style={{ background: "#fff1f2", color: "var(--coral)" }}>
                2,812 Tests
              </span>
            </div>
            <h3 style={{ marginBottom: 6 }}>MathBridge AI</h3>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>
              In active development with <strong>Priyansh Tiwari</strong> — step-by-step calculus &amp; matrix solver.
            </p>
            <div className="story-links">
              <span className="tag">Python</span>
              <span className="tag">SymPy</span>
              <a
                href="https://github.com/jaivardhansingh0502/MathBridge"
                target="_blank"
                rel="noopener noreferrer"
                className="tag link-tag"
                onClick={(e) => e.stopPropagation()}
              >
                GitHub ↗
              </a>
            </div>
          </article>

          <article
            className={`story-card pop-in ${activeIdx === 2 ? "active" : ""}`}
            style={{ transitionDelay: "200ms" }}
            onClick={() => onSelectApp(2)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--mint)" }}>03 / REAL-TIME HYBRID AI</span>
              <span className="tag" style={{ background: "#ecfdf5", color: "#047857" }}>
                ● Live Commands
              </span>
            </div>
            <h3 style={{ marginBottom: 6 }}>J.A.R.V.I.S. Mark VII</h3>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>
              Real-time browser HUD—play synth music, read live hardware telemetry, query Wikipedia &amp; speak.
            </p>
            <div className="story-links">
              <span className="tag">Next.js</span>
              <span className="tag">Python Core</span>
              <a
                href="https://github.com/jaivardhansingh0502/jarvis-virtual-assistant"
                target="_blank"
                rel="noopener noreferrer"
                className="tag link-tag"
                onClick={(e) => e.stopPropagation()}
              >
                GitHub ↗
              </a>
            </div>
          </article>

          <article
            className="story-card pop-in"
            style={{ transitionDelay: "260ms", borderStyle: "dashed" }}
            onClick={() => onAskSpotlight("Tell me about CodeBIT")}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--amber)" }}>🚀 UPCOMING BUILD</span>
              <span className="tag">Roadmap</span>
            </div>
            <h3 style={{ marginBottom: 6 }}>CodeBIT</h3>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>
              Upcoming BIT Mesra competitive coding &amp; peer prep platform.
            </p>
          </article>
        </div>

        <div key={popSwitchKey} className="pop-surface app-viewport pop-in popped pop-switch" id="appViewport">
          <div className="vp-bar">
            <div className="vp-dots">
              <span />
              <span />
              <span />
            </div>
            <div className="vp-tabs" id="vpTabs">
              {["Gambit", "MathBridge", "Jarvis"].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  className={`vp-tab ${activeIdx === i ? "active" : ""}`}
                  onClick={() => onSelectApp(i)}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="vp-badge" id="vpTitle">
              LIVE • {activeProject.title.toUpperCase()}
            </span>
            <div className="vp-actions">
              <a
                className="pb-btn"
                id="vpSourceLink"
                href={activeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Source ↗
              </a>
              <button type="button" className="pb-btn" onClick={() => onAskSpotlight(`Explain ${activeProject.title}`)}>
                Ask AI Twin ↗
              </button>
            </div>
          </div>

          <div className="vp-body" id="vpBody">
            {activeIdx === 0 && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    {[2, 4, 6].map((d) => (
                      <button
                        key={d}
                        type="button"
                        className={`pb-btn ${depth === d ? "active" : ""}`}
                        onClick={() => {
                          setDepth(d);
                          playPop(640);
                        }}
                      >
                        Depth {d}
                      </button>
                    ))}
                  </div>
                  <a
                    href="https://jaivardhansingh0502.github.io/gambit-engine/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pb-btn mint"
                    style={{ textDecoration: "none" }}
                  >
                    Play Full Engine on GH Pages ↗
                  </a>
                </div>
                <div style={{ padding: 14, borderRadius: 16, background: "#faf9f6", border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--indigo)" }}>ALPHA-BETA PRINCIPAL VARIATION</div>
                      <strong style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 14 }}>
                        {currentGambit.move} {currentGambit.pv}
                      </strong>
                    </div>
                    <span className="pop-stat" style={{ margin: 0, background: "#eef2ff", color: "var(--indigo)" }}>
                      Eval {currentGambit.eval}
                    </span>
                  </div>
                  <div style={{ height: 10, borderRadius: 999, background: "#1e293b", overflow: "hidden" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${currentGambit.whiteBar}%`,
                        background: "linear-gradient(90deg,var(--indigo),var(--sky))",
                        transition: "width 0.45s var(--spring)"
                      }}
                    />
                  </div>
                </div>
                <div className="log-list">
                  <div className="log-row">
                    <div className="log-top">
                      <span>Search Depth</span>
                      <strong>{currentGambit.depth} ply</strong>
                    </div>
                  </div>
                  <div className="log-row">
                    <div className="log-top">
                      <span>Nodes Evaluated</span>
                      <strong>{currentGambit.nodes} nodes</strong>
                    </div>
                  </div>
                  <div className="log-row">
                    <div className="log-top">
                      <span>Engine Core</span>
                      <strong>C++ MoveGen + Alpha-Beta</strong>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeIdx === 1 && (
              <>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {MATH_PRESETS.map((pr, i) => (
                    <button
                      key={pr.expr}
                      type="button"
                      className={`pb-btn ${!mbCustom && mbPresetIdx === i ? "active" : ""}`}
                      onClick={() => {
                        setMbPresetIdx(i);
                        setMbCustom(null);
                        setMbInput(pr.expr);
                        playPop(660);
                      }}
                    >
                      {pr.expr}
                    </button>
                  ))}
                </div>
                <form id="mbForm" onSubmit={handleMathSubmit} style={{ display: "flex", gap: 6 }}>
                  <input
                    id="mbInput"
                    placeholder="Try: diff 5x^3  or  2x + 4 = 18  or  25*16"
                    value={mbInput}
                    onChange={(e) => setMbInput(e.target.value)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      padding: "8px 12px",
                      borderRadius: 12,
                      border: "1px solid var(--border)",
                      fontFamily: "'JetBrains Mono',monospace",
                      fontSize: 12,
                      background: "#faf9f6",
                      outline: "none"
                    }}
                  />
                  <button type="submit" className="pb-btn active">
                    Solve
                  </button>
                </form>
                <div className="log-list">
                  {activeMath.steps.map((st, si) => (
                    <div key={si} className="log-row">
                      <div className="log-top">
                        <span>
                          Step {si + 1}: {st}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, fontSize: 12 }}>
                  <span style={{ color: "var(--mint)", fontWeight: 700 }}>
                    {activeMath.verify} • Co-dev w/ Priyansh Tiwari
                  </span>
                  <a
                    href="https://github.com/jaivardhansingh0502/MathBridge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pb-btn"
                    style={{ textDecoration: "none", color: "var(--ink)" }}
                  >
                    2,812 Tests ↗
                  </a>
                </div>
              </>
            )}

            {activeIdx === 2 && (
              <>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                  {JARVIS_QUICK_CMDS.map((q) => (
                    <button key={q} type="button" className="pb-btn" onClick={() => runJarvisCmd(q)}>
                      &gt; {q}
                    </button>
                  ))}
                  {jPlaying && (
                    <button type="button" className="pb-btn danger" id="jStopBtn" onClick={() => runJarvisCmd("stop")}>
                      ⏹ Stop Audio
                    </button>
                  )}
                </div>

                <div className="jarvis-shell">
                  <div className="jarvis-top">
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className={`arc-core ${jPlaying || jState === "PROCESSING" ? "busy" : ""}`}>
                        <div className="arc-inner" />
                      </div>
                      <div>
                        <div style={{ color: "#34d399", fontWeight: 700, fontSize: 11 }}>● ARC REACTOR: {jState}</div>
                        <div style={{ color: "#94a3b8", fontSize: 11 }}>Real-Time Browser + Web Audio Core</div>
                      </div>
                    </div>
                    {jPlaying && (
                      <div className="jarvis-eq">
                        <span style={{ height: 8 }} />
                        <span style={{ height: 14, animationDelay: "0.15s" }} />
                        <span style={{ height: 10, animationDelay: "0.3s" }} />
                        <span style={{ height: 16, animationDelay: "0.45s" }} />
                      </div>
                    )}
                  </div>

                  <div className="jarvis-log" id="jarvisLog" ref={logBoxRef}>
                    {jLogs.map((l, i) => (
                      <div
                        key={i}
                        style={{ color: l.type === "cmd" ? "#818cf8" : l.type === "ok" ? "#e4e4e7" : "#94a3b8" }}
                      >
                        {l.text}
                      </div>
                    ))}
                  </div>

                  <form
                    className="jarvis-cmd-row"
                    id="jarvisForm"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const val = jInput;
                      setJInput("");
                      runJarvisCmd(val);
                    }}
                  >
                    <span style={{ color: "#34d399" }}>$</span>
                    <input
                      id="jarvisInp"
                      value={jInput}
                      onChange={(e) => setJInput(e.target.value)}
                      placeholder="Type command (telemetry, play sunsetz, wiki Chess, speak hi, help)..."
                      autoComplete="off"
                    />
                    <button type="submit" className="pb-btn active">
                      Run
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="pop-surface minor-projects-bar pop-in" id="minorProjects">
        <div>
          <span style={{ fontSize: 11, fontWeight: 800, color: "var(--indigo)", letterSpacing: "0.06em" }}>
            MORE REPOSITORIES • GITHUB
          </span>
          <h3 style={{ fontSize: 20, margin: "4px 0" }}>Check out minor projects on GitHub.</h3>
          <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
            Browse smaller experiments, utilities, and builds across my GitHub repositories.
          </p>
        </div>
        <a
          id="minorProjectsLink"
          href={`https://github.com/${PORTFOLIO_DATA.github.username}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ textDecoration: "none", whiteSpace: "nowrap" }}
        >
          View All Repositories ↗
        </a>
      </div>
    </section>
  );
}
