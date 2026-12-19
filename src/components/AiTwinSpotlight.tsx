import { useEffect, useRef, useState } from "react";
import type { TwinResponse } from "../utils/aiTwinEngine";
import { playPop, scrollToSection } from "../utils/sound";

export interface SpotMessage {
  role: "bot" | "user";
  html: string;
  jumpTo?: TwinResponse["jumpTo"];
}

interface AiTwinSpotlightProps {
  open: boolean;
  messages: SpotMessage[];
  onClose: () => void;
  onAsk: (q: string) => void;
  onSelectApp: (idx: number) => void;
}

const PROMPT_CHIPS = [
  ["Bio & BIT Mesra", "Tell me about Jaivardhan & BIT Mesra"],
  ["CGPA & Academics", "What is his CGPA across semesters?"],
  ["Skills & Stack", "What tech stack and skills does he have?"],
  ["Gambit Engine", "Explain Gambit chess engine architecture"],
  ["MathBridge AI", "What is he building in MathBridge AI?"],
  ["J.A.R.V.I.S.", "Explain J.A.R.V.I.S. Mark VII"],
  ["Hackathons", "Tell me about his SIH, SBI IdeationX and GDG hackathons"],
  ["CodeBIT", "Tell me about upcoming CodeBIT"],
  ["LeetCode & GitHub", "Show his LeetCode streak and GitHub stats"],
  ["Hobbies & Photos", "What are Jaivardhan's hobbies from his photos and games?"],
  ["Socials & Hire", "How can I reach him on LinkedIn, Instagram or email?"]
] as const;

export function AiTwinSpotlight({ open, messages, onClose, onAsk, onSelectApp }: AiTwinSpotlightProps) {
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

  const handleJump = (jump: NonNullable<SpotMessage["jumpTo"]>) => {
    playPop(640);
    if (typeof jump.appIdx === "number") {
      onSelectApp(jump.appIdx);
    }
    onClose();
    setTimeout(() => scrollToSection(jump.id), 60);
  };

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
            placeholder="Ask anything — CGPA, projects, skills, LeetCode, socials..."
            autoComplete="off"
          />
          <button type="button" className="pb-btn" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="spot-body">
          <div className="spot-msgs" id="spotMsgs" ref={msgsRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={`s-msg ${m.role}`}>
                <div dangerouslySetInnerHTML={{ __html: m.html }} />
                {m.role === "bot" && m.jumpTo && (
                  <div style={{ marginTop: 8 }}>
                    <button type="button" className="pb-btn active" onClick={() => handleJump(m.jumpTo!)}>
                      {m.jumpTo.label} →
                    </button>
                  </div>
                )}
              </div>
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
