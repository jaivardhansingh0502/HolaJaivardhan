import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop } from "../utils/sound";

export function AcademicsSection() {
  const { academics, college } = PORTFOLIO_DATA;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const activeSem = selectedIdx !== null ? academics.semesters[selectedIdx] : null;
  const heroScore = activeSem ? activeSem.cgpa.toFixed(2) : academics.cumulative;
  const heroSub = activeSem
    ? `${activeSem.tag} • BIT Mesra`
    : `Mean CGPA (Sem 1–3) • ${college.semester} Ongoing`;

  return (
    <section className="section" id="academics">
      <div className="sec-tag">06 / Academics • {college.name}</div>
      <h2 className="sec-title">
        Consistent <span className="serif">academic</span> track.
      </h2>
      <p className="sec-desc">
        {college.degree} at {college.fullName} — maintaining a 9.4+ CGPA trajectory across completed semesters.
      </p>

      <article className="pop-surface acad-card pop-in tilt-3d" id="acadCard">
        <span className="pop-float-tag" style={{ background: "var(--indigo)" }}>
          🎓 {college.semester} Ongoing
        </span>

        <div className="acad-left">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="tag" style={{ background: "#eef2ff", color: "var(--indigo)" }}>
              BIT Mesra • B.Tech CSE
            </span>
            <span className="tag">Scale / 10.00</span>
          </div>

          <div className="acad-hero-score">
            <strong id="cgpaHeroVal">{heroScore}</strong>
            <span>/ 10.00</span>
          </div>
          <p style={{ fontSize: 13.5, color: "var(--muted)", marginBottom: 14 }} id="cgpaHeroSub">
            {heroSub}
          </p>

          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }} id="semPills">
            <button
              type="button"
              className={`pb-btn ${selectedIdx === null ? "active" : ""}`}
              onClick={() => {
                playPop(620);
                setSelectedIdx(null);
              }}
            >
              All Sem (9.40)
            </button>
            {academics.semesters.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`pb-btn ${selectedIdx === idx ? "active" : ""}`}
                onClick={() => {
                  playPop(640 + idx * 45);
                  setSelectedIdx(idx);
                }}
              >
                {s.label} • {s.cgpa.toFixed(2)}
              </button>
            ))}
          </div>
        </div>

        <div className="acad-right">
          <div className="acad-bars-stage">
            {academics.semesters.map((s, idx) => {
              const isSelected = selectedIdx === null || selectedIdx === idx;
              // Visual elevation bar mapping 9.0..9.6 cleanly without distortion (still starts clear of 0)
              const pct = Math.max(24, Math.min(96, ((s.cgpa - 8.5) / 1.5) * 100));
              return (
                <div
                  key={s.id}
                  className={`acad-bar-col ${selectedIdx === idx ? "picked" : ""}`}
                  style={{ opacity: isSelected ? 1 : 0.36 }}
                  onClick={() => {
                    playPop(640 + idx * 45);
                    setSelectedIdx(selectedIdx === idx ? null : idx);
                  }}
                >
                  <span className="acad-bar-val">{s.cgpa.toFixed(2)}</span>
                  <div className="acad-bar-track">
                    <div className="acad-bar-fill" style={{ height: `${pct.toFixed(1)}%` }} />
                  </div>
                  <span className="acad-bar-lbl">{s.label}</span>
                </div>
              );
            })}

            <div className="acad-bar-col ongoing">
              <span className="acad-bar-val" style={{ color: "var(--indigo)" }}>
                LIVE
              </span>
              <div className="acad-bar-track ongoing-track">
                <div className="acad-ongoing-pulse" />
              </div>
              <span className="acad-bar-lbl">Sem 04</span>
            </div>
          </div>

          <div className="gh-stats-row">
            {academics.semesters.map((s) => (
              <div key={s.id} className="gh-stat-box">
                <strong>{s.cgpa.toFixed(2)}</strong>
                <span>{s.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
