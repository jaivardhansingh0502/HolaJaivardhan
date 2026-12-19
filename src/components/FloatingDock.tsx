import { useRef, type MouseEvent } from "react";
import { playPop, scrollToSection } from "../utils/sound";

interface FloatingDockProps {
  onOpenSpotlight: () => void;
  onClap: () => void;
}

const DOCK_ITEMS = [
  { icon: "🏠", tip: "Hero", action: "hero", dark: false },
  { icon: "📌", tip: "Current Sprint", action: "current", dark: false },
  { icon: "⚡", tip: "Projects", action: "apps", dark: false },
  { icon: "✦", tip: "AI Twin (⌘K)", action: "spotlight", dark: true },
  { icon: "🏆", tip: "GitHub & LeetCode", action: "proof", dark: false },
  { icon: "🎓", tip: "Academics", action: "academics", dark: false },
  { icon: "📸", tip: "Photos", action: "photos", dark: false },
  { icon: "🎮", tip: "Games", action: "games", dark: false },
  { icon: "🙌", tip: "High-Five", action: "clap", dark: false }
] as const;

export function FloatingDock({ onOpenSpotlight, onClap }: FloatingDockProps) {
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    itemRefs.current.forEach((item) => {
      if (!item) return;
      const r = item.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (r.left + r.width / 2));
      const sc = 1 + 0.48 * Math.exp(-(dist * dist) / 3600);
      item.style.transform = `scale(${sc.toFixed(3)}) translateY(${-((sc - 1) * 15).toFixed(1)}px)`;
    });
  };

  const handleLeave = () => {
    itemRefs.current.forEach((item) => {
      if (item) item.style.transform = "scale(1) translateY(0)";
    });
  };

  return (
    <div className="dock-wrap">
      <div className="dock" id="dock" onMouseMove={handleMove} onMouseLeave={handleLeave}>
        {DOCK_ITEMS.map((item, i) => (
          <div
            key={item.tip}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className={`dock-item ${item.dark ? "dark" : ""}`}
            onClick={() => {
              if (item.action === "spotlight") {
                playPop();
                onOpenSpotlight();
              } else if (item.action === "clap") {
                onClap();
              } else {
                playPop();
                scrollToSection(item.action);
              }
            }}
          >
            {item.icon}
            <span className="dock-tip">{item.tip}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
