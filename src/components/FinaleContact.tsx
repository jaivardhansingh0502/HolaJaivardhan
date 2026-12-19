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

  const { socials } = PORTFOLIO_DATA;

  return (
    <section className="section" id="contact">
      <article className="pop-surface socials-card pop-in" id="socials">
        <div>
          <span className="sec-tag" style={{ marginBottom: 8 }}>
            Socials • Explore More
          </span>
          <h3 style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.8rem)", marginBottom: 4 }}>
            To gather more about me? <span className="serif">Check this out.</span>
          </h3>
          <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
            Connect professionally on LinkedIn or catch behind-the-scenes shots &amp; updates on Instagram.
          </p>
        </div>

        <div className="socials-links">
          <a
            id="linkedinLink"
            href={socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill-card"
            aria-label="Open Jaivardhan Singh LinkedIn in a new tab"
          >
            <span className="social-ico linkedin">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </span>
            <div>
              <strong style={{ display: "block", fontSize: 14.5 }}>{socials.linkedin.label} ↗</strong>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{socials.linkedin.handle}</span>
            </div>
          </a>

          <a
            id="instagramLink"
            href={socials.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill-card"
            aria-label="Open Jaivardhan Singh Instagram in a new tab"
          >
            <span className="social-ico instagram">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </span>
            <div>
              <strong style={{ display: "block", fontSize: 14.5 }}>{socials.instagram.label} ↗</strong>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{socials.instagram.handle}</span>
            </div>
          </a>
        </div>
      </article>

      <div className="pop-surface finale-card" id="finaleCard" ref={cardRef}>
        <div className="mini-avatar-stack" onClick={() => scrollToSection("photos")}>
          <div className="thumbs">
            <img src="assets/photo-moon-star.jpg" alt="Crescent Moon and Star" />
            <img src="assets/photo-dusk-signal.jpg" alt="Red Light at Dusk" />
            <img src="assets/photo-canopy.jpg" alt="Night Canopy Walk" />
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--ink)" }}>Code + Camera ↗</span>
        </div>
        <div className="sec-tag" style={{ display: "block", width: "fit-content", margin: "0 auto 12px" }}>
          09 / Let&apos;s Connect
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
