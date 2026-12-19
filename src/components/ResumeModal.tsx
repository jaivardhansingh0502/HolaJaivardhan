import { useEffect } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop } from "../utils/sound";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const { name, college, location, email, socials, github, leetcode, skills, projects, hackathons, academics } =
    PORTFOLIO_DATA;

  return (
    <div
      className="resume-bg"
      id="resumeModal"
      role="dialog"
      aria-modal="true"
      aria-label="Jaivardhan Singh Resume"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-sheet">
        <div className="resume-toolbar no-print">
          <span className="resume-kicker">LIVE CV SNAPSHOT • SYNCED WITH PORTFOLIO</span>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="btn-primary"
              style={{ padding: "9px 16px", fontSize: 12.5 }}
              onClick={() => {
                playPop(700);
                window.print();
              }}
            >
              Print / Save PDF ↗
            </button>
            <button type="button" className="pb-btn" onClick={onClose}>
              Esc
            </button>
          </div>
        </div>

        <div className="resume-page" id="printableResume">
          <header className="resume-header">
            <div>
              <h2>{name}</h2>
              <p>
                {college.degree} ({college.semester}) • {college.fullName}
              </p>
            </div>
            <div className="resume-links">
              <span>{email}</span>
              <span>
                {location} •{" "}
                <a href={github.profileUrl} target="_blank" rel="noopener noreferrer">
                  github.com/{github.username}
                </a>{" "}
                •{" "}
                <a href={socials.linkedin.url} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </span>
            </div>
          </header>

          <section className="resume-sec">
            <h3>Education</h3>
            <div className="resume-row">
              <div>
                <strong>{college.fullName}</strong> — {college.degree}
                <div className="resume-sub">
                  Coursework: Engg Maths, Chemistry, Basic Electronics, Engg Maths 2, Physics, C, DSA, COA, Maths for CS,
                  Discrete Math, DAA, DBMS, OS
                </div>
              </div>
              <span className="resume-badge">CGPA {academics.cumulative} / 10.00 (Sem 1–3)</span>
            </div>
          </section>

          <section className="resume-sec">
            <h3>Technical Skills</h3>
            <p className="resume-line">
              <strong>Core Stack:</strong> {skills.core.join(" • ")}
            </p>
            <p className="resume-line">
              <strong>Learning Next:</strong> {skills.learningNext.join(" • ")}
            </p>
          </section>

          <section className="resume-sec">
            <h3>Projects</h3>
            {projects.map((p) => (
              <div key={p.id} className="resume-item">
                <div className="resume-item-top">
                  <strong>
                    {p.title} — <span>{p.subtitle}</span>
                  </strong>
                  <span className="resume-meta">{p.tags.join(" • ")}</span>
                </div>
                <p>{p.summary}</p>
              </div>
            ))}
          </section>

          <section className="resume-sec">
            <h3>Hackathons &amp; Experience</h3>
            {hackathons.map((h) => (
              <div key={h.id} className="resume-item">
                <div className="resume-item-top">
                  <strong>
                    {h.title} — <span>{h.event}</span>
                  </strong>
                  <span className="resume-meta">{h.stack.join(" • ")}</span>
                </div>
                <p>{h.summary}</p>
              </div>
            ))}
          </section>

          <section className="resume-sec">
            <h3>Problem Solving &amp; Open Source</h3>
            <p className="resume-line">
              <strong>LeetCode (@{leetcode.username}):</strong> {leetcode.solvedTotal} solved in C++ ({leetcode.currentStreak}
              -day streak • {leetcode.totalActiveDays} active days • Rank #{leetcode.ranking.toLocaleString()})
            </p>
            <p className="resume-line">
              <strong>GitHub (@{github.username}):</strong> {github.commits2026}+ annual contributions • Active builds across
              systems, AI &amp; hackathons
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
