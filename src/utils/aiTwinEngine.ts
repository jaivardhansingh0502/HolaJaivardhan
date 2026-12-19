import { PORTFOLIO_DATA } from "../data/profile";

export interface TwinResponse {
  html: string;
  jumpTo?: { id: string; label: string; appIdx?: number };
}

interface LiveCodingSnapshot {
  ghTotal1Y: number;
  ghActiveDays: number;
  ghStreak: number;
  repoCount: number;
  starsCount: number;
  ghTopRepos: string[];
  lcSolved: number;
  lcEasy: number;
  lcMed: number;
  lcHard: number;
  lcStreak: number;
  lcActiveDays: number;
  lcRank: number;
  lcRecent: string[];
}

function getLiveSnapshot(): LiveCodingSnapshot {
  const D = PORTFOLIO_DATA;
  const snap: LiveCodingSnapshot = {
    ghTotal1Y: D.github.commits2026,
    ghActiveDays: D.github.activeDaysYear,
    ghStreak: D.github.streakDays,
    repoCount: D.github.mergedPRs,
    starsCount: Number(D.github.stars) || 6,
    ghTopRepos: ["HolaJaivardhan", "jarvis-virtual-assistant", "gambit-engine"],
    lcSolved: D.leetcode.solvedTotal,
    lcEasy: D.leetcode.easy.solved,
    lcMed: D.leetcode.medium.solved,
    lcHard: D.leetcode.hard.solved,
    lcStreak: D.leetcode.currentStreak,
    lcActiveDays: D.leetcode.totalActiveDays,
    lcRank: D.leetcode.ranking,
    lcRecent: D.leetcode.recent.map((r) => r.title)
  };

  try {
    const rawGh = localStorage.getItem("jv_gh_cache_v2");
    if (rawGh) {
      const c = JSON.parse(rawGh);
      if (typeof c.total1Y === "number") snap.ghTotal1Y = c.total1Y;
      if (typeof c.activeDays === "number") snap.ghActiveDays = c.activeDays;
      if (typeof c.streak === "number") snap.ghStreak = c.streak;
      if (typeof c.repoCount === "number") snap.repoCount = c.repoCount;
      if (typeof c.starsCount === "number") snap.starsCount = c.starsCount;
      if (Array.isArray(c.repos) && c.repos.length) {
        snap.ghTopRepos = c.repos.map((r: { name: string }) => r.name);
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const rawLc = localStorage.getItem("jv_lc_cache_v2");
    if (rawLc) {
      const c = JSON.parse(rawLc);
      const l = c.leetcode;
      if (l) {
        if (typeof l.solvedTotal === "number") snap.lcSolved = l.solvedTotal;
        if (typeof l.easy?.solved === "number") snap.lcEasy = l.easy.solved;
        if (typeof l.medium?.solved === "number") snap.lcMed = l.medium.solved;
        if (typeof l.hard?.solved === "number") snap.lcHard = l.hard.solved;
        if (typeof l.currentStreak === "number") snap.lcStreak = l.currentStreak;
        if (typeof l.totalActiveDays === "number") snap.lcActiveDays = l.totalActiveDays;
        if (typeof l.ranking === "number") snap.lcRank = l.ranking;
        if (Array.isArray(l.recent) && l.recent.length) {
          snap.lcRecent = l.recent.map((r: { title: string }) => r.title);
        }
      }
    }
  } catch {
    // ignore storage errors
  }

  return snap;
}

interface KnowledgeTopic {
  id: string;
  terms: Array<[string, number]>;
  jumpTo?: (q: string) => { id: string; label: string; appIdx?: number } | undefined;
  render: (q: string, live: LiveCodingSnapshot) => string;
}

const TOPICS: KnowledgeTopic[] = [
  {
    id: "greeting",
    terms: [
      ["hello", 3],
      ["hola", 3],
      ["hi", 2],
      ["hey", 2],
      ["who are you", 4],
      ["what can you do", 4],
      ["help", 3]
    ],
    render: (_q, live) => {
      const D = PORTFOLIO_DATA;
      return `Hola! I'm <strong>${D.name}'s AI Twin</strong>, trained on everything in this portfolio — his <strong>BIT Mesra</strong> journey (<strong>${D.academics.cumulative} CGPA</strong>), active build <strong>MathBridge AI</strong>, <strong>Gambit Engine</strong>, <strong>J.A.R.V.I.S. Mark VII</strong>, <strong>${live.lcSolved} LeetCode solves</strong>, <strong>GitHub activity</strong>, photography, and socials. Ask anything!`;
    }
  },
  {
    id: "bio",
    terms: [
      ["bio", 5],
      ["about", 2],
      ["about jaivardhan", 6],
      ["about him", 5],
      ["who is", 5],
      ["who are", 3],
      ["introduce", 5],
      ["yourself", 4],
      ["jaivardhan", 1],
      ["bit mesra", 5],
      ["mesra", 5],
      ["college", 5],
      ["birla", 5],
      ["location", 4],
      ["where", 3],
      ["ranchi", 4],
      ["jaipur", 4],
      ["degree", 4],
      ["btech", 4],
      ["b.tech", 4],
      ["branch", 4],
      ["cse", 3]
    ],
    jumpTo: () => ({ id: "hero", label: "View BIT Mesra Intro" }),
    render: () => {
      const D = PORTFOLIO_DATA;
      return `<strong>${D.name}</strong> (<code>${D.handle}</code>) is a <strong>${D.college.semester} ${D.college.degree}</strong> student at <strong>${D.college.fullName}</strong> (${D.location} • ${D.timezone}). Status: <strong>${D.status}</strong>. ${D.bio}`;
    }
  },
  {
    id: "status",
    terms: [
      ["current status", 8],
      ["status", 7],
      ["currently", 5],
      ["right now", 5],
      ["doing now", 6],
      ["available", 6],
      ["availability", 6],
      ["open to", 6],
      ["looking for", 5],
      ["hire", 6],
      ["hiring", 6],
      ["intern", 6],
      ["internship", 6],
      ["internships", 6]
    ],
    jumpTo: () => ({ id: "current", label: "View Current Sprint" }),
    render: () => {
      const D = PORTFOLIO_DATA;
      return `<strong>Current Status (${D.name}):</strong><br/>• <strong>Academic:</strong> <strong>${D.college.semester} ${D.college.degree}</strong> at ${D.college.name} (<strong>${D.academics.cumulative} CGPA</strong> across Sem 1–3)<br/>• <strong>Roles:</strong> <strong>${D.status}</strong> (SDE, Full-Stack &amp; AI Systems)<br/>• <strong>Active Build:</strong> Co-developing <strong>MathBridge AI</strong> with <strong>Priyansh Tiwari</strong> (SymPy + 2,812 passing tests)<br/>• <strong>Connect:</strong> Arrange a 1:1 call in <strong>10 / Let's Connect</strong> or reach out via <code>${D.email}</code>.`;
    }
  },
  {
    id: "academics",
    terms: [
      ["cgpa", 6],
      ["sgpa", 6],
      ["gpa", 6],
      ["academic", 5],
      ["academics", 5],
      ["grade", 4],
      ["grades", 4],
      ["marks", 4],
      ["semester", 4],
      ["sem 1", 6],
      ["sem 2", 6],
      ["sem 3", 6],
      ["sem 4", 5],
      ["first sem", 6],
      ["second sem", 6],
      ["third sem", 6],
      ["fourth sem", 5],
      ["subjects", 6],
      ["subject", 5],
      ["courses", 6],
      ["coursework", 6],
      ["daa", 5],
      ["dbms", 5],
      ["coa", 5]
    ],
    jumpTo: () => ({ id: "academics", label: "View 07 / Academics" }),
    render: (q) => {
      const D = PORTFOLIO_DATA;
      const l = q.toLowerCase();
      if (l.includes("1") || l.includes("first")) {
        return `In <strong>First Semester (Sem 01)</strong> at ${D.college.name}, Jaivardhan scored <strong>9.41 / 10.00</strong> — subjects: <strong>Engg Maths, Chemistry, Basic Electronics</strong> (Mean across Sem 1–3: <strong>${D.academics.cumulative}</strong>).`;
      }
      if (l.includes("2") || l.includes("second")) {
        return `In <strong>Second Semester (Sem 02)</strong> at ${D.college.name}, Jaivardhan scored <strong>9.40 / 10.00</strong> — subjects: <strong>Engg Maths 2, Physics, C Programming</strong> (Mean across Sem 1–3: <strong>${D.academics.cumulative}</strong>).`;
      }
      if (l.includes("3") || l.includes("third")) {
        return `In <strong>Third Semester (Sem 03)</strong> at ${D.college.name}, Jaivardhan scored <strong>9.38 / 10.00</strong> — core subjects: <strong>DSA, COA, Maths for CS, Discrete Math</strong> (Mean across Sem 1–3: <strong>${D.academics.cumulative}</strong>).`;
      }
      if (l.includes("4") || l.includes("fourth") || l.includes("daa") || l.includes("dbms")) {
        return `In <strong>Fourth Semester (Ongoing)</strong> at ${D.college.name}, Jaivardhan is studying <strong>DAA, DBMS &amp; OS</strong> alongside building MathBridge AI.`;
      }
      const list = D.academics.semesters.map((s) => `<strong>${s.label}:</strong> ${s.cgpa.toFixed(2)}`).join(" • ");
      return `<strong>Academics (${D.college.name} — ${D.college.degree}):</strong> Mean CGPA <strong>${D.academics.cumulative} / 10.00</strong> (${list}), currently in <strong>4th Semester</strong> studying <strong>DAA, DBMS &amp; OS</strong> (after Sem 3: DSA, COA, Maths for CS, Discrete Math).`;
    }
  },
  {
    id: "skills",
    terms: [
      ["skill", 6],
      ["skills", 6],
      ["tech stack", 7],
      ["stack", 5],
      ["languages", 5],
      ["language", 4],
      ["framework", 4],
      ["frameworks", 4],
      ["tools", 4],
      ["know", 2],
      ["c", 3],
      ["c programming", 6],
      ["c++", 5],
      ["python", 5],
      ["java", 6],
      ["spring", 6],
      ["springboot", 6],
      ["spring boot", 6],
      ["mysql", 6],
      ["sql", 4],
      ["typescript", 5],
      ["go", 5],
      ["golang", 6],
      ["learning", 5],
      ["future", 4]
    ],
    jumpTo: () => ({ id: "techStack", label: "View Tech Stack" }),
    render: () => {
      const { skills } = PORTFOLIO_DATA;
      return `<strong>Tech Stack (${PORTFOLIO_DATA.name}):</strong><br/>• <strong>Core Stack:</strong> ${skills.core.join(", ")}<br/>• <strong>Learning Next:</strong> ${skills.learningNext.join(", ")}`;
    }
  },
  {
    id: "gambit",
    terms: [
      ["gambit", 7],
      ["chess", 6],
      ["alpha-beta", 6],
      ["alpha beta", 6],
      ["minimax", 6],
      ["bitboard", 5],
      ["mate", 4],
      ["qh7", 5]
    ],
    jumpTo: () => ({ id: "apps", label: "Open Gambit Sandbox", appIdx: 0 }),
    render: (q) => {
      const g = PORTFOLIO_DATA.projects[0];
      const l = q.toLowerCase();
      if (l.includes("arch") || l.includes("how") || l.includes("problem") || l.includes("tradeoff") || l.includes("explain")) {
        return `<strong>${g.title} — Architecture &amp; Design:</strong><br/>• <strong>Problem:</strong> ${g.problem}<br/>• <strong>Architecture:</strong> ${g.architecture}<br/>• <strong>Tradeoffs:</strong> ${g.tradeoffs}<br/>• <strong>Live:</strong> <a href="${g.liveUrl}" target="_blank" rel="noopener noreferrer">${g.liveUrl}</a>`;
      }
      return `<strong>${g.title}</strong> (${g.category}) — ${g.summary} Deployed live on GitHub Pages (<a href="${g.liveUrl}" target="_blank" rel="noopener noreferrer">Play Gambit ↗</a>) • <a href="${g.repoUrl}" target="_blank" rel="noopener noreferrer">Source ↗</a>.`;
    }
  },
  {
    id: "mathbridge",
    terms: [
      ["mathbridge", 7],
      ["math bridge", 7],
      ["sympy", 6],
      ["priyansh", 7],
      ["tiwari", 7],
      ["currently working", 5],
      ["working on", 5],
      ["active sprint", 5],
      ["calculus", 5],
      ["ode", 5],
      ["2812", 5],
      ["2,812", 5]
    ],
    jumpTo: () => ({ id: "apps", label: "Open MathBridge Sandbox", appIdx: 1 }),
    render: (q) => {
      const m = PORTFOLIO_DATA.projects[1];
      const l = q.toLowerCase();
      if (l.includes("arch") || l.includes("how") || l.includes("problem") || l.includes("tradeoff") || l.includes("explain")) {
        return `<strong>${m.title} (w/ Priyansh Tiwari):</strong><br/>• <strong>Problem:</strong> ${m.problem}<br/>• <strong>Architecture:</strong> ${m.architecture}<br/>• <strong>Impact:</strong> ${m.impact}<br/>• <a href="${m.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`;
      }
      return `<strong>${m.title}</strong> is Jaivardhan's <strong>active current build</strong> alongside <strong>Priyansh Tiwari</strong> — a symbolic math solver &amp; tutor in <strong>Python + SymPy</strong> with <strong>2,812 passing automated pytest checks</strong> covering calculus, ODEs, matrices &amp; 2D/3D plots (<a href="${m.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>).`;
    }
  },
  {
    id: "jarvis",
    terms: [
      ["jarvis", 7],
      ["j.a.r.v.i.s", 7],
      ["mark vii", 6],
      ["virtual assistant", 6],
      ["assistant", 4],
      ["arc reactor", 6],
      ["telemetry", 5],
      ["3d pipeline", 5],
      ["pipeline", 4],
      ["voice", 4]
    ],
    jumpTo: () => ({ id: "apps", label: "Open J.A.R.V.I.S. HUD", appIdx: 2 }),
    render: (q) => {
      const j = PORTFOLIO_DATA.projects[2];
      const l = q.toLowerCase();
      if (l.includes("arch") || l.includes("pipeline") || l.includes("layer") || l.includes("3d") || l.includes("explain")) {
        return `<strong>${j.title} — 4-Layer Architecture:</strong> 1) Next.js + Arc Reactor HUD (Web Speech API) → 2) Server AI Proxy (/api/ai) → 3) Python 3 OS &amp; SymPy Core → 4) Live RAM, CPU &amp; Battery telemetry. You can run real-time commands right inside Sandbox #3!`;
      }
      return `<strong>${j.title}</strong> — ${j.summary} Try real-time commands inside the portfolio's Jarvis tab (<code>battery percentage</code>, <code>telemetry</code>, <code>play sunsetz</code>, <code>wiki</code>, <code>calc</code>) • <a href="${j.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>.`;
    }
  },
  {
    id: "codebit",
    terms: [
      ["codebit", 7],
      ["code bit", 7],
      ["upcoming", 5],
      ["roadmap", 5],
      ["next project", 5],
      ["building next", 5]
    ],
    jumpTo: () => ({ id: "apps", label: "See CodeBIT Roadmap" }),
    render: () => {
      const u = PORTFOLIO_DATA.upcoming;
      return `<strong>${u.title}</strong> (${u.tag}) — ${u.subtitle}. Planned stack: <strong>${u.stack.join(", ")}</strong>.`;
    }
  },
  {
    id: "projects",
    terms: [
      ["projects", 5],
      ["project", 4],
      ["built", 3],
      ["minor", 5],
      ["repositories", 5],
      ["all repos", 5],
      ["work", 3]
    ],
    jumpTo: () => ({ id: "apps", label: "Jump to 04 / Sandboxes" }),
    render: () => {
      const D = PORTFOLIO_DATA;
      return `<strong>Flagship Builds:</strong><br/>1) <strong>Gambit Engine</strong> (C++ chess engine live on GH Pages)<br/>2) <strong>MathBridge AI</strong> (currently building w/ Priyansh Tiwari — SymPy, 2,812 tests)<br/>3) <strong>J.A.R.V.I.S. Mark VII</strong> (Next.js + Python real-time HUD)<br/>4) <strong>CodeBIT</strong> (Upcoming BIT Mesra hub)<br/>Plus smaller builds at <a href="https://github.com/${D.github.username}?tab=repositories" target="_blank" rel="noopener noreferrer">all GitHub repositories ↗</a>.`;
    }
  },
  {
    id: "hackathons",
    terms: [
      ["skillsync", 12],
      ["skill sync", 12],
      ["hackathon", 8],
      ["hackathons", 8],
      ["hacakthon", 8],
      ["experience", 7],
      ["gdg", 7],
      ["sih", 8],
      ["sih26123", 8],
      ["robomess", 12],
      ["robo-mess", 12],
      ["amr", 6],
      ["cbba", 6],
      ["orca", 6],
      ["sbi", 7],
      ["ideationx", 8],
      ["jeevan360", 12],
      ["jeevan 360", 12],
      ["insurance", 6]
    ],
    jumpTo: () => ({ id: "hackathons", label: "View 05 / Hackathons" }),
    render: (q) => {
      const l = q.toLowerCase();
      const H = PORTFOLIO_DATA.hackathons;
      const isRobo = /robo|sih|amr|cbba|orca/.test(l);
      const isJeevan = /jeevan|sbi|ideation|insurance/.test(l);
      const isSkillSync = /skill\s*sync|gdg/.test(l);
      const matches = [isRobo, isJeevan, isSkillSync].filter(Boolean).length;
      const pick =
        matches === 1
          ? isRobo
            ? H.find((x) => x.id === "robomess")
            : isJeevan
              ? H.find((x) => x.id === "jeevan360")
              : H.find((x) => x.id === "skillsync")
          : null;
      if (pick) {
        return `<strong>${pick.event} — ${pick.title}</strong> (${pick.subtitle}):<br/>${pick.summary}<br/>• <strong>Highlights:</strong> ${pick.highlights.join("; ")}<br/>• <a href="${pick.liveUrl}" target="_blank" rel="noopener noreferrer">${pick.liveLabel}</a> • <a href="${pick.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`;
      }
      const list = H.map(
        (h, i) =>
          `${i + 1}) <strong>${h.title}</strong> (${h.event}) — ${h.subtitle} • <a href="${h.liveUrl}" target="_blank" rel="noopener noreferrer">${h.liveLabel}</a> (<a href="${h.repoUrl}" target="_blank" rel="noopener noreferrer">Repo ↗</a>)`
      ).join("<br/>");
      return `<strong>Hackathons &amp; Experience (05):</strong><br/>${list}`;
    }
  },
  {
    id: "leetcode",
    terms: [
      ["leetcode", 7],
      ["leet code", 7],
      ["dsa", 5],
      ["cp", 4],
      ["competitive", 4],
      ["solved", 5],
      ["streak", 5],
      ["active days", 6],
      ["easy", 4],
      ["medium", 4],
      ["hard", 4],
      ["rank", 4],
      ["topics", 4],
      ["algorithm", 3]
    ],
    jumpTo: () => ({ id: "proof", label: "View 06 / Coding Proof" }),
    render: (_q, live) => {
      const L = PORTFOLIO_DATA.leetcode;
      return `<strong>LeetCode (<a href="${L.profileUrl}" target="_blank" rel="noopener noreferrer">@${L.username} ↗</a>):</strong> <strong>${live.lcSolved} solved</strong> (${live.lcEasy} Easy / ${live.lcMed} Medium / ${live.lcHard} Hard in C++) • <strong>${live.lcStreak}-day current streak</strong> • <strong>${live.lcActiveDays} all-time active days</strong> • Global Rank <strong>#${live.lcRank.toLocaleString()}</strong>.<br/>Latest accepted: ${live.lcRecent.join(", ")}.`;
    }
  },
  {
    id: "github",
    terms: [
      ["github", 6],
      ["git hub", 6],
      ["commit", 5],
      ["commits", 5],
      ["contributions", 6],
      ["heatmap", 5],
      ["stars", 4],
      ["repos", 4],
      ["holajaivardhan", 6]
    ],
    jumpTo: () => ({ id: "proof", label: "View 06 / Coding Proof" }),
    render: (_q, live) => {
      const G = PORTFOLIO_DATA.github;
      return `<strong>GitHub (<a href="${G.profileUrl}" target="_blank" rel="noopener noreferrer">@${G.username} ↗</a>):</strong> <strong>${live.ghTotal1Y} contributions (1Y)</strong> across <strong>${live.ghActiveDays} active days</strong> (${live.ghStreak}-day current streak) • <strong>${live.repoCount} public repos</strong> &amp; <strong>${live.starsCount} ★</strong>. Recent active repos: ${live.ghTopRepos.join(", ")}.`;
    }
  },
  {
    id: "photos",
    terms: [
      ["hobbies", 8],
      ["hobby", 8],
      ["hobies", 8],
      ["interests", 7],
      ["interest", 6],
      ["passion", 6],
      ["passions", 6],
      ["for fun", 7],
      ["free time", 7],
      ["spare time", 7],
      ["weekend", 5],
      ["away from keyboard", 8],
      ["off the clock", 8],
      ["afk", 6],
      ["photo", 7],
      ["photos", 7],
      ["photography", 7],
      ["camera", 6],
      ["pictures", 6],
      ["images", 5],
      ["shoot", 5],
      ["clicked", 5],
      ["clicks", 5],
      ["moon", 5],
      ["dusk", 5],
      ["canopy", 5],
      ["twilight", 5]
    ],
    jumpTo: () => ({ id: "photos", label: "Open 08 / Photography" }),
    render: (q, live) => {
      const D = PORTFOLIO_DATA;
      const l = q.toLowerCase();
      const gambit = D.projects.find((p) => p.id === "gambit") ?? D.projects[0];
      const photoLines = D.photos.map((p) => `<strong>${p.title}</strong> (${p.exif})`).join(", ");
      const isHobbyQuery = /hob|interest|passion|for fun|free\s*time|spare|weekend|afk|off the clock/.test(l);
      if (isHobbyQuery) {
        return `<strong>Jaivardhan's Hobbies (from ${D.name}'s portfolio):</strong><br/>• <strong>Photography (08 / Away From Keyboard):</strong> ${D.photos.length} twilight &amp; nocturnal shots — ${photoLines}. More behind-the-scenes shots on <a href="${D.socials.instagram.url}" target="_blank" rel="noopener noreferrer">Instagram (${D.socials.instagram.handle}) ↗</a><br/>• <strong>Chess &amp; Strategy Games:</strong> Built <strong>${gambit.title}</strong> in C++ from scratch (<a href="${D.games.gambitLiveUrl}" target="_blank" rel="noopener noreferrer">Play Live ↗</a>) + <strong>Cyber Stone • Paper • Scissor</strong> in 09 / Game Break (<a href="${D.games.rpsRepoUrl}" target="_blank" rel="noopener noreferrer">Repo ↗</a>)<br/>• <strong>Daily Problem Solving &amp; Music:</strong> Maintaining a <strong>${live.lcStreak}-day LeetCode streak</strong> (${live.lcSolved} C++ solves) and curating late-night lo-fi tracks (<em>Sunsetz</em> in Jarvis).`;
      }
      return `<strong>08 / Away From Keyboard (${D.photos.length} shots):</strong> Jaivardhan shoots twilight &amp; low-light photography — ${photoLines}. Switch between <strong>Shutter Slices</strong> &amp; <strong>Cursor Photo Trail</strong>, or see more on <a href="${D.socials.instagram.url}" target="_blank" rel="noopener noreferrer">${D.socials.instagram.handle} ↗</a>.`;
    }
  },
  {
    id: "games",
    terms: [
      ["game", 6],
      ["games", 6],
      ["bored", 6],
      ["play", 4],
      ["stone", 5],
      ["paper", 5],
      ["scissor", 5],
      ["rps", 6],
      ["puzzle", 5]
    ],
    jumpTo: () => ({ id: "games", label: "Jump to 09 / Game Break" }),
    render: () => {
      const G = PORTFOLIO_DATA.games;
      return `Head to <strong>09 / Game Break</strong> to play <strong>Cyber Stone • Paper • Scissor</strong> (<a href="${G.rpsRepoUrl}" target="_blank" rel="noopener noreferrer">repo ↗</a>), solve the <strong>Gambit Mate-in-1 puzzle</strong>, or play full chess on <a href="${G.gambitLiveUrl}" target="_blank" rel="noopener noreferrer">GitHub Pages ↗</a>!`;
    }
  },
  {
    id: "contact",
    terms: [
      ["contact", 6],
      ["linkedin", 6],
      ["instagram", 6],
      ["insta", 6],
      ["social", 5],
      ["socials", 5],
      ["email", 6],
      ["mail", 5],
      ["reach", 5],
      ["hire", 5],
      ["intern", 4],
      ["internship", 4],
      ["internships", 4],
      ["collab", 5],
      ["connect", 5],
      ["resume", 7],
      ["cv", 7],
      ["meet", 6],
      ["meeting", 6],
      ["schedule", 5],
      ["slot", 5],
      ["calendar", 5],
      ["call", 4],
      ["book", 4]
    ],
    jumpTo: () => ({ id: "contact", label: "Resume & Connect" }),
    render: (q, live) => {
      const D = PORTFOLIO_DATA;
      const l = q.toLowerCase();
      if (l.includes("resume") || /\bcv\b/.test(l)) {
        return `<strong>Resume Snapshot (${D.name}):</strong><br/>• <strong>Education:</strong> ${D.college.degree} (${D.college.semester}) @ ${D.college.fullName} — <strong>${D.academics.cumulative} CGPA</strong><br/>• <strong>Core Stack:</strong> ${D.skills.core.join(", ")} (Learning next: ${D.skills.learningNext.join(", ")})<br/>• <strong>Proof:</strong> ${live.lcSolved} LeetCode solves (${live.lcStreak}d streak) + 3 Hackathons (SIH 2026 ROBOMESS, Jeevan360, SkillSync)<br/>Click <strong>Resume / CV ↗</strong> in the top hero or section 10 to view or save as PDF!`;
      }
      return `<strong>Let's Connect!</strong> Jaivardhan is <strong>${D.status}</strong> (SDE, Full-Stack &amp; AI Systems):<br/>• <strong>1:1 Meet &amp; Message:</strong> Use <strong>Arrange a meet</strong> or <strong>Send a message</strong> in section 10<br/>• <strong>Email:</strong> <code>${D.email}</code><br/>• <strong>LinkedIn:</strong> <a href="${D.socials.linkedin.url}" target="_blank" rel="noopener noreferrer">Jaivardhan Singh ↗</a> • <strong>Instagram:</strong> <a href="${D.socials.instagram.url}" target="_blank" rel="noopener noreferrer">${D.socials.instagram.handle} ↗</a>`;
    }
  }
];

function withinOneEdit(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a === b) return true;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (a.length > b.length) i += 1;
      else if (b.length > a.length) j += 1;
      else {
        i += 1;
        j += 1;
      }
    }
  }
  if (i < a.length || j < b.length) edits += 1;
  return edits <= 1;
}

