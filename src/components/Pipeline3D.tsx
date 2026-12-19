import { useRef, useState } from "react";
import { playPop } from "../utils/sound";

const LAYERS = [
  {
    id: "L0",
    num: "01",
    short: "LAYER 01 • FRONTEND",
    name: "Next.js + Arc Reactor HUD",
    badge: "Web Speech",
    bg: "#eef2ff",
    color: "var(--indigo)",
    tag: "LAYER 01 • VOICE & HUD",
    desc: "Captures continuous speech via Web Speech API and animates real-time HUD states."
  },
  {
    id: "L1",
    num: "02",
    short: "LAYER 02 • API ROUTE",
    name: "Server AI Proxy (/api/ai)",
    badge: "Gemini / GPT",
    bg: "#fff1f2",
    color: "var(--coral)",
    tag: "LAYER 02 • API ROUTE",
    desc: "Keeps Gemini & OpenAI tokens strictly server-side with fast multi-provider switching."
  },
  {
    id: "L2",
    num: "03",
    short: "LAYER 03 • CORE ENGINE",
    name: "Python 3 OS & SymPy Core",
    badge: "Automation",
    bg: "#fef3c7",
    color: "#b45309",
    tag: "LAYER 03 • CORE ENGINE",
    desc: "Handles native OS commands, voice automation, and symbolic mathematical verification."
  },
  {
    id: "L3",
    num: "04",
    short: "LAYER 04 • TELEMETRY",
    name: "Live RAM, CPU & Battery",
    badge: "Real-Time",
    bg: "#ecfdf5",
    color: "#047857",
    tag: "LAYER 04 • TELEMETRY",
    desc: "Streams real-time host diagnostics, ping, and system uptime directly to the UI."
  }
];

export function Pipeline3D() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [expandAll, setExpandAll] = useState(false);
  const [inspPop, setInspPop] = useState(false);
  const packetRef = useRef<HTMLDivElement | null>(null);

  const inspectLayer = (idx: number) => {
    playPop(540 + idx * 60);
    setActiveLayer(idx);
    setInspPop(true);
    setTimeout(() => setInspPop(false), 180);
  };

  const traceLiveRequest = () => {
    packetRef.current?.animate(
      [
        { top: "6%", opacity: 1, transform: "translate(-50%,-50%) scale(1)" },
        { top: "94%", opacity: 1, transform: "translate(-50%,-50%) scale(1.25)" },
        { top: "100%", opacity: 0, transform: "translate(-50%,-50%) scale(0.6)" }
      ],
      { duration: 1050, easing: "cubic-bezier(0.22,1,0.36,1)" }
    );
    [0, 1, 2, 3].forEach((idx) => {
      setTimeout(() => inspectLayer(idx), idx * 240);
    });
  };

  const current = LAYERS[activeLayer];

  return (
    <section className="section" id="explode">
      <div className="pipeline-grid">
        <div className="pop-in">
          <div className="sec-tag">03 / Interactive Architecture</div>
          <h2 className="sec-title">
            How <span className="serif">J.A.R.V.I.S.</span> thinks in layers.
          </h2>
          <p className="sec-desc" style={{ marginBottom: 22 }}>
            Click any layer to inspect the hybrid Next.js + Python pipeline, or trace a live request down the stack.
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
                setExpandAll((v) => !v);
              }}
            >
              {expandAll ? "Compact Stack" : "Expand All Specs"}
            </button>
          </div>

          <div
            className="layer-inspector"
            id="layerInspector"
            style={inspPop ? { transform: "scale(1.02)" } : undefined}
          >
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 700, color: "var(--indigo)", marginBottom: 4 }}>
              {current.tag}
            </div>
            <strong style={{ fontSize: 16, display: "block", marginBottom: 4 }}>{current.name}</strong>
            <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.55 }}>{current.desc}</p>
          </div>
        </div>

        <div className="layer-stack pop-in" id="layerStack">
          <div className="data-beam" aria-hidden="true">
            <div className="beam-packet" id="beamPacket" ref={packetRef} />
          </div>

          {LAYERS.map((layer, idx) => {
            const isActive = activeLayer === idx;
            return (
              <div
                key={layer.id}
                id={layer.id}
                className={`arch-layer${isActive ? " lit-layer" : ""}`}
                onClick={() => inspectLayer(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    inspectLayer(idx);
                  }
                }}
              >
                <span className="arch-rail-dot" style={{ borderColor: isActive ? layer.color : undefined, background: isActive ? layer.color : undefined }} />
                <div className="arch-row-top">
                  <div className="arch-left">
                    <div className="arch-ico" style={{ background: layer.bg, color: layer.color }}>
                      {layer.num}
                    </div>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10.5, fontWeight: 700, color: layer.color }}>
                        {layer.short}
                      </div>
                      <strong>{layer.name}</strong>
                    </div>
                  </div>
                  <span className="pop-stat" style={{ margin: 0, flexShrink: 0 }}>
                    {layer.badge}
                  </span>
                </div>
                {expandAll && <p className="arch-expanded-desc">{layer.desc}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
