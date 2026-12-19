import { useState } from "react";
import { playPop, scrollToSection } from "../utils/sound";

interface IntroStackDeckProps {
  onSelectApp: (idx: number) => void;
  onAskSpotlight: (q: string) => void;
  onOpenSpotlight: () => void;
}

export function IntroStackDeck({ onSelectApp, onAskSpotlight, onOpenSpotlight }: IntroStackDeckProps) {
  const [frontIdx, setFrontIdx] = useState(0);
  const totalCards = 4;

  const cycleDeck = () => {
    setFrontIdx((prev) => (prev + 1) % totalCards);
    playPop(620);
  };

  const handleCardClick = (idx: number) => {
    if (idx !== frontIdx) {
      setFrontIdx(idx);
      playPop(640);
    } else {
      cycleDeck();
    }
  };

  const slotFor = (idx: number) => String((idx - frontIdx + totalCards) % totalCards);

  return (
    <section className="intro-cards-band" id="intro-cards">
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <span className="sec-tag" style={{ marginBottom: 6 }}>
          Quick Highlights • Click any card behind to bring it forward
        </span>
      </div>

      <div className="intro-stack-stage" id="introStackStage">
        <article
          className="pop-surface stack-intro-card"
          data-slot={slotFor(0)}
          data-idx="0"
          onClick={() => handleCardClick(0)}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: "var(--indigo)" }}>01 / FEATURED ENGINE</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--mint)" }}>● Live on GH Pages</span>
          </div>
          <h3 style={{ fontSize: 22 }}>Gambit Chess Engine</h3>
          <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
            Built from scratch in C++ — board representation, search algorithms &amp; AI.
          </p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <a
              href="https://jaivardhansingh0502.github.io/gambit-engine/"
              target="_blank"
              rel="noopener noreferrer"
              className="pb-btn"
              style={{ textDecoration: "none", color: "var(--ink)" }}
              onClick={(e) => e.stopPropagation()}
            >
              GH Pages ↗
            </a>
            <button
              type="button"
              className="pb-btn active"
              onClick={(e) => {
                e.stopPropagation();
                scrollToSection("apps");
                onSelectApp(0);
              }}
            >
              Try Sandbox →
            </button>
          </div>
        </article>

        <article
          className="pop-surface stack-intro-card"
          data-slot={slotFor(1)}
          data-idx="1"
          onClick={() => handleCardClick(1)}
        >
          <span style={{ fontSize: 11, fontWeight: 800, color: "var(--coral)" }}>02 / STATUS</span>
          <div>
            <h3 style={{ fontSize: 22, marginBottom: 6 }}>Open to Internships</h3>
            <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
              SDE • Full-Stack • AI Systems • 4th Sem B.Tech CSE at BIT Mesra
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="pop-stat" style={{ margin: 0 }}>
              Available 2026
            </span>
            <button
              type="button"
              className="pb-btn active"
              onClick={(e) => {
                e.stopPropagation();
                onAskSpotlight("Is he open to internships?");
              }}
            >
              Ask Twin →
            </button>
          </div>
        </article>

        <article
          className="pop-surface stack-intro-card"
          data-slot={slotFor(2)}
          data-idx="2"
          onClick={() => handleCardClick(2)}
        >
          <span style={{ fontSize: 11, fontWeight: 800, color: "var(--mint)" }}>✦ AI TWIN ONLINE</span>
          <div>
            <h3 style={{ fontSize: 22, marginBottom: 6 }}>Ask Anything Instantly</h3>
            <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
              Trained on BIT Mesra journey, projects &amp; live GitHub stats
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="pop-stat" style={{ margin: 0 }}>
              Press ⌘K
            </span>
            <button
              type="button"
              className="pb-btn active"
              onClick={(e) => {
                e.stopPropagation();
                onOpenSpotlight();
              }}
            >
              Open ⌘K →
            </button>
          </div>
        </article>

        <article
          className="pop-surface stack-intro-card"
          data-slot={slotFor(3)}
          data-idx="3"
          onClick={() => handleCardClick(3)}
        >
          <img src="assets/photo-moon-star.jpg" alt="Off-the-clock photography preview" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong style={{ fontSize: 15 }}>📸 Off the clock</strong>
            <button
              type="button"
              className="pb-btn active"
              onClick={(e) => {
                e.stopPropagation();
                scrollToSection("photos");
              }}
            >
              View Gallery ↗
            </button>
          </div>
        </article>
      </div>

      <div style={{ textAlign: "center", marginTop: 8 }}>
        <button type="button" className="pb-btn" onClick={cycleDeck}>
          ↻ Cycle Cards ({frontIdx + 1}/{totalCards})
        </button>
      </div>
    </section>
  );
}
