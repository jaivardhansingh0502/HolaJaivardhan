window.PORTFOLIO_DATA = {
  name: "Aarav Verma",
  handle: "@aarav.dev",
  role: "Full-Stack & Creative Engineer",
  location: "Bengaluru, IN",
  timezone: "IST (UTC+5:30)",
  status: "Open to Software Engineer & Frontend roles",
  email: "aarav.verma@example.dev",
  tagline: "I design and engineer fast, interactive web products, distributed APIs, and tactile developer tools.",
  bio: "CS graduate & full-stack builder obsessed with crisp UI craft, sub-50ms backends, and open-source developer tooling. Previously shipped real-time analytics dashboards and AI workflow engines.",
  stats: [
    { label: "Commits (2026)", value: "1,284" },
    { label: "Open Source PRs", value: "47" },
    { label: "Shipped Products", value: "9" },
    { label: "Avg Lighthouse", value: "99/100" }
  ],
  github: {
    username: "aarav-dev",
    commits2026: 1284,
    streakDays: 42,
    mergedPRs: 47,
    stars: "1.4k+"
  },
  leetcode: {
    username: "aarav_codes",
    rating: 1940,
    badge: "Knight",
    topPercent: "Top 4.2%",
    solvedTotal: 485,
    easy: { solved: 180, total: 850, topics: "Arrays, Two Pointers, HashMaps" },
    medium: { solved: 235, total: 1750, topics: "Sliding Window, Graphs, DP, Trees" },
    hard: { solved: 70, total: 780, topics: "Segment Trees, Tries, Bitmask DP" },
    recent: [
      { title: "146. LRU Cache", diff: "Medium", runtime: "0ms • Beats 98%" },
      { title: "295. Find Median from Data Stream", diff: "Hard", runtime: "12ms • Beats 95%" },
      { title: "207. Course Schedule", diff: "Medium", runtime: "2ms • Beats 96%" }
    ]
  },
  skills: {
    Frontend: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "Three.js"],
    Backend: ["Node.js", "Go", "PostgreSQL", "Redis", "GraphQL", "WebSockets"],
    DevOps_AI: ["Docker", "Cloudflare Workers", "GitHub Actions", "OpenAI / Gemini APIs", "RAG"]
  },
  projects: [
    {
      id: "pulseboard",
      title: "PulseBoard",
      subtitle: "Real-Time Distributed Telemetry & Error Triage",
      year: "2026",
      category: "Full-Stack",
      tags: ["Next.js", "Go", "ClickHouse", "WebSockets"],
      metrics: "12k events/sec • 38ms p95 query",
      summary: "Lightweight observability dashboard ingesting structured logs and streaming live trace waterfalls without cloud bloat.",
      problem: "Small engineering teams pay huge SaaS bills or struggle with heavy self-hosted observability stacks just to inspect live request traces.",
      architecture: "Go ingestion edge buffers events into ring memory, batches writes to ClickHouse, and pushes live alerts to a Next.js canvas via WebSockets.",
      tradeoffs: "Chose ClickHouse + Go worker pools over Kafka for single-binary deployment simplicity; easy to swap in Kafka later via the Storage interface.",
      impact: "Cut tail-latency debugging time by 60% across 3 beta startups and earned 1.4k GitHub stars.",
      demoUrl: "#pulseboard-live",
      repoUrl: "https://github.com/example/pulseboard",
      accent: "#38bdf8"
    },
    {
      id: "canvasflow",
      title: "CanvasFlow",
      subtitle: "Multiplayer Node-Based AI Prompt Studio",
      year: "2026",
      category: "AI / Creative",
      tags: ["React", "Canvas API", "CRDTs", "TypeScript"],
      metrics: "60 FPS @ 500 nodes • Zero-lag sync",
      summary: "Infinite spatial canvas for chaining LLM prompts, inspecting token costs, and collaborating live with teammates.",
      problem: "Linear chat threads break down when teams compare prompts, branch evaluations, or wire multi-step AI pipelines.",
      architecture: "Custom HTML5 Canvas renderer paired with Yjs CRDTs over WebRTC/WebSockets for conflict-free multiplayer cursors and graph edits.",
      tradeoffs: "Built a custom spatial quadtree renderer instead of DOM SVG nodes to stay smooth at 500+ interactive nodes.",
      impact: "Adopted by 800+ prompt engineers in public beta; featured in frontend weekly showcases.",
      demoUrl: "#canvasflow-live",
      repoUrl: "https://github.com/example/canvasflow",
      accent: "#a78bfa"
    },
    {
      id: "gitwhisper",
      title: "GitWhisper CLI",
      subtitle: "Terminal-First Semantic Codebase Search",
      year: "2025",
      category: "DevTools",
      tags: ["Rust", "SQLite-vec", "Tree-sitter", "CLI"],
      metrics: "90k LOC indexed in 2.1s • Local-first",
      summary: "Fast local CLI that parses ASTs with Tree-sitter and answers architectural questions in your terminal.",
      problem: "Grep fails when you know what a module does conceptually but not the exact symbol name.",
      architecture: "Tree-sitter chunks functions semantically into SQLite-vec embeddings with optional local Ollama or cloud fallback.",
      tradeoffs: "Used AST-aware chunking instead of fixed token windows, increasing indexing time by 18% but doubling retrieval precision.",
      impact: "2,100+ weekly downloads via Homebrew & Cargo.",
      demoUrl: "#gitwhisper-live",
      repoUrl: "https://github.com/example/gitwhisper",
      accent: "#34d399"
    }
  ],
  socials: [
    { name: "GitHub", handle: "github.com/aarav-dev", url: "https://github.com" },
    { name: "LinkedIn", handle: "linkedin.com/in/aarav-dev", url: "https://linkedin.com" },
    { name: "Instagram", handle: "@aarav.builds", url: "https://instagram.com" }
  ],
  demos: [
    { id: "01", file: "01-bento-grid.html", title: "Bento Grid Dashboard" },
    { id: "02", file: "02-terminal-os.html", title: "Terminal & Desktop OS" },
    { id: "03", file: "03-notion-case-study.html", title: "Notion Case Study" },
    { id: "04", file: "04-3d-motion.html", title: "3D Interactive Desk" },
    { id: "05", file: "05-ai-twin.html", title: "Ask My Twin AI" }
  ]
};

