import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GH_BASELINE_COUNTS, LC_BASELINE_COUNTS } from "../data/heatmapBaseline";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop } from "../utils/sound";

const LC_CACHE_KEY = "jv_lc_cache_v2";
const GH_CACHE_KEY = "jv_gh_cache_v2";
const CACHE_TTL_MS = 2 * 60 * 1000;

function computeLeetCalendarStats(calObj: Record<string, number>): {
  countsObj: Record<string, number>;
  activeDays: number;
  streak: number;
} {
  const countsObj: Record<string, number> = {};
  const daySet = new Set<number>();
  for (const [ts, raw] of Object.entries(calObj)) {
    const cnt = Number(raw) || 0;
    if (cnt <= 0) continue;
    const sec = Number(ts);
    const iso = new Date(sec * 1000).toISOString().slice(0, 10);
    countsObj[iso] = (countsObj[iso] || 0) + cnt;
    daySet.add(Math.floor(sec / 86400));
  }
  const todayDay = Math.floor(Date.now() / 86400000);
  let cursor = daySet.has(todayDay) ? todayDay : daySet.has(todayDay - 1) ? todayDay - 1 : -1;
  let streak = 0;
  while (cursor >= 0 && daySet.has(cursor)) {
    streak++;
    cursor--;
  }
  return { countsObj, activeDays: daySet.size, streak };
}

function recordToMap(rec: Record<string, number>): Map<string, number> {
  return new Map(Object.entries(rec).map(([k, v]) => [k, Number(v) || 0]));
}

interface HeatmapDay {
  date: string;
  count: number;
  level: number;
}

interface LiveRepoItem {
  name: string;
  url: string;
  lang: string;
  stars: number;
}

const DAYS_5_MONTHS = 154; // 22 weeks x 7 days
const CIRC = 339.3;

function buildHeatmapDays(
  counts: Map<string, number>,
  levels?: Map<string, number>
): { cells: HeatmapDay[]; months: string[] } {
  const now = new Date();
  const todayUtcMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const cells: HeatmapDay[] = [];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthsSeen: string[] = [];

  for (let offset = DAYS_5_MONTHS - 1; offset >= 0; offset--) {
    const d = new Date(todayUtcMs - offset * 86400000);
    const iso = d.toISOString().slice(0, 10);
    const m = monthNames[d.getUTCMonth()];
    if (monthsSeen[monthsSeen.length - 1] !== m) monthsSeen.push(m);

    const count = counts.get(iso) ?? 0;
    let level = levels?.get(iso);
    if (level === undefined) {
      level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
    }
    cells.push({ date: iso, count, level });
  }
  return { cells, months: monthsSeen.slice(-5) };
}

function calcStreakFromSortedDays(days: HeatmapDay[]): number {
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      streak++;
    } else if (i < days.length - 1) {
      break;
    }
  }
  return streak;
}

const DEFAULT_REPOS: LiveRepoItem[] = [
  { name: "HolaJaivardhan", url: "https://github.com/jaivardhansingh0502/HolaJaivardhan", lang: "TypeScript", stars: 0 },
  { name: "MathBridge", url: "https://github.com/jaivardhansingh0502/MathBridge", lang: "Python", stars: 0 },
  { name: "gambit-engine", url: "https://github.com/jaivardhansingh0502/gambit-engine", lang: "C++", stars: 0 }
];

