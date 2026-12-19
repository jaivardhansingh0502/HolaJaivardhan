import { useEffect, useState, type MouseEvent } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop, scrollToSection } from "../utils/sound";

const MINI_REPLIES = [
  "Upcoming BIT Mesra coding hub 🚀",
  "Gambit C++ chess engine on GH Pages ♟️",
  "MathBridge: 2,812 tests passing 🧮"
];

const DODGE_PILLS = ["♟️ Gambit Chess", "🪨 Stone", "📄 Paper", "✂️ Scissor", "⚡ Mate-in-1", "🎮 Mini-Arena"];

const CORE_STACK_CARDS = [
  { code: "C", name: "C", role: "Systems & Memory", tint: "#eef2ff", ink: "#4f46e5" },
  { code: "C++", name: "C++", role: "DSA & Gambit AI", tint: "#f0f9ff", ink: "#0284c7" },
  { code: "PY", name: "Python", role: "AI & Automation", tint: "#fefce8", ink: "#ca8a04" },
  { code: "JV", name: "Java", role: "OOP & Backend", tint: "#fff1f2", ink: "#e11d48" },
  { code: "SB", name: "Spring Boot", role: "REST Services", tint: "#ecfdf5", ink: "#059669" },
  { code: "SQL", name: "MySQL", role: "Relational Data", tint: "#f3e8ff", ink: "#7c3aed" }
] as const;

const NEXT_STACK_CARDS = [
  { code: "TS", name: "TypeScript", role: "Type-safe full-stack web apps & tooling", accent: "#38bdf8" },
  { code: "GO", name: "Go", role: "High-concurrency backend services & APIs", accent: "#34d399" }
] as const;

interface BentoVaultProps {
  onSelectApp: (idx: number) => void;
  onOpenSpotlight: () => void;
  onAskSpotlight: (q: string) => void;
}

