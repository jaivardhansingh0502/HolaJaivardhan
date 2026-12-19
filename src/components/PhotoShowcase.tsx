import { useRef, useState, type MouseEvent } from "react";
import { PORTFOLIO_DATA, type PhotoItem } from "../data/profile";
import { playPop } from "../utils/sound";

interface TrailSnap {
  id: number;
  x: number;
  y: number;
  rot: string;
  photo: PhotoItem;
}

export function PhotoShowcase() {
  const photos = PORTFOLIO_DATA.photos;
  const [mode, setMode] = useState<"shutter" | "trail">("shutter");
  const [activeSlice, setActiveSlice] = useState(1);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [snaps, setSnaps] = useState<TrailSnap[]>([]);

  const lastPosRef = useRef({ x: 0, y: 0 });
  const snapSeqRef = useRef(0);

  const spawnSnap = (e: MouseEvent<HTMLDivElement>, force = false) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (!force && Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y) < 62) return;
    lastPosRef.current = { x, y };
    const idx = snapSeqRef.current++;
    const photo = photos[idx % photos.length];
    const rot = `${(Math.random() * 22 - 11).toFixed(1)}deg`;
    const id = idx;
    setSnaps((prev) => [...prev, { id, x, y, rot, photo }]);
    playPop(600 + (idx % 3) * 70);
    setTimeout(() => {
      setSnaps((prev) => prev.filter((s) => s.id !== id));
    }, 2200);
  };

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <>
      <section className="section" id="photos">
        <div className="photo-toolbar">
          <div>
            <div className="sec-tag">08 / Away From Keyboard</div>
            <h2 className="sec-title" style={{ marginBottom: 8 }}>
              What I shoot when I step <span className="serif">away.</span>
            </h2>
            <p className="sec-desc" style={{ marginBottom: 0 }}>
              Hover any slice to spring-open the shutter—or switch to Cursor Trail to paint with photos.
            </p>
          </div>
          <div className="photo-modes" id="photoModes">
            <button
              type="button"
              className={`pb-btn ${mode === "shutter" ? "active" : ""}`}
              onClick={() => {
                playPop(600);
                setMode("shutter");
              }}
            >
              📷 Shutter Slices
            </button>
            <button
              type="button"
              className={`pb-btn ${mode === "trail" ? "active" : ""}`}
              onClick={() => {
                playPop(600);
                setMode("trail");
              }}
            >
              ✨ Cursor Photo Trail
            </button>
          </div>
        </div>

        <div id="photoStage" className="pop-in">
          {mode === "shutter" ? (
            <div className="shutter-stage" id="shutterStage">
              {photos.map((p, i) => (
                <div
                  key={p.frame}
                  className={`shutter-slice ${i === activeSlice ? "active" : ""}`}
                  onMouseEnter={() => {
                    setActiveSlice(i);
                    playPop(540 + i * 65);
                  }}
                  onClick={() => {
                    playPop(680);
                    setLightboxIdx(i);
                  }}
                >
                  <img src={p.src} alt={p.title} />
                  <span className="slice-vert-num">{p.frame}</span>
                  <div className="vf-corners">
                    <span className="vf-c vf-tl" />
                    <span className="vf-c vf-tr" />
                    <span className="vf-c vf-bl" />
                    <span className="vf-c vf-br" />
                  </div>
                  <div className="slice-pill">
                    <strong>{p.title}</strong>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "var(--indigo)", fontWeight: 700 }}>
                      [AF-C] {p.exif}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="trail-pad"
              id="trailPad"
              onMouseMove={(e) => spawnSnap(e, false)}
              onClick={(e) => spawnSnap(e, true)}
            >
              <div className="trail-hint">
                <div>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>📸✨</div>
                  <strong style={{ fontSize: 18, display: "block", marginBottom: 4 }}>
                    Move your cursor across this canvas
                  </strong>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>
                    Snapshots pop out along your trail • Click anywhere to stamp
                  </span>
                </div>
              </div>
              {snaps.map((s) => (
                <div
                  key={s.id}
                  className="trail-snap"
                  style={{ left: `${s.x}px`, top: `${s.y}px`, ["--rot" as string]: s.rot }}
                >
                  <img src={s.photo.src} alt={s.photo.title} />
                  <div style={{ fontSize: 11, fontWeight: 700, marginTop: 6, textAlign: "center" }}>
                    {s.photo.title}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div
        className={`lb-bg ${activePhoto ? "open" : ""}`}
        id="lbBg"
        onClick={(e) => {
          if (e.target === e.currentTarget) setLightboxIdx(null);
        }}
      >
        {activePhoto && (
          <div className="lb-card">
            <img id="lbImg" src={activePhoto.src} alt={activePhoto.title} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, padding: "0 4px" }}>
              <div>
                <strong id="lbTitle" style={{ fontSize: 16, display: "block" }}>
                  {activePhoto.title}
                </strong>
                <span id="lbExif" style={{ fontSize: 12, color: "var(--muted)", fontFamily: "'JetBrains Mono',monospace" }}>
                  {activePhoto.exif} • Shot by {PORTFOLIO_DATA.name}
                </span>
              </div>
              <button type="button" className="pb-btn active" onClick={() => setLightboxIdx(null)}>
                Close ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
