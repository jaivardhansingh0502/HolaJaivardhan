import { useEffect, useRef, useState } from "react";
import { playPop } from "../utils/sound";

interface PreloaderCurtainProps {
  onDone: () => void;
}

const PHASES = [
  "Initializing JAIVARDHAN.DEV...",
  "4th Sem B.Tech CSE • BIT Mesra",
  "Loading Projects • Hackathons • AI Twin",
  "Hola, Welcome."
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
      const eased = 1 - Math.pow(1 - t, 2.35);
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
  const swashLen = 400;
  const swashOffset = swashLen * (1 - Math.min(1, progress / 88));
  const fillOpacity = progress > 52 ? Math.min(1, (progress - 52) / 30) : 0;
  const strokeOffset = 520 * (1 - Math.min(1, progress / 78));

  return (
    <div className={`preloader-curtain ${exiting ? "exiting" : ""}`} id="preloaderCurtain" aria-label="Intro Loading Animation">
      <div className="preloader-aura" />

      <div className="preloader-stage">
        <div className="preloader-portrait-card">
          <img src="assets/jaivardhan-portrait.jpg" alt="Jaivardhan Singh portrait" />
          <div className="preloader-portrait-badge">
            <span className="preloader-live-dot" />
            <span>BIT Mesra • CSE</span>
          </div>
        </div>

        <div className="preloader-copy">
          <div className="preloader-coord">23.4123° N • 85.4399° E — BIT MESRA</div>

          <p className="preloader-hello">Hola, I&apos;m</p>

          <svg className="preloader-sig-svg" viewBox="0 0 430 96" aria-label="Jaivardhan Singh">
            <defs>
              <linearGradient id="preGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="55%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <text
              x="4"
              y="62"
              className="preloader-sig-text"
              style={{
                strokeDasharray: 520,
                strokeDashoffset: strokeOffset,
                fillOpacity
              }}
            >
              Jaivardhan Singh
            </text>
            <path
              d="M 6 80 C 115 69, 250 91, 416 69"
              fill="none"
              stroke="url(#preGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{
                strokeDasharray: swashLen,
                strokeDashoffset: swashOffset
              }}
            />
          </svg>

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
      </div>

      <button type="button" className="pb-btn preloader-skip" id="preloaderSkipBtn" onClick={skipIntro}>
        Skip Intro →
      </button>
    </div>
  );
}