function scoreTopic(lowerQ: string, words: string[], topic: KnowledgeTopic): number {
  let score = 0;
  for (const [term, weight] of topic.terms) {
    if (topic.id === "skills" && (term === "skill" || term === "skills") && /skill\s*sync/.test(lowerQ)) {
      continue;
    }
    if (term.length <= 3) {
      const re = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      if (re.test(lowerQ)) score += weight;
    } else if (lowerQ.includes(term)) {
      score += weight;
    } else if (!term.includes(" ") && term.length >= 5) {
      if (words.some((w) => w.length >= 5 && withinOneEdit(w, term))) {
        score += Math.max(1, weight - 1);
      }
    }
  }
  return score;
}

export function askAiTwin(query: string): TwinResponse {
  const q = query.trim();
  const l = q.toLowerCase();
  const words = l.match(/[a-z0-9+.]+/g) ?? [];
  const live = getLiveSnapshot();

  if (!q) {
    return { html: TOPICS[0].render(q, live) };
  }

  const ranked = TOPICS.map((t) => ({ topic: t, score: scoreTopic(l, words, t) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!ranked.length) {
    const D = PORTFOLIO_DATA;
    return {
      html: `I'm trained on <strong>${D.name}'s portfolio</strong> (${D.college.semester} B.Tech CSE @ <strong>${D.college.name}</strong>, ${D.academics.cumulative} CGPA, ${live.lcSolved} LeetCode solves). Try asking about his <strong>CGPA</strong>, <strong>skills</strong>, <strong>Gambit</strong>, <strong>MathBridge</strong>, <strong>J.A.R.V.I.S.</strong>, <strong>CodeBIT</strong>, <strong>LeetCode/GitHub</strong>, <strong>photos</strong>, or <strong>socials</strong>!`
    };
  }

  // If the user asked a multi-topic question (e.g. "CGPA and LeetCode streak"), combine up to 2 strong hits (excluding greeting)
  const nonGreeting = ranked.filter((r) => r.topic.id !== "greeting");
  const picks =
    nonGreeting.length >= 2 && nonGreeting[1].score >= 4 && nonGreeting[0].topic.id !== nonGreeting[1].topic.id
      ? [nonGreeting[0], nonGreeting[1]]
      : [ranked[0]];

  const html = picks.map((p) => p.topic.render(q, live)).join("<br/><br/>");
  const jumpTo = picks[0].topic.jumpTo?.(q);

  return { html, jumpTo };
}
