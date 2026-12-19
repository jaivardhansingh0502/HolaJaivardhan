import { useRef, type MouseEvent, type ReactNode } from "react";
import { playPop, scrollToSection } from "../utils/sound";

interface FloatingDockProps {
  onOpenSpotlight: () => void;
  onClap: () => void;
}

interface DockEntry {
  tip: string;
  action: "spotlight" | "clap" | string;
  dark: boolean;
  icon: ReactNode;
}

const SVG_PROPS = {
  width: 19,
  height: 19,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.85,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true
};

const DOCK_ITEMS: DockEntry[] = [
  {
    tip: "Top • BIT Mesra Intro",
    action: "hero",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        <path d="M9.5 21v-6h5v6" />
      </svg>
    )
  },
  {
    tip: "Featured Bento",
    action: "vault",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
        <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
      </svg>
    )
  },
  {
    tip: "3D Architecture",
    action: "explode",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <path d="m12 3 9 4.5-9 4.5-9-4.5Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </svg>
    )
  },
  {
    tip: "Ask AI Twin (⌘K)",
    action: "spotlight",
    dark: true,
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5 14.3 9.7 21.5 12 14.3 14.3 12 21.5 9.7 14.3 2.5 12 9.7 9.7Z" />
      </svg>
    )
  },
  {
    tip: "Live Sandboxes",
    action: "apps",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="m8 10 3 2.5L8 15" />
        <path d="M13 15h3" />
      </svg>
    )
  },
  {
    tip: "Hackathons & Exp",
    action: "hackathons",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    )
  },
  {
    tip: "GitHub & LeetCode",
    action: "proof",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
      </svg>
    )
  },
  {
    tip: "Academics (CGPA)",
    action: "academics",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <path d="M22 10v6" />
        <path d="M2 10l10-5 10 5-10 5Z" />
        <path d="M6 12v5c0 2 2.7 3 6 3s6-1 6-3v-5" />
      </svg>
    )
  },
  {
    tip: "Photography",
    action: "photos",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <path d="M14.5 4h-5L7.5 6.5H4a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.5a2 2 0 0 0-2-2h-3.5Z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
    )
  },
  {
    tip: "Play Games",
    action: "games",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <rect x="2.5" y="6.5" width="19" height="11" rx="4.5" />
        <path d="M7.5 10v4" />
        <path d="M5.5 12h4" />
        <circle cx="15.5" cy="10.8" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="17.5" cy="13.2" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    tip: "Celebrate",
    action: "clap",
    dark: false,
    icon: (
      <svg {...SVG_PROPS}>
        <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6Z" />
        <path d="M5 17.5h14" />
      </svg>
    )
  }
];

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
