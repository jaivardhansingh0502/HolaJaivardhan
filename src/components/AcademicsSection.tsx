import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop } from "../utils/sound";

interface SemCardItem {
  id: "sem1" | "sem2" | "sem3" | "sem4";
  label: string;
  tag: string;
  score: string;
  teaser: string;
  courses: string[];
  note: string;
  x: number;
  y: number;
  live?: boolean;
}

const SEM_CARDS: SemCardItem[] = [
  {
    id: "sem1",
    label: "Sem 01",
    tag: "First Semester",
    score: "9.41",
    teaser: "Engg Maths • Chem • Basic Electronics",
    courses: ["Engg Maths", "Chemistry", "Basic Electronics"],
    note: "Started strong with engineering math, chemistry, and circuits while surviving 8 AM labs.",
    x: 56,
    y: 27.5
  },
  {
    id: "sem2",
    label: "Sem 02",
    tag: "Second Semester",
    score: "9.40",
    teaser: "Engg Maths 2 • Physics • C",
    courses: ["Engg Maths 2", "Physics", "C Programming"],
    note: "First real dive into C programming alongside Engg Maths 2 and physics.",
    x: 144,
    y: 27.6
  },
  {
    id: "sem3",
    label: "Sem 03",
    tag: "Third Semester",
    score: "9.38",
    teaser: "DSA • COA • Maths for CS • Discrete",
    courses: ["DSA", "COA", "Maths for CS", "Discrete Math"],
    note: "Core CS foundations — Data Structures, Computer Architecture & Discrete Math.",
    x: 232,
    y: 27.7
  },
  {
    id: "sem4",
    label: "Sem 04",
    tag: "Ongoing Sprint",
    score: "LIVE",
    teaser: "DAA • DBMS • OS",
    courses: ["DAA", "DBMS", "OS"],
    note: "Deep in Algorithms, Database Internals, and Operating Systems right now.",
    x: 320,
    y: 27.5,
    live: true
  }
];