export function BentoVault({ onSelectApp, onOpenSpotlight, onAskSpotlight }: BentoVaultProps) {
  const [liveNodes, setLiveNodes] = useState("12,480");
  const [replyIdx, setReplyIdx] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => {
      setLiveNodes((12200 + Math.floor(Math.random() * 680)).toLocaleString());
    }, 900);
    const t2 = setInterval(() => {
      setReplyIdx((i) => (i + 1) % MINI_REPLIES.length);
    }, 2400);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, []);

  const handlePillEnter = (e: MouseEvent<HTMLSpanElement>) => {
    const pill = e.currentTarget;
    const rx = (Math.random() * 28 - 14).toFixed(0);
    const ry = (-12 - Math.random() * 14).toFixed(0);
    const rot = (Math.random() * 16 - 8).toFixed(0);
    pill.style.transform = `translate(${rx}px, ${ry}px) rotate(${rot}deg) scale(1.14)`;
    pill.style.background = "var(--indigo)";
    pill.style.color = "#fff";
    playPop(640);
  };

  const handlePillLeave = (e: MouseEvent<HTMLSpanElement>) => {
    const pill = e.currentTarget;
    pill.style.transform = "";
    pill.style.background = "";
    pill.style.color = "";
  };

  return (
    <section className="section" id="vault">
      <div className="sec-tag">02 / Featured Projects &amp; Roadmap</div>
      <h2 className="sec-title">
        Built from <span className="serif">scratch,</span> brick by brick.
      </h2>
      <p className="sec-desc">
        From a C++ chess engine and a 2,812-test symbolic math solver to J.A.R.V.I.S. and my upcoming BIT Mesra build,
        CodeBIT.
      </p>

      <div className="vault-grid">
        <article
          className="pop-surface vault-card wide pop-in tilt-3d"
          style={{ transitionDelay: "0ms" }}
          onClick={() => {
            scrollToSection("apps");
            onSelectApp(0);
          }}
        >
          <span className="pop-float-tag">♟️ C++ • Live GH Pages</span>
          <div className="kv-stage" style={{ background: "linear-gradient(135deg,#eef2ff,#f0f9ff)", justifyContent: "space-between", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,20px)", borderRadius: 8, overflow: "hidden", border: "1px solid var(--border)" }}>
              {[
                ["♜", "#fff"], ["", "#cbd5e1"], ["♛", "#fff"], ["♚", "#cbd5e1"],
                ["♟", "#cbd5e1"], ["", "#fff"], ["♘", "#cbd5e1"], ["♖", "#fff"]
              ].map(([piece, bg], i) => (
                <span key={i} style={{ height: 20, background: bg, display: "grid", placeItems: "center", fontSize: 12 }}>
                  {piece}
                </span>
              ))}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 700, color: "var(--indigo)", marginBottom: 6 }}>
                ALPHA-BETA EVAL • <span id="liveRps">{liveNodes}</span> nodes/s
              </div>
              <div className="live-bars" style={{ height: 44 }}>
                {[
                  [45, "0s"], [82, "0.12s"], [60, "0.24s"], [95, "0.36s"], [74, "0.48s"]
                ].map(([h, delay], i) => (
                  <div key={i} className="l-bar" style={{ height: `${h}%`, animationDelay: delay as string }} />
                ))}
              </div>
            </div>
          </div>
          <div>
            <h3>Gambit — C++ Chess Engine</h3>
            <p>Board representation, legal move generation, alpha-beta pruning &amp; AI play deployed on GitHub Pages.</p>
          </div>
        </article>

        <article
          className="pop-surface vault-card pop-in tilt-3d"
          style={{ transitionDelay: "80ms" }}
          onClick={() => {
            scrollToSection("apps");
            onSelectApp(1);
          }}
        >
          <span className="pop-float-tag" style={{ background: "var(--coral)" }}>
            🧮 2,812 Tests
          </span>
          <div className="kv-stage" style={{ background: "linear-gradient(135deg,#fdf2f8,#eef2ff)", flexDirection: "column", gap: 4, fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5 }}>
            <div style={{ color: "var(--indigo)", fontWeight: 700 }}>∫ x·cos(x) dx</div>
            <div style={{ color: "var(--ink)" }}>= x·sin(x) + cos(x) + C</div>
            <span style={{ fontSize: 10.5, color: "var(--mint)", fontWeight: 700 }}>✓ FTC Verified</span>
          </div>
          <div>
            <h3>MathBridge AI</h3>
            <p>
              Python + SymPy symbolic solver &amp; tutor—currently in development with <strong>Priyansh Tiwari</strong>.
            </p>
          </div>
        </article>

        <article
          className="pop-surface vault-card pop-in tilt-3d"
          style={{ transitionDelay: "140ms" }}
          onClick={() => {
            scrollToSection("apps");
            onSelectApp(2);
          }}
        >
          <span className="pop-float-tag">⚡ Hybrid AI</span>
          <div className="kv-stage" style={{ background: "linear-gradient(135deg,#fff1f2,#fef3c7)" }}>
            <div className="orbit-ring">
              <div className="orb-dot" style={{ top: -11, left: 35 }}>🎙️</div>
              <div className="orb-dot" style={{ bottom: -11, left: 35 }}>🧠</div>
              <div className="orb-dot" style={{ left: -11, top: 35 }}>📊</div>
            </div>
          </div>
          <div>
            <h3>J.A.R.V.I.S. Mark VII</h3>
            <p>Next.js + Python virtual assistant with voice HUD &amp; live PC hardware telemetry.</p>
          </div>
        </article>

        <article
          className="pop-surface vault-card pop-in tilt-3d"
          style={{ transitionDelay: "200ms" }}
          onClick={onOpenSpotlight}
        >
          <span className="pop-float-tag" style={{ background: "var(--indigo)" }}>
            ✦ Press ⌘K
          </span>
          <div className="kv-stage" style={{ flexDirection: "column", alignItems: "stretch", gap: 7, background: "linear-gradient(135deg,#ecfdf5,#eff6ff)" }}>
            <div style={{ alignSelf: "flex-end", background: "var(--ink)", color: "#fff", padding: "5px 10px", borderRadius: 10, fontSize: 11, fontWeight: 600 }}>
              What is CodeBIT?
            </div>
            <div
              id="miniTwinReply"
              style={{ alignSelf: "flex-start", background: "#fff", border: "1px solid var(--border)", padding: "6px 10px", borderRadius: 10, fontSize: 11.5, fontWeight: 600, color: "var(--indigo)" }}
            >
              {MINI_REPLIES[replyIdx]}
            </div>
          </div>
          <div>
            <h3>Built-In AI Twin</h3>
            <p>Ask about Gambit, MathBridge, Jarvis, or upcoming CodeBIT anytime.</p>
          </div>
        </article>

        <article
          className="pop-surface vault-card pop-in tilt-3d"
          style={{ transitionDelay: "260ms" }}
          onClick={() => onAskSpotlight("Tell me about CodeBIT")}
        >
          <span className="pop-float-tag" style={{ background: "var(--mint)" }}>
            🚀 Upcoming
          </span>
          <div className="kv-stage" style={{ background: "#f0fdf4", fontFamily: "'JetBrains Mono',monospace", fontSize: 11, flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
            <div className="scan-beam" />
            <div style={{ color: "#047857", fontWeight: 700 }}>&gt; init CodeBIT --campus="BIT Mesra"</div>
            <div style={{ color: "#52525b" }}>&nbsp;&nbsp;contests • peer rooms • AI hints</div>
            <div style={{ color: "var(--indigo)", fontWeight: 700 }}>&nbsp;&nbsp;● Status: Building Next</div>
          </div>
          <div>
            <h3>Upcoming: CodeBIT</h3>
            <p>Next flagship build—a coding &amp; practice hub crafted for BIT Mesra.</p>
          </div>
        </article>

        <article
          className="pop-surface vault-card center-span pop-in tilt-3d"
          style={{ transitionDelay: "320ms" }}
          onClick={() => scrollToSection("games")}
        >
          <span className="pop-float-tag" style={{ background: "var(--amber)", color: "var(--ink)" }}>
            🎮 Play Games ↓
          </span>
          <div className="kv-stage" style={{ background: "linear-gradient(135deg,#fefce8,#fdf2f8)" }}>
            <div className="dodge-zone" id="dodgeZone">
              {DODGE_PILLS.map((label) => (
                <span key={label} className="dodge-pill" onMouseEnter={handlePillEnter} onMouseLeave={handlePillLeave}>
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <h3>Getting Bored? Play a Game Built by Me</h3>
            <p>Try my interactive mini-games below or launch Gambit directly on GitHub Pages.</p>
          </div>
        </article>
      </div>

      <div className="stack-showcase pop-in" id="techStack">
        <article className="pop-surface stack-core-panel">
          <div className="stack-panel-head">
            <span className="stack-kicker">Core Tech Stack</span>
            <span className="stack-count-badge">{PORTFOLIO_DATA.skills.core.length} Languages &amp; Frameworks</span>
          </div>
          <div className="stack-cards-grid">
            {CORE_STACK_CARDS.map((item) => (
              <div key={item.name} className="stack-tile">
                <span className="stack-glyph" style={{ background: item.tint, color: item.ink }}>
                  {item.code}
                </span>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="pop-surface stack-next-panel">
          <div className="stack-panel-head">
            <span className="stack-kicker next">
              <i className="stack-live-dot" /> Learning Next
            </span>
            <span className="stack-next-tag">Roadmap</span>
          </div>
          <div className="stack-next-list">
            {NEXT_STACK_CARDS.map((item) => (
              <div key={item.name} className="stack-next-item">
                <span className="stack-next-glyph" style={{ borderColor: item.accent, color: item.accent }}>
                  {item.code}
                </span>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="stack-next-foot">
            Expanding systems performance &amp; backend concurrency alongside {PORTFOLIO_DATA.skills.learningNext.join(" & ")}.
          </p>
        </article>
      </div>
    </section>
  );
}