window.mountDemoSwitcher = function (currentId) {
  const demos = window.PORTFOLIO_DATA.demos;
  const idx = demos.findIndex((d) => d.id === currentId);
  const prev = demos[(idx - 1 + demos.length) % demos.length];
  const next = demos[(idx + 1) % demos.length];

  const bar = document.createElement("div");
  bar.id = "demo-switcher-bar";
  bar.style.cssText = [
    "position:fixed",
    "bottom:14px",
    "left:50%",
    "transform:translateX(-50%)",
    "z-index:99999",
    "display:flex",
    "align-items:center",
    "gap:6px",
    "padding:6px 10px",
    "border-radius:999px",
    "background:rgba(15,23,42,0.88)",
    "backdrop-filter:blur(12px)",
    "border:1px solid rgba(255,255,255,0.16)",
    "box-shadow:0 10px 30px rgba(0,0,0,0.35)",
    "font-family:system-ui,-apple-system,sans-serif",
    "font-size:12px",
    "color:#e2e8f0",
    "max-width:95vw",
    "overflow-x:auto"
  ].join(";");

  const linkStyle = (active) => [
    "text-decoration:none",
    "padding:5px 10px",
    "border-radius:999px",
    "white-space:nowrap",
    "font-weight:" + (active ? "700" : "500"),
    "color:" + (active ? "#0f172a" : "#cbd5e1"),
    "background:" + (active ? "#38bdf8" : "transparent"),
    "transition:all 0.15s ease"
  ].join(";");

  bar.innerHTML =
    `<a href="index.html" style="${linkStyle(false)};border-right:1px solid rgba(255,255,255,0.12);border-radius:999px 0 0 999px;padding-right:12px;">All 5</a>` +
    `<a href="${prev.file}" title="Previous" style="${linkStyle(false)}">←</a>` +
    demos.map((d) => `<a href="${d.file}" style="${linkStyle(d.id === currentId)}">${d.id}. ${d.title}</a>`).join("") +
    `<a href="${next.file}" title="Next" style="${linkStyle(false)}">→</a>`;

  document.body.appendChild(bar);
};