export function AcademicsSection() {
  const { academics, college } = PORTFOLIO_DATA;
  const [focusId, setFocusId] = useState<SemCardItem["id"] | null>(null);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [verified, setVerified] = useState(false);

  const focused = SEM_CARDS.find((c) => c.id === focusId) ?? null;
  const headlineScore = focused ? focused.score : academics.cumulative;
  const headlineCaption = focused
    ? `${focused.tag} • ${focused.note}`
    : "Cumulative CGPA (Sem 1–3) • Zero backlogs • Tap any card to flip for coursework & nerd notes.";

  const toggleFlip = (id: SemCardItem["id"], idx: number) => {
    playPop(640 + idx * 45);
    setFocusId(id);
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const anyFlipped = SEM_CARDS.some((c) => flippedIds[c.id]);
  const toggleFlipAll = () => {
    const nextState = !anyFlipped;
    playPop(nextState ? 740 : 540);
    const next: Record<string, boolean> = {};
    SEM_CARDS.forEach((c) => {
      next[c.id] = nextState;
    });
    setFlippedIds(next);
  };

  return (
    <section className="section" id="academics">
      <div className="acad-top-bar">
        <div>
          <div className="sec-tag">07 / Academics • {college.name}</div>
          <h2 className="sec-title">
            Are you an <span className="serif">academic nerd</span>?
          </h2>
          <p className="sec-desc" style={{ marginBottom: 0 }}>
            Check this out for your satisfaction — tap any node on the curve or flip the semester index cards below.
          </p>
        </div>
        <button type="button" className="pb-btn" onClick={toggleFlipAll}>
          {anyFlipped ? "↺ Reset All Cards" : "↻ Flip All 4 Cards"}
        </button>
      </div>

      <div className="acad-showcase pop-in" id="acadCard">
        <article className="pop-surface acad-ledger">
          <div className="acad-ledger-head">
            <span className="acad-ledger-pill">BIT MESRA • B.TECH CSE</span>
            <button
              type="button"
              className={`acad-seal-btn${verified ? " is-verified" : ""}`}
              onClick={() => {
                playPop(verified ? 520 : 820);
                setVerified((v) => !v);
              }}
            >
              {verified ? "✓ Satisfaction Verified" : "Tap to Verify ✓"}
            </button>
          </div>

          <div className="acad-ledger-score-row">
            <strong id="cgpaHeroVal">{headlineScore}</strong>
            <span>{focused?.live ? "4TH SEM" : "/ 10.00"}</span>
          </div>
          <p className="acad-ledger-caption" id="cgpaHeroSub">
            {headlineCaption}
          </p>

          <div className="acad-curve-box">
            <svg viewBox="0 0 364 106" className="acad-curve-svg" aria-label="Semester CGPA trajectory">
              <defs>
                <linearGradient id="acadCurveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#818cf8" />
                  <stop offset="65%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <linearGradient id="acadCurveFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(129,140,248,0.34)" />
                  <stop offset="100%" stopColor="rgba(129,140,248,0.0)" />
                </linearGradient>
              </defs>

              <line x1="28" y1="24" x2="348" y2="24" className="acad-grid-line" />
              <line x1="28" y1="54" x2="348" y2="54" className="acad-grid-line" />
              <line x1="28" y1="84" x2="348" y2="84" className="acad-grid-line" />
              <text x="10" y="27" fill="rgba(255,255,255,0.42)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">10</text>
              <text x="15" y="57" fill="rgba(255,255,255,0.42)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">5</text>
              <text x="15" y="87" fill="rgba(255,255,255,0.42)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">0</text>

              <path
                d="M 56 27.5 L 144 27.6 L 232 27.7 L 232 84 L 56 84 Z"
                fill="url(#acadCurveFill)"
              />
              <path
                d="M 56 27.5 Q 100 27.55 144 27.6 T 232 27.7"
                fill="none"
                stroke="url(#acadCurveStroke)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M 232 27.7 Q 276 27.6 320 27.5"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.4"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />

              {SEM_CARDS.map((pt, idx) => {
                const isActive = focusId === pt.id;
                return (
                  <g
                    key={pt.id}
                    className="acad-curve-node"
                    onMouseEnter={() => setFocusId(pt.id)}
                    onClick={() => toggleFlip(pt.id, idx)}
                  >
                    {isActive && <circle cx={pt.x} cy={pt.y} r="13" fill={pt.live ? "rgba(16,185,129,0.22)" : "rgba(129,140,248,0.25)"} />}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6.5 : 5}
                      fill={pt.live ? "#10b981" : isActive ? "#f43f5e" : "#ffffff"}
                      stroke={pt.live ? "#064e3b" : "#4f46e5"}
                      strokeWidth="2.2"
                    />
                    <text x={pt.x} y={pt.y - 12} textAnchor="middle" className="acad-svg-val">
                      {pt.score}
                    </text>
                    <text x={pt.x} y="98" textAnchor="middle" className="acad-svg-lbl">
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {verified && (
            <div className="acad-verified-stamp">
              NERD AUDIT PASSED • {academics.cumulative} MEAN • ZERO BACKLOGS • LABS SURVIVED
            </div>
          )}
        </article>

        <div className="acad-flip-grid" id="semPills">
          {SEM_CARDS.map((card, idx) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const isFocused = focusId === card.id;
            return (
              <div
                key={card.id}
                className={`acad-flip-slot${isFlipped ? " is-flipped" : ""}${isFocused ? " is-focused" : ""}`}
                onMouseEnter={() => setFocusId(card.id)}
                onClick={() => toggleFlip(card.id, idx)}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFlip(card.id, idx);
                  }
                }}
              >
                <div className="acad-flip-inner">
                  <div className="pop-surface acad-face acad-front">
                    <div className="acad-face-top">
                      <span>{card.label}</span>
                      <span className="acad-flip-hint">Flip ↻</span>
                    </div>
                    <strong className={`acad-face-score${card.live ? " is-live" : ""}`}>{card.score}</strong>
                    <div className="acad-face-foot">
                      <span className="acad-face-tag">{card.tag}</span>
                      <span className="acad-face-teaser">{card.teaser}</span>
                    </div>
                  </div>

                  <div className="acad-face acad-back">
                    <div className="acad-face-top">
                      <span>{card.label} • Labs &amp; Core</span>
                      <span className="acad-flip-hint">Back ↻</span>
                    </div>
                    <div className="acad-back-chips">
                      {card.courses.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                    <p className="acad-back-note">{card.note}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
