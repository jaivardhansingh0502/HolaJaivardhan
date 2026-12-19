import { useEffect, useState } from "react";
import { AiTwinSpotlight, buildTwinReply, type SpotMessage } from "./components/AiTwinSpotlight";
import { AcademicsSection } from "./components/AcademicsSection";
import { BentoVault } from "./components/BentoVault";
import { BitCampusHero } from "./components/BitCampusHero";
import { CodingProof } from "./components/CodingProof";
import { CurrentWorkingOn } from "./components/CurrentWorkingOn";
import { DotBackground } from "./components/DotBackground";
import { FinaleContact } from "./components/FinaleContact";
import { FloatingDock } from "./components/FloatingDock";
import { GameBreak } from "./components/GameBreak";
import { IntroStackDeck } from "./components/IntroStackDeck";
import { LiveSandboxes } from "./components/LiveSandboxes";
import { PhotoShowcase } from "./components/PhotoShowcase";
import { Pipeline3D } from "./components/Pipeline3D";
import { PreloaderCurtain } from "./components/PreloaderCurtain";
import { PORTFOLIO_DATA } from "./data/profile";
import { playPop, setSoundEnabled } from "./utils/sound";

const CHAPTERS: Array<[string, string]> = [
  ["hero", "01 Hero"],
  ["current", "Current: MathBridge"],
  ["vault", "02 Projects"],
  ["explode", "03 3D Stack"],
  ["apps", "04 Sandboxes"],
  ["proof", "05 Coding Proof"],
  ["academics", "06 Academics"],
  ["photos", "07 Photos"],
  ["games", "08 Games"],
  ["contact", "09 Connect"]
];

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [fontMode, setFontMode] = useState<"noto" | "times">("noto");
  const [soundOn, setSoundOn] = useState(true);
  const [chapterLabel, setChapterLabel] = useState("01 Hero");
  const [scrollPct, setScrollPct] = useState(0);
  const [activeAppIdx, setActiveAppIdx] = useState(0);
  const [claps, setClaps] = useState(24);
  const [spotOpen, setSpotOpen] = useState(false);
  const [spotMsgs, setSpotMsgs] = useState<SpotMessage[]>([
    {
      role: "bot",
      html: `Hey! I'm <strong>${PORTFOLIO_DATA.name}'s AI Twin</strong> (${PORTFOLIO_DATA.role}). Ask about my BIT Mesra journey, projects, GitHub/LeetCode, or internship availability.`
    }
  ]);

  useEffect(() => {
    document.documentElement.dataset.font = fontMode;
  }, [fontMode]);

  useEffect(() => {
    // Scroll progress bar & active chapter label
    const onScroll = () => {
      const y = window.scrollY;
      const maxS = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(maxS > 0 ? Math.min(100, (y / maxS) * 100) : 0);
      let label = "01 Hero";
      for (const [id, title] of CHAPTERS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          label = title;
        }
      }
      setChapterLabel(label);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Spring Pop-In Observer
    const popObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("popped");
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll(".pop-in").forEach((el) => popObs.observe(el));

    // Holographic glare + 3D tilt tracking
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".pop-surface"));
    const cleanups = cards.map((card) => {
      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
        if (card.classList.contains("tilt-3d")) {
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-10px) scale(1.03)`;
        }
      };
      const onLeave = () => {
        if (card.classList.contains("tilt-3d")) card.style.transform = "";
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      return () => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      };
    });

    // Global Cmd/Ctrl + K AI Twin shortcut
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      popObs.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const toggleFont = () => {
    setFontMode((m) => (m === "times" ? "noto" : "times"));
    playPop(620);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playPop(680);
  };

  const handleSelectApp = (idx: number) => {
    playPop(560);
    setActiveAppIdx(idx);
  };

  const askSpotlight = (q: string) => {
    setSpotOpen(true);
    setSpotMsgs((prev) => [...prev, { role: "user", html: q }]);
    playPop(660);
    setTimeout(() => {
      setSpotMsgs((prev) => [...prev, { role: "bot", html: buildTwinReply(q) }]);
    }, 180);
  };

  const doClap = (targetEl?: HTMLButtonElement | null) => {
    setClaps((c) => c + 1);
    playPop(820);
    const btn = targetEl || document.getElementById("clapBtn");
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const palette = ["#4f46e5", "#f43f5e", "#10b981", "#f59e0b"];
    for (let i = 0; i < 22; i++) {
      const s = document.createElement("div");
      s.style.cssText = `position:fixed;left:${r.left + r.width / 2}px;top:${r.top}px;width:9px;height:9px;border-radius:3px;z-index:9999;pointer-events:none;background:${palette[i % 4]};`;
      document.body.appendChild(s);
      const a = Math.random() * Math.PI * 2;
      const d = 50 + Math.random() * 110;
      s.animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 35}px) rotate(${Math.random() * 360}deg) scale(0)`, opacity: 0 }
        ],
        { duration: 750, easing: "cubic-bezier(0.22,1,0.36,1)" }
      ).onfinish = () => s.remove();
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO_DATA.email);
    playPop(760);
    setSpotMsgs((prev) => [
      ...prev,
      { role: "bot", html: `Copied <strong>${PORTFOLIO_DATA.email}</strong> to clipboard!` }
    ]);
    setSpotOpen(true);
  };

  return (
    <>
      {!introDone && <PreloaderCurtain onDone={() => setIntroDone(true)} />}
      <div className="scroll-progress" id="scrollProgress" style={{ width: `${scrollPct.toFixed(2)}%` }} />
      <div className="bg-orbs">
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />
      </div>
      <DotBackground />

      <header>
        <div className="hdr-pill">
          <span className="live-dot" />
          <span>{PORTFOLIO_DATA.brand}</span>
          <span style={{ color: "var(--muted)", fontWeight: 600 }} id="hdrChapter">
            {chapterLabel}
          </span>
        </div>
        <div className="hdr-actions">
          <button type="button" className="chip-btn" id="fontToggle" onClick={toggleFont}>
            {fontMode === "times" ? "Aa Times New Roman" : "Aa Noto Condensed"}
          </button>
          <button type="button" className="chip-btn" id="soundToggle" onClick={toggleSound}>
            {soundOn ? "🔊 Pop FX: ON" : "🔇 Pop FX: OFF"}
          </button>
          <button type="button" className="chip-btn dark" onClick={() => setSpotOpen(true)}>
            ✦ AI Twin <span className="kbd">⌘K</span>
          </button>
        </div>
      </header>

      <BitCampusHero onOpenSpotlight={() => setSpotOpen(true)} />
      <IntroStackDeck
        onSelectApp={handleSelectApp}
        onAskSpotlight={askSpotlight}
        onOpenSpotlight={() => setSpotOpen(true)}
      />
      <CurrentWorkingOn onSelectMathBridge={() => handleSelectApp(1)} />
      <BentoVault
        onSelectApp={handleSelectApp}
        onOpenSpotlight={() => setSpotOpen(true)}
        onAskSpotlight={askSpotlight}
      />
      <Pipeline3D />
      <LiveSandboxes activeIdx={activeAppIdx} onSelectApp={handleSelectApp} onAskSpotlight={askSpotlight} />
      <CodingProof />
      <AcademicsSection />
      <PhotoShowcase />
      <GameBreak />
      <FinaleContact
        claps={claps}
        onClap={(el) => doClap(el)}
        onCopyEmail={copyEmail}
        onOpenSpotlight={() => setSpotOpen(true)}
      />

      <FloatingDock onOpenSpotlight={() => setSpotOpen(true)} onClap={() => doClap()} />
      <AiTwinSpotlight
        open={spotOpen}
        messages={spotMsgs}
        onClose={() => setSpotOpen(false)}
        onAsk={askSpotlight}
      />
    </>
  );
}

export default App;
