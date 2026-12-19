import { useEffect, useRef, useState } from "react";
import { playPop } from "../utils/sound";

interface PreloaderCurtainProps {
  onExitStart?: () => void;
  onDone: () => void;
}

const PHASES = [
  "Initializing JAIVARDHAN.DEV...",
  "4th Sem B.Tech CSE • BIT Mesra",
  "Loading Projects • Hackathons • AI Twin",
  "Entering BIT Mesra Campus..."
];

const HOLD_MS = 3200;
const EXIT_MS = 780;

export function PreloaderCurtain({ onExitStart, onDone }: PreloaderCurtainProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const onDoneRef = useRef(onDone);
  const onExitStartRef = useRef(onExitStart);
  const finishedRef = useRef(false);
  onDoneRef.current = onDone;
  onExitStartRef.current = onExitStart;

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
        onExitStartRef.current?.();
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
    onExitStartRef.current?.();
    setTimeout(() => {
      document.body.style.overflow = "";
      onDoneRef.current();
    }, EXIT_MS);
  };

  const phaseIdx = progress < 28 ? 0 : progress < 58 ? 1 : progress < 86 ? 2 : 3;

  return (
    <div className={`preloader-curtain ${exiting ? "exiting" : ""}`} id="preloaderCurtain" aria-label="Intro Loading Animation">
      <div className="preloader-aura" />

      <div className="preloader-split">
        <div className="preloader-left-intro">
          <div className="preloader-coord">23.4123° N • 85.4399° E — BIT MESRA</div>

          <h2 className="preloader-split-title">
            Hola, I&apos;m <br />
            <span className="serif">Jaivardhan</span> Singh.
          </h2>

          <p className="preloader-split-desc">
            4th Semester B.Tech Computer Science &amp; Engineering — crafting interactive web apps, C++ engines, and AI systems.
          </p>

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

        <div className="preloader-right-hang">
          <div className="preloader-hang-rig">
            <svg className="preloader-string-svg" viewBox="0 0 160 96" preserveAspectRatio="none" aria-hidden="true">
              <circle cx="80" cy="4" r="3.5" fill="#121217" />
              <line x1="80" y1="4" x2="26" y2="94" stroke="#1e1e26" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="80" y1="4" x2="134" y2="94" stroke="#1e1e26" strokeWidth="2.2" strokeLinecap="round" />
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
                  <span className="preloader-glass-tag dark">
                    <i className="preloader-live-dot" /> Open to Internships
                  </span>
                  <span className="preloader-glass-tag">BIT Mesra &apos;28</span>
                </div>
              </div>

              <div className="preloader-mat-row" style={{ padding: "2px 4px" }}>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>
                  JAIVARDHAN.DEV
                </span>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, fontWeight: 700, color: "var(--indigo)" }}>
                  EXHIBIT 01
                </span>
              </div>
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
