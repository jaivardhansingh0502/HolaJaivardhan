import { scrollToSection } from "../utils/sound";

interface CurrentWorkingOnProps {
  onSelectMathBridge: () => void;
}

export function CurrentWorkingOn({ onSelectMathBridge }: CurrentWorkingOnProps) {
  return (
    <section className="section" id="current" style={{ paddingTop: 28, paddingBottom: 36 }}>
      <article className="pop-surface current-card pop-in">
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span className="sec-tag" style={{ marginBottom: 0, background: "#fff1f2", color: "var(--coral)" }}>
              ● Currently Working On
            </span>
            <span className="tag">With Priyansh Tiwari</span>
          </div>
          <h2 className="sec-title" style={{ fontSize: "clamp(1.7rem, 3.3vw, 2.5rem)", marginBottom: 10 }}>
            Building <span className="serif">MathBridge</span> AI.
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "15.5px", lineHeight: 1.6, marginBottom: 18, maxWidth: 560 }}>
            Actively developing a symbolic mathematics solver &amp; step-by-step tutor in <strong>Python + SymPy</strong>{" "}
            alongside <strong>Priyansh Tiwari</strong> — covering algebra, multivariable calculus, ODEs, linear algebra
            &amp; 2D/3D plots with <strong>2,812 passing tests</strong>.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onSelectMathBridge();
                scrollToSection("apps");
              }}
            >
              🧮 Try Live Solver →
            </button>
            <a
              className="btn-glass"
              href="https://github.com/jaivardhansingh0502/MathBridge"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              View on GitHub ↗
            </a>
          </div>
        </div>

        <div className="current-meta">
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 700, color: "var(--indigo)" }}>
            ACTIVE SPRINT • MATHBRIDGE CORE
          </div>
          <div className="log-row" style={{ margin: 0 }}>
            <div className="log-top">
              <span>Symbolic Verification</span>
              <strong style={{ color: "var(--mint)" }}>2,812 tests ✓</strong>
            </div>
          </div>
          <div className="log-row" style={{ margin: 0 }}>
            <div className="log-top">
              <span>Core Stack</span>
              <strong>Python • SymPy • FastAPI</strong>
            </div>
          </div>
          <div className="log-row" style={{ margin: 0 }}>
            <div className="log-top">
              <span>Collaborator</span>
              <strong>Priyansh Tiwari</strong>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
