export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  tags: string[];
  metrics: string;
  summary: string;
  problem: string;
  architecture: string;
  tradeoffs: string;
  impact: string;
  liveUrl: string;
  repoUrl: string;
  accent: string;
}

export interface PhotoItem {
  src: string;
  title: string;
  exif: string;
  frame: string;
}

export interface LeetCodeTier {
  solved: number;
  total: number;
  topics: string;
}

export interface PortfolioData {
  name: string;
  brand: string;
  handle: string;
  role: string;
  location: string;
  timezone: string;
  status: string;
  email: string;
  college: {
    name: string;
    fullName: string;
    degree: string;
    semester: string;
    founded: string;
  };
  tagline: string;
  bio: string;
  skills: {
    core: string[];
    webAi: string[];
    tools: string[];
  };
  github: {
    username: string;
    profileUrl: string;
    commits2026: number;
    streakDays: number;
    activeDaysYear: number;
    mergedPRs: number;
    stars: string;
  };
  projects: ProjectItem[];
  upcoming: {
    title: string;
    tag: string;
    subtitle: string;
    stack: string[];
  };
  games: {
    gambitLiveUrl: string;
    rpsRepoUrl: string;
  };
  leetcode: {
    username: string;
    profileUrl: string;
    ranking: number;
    rating: number;
    currentStreak: number;
    totalActiveDays: number;
    badge: string;
    topPercent: string;
    solvedTotal: number;
    easy: LeetCodeTier;
    medium: LeetCodeTier;
    hard: LeetCodeTier;
    recent: Array<{ title: string; slug: string; diff: "Easy" | "Medium" | "Hard"; runtime: string }>;
  };
  socials: {
    linkedin: { label: string; handle: string; url: string };
    instagram: { label: string; handle: string; url: string };
  };
  academics: {
    cumulative: string;
    semesters: Array<{ id: string; label: string; tag: string; cgpa: number }>;
  };
  hackathons: HackathonItem[];
  photos: PhotoItem[];
}

export interface HackathonItem {
  id: string;
  event: string;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl: string;
  liveLabel: string;
  accent: string;
}