export function CodingProof() {
  const { github } = PORTFOLIO_DATA;

  // Real-time GitHub state
  const [ghHoverInfo, setGhHoverInfo] = useState("Hover any square to inspect daily commits");
  const [ghWaveIdx, setGhWaveIdx] = useState(-1);
  const [ghTotal1Y, setGhTotal1Y] = useState(github.commits2026);
  const [ghStreak, setGhStreak] = useState(github.streakDays);
  const [ghActiveDays, setGhActiveDays] = useState(github.activeDaysYear);
  const [repoCount, setRepoCount] = useState(github.mergedPRs);
  const [starsCount, setStarsCount] = useState(Number(github.stars) || 6);
  const [ghRepos, setGhRepos] = useState<LiveRepoItem[]>(DEFAULT_REPOS);
  const [ghCountMap, setGhCountMap] = useState<Map<string, number>>(() => recordToMap(GH_BASELINE_COUNTS));
  const [ghLevelMap, setGhLevelMap] = useState<Map<string, number>>(() => new Map());
  const [ghSyncStatus, setGhSyncStatus] = useState<"baseline" | "syncing" | "live">("baseline");

  // Real-time LeetCode state (seeded with verified baseline + localStorage cache)
  const [leetcode, setLeetcode] = useState(PORTFOLIO_DATA.leetcode);
  const [lcSyncStatus, setLcSyncStatus] = useState<"baseline" | "syncing" | "live">("baseline");
  const [lcHoverInfo, setLcHoverInfo] = useState("Hover any square to inspect daily submissions");
  const [lcCountMap, setLcCountMap] = useState<Map<string, number>>(() => recordToMap(LC_BASELINE_COUNTS));
  const [leetFocus, setLeetFocus] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [ringVisible, setRingVisible] = useState(false);
  const lcCardRef = useRef<HTMLElement | null>(null);

  const ghHeatmap = useMemo(() => buildHeatmapDays(ghCountMap, ghLevelMap), [ghCountMap, ghLevelMap]);
  const lcHeatmap = useMemo(() => buildHeatmapDays(lcCountMap), [lcCountMap]);

  const syncGitHub = useCallback(async (force = false) => {
    const u = PORTFOLIO_DATA.github.username;
    if (!u) return;
    if (force) playPop(680);

    // Load cached live snapshot first if recent and not a forced refresh
    if (!force) {
      try {
        const raw = localStorage.getItem(GH_CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as {
            ts: number;
            total1Y?: number;
            activeDays?: number;
            streak?: number;
            repoCount?: number;
            starsCount?: number;
            repos?: LiveRepoItem[];
            counts?: Record<string, number>;
            levels?: Record<string, number>;
          };
          if (cached.ts && Date.now() - cached.ts < 3 * 60 * 1000 && cached.counts) {
            if (typeof cached.total1Y === "number") setGhTotal1Y(cached.total1Y);
            if (typeof cached.activeDays === "number") setGhActiveDays(cached.activeDays);
            if (typeof cached.streak === "number") setGhStreak(cached.streak);
            if (typeof cached.repoCount === "number") setRepoCount(cached.repoCount);
            if (typeof cached.starsCount === "number") setStarsCount(cached.starsCount);
            if (Array.isArray(cached.repos)) setGhRepos(cached.repos);
            setGhCountMap(recordToMap(cached.counts));
            if (cached.levels) setGhLevelMap(recordToMap(cached.levels));
            setGhSyncStatus("live");
            return;
          }
        }
      } catch {
        // ignore storage errors
      }
    }

    setGhSyncStatus("syncing");
    try {
      const bust = Date.now();
      const [userRes, reposRes, contribRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${u}`, {
          cache: force ? "no-store" : "default",
          signal: AbortSignal.timeout(9000)
        }).then((r) => (r.ok ? r.json() : null)),
        fetch(`https://api.github.com/users/${u}/repos?sort=updated&per_page=12`, {
          cache: force ? "no-store" : "default",
          signal: AbortSignal.timeout(9000)
        }).then((r) => (r.ok ? r.json() : null)),
        fetch(`https://github-contributions-api.jogruber.de/v4/${u}?y=last&_=${bust}`, {
          cache: "no-store",
          signal: AbortSignal.timeout(9000)
        }).then((r) => (r.ok ? r.json() : null))
      ]);

      const user = userRes.status === "fulfilled" ? userRes.value : null;
      const repos = reposRes.status === "fulfilled" ? reposRes.value : null;
      const contrib = contribRes.status === "fulfilled" ? contribRes.value : null;

      let updated = false;
      let nextRepoCount = PORTFOLIO_DATA.github.mergedPRs;
      let nextStars = Number(PORTFOLIO_DATA.github.stars) || 6;
      let nextRepos = DEFAULT_REPOS;
      let nextTotal1Y = PORTFOLIO_DATA.github.commits2026;
      let nextActive = PORTFOLIO_DATA.github.activeDaysYear;
      let nextStreak = PORTFOLIO_DATA.github.streakDays;
      const nextCountsObj: Record<string, number> = { ...GH_BASELINE_COUNTS };
      const nextLevelsObj: Record<string, number> = {};

      if (user && typeof user.public_repos === "number") {
        nextRepoCount = user.public_repos;
        setRepoCount(nextRepoCount);
        updated = true;
      }
      if (Array.isArray(repos) && repos.length) {
        nextStars = repos.reduce((s: number, r: { stargazers_count?: number }) => s + (r.stargazers_count || 0), 0);
        nextRepos = repos.slice(0, 3).map((r: { name: string; html_url: string; language?: string; stargazers_count?: number }) => ({
          name: r.name,
          url: r.html_url,
          lang: r.language || "Code",
          stars: r.stargazers_count || 0
        }));
        setStarsCount(nextStars);
        setGhRepos(nextRepos);
        updated = true;
      }
      if (contrib && Array.isArray(contrib.contributions)) {
        const list = contrib.contributions as HeatmapDay[];
        const cMap = new Map<string, number>();
        const lMap = new Map<string, number>();
        let active = 0;
        for (const item of list) {
          cMap.set(item.date, item.count || 0);
          lMap.set(item.date, item.level || 0);
          nextCountsObj[item.date] = item.count || 0;
          nextLevelsObj[item.date] = item.level || 0;
          if ((item.count || 0) > 0) active++;
        }
        nextActive = active;
        nextStreak = calcStreakFromSortedDays(list);
        setGhCountMap(cMap);
        setGhLevelMap(lMap);
        setGhActiveDays(nextActive);
        setGhStreak(nextStreak);
        if (typeof contrib.total?.lastYear === "number") {
          nextTotal1Y = contrib.total.lastYear;
          setGhTotal1Y(nextTotal1Y);
        }
        updated = true;
      }
      if (updated) {
        try {
          localStorage.setItem(
            GH_CACHE_KEY,
            JSON.stringify({
              ts: Date.now(),
              total1Y: nextTotal1Y,
              activeDays: nextActive,
              streak: nextStreak,
              repoCount: nextRepoCount,
              starsCount: nextStars,
              repos: nextRepos,
              counts: nextCountsObj,
              levels: nextLevelsObj
            })
          );
        } catch {
          // ignore storage quota errors
        }
      }
      setGhSyncStatus(updated ? "live" : "baseline");
    } catch {
      setGhSyncStatus("baseline");
    }
  }, []);

  const syncLeetCode = useCallback(async (force = false) => {
    const u = PORTFOLIO_DATA.leetcode.username;
    if (!u) return;
    if (force) playPop(680);

    // Use fresh localStorage cache on normal page loads to prevent Render 429 rate-limits
    if (!force) {
      try {
        const raw = localStorage.getItem(LC_CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as {
            ts: number;
            leetcode?: typeof PORTFOLIO_DATA.leetcode;
            counts?: Record<string, number>;
          };
          if (cached.ts && Date.now() - cached.ts < CACHE_TTL_MS && cached.leetcode && cached.counts) {
            setLeetcode(cached.leetcode);
            setLcCountMap(recordToMap(cached.counts));
            setLcSyncStatus("live");
            return;
          }
        }
      } catch {
        // ignore cache errors
      }
    }

    setLcSyncStatus("syncing");
    try {
      const bust = Date.now();
      // 1) Primary fast single-request CORS API (Faisal LeetCode API)
      const faisal = await fetch(
        `https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(u)}?_=${bust}`,
        { cache: "no-store", signal: AbortSignal.timeout(8000) }
      )
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);

      if (faisal && typeof faisal.totalSolved === "number") {
        const rawCal =
          faisal.submissionCalendar && typeof faisal.submissionCalendar === "object"
            ? (faisal.submissionCalendar as Record<string, number>)
            : null;
        const calStats = rawCal ? computeLeetCalendarStats(rawCal) : null;
        const nextCountsObj = calStats && Object.keys(calStats.countsObj).length ? calStats.countsObj : { ...LC_BASELINE_COUNTS };
        setLcCountMap(recordToMap(nextCountsObj));

        const seenSlugs = new Set<string>();
        const acList = Array.isArray(faisal.recentSubmissions)
          ? faisal.recentSubmissions
              .filter((s: { statusDisplay?: string; titleSlug?: string }) => {
                if (s.statusDisplay !== "Accepted" || !s.titleSlug || seenSlugs.has(s.titleSlug)) return false;
                seenSlugs.add(s.titleSlug);
                return true;
              })
              .slice(0, 3)
              .map((item: { title: string; titleSlug: string; lang?: string }) => ({
                title: item.title,
                slug: item.titleSlug,
                diff: "Medium" as const,
                runtime: `AC • ${(item.lang || "cpp").toUpperCase()}`
              }))
          : [];

        setLeetcode((prev) => {
          const next = {
            ...prev,
            solvedTotal: faisal.totalSolved,
            ranking: typeof faisal.ranking === "number" ? faisal.ranking : prev.ranking,
            easy: { ...prev.easy, solved: typeof faisal.easySolved === "number" ? faisal.easySolved : prev.easy.solved },
            medium: { ...prev.medium, solved: typeof faisal.mediumSolved === "number" ? faisal.mediumSolved : prev.medium.solved },
            hard: { ...prev.hard, solved: typeof faisal.hardSolved === "number" ? faisal.hardSolved : prev.hard.solved },
            currentStreak: calStats && calStats.streak > 0 ? calStats.streak : prev.currentStreak,
            totalActiveDays: calStats && calStats.activeDays > 0 ? calStats.activeDays : prev.totalActiveDays,
            recent: acList.length ? acList : prev.recent
          };
          try {
            localStorage.setItem(LC_CACHE_KEY, JSON.stringify({ ts: Date.now(), leetcode: next, counts: nextCountsObj }));
          } catch {
            // ignore storage errors
          }
          return next;
        });
        setLcSyncStatus("live");
        return;
      }

      // 2) Fallback: Alfa LeetCode API
      const base = `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(u)}`;
      const [profRes, calRes, subRes] = await Promise.allSettled([
        fetch(`${base}/profile`, { cache: "no-store", signal: AbortSignal.timeout(8000) }).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/calendar`, { cache: "no-store", signal: AbortSignal.timeout(8000) }).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/acSubmission?limit=3`, { cache: "no-store", signal: AbortSignal.timeout(8000) }).then((r) => (r.ok ? r.json() : null))
      ]);
      const prof = profRes.status === "fulfilled" ? profRes.value : null;
      const cal = calRes.status === "fulfilled" ? calRes.value : null;
      const sub = subRes.status === "fulfilled" ? subRes.value : null;

      let nextCountsObj: Record<string, number> = { ...LC_BASELINE_COUNTS };
      if (cal && typeof cal.submissionCalendar === "string") {
        try {
          const parsed = JSON.parse(cal.submissionCalendar) as Record<string, number>;
          const calStats = computeLeetCalendarStats(parsed);
          nextCountsObj = calStats.countsObj;
          setLcCountMap(recordToMap(nextCountsObj));
        } catch {
          // ignore malformed calendar JSON
        }
      }

      if (prof || cal || (sub && Array.isArray(sub.submission))) {
        setLeetcode((prev) => {
          const next = {
            ...prev,
            solvedTotal: typeof prof?.totalSolved === "number" ? prof.totalSolved : prev.solvedTotal,
            ranking: typeof prof?.ranking === "number" ? prof.ranking : prev.ranking,
            easy: { ...prev.easy, solved: typeof prof?.easySolved === "number" ? prof.easySolved : prev.easy.solved },
            medium: { ...prev.medium, solved: typeof prof?.mediumSolved === "number" ? prof.mediumSolved : prev.medium.solved },
            hard: { ...prev.hard, solved: typeof prof?.hardSolved === "number" ? prof.hardSolved : prev.hard.solved },
            currentStreak: typeof cal?.streak === "number" ? cal.streak : prev.currentStreak,
            totalActiveDays: typeof cal?.totalActiveDays === "number" ? cal.totalActiveDays : prev.totalActiveDays,
            recent:
              Array.isArray(sub?.submission) && sub.submission.length
                ? sub.submission.slice(0, 3).map((item: { title: string; titleSlug: string; lang?: string }) => ({
                    title: item.title,
                    slug: item.titleSlug,
                    diff: "Medium" as const,
                    runtime: `AC • ${(item.lang || "cpp").toUpperCase()}`
                  }))
                : prev.recent
          };
          try {
            localStorage.setItem(LC_CACHE_KEY, JSON.stringify({ ts: Date.now(), leetcode: next, counts: nextCountsObj }));
          } catch {
            // ignore storage quota errors
          }
          return next;
        });
        setLcSyncStatus("live");
      } else {
        setLcSyncStatus("baseline");
      }
    } catch {
      setLcSyncStatus("baseline");
    }
  }, []);

  useEffect(() => {
    syncGitHub(false);
    syncLeetCode(false);
  }, [syncGitHub, syncLeetCode]);

  useEffect(() => {
    const el = lcCardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          setRingVisible(true);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const replayStreakWave = () => {
    playPop(720);
    ghHeatmap.cells.forEach((_, idx) => {
      setTimeout(() => setGhWaveIdx(idx), idx * 5);
    });
    setTimeout(() => setGhWaveIdx(-1), ghHeatmap.cells.length * 5 + 200);
  };

  const total = leetcode.solvedTotal;
  const eLen = ringVisible ? (leetcode.easy.solved / total) * CIRC : 0;
  const mLen = ringVisible ? (leetcode.medium.solved / total) * CIRC : 0;
  const hLen = ringVisible ? (leetcode.hard.solved / total) * CIRC : 0;

  const topicInfo = leetFocus === "all" ? leetcode.topPercent : `Topics: ${leetcode[leetFocus].topics}`;
  const centerVal = leetFocus === "all" ? leetcode.solvedTotal : leetcode[leetFocus].solved;
  const centerSub = leetFocus === "all" ? "Solved" : leetFocus.toUpperCase();

  return (
    <section className="section" id="proof">
      <div className="sec-tag">06 / Real-Time Coding Proof</div>
      <h2 className="sec-title">
        Live GitHub &amp; LeetCode <span className="serif">heatmaps.</span>
      </h2>
      <p className="sec-desc">
        Synced automatically in real time across the last 5 months—hover any square on GitHub or LeetCode to inspect daily
        activity.
      </p>

      <div className="proof-grid">
        {/* GITHUB LIVE CARD */}
        <article className="pop-surface proof-card pop-in tilt-3d" id="ghCard">
          <span className="pop-float-tag" style={{ background: "var(--mint)" }}>
            🔥 <span id="ghStreakBadge">{ghStreak}-Day Streak</span>
          </span>
          <div className="gh-head">
            <div>
              <h3 style={{ fontSize: 21, marginBottom: 2 }}>
                GitHub (
                <a
                  href={github.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--indigo)", textDecoration: "none" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  @{github.username} ↗
                </a>
                )
              </h3>
              <span style={{ fontSize: 12.5, color: "var(--muted)" }} id="ghHoverInfo">
                {ghHoverInfo}
              </span>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button
                type="button"
                id="ghSyncBtn"
                className={`pb-btn ${ghSyncStatus === "live" ? "mint" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  syncGitHub(true);
                }}
              >
                {ghSyncStatus === "live" ? "● Live Synced" : ghSyncStatus === "syncing" ? "↻ Syncing..." : "↻ Live Sync"}
              </button>
              <button
                type="button"
                className="pb-btn active"
                onClick={(e) => {
                  e.stopPropagation();
                  replayStreakWave();
                }}
              >
                ⚡ Wave
              </button>
            </div>
          </div>

          <div className="hm-wrap">
            <div className="hm-head-row">
              <span>Last 5 Months Activity</span>
              <div className="hm-months">
                {ghHeatmap.months.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
            <div className="gh-grid" id="ghGrid">
              {ghHeatmap.cells.map((c, idx) => {
                const isWave = ghWaveIdx >= 0 && Math.abs(idx - ghWaveIdx) <= 4;
                const lvlCls = c.level > 0 ? `l${Math.min(4, c.level)}` : "";
                return (
                  <div
                    key={c.date}
                    className={`gh-cell ${lvlCls} ${isWave ? "wave-pop" : ""}`}
                    title={`${c.count} contributions on ${c.date}`}
                    onMouseEnter={() =>
                      setGhHoverInfo(`${c.count} ${c.count === 1 ? "contribution" : "contributions"} • ${c.date}`)
                    }
                  />
                );
              })}
            </div>
          </div>

          <div className="lc-recent" id="ghRecentRepos">
            {ghRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lc-row"
                style={{ textDecoration: "none", color: "inherit" }}
                onClick={(e) => e.stopPropagation()}
              >
                <span>
                  <strong>{repo.name}</strong>
                </span>
                <span style={{ color: "var(--indigo)", fontWeight: 700 }}>
                  {repo.lang} • {repo.stars} ★ ↗
                </span>
              </a>
            ))}
          </div>

          <div className="gh-stats-row">
            <div className="gh-stat-box">
              <strong id="ghCommitsVal">{ghTotal1Y.toLocaleString()}</strong>
              <span>Contributions (1Y)</span>
            </div>
            <div className="gh-stat-box">
              <strong id="ghActiveVal">{ghActiveDays} Days</strong>
              <span>Active Days (1Y)</span>
            </div>
            <div className="gh-stat-box">
              <strong id="ghPrsVal">
                {repoCount} / {starsCount} ★
              </strong>
              <span id="ghPrsLabel">Repos • Stars</span>
            </div>
          </div>
        </article>

        {/* LEETCODE LIVE CARD */}
        <article className="pop-surface proof-card pop-in tilt-3d" style={{ transitionDelay: "120ms" }} id="lcCard" ref={lcCardRef}>
          <span className="pop-float-tag" style={{ background: "var(--amber)", color: "var(--ink)" }}>
            🔥 <span id="lcBadgeText">{leetcode.currentStreak}-Day Streak</span>
          </span>
          <div className="lc-head">
            <div>
              <h3 style={{ fontSize: 21, marginBottom: 2 }}>
                LeetCode (
                <a
                  href={leetcode.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--indigo)", textDecoration: "none" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  @{leetcode.username} ↗
                </a>
                )
              </h3>
              <span style={{ fontSize: 12.5, color: "var(--muted)" }} id="lcTopicInfo">
                {topicInfo}
              </span>
            </div>
            <button
              type="button"
              id="lcSyncBtn"
              className={`pb-btn ${lcSyncStatus === "live" ? "mint" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                syncLeetCode(true);
              }}
            >
              {lcSyncStatus === "live" ? "● Live Synced" : lcSyncStatus === "syncing" ? "↻ Syncing..." : "↻ Live Sync"}
            </button>
          </div>

          <div className="lc-body">
            <div className="lc-ring-wrap">
              <svg className="lc-ring-svg" viewBox="0 0 140 140">
                <circle className="lc-ring-bg" cx="70" cy="70" r="54" />
                <circle
                  className="lc-ring-seg"
                  id="lcSegEasy"
                  cx="70"
                  cy="70"
                  r="54"
                  stroke="#10b981"
                  strokeDasharray={`${Math.max(0, eLen - 6)} ${CIRC}`}
                  strokeDashoffset="0"
                  style={{ opacity: leetFocus === "all" || leetFocus === "easy" ? 1 : 0.22 }}
                />
                <circle
                  className="lc-ring-seg"
                  id="lcSegMed"
                  cx="70"
                  cy="70"
                  r="54"
                  stroke="#f59e0b"
                  strokeDasharray={`${Math.max(0, mLen - 6)} ${CIRC}`}
                  strokeDashoffset={-eLen}
                  style={{ opacity: leetFocus === "all" || leetFocus === "medium" ? 1 : 0.22 }}
                />
                <circle
                  className="lc-ring-seg"
                  id="lcSegHard"
                  cx="70"
                  cy="70"
                  r="54"
                  stroke="#f43f5e"
                  strokeDasharray={`${Math.max(0, hLen - 6)} ${CIRC}`}
                  strokeDashoffset={-(eLen + mLen)}
                  style={{ opacity: leetFocus === "all" || leetFocus === "hard" ? 1 : 0.22 }}
                />
              </svg>
              <div className="lc-center">
                <strong id="lcCenterVal">{centerVal}</strong>
                <span id="lcCenterSub">{centerSub}</span>
              </div>
            </div>

            <div>
              <div className="lc-pills" id="lcPills">
                {(
                  [
                    ["all", `All (${leetcode.solvedTotal})`],
                    ["easy", `Easy ${leetcode.easy.solved}`],
                    ["medium", `Med ${leetcode.medium.solved}`],
                    ["hard", `Hard ${leetcode.hard.solved}`]
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`pb-btn ${leetFocus === key ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      playPop(600);
                      setLeetFocus(key);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="lc-recent" id="lcRecent">
                {leetcode.recent.map((r) => (
                  <a
                    key={r.title}
                    href={`https://leetcode.com/problems/${r.slug}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lc-row"
                    style={{ textDecoration: "none", color: "inherit" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>
                      <strong>{r.title}</strong>
                    </span>
                    <span
                      style={{
                        color: r.runtime.startsWith("AC")
                          ? "var(--mint)"
                          : r.diff === "Hard"
                            ? "var(--coral)"
                            : "var(--amber)",
                        fontWeight: 700
                      }}
                    >
                      {r.runtime} ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="hm-wrap">
            <div className="hm-head-row">
              <span id="lcHoverInfo">{lcHoverInfo}</span>
              <div className="hm-months">
                {lcHeatmap.months.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
            <div className="gh-grid" id="lcGrid">
              {lcHeatmap.cells.map((c) => {
                const lvlCls = c.level > 0 ? `lc-l${Math.min(4, c.level)}` : "";
                return (
                  <div
                    key={c.date}
                    className={`gh-cell ${lvlCls}`}
                    title={`${c.count} submissions on ${c.date}`}
                    onMouseEnter={() =>
                      setLcHoverInfo(`${c.count} ${c.count === 1 ? "submission" : "submissions"} • ${c.date}`)
                    }
                  />
                );
              })}
            </div>
          </div>

          <div className="gh-stats-row">
            <div className="gh-stat-box">
              <strong id="lcStreakVal">🔥 {leetcode.currentStreak} Days</strong>
              <span>Current Streak</span>
            </div>
            <div className="gh-stat-box">
              <strong id="lcActiveDaysVal">{leetcode.totalActiveDays} Days</strong>
              <span>All-Time Active Days</span>
            </div>
            <div className="gh-stat-box">
              <strong id="lcRankVal">#{leetcode.ranking.toLocaleString()}</strong>
              <span>Global Rank</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
