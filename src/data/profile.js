window.PORTFOLIO_DATA = {
  name: "Jaivardhan Singh",
  brand: "JAIVARDHAN.DEV",
  handle: "@jaivardhansingh0502",
  role: "B.Tech CSE (4th Sem) • BIT Mesra",
  location: "Ranchi / Jaipur, IN",
  timezone: "IST (UTC+5:30)",
  status: "Open to Internships",
  email: "jaivardhansingh050208@gmail.com",
  college: {
    name: "BIT Mesra",
    fullName: "Birla Institute of Technology, Mesra",
    degree: "B.Tech in Computer Science & Engineering",
    semester: "4th Semester",
    founded: "Est. 1955"
  },
  tagline: "4th semester B.Tech CSE student at BIT Mesra — building tactile web interfaces, core algorithms, and AI-powered tools.",
  bio: "I'm Jaivardhan Singh, a 4th semester B.Tech Computer Science & Engineering student at BIT Mesra. I love combining crisp interactive UI with solid systems & algorithmic problem solving—currently open to Software Engineering internships.",
  stats: [
    { label: "Commits (2026)", value: "1,284" },
    { label: "Public Repos", value: "6" },
    { label: "GitHub Stars", value: "7+" },
    { label: "Avg Lighthouse", value: "99/100" }
  ],
  skills: {
    Frontend: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML5 Canvas"],
    Backend: ["C++", "Python", "Node.js", "PostgreSQL", "REST APIs", "WebSockets"],
    DevOps_AI: ["Git & GitHub", "Linux", "Docker", "AI Assistants", "Search Algorithms"]
  },
  github: {
    username: "jaivardhansingh0502",
    commits2026: 1284,
    streakDays: 42,
    mergedPRs: 14,
    stars: "7+"
  },
  // Placeholder until Step 2 (Projects)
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
      tradeoffs: "Chose ClickHouse + Go worker pools over Kafka for single-binary deployment simplicity.",
      impact: "Cut tail-latency debugging time by 60% across beta deployments.",
      repoUrl: "https://github.com/jaivardhansingh0502",
      accent: "#4f46e5"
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
      problem: "Linear chat threads break down when teams compare prompts or wire multi-step AI pipelines.",
      architecture: "Custom HTML5 Canvas renderer paired with Yjs CRDTs over WebRTC/WebSockets.",
      tradeoffs: "Built a custom spatial quadtree renderer instead of DOM SVG nodes for 60fps.",
      impact: "Smooth interactive graph performance up to 500+ nodes.",
      repoUrl: "https://github.com/jaivardhansingh0502",
      accent: "#f43f5e"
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
      architecture: "Tree-sitter chunks functions semantically into SQLite-vec embeddings.",
      tradeoffs: "AST-aware chunking doubled retrieval precision over fixed token windows.",
      impact: "Fast local semantic indexing.",
      repoUrl: "https://github.com/jaivardhansingh0502",
      accent: "#10b981"
    }
  ],
  // Placeholder until Step 3 (LeetCode)
  leetcode: {
    username: "jaivardhansingh",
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
  // Placeholder until Step 4 & 5 (Socials & Real Photos)
  socials: [
    { name: "GitHub", handle: "github.com/jaivardhansingh0502", url: "https://github.com/jaivardhansingh0502" }
  ],
  photos: [
    { src: "assets/photo-desk.jpg", title: "Window Light & Coffee", exif: "35mm • f/1.8", frame: "01" },
    { src: "assets/photo-street.jpg", title: "Golden Hour Walk", exif: "50mm • f/2.0", frame: "02" },
    { src: "assets/photo-lake.jpg", title: "Chasing Quiet Hills", exif: "28mm • f/4.0", frame: "03" }
  ]
};
