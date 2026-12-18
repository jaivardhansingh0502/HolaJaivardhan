import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop } from "../utils/sound";

const GH_LEVELS = ["", "l1", "l2", "l3", "l4"] as const;
const GH_PROJECTS = ["Gambit Engine", "MathBridge AI", "J.A.R.V.I.S.", "CodeBIT"];
const CIRC = 339.3;

export function CodingProof() {
  const { github } = PORTFOLIO_DATA;
  const [leetcode, setLeetcode] = useState(PORTFOLIO_DATA.leetcode);
  const [lcSyncStatus, setLcSyncStatus] = useState<"baseline" | "syncing" | "live">("baseline");
  const [hoverInfo, setHoverInfo] = useState("Hover any square to inspect commits");
  const [waveTick, setWaveTick] = useState<number>(-1);
  const [repoCount, setRepoCount] = useState<number>(github.mergedPRs);
  const [repoLabel, setRepoLabel] = useState("Public Repos");
  const [starsText, setStarsText] = useState(`${github.stars} ★`);

  const [leetFocus, setLeetFocus] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [ringVisible, setRingVisible] = useState(false);
  const lcCardRef = useRef<HTMLElement | null>(null);

  const syncLeetCode = useCallback(async (withPop = false) => {
    const u = PORTFOLIO_DATA.leetcode.username;
    if (!u) return;
    if (withPop) playPop(680);
    setLcSyncStatus("syncing");
    try {
      const base = `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(u)}`;
      const [profRes, calRes, subRes] = await Promise.allSettled([
        fetch(`${base}/profile`, { signal: AbortSignal.timeout(9000) }).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/calendar`, { signal: AbortSignal.timeout(9000) }).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/acSubmission?limit=3`, { signal: AbortSignal.timeout(9000) }).then((r) => (r.ok ? r.json() : null))
      ]);
      const prof = profRes.status === "fulfilled" ? profRes.value : null;
      const cal = calRes.status === "fulfilled" ? calRes.value : null;
      const sub = subRes.status === "fulfilled" ? subRes.value : null;

      if (prof || cal || (sub && Array.isArray(sub.submission))) {
        setLeetcode((prev) => ({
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
        }));
        setLcSyncStatus("live");
      } else {
        setLcSyncStatus("baseline");
      }
    } catch {
      setLcSyncStatus("baseline");
    }
  }, []);

  useEffect(() => {
    syncLeetCode(false);
  }, [syncLeetCode]);

  const cells = useMemo(() => {
    return Array.from({ length: 112 }, (_, i) => {
      const lvl = (i * 5 + (i % 7)) % 5;
      const commits = lvl === 0 ? 0 : lvl * 3 + (i % 4);
      return {
        idx: i,
        cls: GH_LEVELS[lvl],
        commits,
        project: GH_PROJECTS[i % GH_PROJECTS.length],
        day: 112 - i
      };
    });
  }, []);

  useEffect(() => {
    if (!github.username) return;
    Promise.all([
      fetch(`https://api.github.com/users/${github.username}`).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/users/${github.username}/repos?sort=updated&per_page=12`).then((r) =>
        r.ok ? r.json() : null
      )
    ])
      .then(([user, repos]) => {
        if (user && typeof user.public_repos === "number") {
          setRepoCount(user.public_repos);
          setRepoLabel("Public Repos (Live)");
        }
        if (Array.isArray(repos) && repos.length) {
          const totalStars = repos.reduce((sum: number, r: { stargazers_count?: number }) => sum + (r.stargazers_count || 0), 0);
          setStarsText(`${totalStars} ★`);
        }
      })
      .catch(() => {});
  }, [github.username]);

  useEffect(() => {
    const el = lcCardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          setRingVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const replayStreakWave = () => {
    playPop(720);
    cells.forEach((_, idx) => {
      setTimeout(() => setWaveTick(idx), idx * 7);
    });
    setTimeout(() => setWaveTick(-1), cells.length * 7 + 220);
  };

  const total = leetcode.solvedTotal;
  const eLen = ringVisible ? (leetcode.easy.solved / total) * CIRC : 0;
  const mLen = ringVisible ? (leetcode.medium.solved / total) * CIRC : 0;
  const hLen = ringVisible ? (leetcode.hard.solved / total) * CIRC : 0;

  const topicInfo =
    leetFocus === "all"
      ? leetcode.topPercent
      : `Topics: ${leetcode[leetFocus].topics}`;
  const centerVal = leetFocus === "all" ? leetcode.solvedTotal : leetcode[leetFocus].solved;
  const centerSub = leetFocus === "all" ? "Solved" : leetFocus.toUpperCase();

  return (
    <section className="section" id="proof">
      <div className="sec-tag">05 / Coding Proof</div>
      <h2 className="sec-title">
        LeetCode &amp; <span className="serif">daily</span> commits.
      </h2>
      <p className="sec-desc">
        Live GitHub metrics for @jaivardhansingh0502—hover any commit square, replay the streak wave, or inspect
        problem-solving stats.
      </p>

      <div className="proof-grid">
        <article className="pop-surface proof-card pop-in tilt-3d" id="ghCard">
          <span className="pop-float-tag" style={{ background: "var(--mint)" }}>
            🔥 <span id="ghStreakBadge">{github.streakDays}-Day Streak</span>
          </span>
          <div className="gh-head">
            <div>
              <h3 style={{ fontSize: 21, marginBottom: 2 }}>GitHub Activity (@{github.username})</h3>
              <span style={{ fontSize: 12.5, color: "var(--muted)" }} id="ghHoverInfo">
                {hoverInfo}
              </span>
            </div>
            <button
              type="button"
              className="pb-btn active"
              onClick={(e) => {
                e.stopPropagation();
                replayStreakWave();
              }}
            >
              ⚡ Replay Wave
            </button>
          </div>

          <div className="gh-grid" id="ghGrid">
            {cells.map((c) => {
              const isWave = waveTick >= 0 && Math.abs(c.idx - waveTick) <= 3;
              return (
                <div
                  key={c.idx}
                  className={`gh-cell ${c.cls} ${isWave ? "wave-pop" : ""}`}
                  onMouseEnter={() => setHoverInfo(`${c.commits} commits • ${c.project} (Day -${c.day})`)}
                />
              );
            })}
          </div>

          <div className="gh-stats-row">
            <div className="gh-stat-box">
              <strong id="ghCommitsVal">{github.commits2026.toLocaleString()}</strong>
              <span>Commits (2026)</span>
            </div>
            <div className="gh-stat-box">
              <strong id="ghPrsVal">{repoCount}</strong>
              <span id="ghPrsLabel">{repoLabel}</span>
            </div>
            <div className="gh-stat-box">
              <strong id="ghStarsVal">{starsText}</strong>
              <span>GitHub Stars</span>
            </div>
          </div>
        </article>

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
