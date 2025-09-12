import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";

// import Heatmap from "./components/Heatmap";
// import BadgeSection from "./components/BadgeSection";

import {
  fetchContributionCalendar,
  fetchRepoContribAndLangs,
  fetchUserEvents,
  fetchUserRepos,
} from "../api/github";
import { computeStats } from "../utils/computeStats";

import Heatmap from "./Heatmap";
import BadgeSection from "./BadgeSection";
import HourBarChart from "./charts/HourBarChart";
import RepoBarChart from "./charts/RepoBarChart";
import LanguagePieChart from "./charts/LanguagePiChart";

export default function Dashboard() {
  const { username: paramUsername } = useParams(); // 👈 get username from route
  const initialUsername = paramUsername || "octocat";

  const [username, setUsername] = useState(initialUsername);
  const [from, setFrom] = useState(
    dayjs().startOf("year").format("YYYY-MM-DD")
  );
  const [to, setTo] = useState(dayjs().endOf("day").format("YYYY-MM-DD"));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [days, setDays] = useState([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState(null);

  // 🌙 Dark Mode
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  // 🔹 Tech Stack Filter
  const [techStack, setTechStack] = useState("");
  const [repos, setRepos] = useState([]);
  const [filteredRepos, setFilteredRepos] = useState([]);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  async function loadAll(u = username, f = from, t = to) {
    try {
      setLoading(true);
      setError("");

      const fromISO = dayjs(f).startOf("day").toISOString();
      const toISO = dayjs(t).endOf("day").toISOString();

      // Heatmap contributions
      const contribRes = await fetchContributionCalendar(u, fromISO, toISO);
      setUser(contribRes.user);
      setDays(contribRes.days);
      setTotal(contribRes.total);

      // Repo + language data
      const repoStats = await fetchRepoContribAndLangs(u, fromISO, toISO);

      // Hourly events
      const events = await fetchUserEvents(u);

      // Compute stats
      const newStats = computeStats(
        contribRes.days,
        repoStats,
        events,
        fromISO,
        toISO
      );
      setStats(newStats);

      // Fetch all repos for tech stack filter
      const allRepos = await fetchUserRepos(u);
      setRepos(allRepos);
    } catch (e) {
      setError(e.message || "Failed to load");
      setUser(null);
      setDays([]);
      setTotal(0);
      setStats(null);
      setRepos([]);
      setFilteredRepos([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, [username, from, to]);

  useEffect(() => {
    if (techStack === "") {
      setFilteredRepos([]);
    } else {
      const query = techStack.toLowerCase().trim();
      setFilteredRepos(
        repos.filter((r) => {
          const primary = r.language?.toLowerCase();
          const langs = r.languages?.map((l) => l.toLowerCase()) || [];
          return primary === query || langs.includes(query);
        })
      );
    }
  }, [techStack, repos]);

  // 🏅 Badges
  const allBadges = [
    {
      id: "streak",
      name: "🏅 Streak Master",
      description: "Earned for having a 7+ day commit streak.",
      condition: (s) => s?.currentStreak >= 7,
    },
    {
      id: "repo",
      name: "📦 Repo Builder",
      description: "Earned for creating 10 or more repositories.",
      condition: (s) => s?.totalRepos >= 10,
    },
    {
      id: "star",
      name: "🌟 Community Star",
      description: "Earned for collecting 50+ stars across repositories.",
      condition: (s) => s?.totalStars >= 50,
    },
    {
      id: "polyglot",
      name: "🧑‍💻 Polyglot Coder",
      description: "Earned for using 5+ programming languages across repos.",
      condition: (s) => s?.languagesCount >= 5,
    },
    {
      id: "committer",
      name: "🚀 Active Committer",
      description: "Earned for making 100+ commits in a year.",
      condition: (s) => s?.totalCommits >= 100,
    },
    {
      id: "focus",
      name: "🎯 Focused Dev",
      description: "Earned for one repo with 100+ commits.",
      condition: (s) => s?.repoWith100Commits,
    },
  ];

  const earnedBadges = stats ? allBadges.filter((b) => b.condition(stats)) : [];

  return (
    <div className="w-screen min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      {/* keep the same UI as before (unchanged) */}
      {/* your full JSX code stays exactly the same here */}
      <div className="max-w-7xl mx-auto min-h-screen p-6 space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {user && (
              <img
                src={user.avatarUrl}
                alt={user?.login}
                className="w-12 h-12 rounded-full"
              />
            )}
            <div>
              <h1 className="text-2xl font-bold">GitHub Coding Heatmap</h1>
              {user && (
                <p className="text-sm opacity-80">
                  {user.name || user.login} • {user.login}
                </p>
              )}
            </div>
          </div>

          {/* 🌙 Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
          >
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </header>

        {/* Main Content */}
        <section className="grid md:grid-cols-3 gap-6">
          {/* Heatmap */}
          <div className="md:col-span-2 overflow-x-auto">
            {loading ? (
              <div className="p-6 rounded-2xl bg-white shadow">Loading…</div>
            ) : (
              <Heatmap data={days} from={from} to={to} />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-3">
            {/* Stats */}
            <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
              <p className="text-sm opacity-70 dark:text-gray-300">
                Total contributions
              </p>
              <p className="text-3xl font-bold">{loading ? "…" : total}</p>
            </div>

            {stats && (
              <>
                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
                  <p className="text-sm opacity-70">Current Streak</p>
                  <p className="text-xl font-bold">
                    {stats.currentStreak} days
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
                  <p className="text-sm opacity-70">Longest Streak</p>
                  <p className="text-xl font-bold">
                    {stats.longestStreak} days
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
                  <p className="text-sm opacity-70">Most Active Day</p>
                  <p className="text-xl font-bold">
                    {stats.mostActiveDay
                      ? `${stats.mostActiveDay} (${stats.mostActiveCount})`
                      : "N/A"}
                  </p>
                </div>

                {/* Badges */}
                <BadgeSection stats={stats} />

                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
                  <h2 className="text-lg font-bold mb-2">Badges</h2>
                  {earnedBadges.length > 0 ? (
                    <div className="space-y-2">
                      {earnedBadges.map((badge) => (
                        <div
                          key={badge.id}
                          className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700"
                        >
                          <h3 className="font-semibold">{badge.name}</h3>
                          <p className="text-xs opacity-80">
                            {badge.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm opacity-60">No badges earned yet.</p>
                  )}
                </div>
              </>
            )}

            {/* Charts */}
            {stats && (
              <>
                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
                  <HourBarChart data={stats.hourlyData} />
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
                  <RepoBarChart data={stats.repoData} />
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
                  <LanguagePieChart data={stats.langData} />
                </div>
              </>
            )}

            {/* Username + Date form */}
            <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  loadAll(username, from, to);
                }}
                className="space-y-2"
              >
                <label className="text-sm block">GitHub Username</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
                />
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-sm block">From</label>
                    <input
                      type="date"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
                    />
                  </div>
                  <div>
                    <label className="text-sm block">To</label>
                    <input
                      type="date"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-black text-white"
                >
                  Refresh
                </button>
                {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
              </form>
            </div>

            {/* 🔹 Tech Stack Filter */}
            <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
              <h2 className="text-lg font-bold mb-2">
                Filter Projects by Tech Stack
              </h2>
              <input
                type="text"
                placeholder="e.g. JavaScript, Python, React"
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
              />

              <div className="mt-3 space-y-2">
                {techStack && filteredRepos.length === 0 && (
                  <p className="text-sm opacity-60">
                    No projects found for {techStack}
                  </p>
                )}
                {filteredRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                  >
                    <p className="font-semibold">{repo.name}</p>
                    <p className="text-xs opacity-80">
                      ⭐ {repo.stars} • 🍴 {repo.forks} • Last update:{" "}
                      {dayjs(repo.updatedAt).format("MMM D, YYYY")}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-xs opacity-60 dark:text-gray-400">
          Built with React + Tailwind • Data: GitHub GraphQL + REST API
        </footer>
      </div>
    </div>
  );
}
