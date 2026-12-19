import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop } from "../utils/sound";

type SemTab = "all" | "sem1" | "sem2" | "sem3" | "sem4";

interface SemMeta {
  title: string;
  note: string;
  courses: string[];
}

const SEM_META: Record<SemTab, SemMeta> = {
  all: {
    title: "Mean CGPA (Sem 1–3) • 4th Sem Ongoing",
    note: "Powered by whiteboard dry runs, late-night lab debugging, and genuinely enjoying how CS systems work under the hood.",
    courses: ["Algorithms & Complexity", "Data Structures", "Discrete Math", "OS & DBMS"]
  },
  sem1: {
    title: "First Semester • BIT Mesra",
    note: "Started strong with C programming fundamentals, calculus, and figuring out 8 AM engineering labs.",
    courses: ["C & Problem Solving", "Engineering Mathematics", "Physics & Mechanics"]
  },
  sem2: {
    title: "Second Semester • BIT Mesra",
    note: "Data structures, discrete math, and digital logic — where algorithms started clicking like chess tactics.",
    courses: ["Data Structures", "Discrete Mathematics", "Digital Logic Design"]
  },
  sem3: {
    title: "Third Semester • BIT Mesra",
    note: "Built OOP, DBMS, and OS labs cleanly from first principles with zero black-box shortcuts.",
    courses: ["Design & Analysis of Algorithms", "Object-Oriented Systems", "DBMS & Operating Systems"]
  },
  sem4: {
    title: "Fourth Semester • In Progress",
    note: "Currently balancing Computer Networks, Software Engineering, and AI/ML lectures alongside building MathBridge.",
    courses: ["Computer Networks", "Software Engineering", "AI & Theory of Computation"]
  }
};

export function AcademicsSection() {
  const { academics, college } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<SemTab>("all");
  const [stamped, setStamped] = useState(false);

  const selectedSem = academics.semesters.find((s) => s.id === activeTab) ?? null;
  const isLive = activeTab === "sem4";
  const displayScore = isLive ? "LIVE" : selectedSem ? selectedSem.cgpa.toFixed(2) : academics.cumulative;
  const numericScore = isLive ? 9.4 : selectedSem ? selectedSem.cgpa : Number(academics.cumulative);
  const ringPct = Math.max(0, Math.min(1, numericScore / 10));
  const circumference = 2 * Math.PI * 38;
  const strokeOffset = circumference * (1 - ringPct);
  const meta = SEM_META[activeTab];

  const pickTab = (tab: SemTab, pitch = 620) => {
    playPop(pitch);
    setActiveTab(tab);
  };

  return (
    <section className="section" id="academics">
      <div className="sec-tag">07 / Academics • {college.name}</div>
      <h2 className="sec-title">
        Are you an <span className="serif">academic nerd</span>?
      </h2>
      <p className="sec-desc">
        Check this out for your satisfaction — I actually enjoy CS fundamentals, whiteboard math, and showing up to 8 AM labs.
      </p>

      <article className="pop-surface acad-card pop-in" id="acadCard">
        <span className="pop-float-tag" style={{ background: "var(--indigo)" }}>
          {college.semester} Ongoing
        </span>

        <div className="acad-left">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="tag" style={{ background: "#eef2ff", color: "var(--indigo)" }}>
              BIT Mesra • B.Tech CSE
            </span>
            <span className="tag">Scale / 10.00</span>
          </div>

          <div className="acad-dial-row">
            <div className="acad-ring-wrap" aria-hidden="true">
              <svg className="acad-ring-svg" viewBox="0 0 92 92">
                <defs>
                  <linearGradient id="acadRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--indigo)" />
                    <stop offset="100%" stopColor="var(--coral)" />
                  </linearGradient>
                </defs>
                <circle className="acad-ring-bg" cx="46" cy="46" r="38" />
                <circle
                  className="acad-ring-fg"
                  cx="46"
                  cy="46"
                  r="38"
                  stroke="url(#acadRingGrad)"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                />
              </svg>
              <span className="acad-ring-pct">{isLive ? "WIP" : `${Math.round(ringPct * 100)}%`}</span>
            </div>

            <div>
              <div className="acad-hero-score">
                <strong id="cgpaHeroVal">{displayScore}</strong>
                {!isLive && <span>/ 10.00</span>}
              </div>
              <p className="acad-sub-label" id="cgpaHeroSub">
                {meta.title}
              </p>
            </div>
          </div>

          <div className="acad-nerd-note">
            <span className="acad-note-kicker">NERD LOG</span>
            <p>{meta.note}</p>
          </div>

          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }} id="semPills">
            <button
              type="button"
              className={`pb-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => pickTab("all", 600)}
            >
              Overview
            </button>
            {academics.semesters.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`pb-btn ${activeTab === s.id ? "active" : ""}`}
                onClick={() => pickTab(s.id as SemTab, 640 + idx * 40)}
              >
                {s.label}
              </button>
            ))}
            <button
              type="button"
              className={`pb-btn ${activeTab === "sem4" ? "active" : ""}`}
              onClick={() => pickTab("sem4", 760)}
            >
              Sem 04 Live
            </button>
          </div>
        </div>

        <div className="acad-right">
          <div className="acad-bars-stage">
            {academics.semesters.map((s, idx) => {
              const isHighlighted = activeTab === "all" || activeTab === s.id;
              const isPicked = activeTab === s.id;
              const pct = Math.max(24, Math.min(96, ((s.cgpa - 8.5) / 1.5) * 100));
              return (
                <div
                  key={s.id}
                  className={`acad-bar-col ${isPicked ? "picked" : ""}`}
                  style={{ opacity: isHighlighted ? 1 : 0.36 }}
                  onClick={() => pickTab(isPicked ? "all" : (s.id as SemTab), 640 + idx * 45)}
                >
                  <span className="acad-bar-val">{s.cgpa.toFixed(2)}</span>
                  <div className="acad-bar-track">
                    <div className="acad-bar-fill" style={{ height: `${pct.toFixed(1)}%` }} />
                  </div>
                  <span className="acad-bar-lbl">{s.label}</span>
                </div>
              );
            })}

            <div
              className={`acad-bar-col ongoing ${activeTab === "sem4" ? "picked" : ""}`}
              style={{ opacity: activeTab === "all" || activeTab === "sem4" ? 1 : 0.36 }}
              onClick={() => pickTab(activeTab === "sem4" ? "all" : "sem4", 760)}
            >
              <span className="acad-bar-val" style={{ color: "var(--indigo)" }}>
                LIVE
              </span>
              <div className="acad-bar-track ongoing-track">
                <div className="acad-ongoing-pulse" />
              </div>
              <span className="acad-bar-lbl">Sem 04</span>
            </div>
          </div>

          <div className="acad-topics-box">
            <div className="acad-topics-head">
              <span>{activeTab === "all" ? "Core CSE Favorites" : "Semester Focus"}</span>
              <button
                type="button"
                className={`acad-stamp-btn${stamped ? " stamped" : ""}`}
                onClick={() => {
                  playPop(stamped ? 520 : 820);
                  setStamped((s) => !s);
                }}
              >
                {stamped ? "✓ Nerd Check Verified" : "Run Satisfaction Check"}
              </button>
            </div>
            <div className="acad-topic-chips">
              {meta.courses.map((course) => (
                <span key={course} className="acad-topic-pill">
                  {course}
                </span>
              ))}
            </div>
            {stamped && (
              <p className="acad-stamp-msg">
                Verdict: 9.40 cumulative across Sem 1–3, zero backlogs, and genuinely curious about the math behind the code.
              </p>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
