import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop } from "../utils/sound";

export function HackathonsSection() {
  const { hackathons } = PORTFOLIO_DATA;
  const [expandedId, setExpandedId] = useState<string | null>("robomess");

  return (
    <section className="section" id="hackathons">
      <div className="sec-tag">05 / Hackathons &amp; Experience</div>
      <h2 className="sec-title">
        Shipping under <span className="serif">24-hour</span> pressure.
      </h2>
      <p className="sec-desc">
        Competitive hackathon sprints and collaborative builds — from decentralized AMR warehouse fleets to inclusive fintech and team matchmaking.
      </p>

      <div className="hack-grid">
        {hackathons.map((item, idx) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className={`pop-surface hack-card pop-in${isOpen ? " is-expanded" : ""}`}
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <span className="pop-float-tag" style={{ background: item.accent }}>
                {item.badge}
              </span>

              <div className="hack-head">
                <span className="hack-event">{item.event}</span>
                <h3>{item.title}</h3>
                <p className="hack-sub">{item.subtitle}</p>
              </div>

              <p className="hack-summary">{item.summary}</p>

              <div className="hack-stack">
                {item.stack.map((tech) => (
                  <span key={tech} className="hack-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {isOpen && (
                <ul className="hack-highlights">
                  {item.highlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}

              <div className="hack-actions">
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary hack-btn"
                  style={{ textDecoration: "none" }}
                >
                  {item.liveLabel}
                </a>
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass hack-btn"
                >
                  GitHub Repo ↗
                </a>
                <button
                  type="button"
                  className="hack-toggle-btn"
                  aria-expanded={isOpen}
                  onClick={() => {
                    playPop(isOpen ? 520 : 660);
                    setExpandedId(isOpen ? null : item.id);
                  }}
                >
                  {isOpen ? "Hide Specs ↑" : "Tech Specs ↓"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
