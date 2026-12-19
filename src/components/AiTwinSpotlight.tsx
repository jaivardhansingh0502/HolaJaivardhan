import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../data/profile";

export interface SpotMessage {
  role: "bot" | "user";
  html: string;
}

export function buildTwinReply(q: string): string {
  const D = PORTFOLIO_DATA;
  const l = q.toLowerCase();
  if (l.includes("bit") || l.includes("college") || l.includes("mesra") || l.includes("who") || l.includes("bio")) {
    return `<strong>${D.name}</strong> is a <strong>${D.college.semester} ${D.college.degree}</strong> student at <strong>${D.college.fullName}</strong> (${D.location}) and is currently <strong>${D.status}</strong>.`;
  }
  if (l.includes("gambit") || l.includes("chess")) {
    return `<strong>Gambit</strong> is a chess engine built from scratch in <strong>C++</strong> (board representation, legal move generation &amp; alpha-beta search), deployed live on GitHub Pages at <strong>jaivardhansingh0502.github.io/gambit-engine/</strong>.`;
  }
  if (l.includes("math") || l.includes("sympy") || l.includes("bridge") || l.includes("priyansh")) {
    return `<strong>MathBridge AI</strong> is a symbolic math solver &amp; step-by-step tutor in <strong>Python + SymPy</strong>—currently in active development with <strong>Priyansh Tiwari</strong>—with <strong>2,812 passing tests</strong> across calculus, ODEs, linear algebra &amp; 2D/3D plots.`;
  }
  if (l.includes("jarvis") || l.includes("assistant") || l.includes("voice")) {
    return `<strong>J.A.R.V.I.S. Mark VII</strong> is a hybrid virtual assistant combining a <strong>Next.js / TypeScript</strong> Arc Reactor HUD with a <strong>Python 3 Core</strong> for voice commands, Gemini AI, and live PC hardware telemetry.`;
  }
  if (l.includes("codebit") || l.includes("upcoming")) {
    return `<strong>CodeBIT</strong> is Jaivardhan's upcoming project—a campus coding &amp; competitive programming hub tailored for <strong>BIT Mesra</strong>.`;
  }
  if (l.includes("game") || l.includes("bored") || l.includes("stone") || l.includes("paper")) {
    return `Scroll to <strong>07 / Game Break</strong> to play Cyber Stone-Paper-Scissors or try the Gambit Mate-in-1 puzzle, or launch full Gambit on GitHub Pages!`;
  }
  if (l.includes("cgpa") || l.includes("gpa") || l.includes("grade") || l.includes("academic") || l.includes("sem") || l.includes("marks")) {
    return `Jaivardhan holds a <strong>${D.academics.cumulative} CGPA</strong> trajectory at <strong>${D.college.name}</strong> — <strong>Sem 1: 9.41</strong>, <strong>Sem 2: 9.40</strong>, and <strong>Sem 3: 9.38</strong> (currently in 4th Semester B.Tech CSE).`;
  }
  if (l.includes("leetcode") || l.includes("commit") || l.includes("github") || l.includes("dsa") || l.includes("streak")) {
    return `<strong>${D.leetcode.solvedTotal} LeetCode problems</strong> solved (${D.leetcode.easy.solved} Easy / ${D.leetcode.medium.solved} Med / ${D.leetcode.hard.solved} Hard) with a <strong>${D.leetcode.currentStreak}-day current streak</strong> and <strong>${D.leetcode.totalActiveDays} all-time active days</strong> on <strong>${D.leetcode.username}</strong> + live GitHub profile <strong>@${D.github.username}</strong>.`;
  }
  if (l.includes("linkedin") || l.includes("instagram") || l.includes("social") || l.includes("contact")) {
    return `Connect with <strong>${D.name}</strong> on <strong>LinkedIn</strong> (${D.socials.linkedin.url}), <strong>Instagram</strong> (${D.socials.instagram.handle}), or email <strong>${D.email}</strong>.`;
  }
  if (l.includes("hire") || l.includes("avail") || l.includes("intern")) {
    return `Yes! <strong>${D.status}</strong> — 4th Sem B.Tech CSE at BIT Mesra. Reach out at <strong>${D.email}</strong>.`;
  }
  return `${D.name} (${D.role}) builds interactive web products, core algorithms, and AI tools. Try asking about <strong>BIT Mesra</strong>, <strong>internship availability</strong>, or <strong>GitHub</strong>!`;
}

interface AiTwinSpotlightProps {
  open: boolean;
  messages: SpotMessage[];
  onClose: () => void;
  onAsk: (q: string) => void;
}

const PROMPT_CHIPS = [
  ["BIT Mesra & Bio", "Tell me about BIT Mesra & his bio"],
  ["CGPA & Academics", "What is his CGPA across semesters?"],
  ["Gambit Engine", "Tell me about Gambit chess engine"],
  ["MathBridge AI", "Tell me about MathBridge AI"],
  ["J.A.R.V.I.S.", "Tell me about Jarvis assistant"],
  ["CodeBIT", "Tell me about upcoming CodeBIT"],
  ["Internships", "Is he open to internships?"]
] as const;

export function AiTwinSpotlight({ open, messages, onClose, onAsk }: AiTwinSpotlightProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const msgsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (msgsRef.current) {
      msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      className={`spot-bg ${open ? "open" : ""}`}
      id="spotBg"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="spot-box">
        <div className="spot-head">
          <span style={{ fontSize: 18 }}>✦</span>
          <input
            ref={inputRef}
            id="spotInput"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                const q = query.trim();
                setQuery("");
                onAsk(q);
              } else if (e.key === "Escape") {
                onClose();
              }
            }}
            placeholder="Ask Jaivardhan's AI Twin anything..."
            autoComplete="off"
          />
          <button type="button" className="pb-btn" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="spot-body">
          <div className="spot-msgs" id="spotMsgs" ref={msgsRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={`s-msg ${m.role}`} dangerouslySetInnerHTML={{ __html: m.html }} />
            ))}
          </div>
          <div className="spot-chips">
            {PROMPT_CHIPS.map(([label, q]) => (
              <button key={label} type="button" className="spot-chip" onClick={() => onAsk(q)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
