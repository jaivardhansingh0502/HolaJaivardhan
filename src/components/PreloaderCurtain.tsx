import { useEffect, useRef, useState } from "react";
import { playPop } from "../utils/sound";

interface PreloaderCurtainProps {
  onDone: () => void;
}

const FILM_FRAMES = [
  {
    id: "01",
    tag: "01 • BIT MESRA",
    caption: "23.41° N • Campus",
    src: "assets/bit-mesra.jpg"
  },
  {
    id: "02",
    tag: "02 • TWILIGHT",
    caption: "Moon & Star",
    src: "assets/photo-moon-star.jpg"
  },
  {
    id: "03",
    tag: "03 • DUSK 57s",
    caption: "Code + Camera",
    src: "assets/photo-dusk-signal.jpg"
  }
];

const PHASES = [
  "Frame 01 / BIT Mesra Main Building...",
  "Frame 02 / Twilight Sky Exposure...",
  "Frame 03 / Code, Systems & Camera...",
  "All Frames Locked • Welcome."
];

const HOLD_MS = 3200;
const EXIT_MS = 500;

export function PreloaderCurtain({ onDone }: PreloaderCurtainProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const onDoneRef = useRef(onDone);
  const finishedRef = useRef(false);
  onDoneRef.current = onDone;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let rafId = 0;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / HOLD_MS);
      const eased = 1 - Math.pow(1 - t, 2.25);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishedRef.current = true;
        setExiting(true);
        doneTimer = setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          onDoneRef.current();
        }, EXIT_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (doneTimer) clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const skipIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    playPop(680);
    setProgress(100);
    setExiting(true);
    setTimeout(() => onDoneRef.current(), EXIT_MS);
  };

  const allLocked = progress >= 86;
  const activeIdx = progress < 30 ? 0 : progress < 60 ? 1 : 2;
  const phaseIdx = progress < 30 ? 0 : progress < 60 ? 1 : progress < 86 ? 2 : 3;

  return (
    <div className={`preloader-curtain ${exiting ? "exiting" : ""}`} id="preloaderCurtain" aria-label="Intro Loading Animation">
      <div className="preloader-aura" />

      <div className="preloader-center preloader-film-center">
        <div className="preloader-coord">23.4123° N • 85.4399° E — BIT MESRA</div>

        <div className="preloader-film-strip" aria-label="3-frame contact sheet">
          <div className="film-sprockets" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, idx) => (
              <span key={idx} />
            ))}
          </div>

          <div className="film-frames-row">
            {FILM_FRAMES.map((frame, idx) => {
              const isLit = allLocked || idx === activeIdx;
              return (
                <div
                  key={frame.id}
                  className={`film-frame${isLit ? " is-lit" : ""}${allLocked ? " is-locked" : ""}`}
                >
                  <img src={frame.src} alt={frame.caption} />
                  <div className="film-reticle" aria-hidden="true">
                    <span className="vf-c vf-tl" />
                    <span className="vf-c vf-tr" />
                    <span className="vf-c vf-bl" />
                    <span className="vf-c vf-br" />
                  </div>
                  <div className="film-meta">
                    <span>{frame.tag}</span>
                    <strong>{isLit ? (allLocked ? "LOCKED" : "[AF-C]") : frame.id}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="film-sprockets" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, idx) => (
              <span key={idx} />
            ))}
          </div>
        </div>

        <h2 className="preloader-title" style={{ marginTop: 22 }}>
          Hola, I&apos;m <span className="serif">Jaivardhan</span> Singh.
        </h2>

        <p className="preloader-sub" id="preloaderStatus">
          {PHASES[phaseIdx]}
        </p>

        <div className="preloader-bar-wrap">
          <div className="preloader-bar">
            <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="preloader-pct" id="preloaderPct">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
      </div>

      <button type="button" className="pb-btn preloader-skip" id="preloaderSkipBtn" onClick={skipIntro}>
        Skip Intro →
      </button>
    </div>
  );
}
