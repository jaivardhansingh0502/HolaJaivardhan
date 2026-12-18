import { useEffect, useRef, useState } from "react";
import { playPop } from "../utils/sound";

const LAYERS = [
  {
    id: "L0",
    short: "LAYER 01 • FRONTEND",
    name: "Next.js + Arc Reactor HUD",
    badge: "Web Speech",
    icon: "🎙️",
    bg: "#eef2ff",
    color: "var(--indigo)",
    tag: "LAYER 01 • VOICE & HUD",
    desc: "Captures continuous speech via Web Speech API and animates real-time HUD states."
  },
  {
    id: "L1",
    short: "LAYER 02 • API ROUTE",
    name: "Server AI Proxy (/api/ai)",
    badge: "Gemini / GPT",
    icon: "🛡️",
    bg: "#fff1f2",
    color: "var(--coral)",
    tag: "LAYER 02 • API ROUTE",
    desc: "Keeps Gemini & OpenAI tokens strictly server-side with fast multi-provider switching."
  },
  {
    id: "L2",
    short: "LAYER 03 • CORE ENGINE",
    name: "Python 3 OS & SymPy Core",
    badge: "Automation",
    icon: "🐍",
    bg: "#fef3c7",
    color: "var(--amber)",
    tag: "LAYER 03 • CORE ENGINE",
    desc: "Handles native OS commands, voice automation, and symbolic mathematical verification."
  },
  {
    id: "L3",
    short: "LAYER 04 • TELEMETRY",
    name: "Live RAM, CPU & Battery",
    badge: "Real-Time",
    icon: "📊",
    bg: "#ecfdf5",
    color: "var(--mint)",
    tag: "LAYER 04 • TELEMETRY",
    desc: "Streams real-time host diagnostics, ping, and system uptime directly to the UI."
  }
];

export function Pipeline3D() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [manualCollapse, setManualCollapse] = useState(false);
  const [inspPop, setInspPop] = useState(false);
  const runwayRef = useRef<HTMLElement | null>(null);
  const packetRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const updateTransforms = () => {
      const run = runwayRef.current;
      if (!run || window.innerWidth <= 880) return;
      const rr = run.getBoundingClientRect();
      const span = Math.max(1, run.offsetHeight - window.innerHeight);
      const p = manualCollapse ? 0.08 : Math.max(0.15, Math.min(1, (-rr.top + 180) / span));
      const yOffsets = [-188, -62, 62, 188];
      const xOffsets = [-26, -9, 9, 26];
      layerRefs.current.forEach((el, i) => {
        if (!el) return;
        const ty = yOffsets[i] * p;
        const tx = xOffsets[i] * p;
        const rx = (1 - p) * 20;
        const sc = 0.94 + 0.06 * p;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      });
    };

    updateTransforms();
    window.addEventListener("scroll", updateTransforms, { passive: true });
    window.addEventListener("resize", updateTransforms);
    return () => {
      window.removeEventListener("scroll", updateTransforms);
      window.removeEventListener("resize", updateTransforms);
    };
  }, [manualCollapse]);

  const inspectLayer = (idx: number) => {
    playPop(540 + idx * 60);
    setActiveLayer(idx);
    setInspPop(true);
    setTimeout(() => setInspPop(false), 180);
  };

  const traceLiveRequest = () => {
    packetRef.current?.animate(
      [
        { top: "4%", opacity: 1, transform: "translate(-50%,-50%) scale(1)" },
        { top: "96%", opacity: 1, transform: "translate(-50%,-50%) scale(1.25)" },
        { top: "100%", opacity: 0, transform: "translate(-50%,-50%) scale(0.6)" }
      ],
      { duration: 1100, easing: "cubic-bezier(0.22,1,0.36,1)" }
    );
    [0, 1, 2, 3].forEach((idx) => {
      setTimeout(() => inspectLayer(idx), idx * 240);
    });
  };

  const current = LAYERS[activeLayer];

  return (
    <section className="explode-runway" id="explode" ref={runwayRef}>
      <div className="explode-sticky">
        <div className="pop-in">
          <div className="sec-tag">03 / Interactive 3D Pipeline</div>
          <h2 className="sec-title">
            How <span className="serif">J.A.R.V.I.S.</span> thinks in 3D.
          </h2>
          <p className="sec-desc" style={{ marginBottom: 22 }}>
            Click any layer to inspect the hybrid Next.js + Python architecture, or fire a live command trace down the
            pipeline.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button type="button" className="btn-primary" onClick={traceLiveRequest}>
              ⚡ Trace Live Command
            </button>
            <button
              type="button"
              className="btn-glass"
              id="explodeToggleBtn"
              onClick={() => {
                playPop(620);
                setManualCollapse((c) => !c);
              }}
            >
              🧊 Toggle Stack
            </button>
          </div>

          <div
            className="layer-inspector"
            id="layerInspector"
            style={inspPop ? { transform: "scale(1.03)" } : undefined}
          >
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 700, color: "var(--indigo)", marginBottom: 4 }}>
              {current.tag}
            </div>
            <strong style={{ fontSize: 16, display: "block", marginBottom: 4 }}>{current.name}</strong>
            <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.55 }}>{current.desc}</p>
          </div>
        </div>

        <div className="layer-stack" id="layerStack">
          <div className="data-beam">
            <div className="beam-packet" id="beamPacket" ref={packetRef} />
          </div>
          {LAYERS.map((layer, idx) => (
            <div
              key={layer.id}
              id={layer.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              className={`arch-layer ${activeLayer === idx ? "lit-layer" : ""}`}
              onClick={() => inspectLayer(idx)}
            >
              <div className="arch-left">
                <div className="arch-ico" style={{ background: layer.bg }}>
                  {layer.icon}
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: layer.color }}>{layer.short}</div>
                  <strong>{layer.name}</strong>
                </div>
              </div>
              <span className="pop-stat" style={{ margin: 0 }}>
                {layer.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
