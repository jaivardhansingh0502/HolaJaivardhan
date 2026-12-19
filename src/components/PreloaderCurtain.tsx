import { useEffect, useRef, useState } from "react";
import { playPop } from "../utils/sound";

interface PreloaderCurtainProps {
  onDone: () => void;
}

const PHASES = [
  "Hanging Exhibit 01 • BIT Mesra",
  "4th Sem B.Tech CSE • Systems & AI",
  "Loading Projects, Hackathons & AI Twin...",
  "Hola — Welcome In."
];

const HOLD_MS = 3400;
const EXIT_MS = 520;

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
      const eased = 1 - Math.pow(1 - t, 2.3);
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

  const phaseIdx = progress < 28 ? 0 : progress < 58 ? 1 : progress < 86 ? 2 : 3;

  return (
    <div className={`preloader-curtain ${exiting ? "exiting" : ""}`} id="preloaderCurtain" aria-label="Intro Loading Animation">
      <div className="preloader-aura" />

      <div className="preloader-bg-coord">23.4123° N • 85.4399° E</div>
      <div className="preloader-bg-brand">JAIVARDHAN.DEV</div>

      <div className="preloader-hang-rig">
        <svg className="preloader-string-svg" viewBox="0 0 160 88" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="80" cy="4" r="3.5" fill="#121217" />
          <line x1="80" y1="4" x2="26" y2="86" stroke="#1e1e26" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="80" y1="4" x2="134" y2="86" stroke="#1e1e26" strokeWidth="2.2" strokeLinecap="round" />
        </svg>

        <div className="preloader-clasp" aria-hidden="true">
          <span />
          <span />
        </div>

        <div className="preloader-hanging-frame">
          <div className="preloader-photo-well">
            <img src="assets/jaivardhan-portrait.jpg" alt="Jaivardhan Singh" />
            <div className="preloader-photo-scrim" />
            <div className="preloader-photo-pills">
              <span className="preloader-glass-tag">Hola, I&apos;m Jaivardhan</span>
              <span className="preloader-glass-tag dark">
                <i className="preloader-live-dot" /> BIT Mesra • CSE
              </span>
            </div>
          </div>

          <div className="preloader-mat-footer">
            <div className="preloader-mat-row">
              <div>
                <h2 className="preloader-mat-name">
                  Jaivardhan <span className="serif">Singh</span>
                </h2>
                <p className="preloader-mat-sub" id="preloaderStatus">
                  {PHASES[phaseIdx]}
                </p>
              </div>
              <span className="preloader-pct" id="preloaderPct">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>

            <div className="preloader-bar">
              <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </div>

      <button type="button" className="pb-btn preloader-skip" id="preloaderSkipBtn" onClick={skipIntro}>
        Skip Intro →
      </button>
    </div>
  );
}
