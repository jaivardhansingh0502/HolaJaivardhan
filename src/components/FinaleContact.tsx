import { useEffect, useRef } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { scrollToSection } from "../utils/sound";

interface FinaleContactProps {
  claps: number;
  onClap: (btnEl: HTMLButtonElement | null) => void;
  onCopyEmail: () => void;
  onOpenSpotlight: () => void;
}

export function FinaleContact({ claps, onClap, onCopyEmail, onOpenSpotlight }: FinaleContactProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const clapBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const fin = cardRef.current;
      if (!fin) return;
      const fr = fin.getBoundingClientRect();
      const fp = Math.max(0, Math.min(1, (window.innerHeight - fr.top) / (window.innerHeight * 0.65)));
      fin.style.transform = `scale(${(0.84 + fp * 0.16).toFixed(3)}) translateY(${((1 - fp) * 40).toFixed(1)}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="section" id="contact">
      <div className="pop-surface finale-card" id="finaleCard" ref={cardRef}>
        <div className="mini-avatar-stack" onClick={() => scrollToSection("photos")}>
          <div className="thumbs">
            <img src="assets/photo-desk.jpg" alt="Desk" />
            <img src="assets/photo-street.jpg" alt="Street" />
            <img src="assets/photo-lake.jpg" alt="Lake" />
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--ink)" }}>Code + Camera ↗</span>
        </div>
        <div className="sec-tag" style={{ display: "block", width: "fit-content", margin: "0 auto 12px" }}>
          08 / Let&apos;s Connect
        </div>
        <h2 className="sec-title" style={{ marginBottom: 12 }}>
          Open to <span className="serif">internships</span> &amp; collabs.
        </h2>
        <p style={{ color: "var(--muted)", maxWidth: 500, margin: "0 auto 24px", lineHeight: 1.6 }}>
          4th semester B.Tech CSE at BIT Mesra. Send a confetti high-five, copy my email, or chat with my AI Twin!
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <button
            type="button"
            className="clap-btn"
            id="clapBtn"
            ref={clapBtnRef}
            onClick={() => onClap(clapBtnRef.current)}
          >
            <span>🙌 High-Five</span>
            <span id="clapCount" style={{ background: "#fff", padding: "4px 11px", borderRadius: 999, fontSize: 13 }}>
              {claps}
            </span>
          </button>
          <button type="button" className="btn-primary" onClick={onCopyEmail}>
            Copy {PORTFOLIO_DATA.email}
          </button>
          <button type="button" className="btn-glass" onClick={onOpenSpotlight}>
            ✦ Open AI Twin (⌘K)
          </button>
        </div>
      </div>
    </section>
  );
}