export const PORTFOLIO_DATA: PortfolioData = {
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
  tagline:
    "4th semester B.Tech CSE student at BIT Mesra — building chess engines, symbolic AI math solvers, and hybrid virtual assistants.",
  bio: "I'm Jaivardhan Singh, a 4th semester B.Tech Computer Science & Engineering student at BIT Mesra. I love combining crisp interactive UI with core C++ / Python systems and AI engineering—currently open to Software Engineering internships.",
  skills: {
    core: ["C++", "Python", "TypeScript", "JavaScript", "SymPy", "OOP & DSA"],
    webAi: ["React 19", "Vite", "Next.js", "HTML5 Canvas", "Web Audio & Speech APIs", "Gemini / AI APIs"],
    tools: ["Git & GitHub", "GitHub Actions", "Pytest (2,812 checks)", "REST APIs", "Linux"]
  },
  github: {
    username: "jaivardhansingh0502",
    profileUrl: "https://github.com/jaivardhansingh0502",
    commits2026: 255,
    streakDays: 2,
    activeDaysYear: 71,
    mergedPRs: 6,
    stars: "6"
  },
  projects: [
    {
      id: "gambit",
      title: "Gambit Engine",
      subtitle: "Chess Engine Built From Scratch in C++",
      year: "2026",
      category: "Systems & Game AI",
      tags: ["C++", "Alpha-Beta Pruning", "Minimax", "GitHub Pages"],
      metrics: "Custom Board Rep • Search AI • Live Demo",
      summary:
        "Built a chess engine from scratch in C++ — from legal move generation and board representation to alpha-beta search algorithms and AI play.",
      problem:
        "Understanding real-time game tree search and low-level board state optimization without relying on black-box chess libraries.",
      architecture:
        "Bitboard/array board state paired with minimax + alpha-beta pruning, positional evaluation tables, and an interactive web deployment on GitHub Pages.",
      tradeoffs: "Prioritized clean C++ move generation and pruning cutoffs to boost search depth per second.",
      impact: "Deployed live on GitHub Pages with interactive play.",
      liveUrl: "https://jaivardhansingh0502.github.io/gambit-engine/",
      repoUrl: "https://github.com/jaivardhansingh0502/gambit-engine",
      accent: "#4f46e5"
    },
    {
      id: "mathbridge",
      title: "MathBridge AI",
      subtitle: "Symbolic Math Solver & Step-by-Step Tutor (In Development with Priyansh Tiwari)",
      year: "2026",
      category: "Python & Symbolic AI",
      tags: ["Python", "SymPy", "2,812 Tests", "With Priyansh Tiwari"],
      metrics: "2,812 Passing Tests • In Development with Priyansh Tiwari",
      summary:
        "AI-powered symbolic mathematics solver & step-by-step tutor—currently in active development with Priyansh Tiwari—covering algebra, calculus, ODEs, matrices & 2D/3D plots.",
      problem:
        "Standard calculators only spit out final numbers instead of teaching the underlying steps and verifying results independently.",
      architecture:
        "Brain-first Python + SymPy symbolic engine with independent numerical/quadrature verification and 2,812 automated pytest checks.",
      tradeoffs:
        "Built a rigorous symbolic core first before adding handwriting recognition and Apple Notes workflow integrations.",
      impact: "2,812 tests passing across algebra, multivariable calculus, ODEs, and linear algebra.",
      liveUrl: "https://github.com/jaivardhansingh0502/MathBridge",
      repoUrl: "https://github.com/jaivardhansingh0502/MathBridge",
      accent: "#f43f5e"
    },
    {
      id: "jarvis",
      title: "J.A.R.V.I.S. Mark VII",
      subtitle: "Hybrid TypeScript + Python AI Virtual Assistant",
      year: "2026",
      category: "AI & Full-Stack",
      tags: ["Next.js", "TypeScript", "Python Core", "Gemini AI"],
      metrics: "Voice HUD • Hardware Telemetry • Hybrid Core",
      summary:
        "Futuristic AI command center pairing a Next.js + Arc Reactor Web UI with a native Python core for voice interaction, OS automation, and live PC telemetry.",
      problem:
        "Browser-only assistants cannot inspect live host hardware or launch local OS workflows, while terminal scripts lack visual feedback.",
      architecture:
        "Hybrid split: React 19 / Next.js 15 holographic HUD + Web Speech API on the front, backed by secure server AI routes and a Python 3 OS core.",
      tradeoffs:
        "Kept API tokens isolated on server routes while streaming live system RAM, CPU, battery, and news intel to the HUD.",
      impact: "Combines voice control, neural Q&A, music matrix, and real-time host diagnostics in one command center.",
      liveUrl: "https://github.com/jaivardhansingh0502/jarvis-virtual-assistant",
      repoUrl: "https://github.com/jaivardhansingh0502/jarvis-virtual-assistant",
      accent: "#10b981"
    }
  ],
  upcoming: {
    title: "CodeBIT",
    tag: "Upcoming Project",
    subtitle: "Developer & Competitive Coding Hub crafted for BIT Mesra",
    stack: ["Next.js", "TypeScript", "Live Contests", "AI Hints"]
  },
  games: {
    gambitLiveUrl: "https://jaivardhansingh0502.github.io/gambit-engine/",
    rpsRepoUrl: "https://github.com/jaivardhansingh0502/rock-paper-scissors-python"
  },
  leetcode: {
    username: "Jaivardhan_Singh08",
    profileUrl: "https://leetcode.com/u/Jaivardhan_Singh08/",
    ranking: 364700,
    rating: 364700,
    currentStreak: 141,
    totalActiveDays: 212,
    badge: "Rank #364,700",
    topPercent: "C++ • Arrays, Trees, Binary Search & DP",
    solvedTotal: 384,
    easy: { solved: 162, total: 850, topics: "Arrays (199), Strings (59), Sorting (49)" },
    medium: { solved: 204, total: 1750, topics: "Binary Search (45), Trees (36), DFS/BFS, Graphs" },
    hard: { solved: 18, total: 780, topics: "Dynamic Programming (20), Monotonic Stack, Union-Find" },
    recent: [
      {
        title: "Check If String Is a Prefix of Array",
        slug: "check-if-string-is-a-prefix-of-array",
        diff: "Easy",
        runtime: "AC • CPP"
      },
      {
        title: "Longest Palindromic Substring",
        slug: "longest-palindromic-substring",
        diff: "Medium",
        runtime: "AC • CPP"
      },
      {
        title: "Count Pairs With Equal Digit Sum and Index Gap",
        slug: "count-pairs-with-equal-digit-sum-and-index-gap",
        diff: "Medium",
        runtime: "AC • CPP"
      }
    ]
  },
  socials: {
    linkedin: {
      label: "LinkedIn",
      handle: "Jaivardhan Singh",
      url: "https://www.linkedin.com/in/jaivardhan-singh-4a69b8380/"
    },
    instagram: {
      label: "Instagram",
      handle: "@jaivardhansingh05",
      url: "https://www.instagram.com/jaivardhansingh05/"
    }
  },
  academics: {
    cumulative: "9.40",
    semesters: [
      { id: "sem1", label: "Sem 01", tag: "First Semester", cgpa: 9.41 },
      { id: "sem2", label: "Sem 02", tag: "Second Semester", cgpa: 9.4 },
      { id: "sem3", label: "Sem 03", tag: "Third Semester", cgpa: 9.38 }
    ]
  },
  hackathons: [
    {
      id: "skillsync",
      event: "GDG on Campus Hackathon",
      title: "SkillSync",
      subtitle: "Student Team Matchmaking & Collab HUD",
      badge: "Live GH Pages",
      summary:
        "Next-gen student collaboration platform powered by smart skill, interest, and availability matching with a game-inspired interactive UI for forming balanced hackathon teams.",
      highlights: [
        "Matches teammates by skills, interests & availability before collaboration starts",
        "Game-inspired interactive dashboard UI with player profiles, animations & theme switch",
        "Firebase Google Sign-In authentication with personalized HUD & fast MVP setup"
      ],
      stack: ["JavaScript", "HTML5 / CSS3", "Firebase Auth", "GitHub Pages"],
      repoUrl: "https://github.com/theharshitsharma2005-art/skillsync",
      liveUrl: "https://theharshitsharma2005-art.github.io/skillsync/",
      liveLabel: "GH Pages Demo ↗",
      accent: "var(--mint)"
    },
    {
      id: "robomess",
      event: "Smart India Hackathon 2026 • SIH26123",
      title: "ROBOMESS",
      subtitle: "Edge-AI AMR Warehouse Fleet Coordination",
      badge: "SIH26123 • Live GH Pages",
      summary:
        "Decentralized fleet coordination & digital twin platform for Autonomous Mobile Robots (AMRs) in smart fulfillment centers—eliminating cloud latency & aisle deadlocks.",
      highlights: [
        "Live 28×18 autonomous aisle simulation coordinating 5 AMRs, racks & charging pads",
        "CBBA decentralized task auctioning + CBS & Space-Time A* conflict-free MAPF routing",
        "50Hz ORCA reciprocal velocity-obstacle collision evasion & Jetson/PyTorch edge pipeline"
      ],
      stack: ["TypeScript", "JavaScript", "CBBA + CBS/A*", "ORCA 50Hz", "GitHub Pages"],
      repoUrl: "https://github.com/jaivardhansingh0502/robo-mess-dashboard",
      liveUrl: "https://jaivardhansingh0502.github.io/robo-mess-dashboard/",
      liveLabel: "GH Pages Live ↗",
      accent: "var(--indigo)"
    },
    {
      id: "jeevan360",
      event: "SBI Life IdeationX 3.0",
      title: "Jeevan360",
      subtitle: "Affordability-Aware Insurance Readiness",
      badge: "Fintech Prototype • Live",
      summary:
        "Life insurance premium-readiness platform built for India's irregular-income workforce ('Income changes. Protection shouldn't.')—adapting weekly set-asides ahead of due dates.",
      highlights: [
        "Adaptive Pacing Engine (APE) applying a 30% safe limit & pausing at ₹0 during slow weeks",
        "Early shortfall alerts & proportional recovery paths without altering policy contracts",
        "Dual Customer Command Center & Insurer Intelligence Dashboard with SQL analytics"
      ],
      stack: ["TypeScript", "PLpgSQL", "Adaptive Pacing", "Vercel"],
      repoUrl: "https://github.com/Priyansh2006-pt/Jeevan360",
      liveUrl: "https://jeevan-360.vercel.app",
      liveLabel: "Live Prototype ↗",
      accent: "var(--coral)"
    }
  ],
  photos: [
    { src: "assets/photo-moon-star.jpg", title: "Crescent Moon & Star", exif: "Twilight Sky", frame: "01" },
    { src: "assets/photo-dusk-signal.jpg", title: "Red Light at Dusk (57s)", exif: "Street • Twilight", frame: "02" },
    { src: "assets/photo-canopy.jpg", title: "Night Canopy Walk", exif: "Low-Light Frame", frame: "03" }
  ]
};
