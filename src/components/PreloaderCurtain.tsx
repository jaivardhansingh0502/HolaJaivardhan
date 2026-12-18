import { useEffect, useRef, useState } from "react";
import { playPop } from "../utils/sound";

interface PreloaderCurtainProps {
  onDone: () => void;
}

const PHASES = [
  "Initializing JAIVARDHAN.DEV...",
  "4th Sem B.Tech CSE • BIT Mesra",
  "Loading Gambit • MathBridge AI • J.A.R.V.I.S.",
  "Hola, Welcome."
];

const HOLD_MS = 3050;
const EXIT_MS = 480;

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
      const eased = 1 - Math.pow(1 - t, 2.4);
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
  const ringCirc = 289;
  const ringOffset = ringCirc * (1 - progress / 100);

  return (
    <div className={`preloader-curtain ${exiting ? "exiting" : ""}`} id="preloaderCurtain" aria-label="Intro Loading Animation">
      <div className="preloader-aura" />

      <div className="preloader-center">
        <div className="preloader-orbit">
          <svg className="preloader-ring" viewBox="0 0 110 110">
            <defs>
              <linearGradient id="preGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="55%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <circle cx="55" cy="55" r="46" fill="none" stroke="rgba(18,18,23,0.08)" strokeWidth="3.5" />
            <circle
              cx="55"
              cy="55"
              r="46"
              fill="none"
              stroke="url(#preGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={ringCirc}
              strokeDashoffset={ringOffset}
            />
          </svg>
          <span className="preloader-monogram">
            J<span className="serif">S</span>
          </span>
        </div>

        <div className="preloader-coord">23.4123° N • 85.4399° E — BIT MESRA</div>

        <h2 className="preloader-title">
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
