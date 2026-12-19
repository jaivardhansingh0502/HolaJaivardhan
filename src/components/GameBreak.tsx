import { useState } from "react";
import { playPop } from "../utils/sound";

type RpsMove = "Stone" | "Paper" | "Scissor";

export function GameBreak() {
  const [rpsStatus, setRpsStatus] = useState("Pick your move to challenge the AI!");
  const [rpsWins, setRpsWins] = useState(0);
  const [rpsBot, setRpsBot] = useState(0);
  const [rpsStreak, setRpsStreak] = useState(0);
  const [puzzleWon, setPuzzleWon] = useState(false);
  const [puzzleHint, setPuzzleHint] = useState("White to move! Which move delivers instant checkmate?");

  const playRPS = (userMove: RpsMove) => {
    const moves: RpsMove[] = ["Stone", "Paper", "Scissor"];
    const botMove = moves[Math.floor(Math.random() * 3)];
    if (userMove === botMove) {
      setRpsStreak(0);
      setRpsStatus(`Draw! Both picked ${userMove}.`);
      playPop(520);
    } else if (
      (userMove === "Stone" && botMove === "Scissor") ||
      (userMove === "Paper" && botMove === "Stone") ||
      (userMove === "Scissor" && botMove === "Paper")
    ) {
      setRpsWins((w) => w + 1);
      setRpsStreak((s) => s + 1);
      setRpsStatus(`You Win! ${userMove} beats ${botMove} ⚡`);
      playPop(780);
    } else {
      setRpsBot((b) => b + 1);
      setRpsStreak(0);
      setRpsStatus(`AI Wins! ${botMove} beats ${userMove}.`);
      playPop(380);
    }
  };

  const checkGambitMove = (move: string) => {
    if (move === "Qh7#") {
      playPop(820);
      setPuzzleWon(true);
      setPuzzleHint("✓ Checkmate! Qh7# wins on the spot. Play the full C++ engine on GitHub Pages!");
    } else {
      playPop(420);
      setPuzzleWon(false);
      setPuzzleHint("Close! Rd1+ is only check—Black escapes. Try the Queen mate!");
    }
  };

  return (
    <section className="section" id="games">
      <div className="photo-toolbar">
        <div>
          <div className="sec-tag">09 / Game Break</div>
          <h2 className="sec-title" style={{ marginBottom: 8 }}>
            Getting bored? Play a <span className="serif">game</span> built by me.
          </h2>
          <p className="sec-desc" style={{ marginBottom: 0 }}>
            Play a quick round right here or launch my deployed chess engine directly on GitHub Pages.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <a
            className="btn-primary"
            href="https://jaivardhansingh0502.github.io/gambit-engine/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            ♟️ Play Gambit (GitHub Pages) ↗
          </a>
        </div>
      </div>

      <div className="proof-grid">
        <article className="pop-surface proof-card pop-in">
          <span className="pop-float-tag" style={{ background: "var(--coral)" }}>
            🎮 Live Mini-Arena
          </span>
          <div className="gh-head">
            <div>
              <h3 style={{ fontSize: 22, marginBottom: 2 }}>Cyber Stone • Paper • Scissor</h3>
              <span style={{ fontSize: 12.5, color: "var(--muted)" }} id="rpsStatus">
                {rpsStatus}
              </span>
            </div>
            <a
              href="https://github.com/jaivardhansingh0502/rock-paper-scissors-python"
              target="_blank"
              rel="noopener noreferrer"
              className="pb-btn"
              style={{ textDecoration: "none", color: "var(--ink)" }}
            >
              GitHub Repo ↗
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
            {(
              [
                ["Stone", "🪨 Stone"],
                ["Paper", "📄 Paper"],
                ["Scissor", "✂️ Scissor"]
              ] as const
            ).map(([mv, label]) => (
              <button
                key={mv}
                type="button"
                className="pb-btn"
                style={{ padding: "14px 8px", borderRadius: 16, fontSize: 14 }}
                onClick={() => playRPS(mv)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="gh-stats-row">
            <div className="gh-stat-box">
              <strong id="rpsWins">{rpsWins}</strong>
              <span>Your Wins</span>
            </div>
            <div className="gh-stat-box">
              <strong id="rpsBot">{rpsBot}</strong>
              <span>AI Wins</span>
            </div>
            <div className="gh-stat-box">
              <strong id="rpsStreak">{rpsStreak} 🔥</strong>
              <span>Win Streak</span>
            </div>
          </div>
        </article>

        <article className="pop-surface proof-card pop-in" style={{ transitionDelay: "120ms" }}>
          <span className="pop-float-tag" style={{ background: "var(--indigo)" }}>
            ♟️ Gambit Live
          </span>
          <div>
            <h3 style={{ fontSize: 22, marginBottom: 4 }}>Gambit Quick Puzzle (Mate in 1)</h3>
            <p
              style={{ fontSize: 13, color: puzzleWon ? "var(--mint)" : "var(--muted)", fontWeight: puzzleWon ? 700 : 400 }}
              id="puzzleHint"
            >
              {puzzleHint}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              flexWrap: "wrap",
              padding: 12,
              borderRadius: 18,
              background: "#faf9f6",
              border: "1px solid var(--border)"
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,34px)", borderRadius: 10, overflow: "hidden", border: "1px solid var(--border)", fontSize: 18 }}>
              {[
                ["", "#fff"], ["♚", "#cbd5e1"], ["", "#fff"], ["", "#cbd5e1"],
                ["♟", "#cbd5e1"], ["♟", "#fff"], ["", "#cbd5e1"], ["", "#fff"],
                ["", "#fff"], ["", "#cbd5e1"], ["♕", "#fff"], ["", "#cbd5e1"],
                ["", "#cbd5e1"], ["♔", "#fff"], ["", "#cbd5e1"], ["♖", "#fff"]
              ].map(([piece, bg], i) => (
                <span key={i} style={{ height: 34, background: bg, display: "grid", placeItems: "center" }}>
                  {piece}
                </span>
              ))}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, minWidth: 160 }}>
              <button type="button" className="pb-btn" onClick={() => checkGambitMove("Qh7#")}>
                ♕ Qh7# (Checkmate)
              </button>
              <button type="button" className="pb-btn" onClick={() => checkGambitMove("Rd1+")}>
                ♖ Rd1+ (Check)
              </button>
              <a
                href="https://jaivardhansingh0502.github.io/gambit-engine/"
                target="_blank"
                rel="noopener noreferrer"
                className="pb-btn active"
                style={{ textAlign: "center", textDecoration: "none" }}
              >
                Full Engine on GH Pages ↗
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
