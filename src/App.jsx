// import { useEffect, useState } from "react";
// import dayjs from "dayjs";
// import Heatmap from "./components/Heatmap";
// import { fetchContributionCalendar } from "./api/github";
// import { computeStats } from "./utils/computeStats";
// import ProfileHeader from "./components/ProfileHeader";
// import StatsCards from "./components/StatsCards";
// import ThemeToggle from "./components/ThemeToggle";

// export default function App() {
//   const initialUsername = import.meta.env.VITE_GITHUB_USERNAME || "octocat";
//   const [username, setUsername] = useState(initialUsername);
//   const [from, setFrom] = useState(
//     dayjs().startOf("year").format("YYYY-MM-DD")
//   );
//   const [to, setTo] = useState(dayjs().endOf("day").format("YYYY-MM-DD"));

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [user, setUser] = useState(null);
//   const [days, setDays] = useState([]);
//   const [total, setTotal] = useState(0);

//   const [stats, setStats] = useState(null);

//   // 🌙 Dark Mode
//   const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

//   useEffect(() => {
//     if (dark) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//     }
//   }, [dark]);

//   async function load(u = username, f = from, t = to) {
//     try {
//       setLoading(true);
//       setError("");
//       const res = await fetchContributionCalendar(u, f, t);
//       setUser(res.user);
//       setDays(res.days);
//       setTotal(res.total);
//       // ✅ compute stats here
//       setStats(computeStats(res.days));
//     } catch (e) {
//       setError(e.message || "Failed to load");
//       setDays([]);
//       setTotal(0);
//       setUser(null);
//       setStats(null);
//     } finally {
//       setLoading(false);
//     }
//   }
//   useEffect(() => {
//     load();
//   }, []);

//   // ⏳ Loading Skeleton component
//   const LoadingSkeleton = () => (
//     <div className="p-6 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse space-y-2">
//       <div className="h-6 w-1/2 bg-gray-300 dark:bg-gray-600 rounded"></div>
//       <div className="h-6 w-2/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//       <div className="h-6 w-1/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//     </div>
//   );

//   return (
//     <div className="w-screen min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
//       <div className="max-w-7xl mx-auto min-h-screen p-6 space-y-6">
//         {/* Header */}
//         <header className="flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             {user && (
//               <img
//                 src={user.avatarUrl}
//                 alt={user?.login}
//                 className="w-12 h-12 rounded-full"
//               />
//             )}
//             <div>
//               <h1 className="text-2xl font-bold">GitHub Coding Heatmap</h1>
//               {user && (
//                 <p className="text-sm opacity-80">
//                   {user.name || user.login} • {user.login}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* 🌙 Dark Mode Toggle */}
//           <button
//             onClick={() => setDark(!dark)}
//             className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
//           >
//             {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
//           </button>
//         </header>

//         {/* Main Content */}
//         <section className="grid md:grid-cols-3 gap-6">
//           {/* Heatmap (Left 2 columns) */}
//           <div className="md:col-span-2 overflow-x-auto">
//             {loading ? (
//               <div className="p-6 rounded-2xl bg-white shadow">Loading…</div>
//             ) : (
//               <Heatmap data={days} from={from} to={to} />
//             )}
//           </div>

//           {/* Sidebar (Right column) */}
//           <div className="space-y-3">
//             <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//               <p className="text-sm opacity-70 dark:text-gray-300">
//                 Total contributions
//               </p>
//               <p className="text-3xl font-bold">{loading ? "…" : total}</p>
//             </div>

//             {/* ✅ New Stats Cards */}
//             {stats && (
//               <>
//                 <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//                   <p className="text-sm opacity-70 dark:text-gray-300">
//                     Current Streak
//                   </p>
//                   <p className="text-xl font-bold">
//                     {stats.currentStreak} days
//                   </p>
//                 </div>

//                 <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//                   <p className="text-sm opacity-70 dark:text-gray-300">
//                     Longest Streak
//                   </p>
//                   <p className="text-xl font-bold">
//                     {stats.longestStreak} days
//                   </p>
//                 </div>

//                 <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//                   <p className="text-sm opacity-70 dark:text-gray-300">
//                     Most Active Day
//                   </p>
//                   <p className="text-xl font-bold">
//                     {stats.mostActiveDay
//                       ? /* ? `${stats.mostActiveDay} (${stats.mostActiveCount})` */
//                         `${stats.mostActiveDay} (${stats.mostActiveCount})`
//                       : "N/A"}
//                   </p>
//                 </div>
//               </>
//             )}

//             {/* Username + Date form */}
//             <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//               <form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   load(username, from, to);
//                 }}
//                 className="space-y-2"
//               >
//                 <label className="text-sm block">GitHub Username</label>
//                 <input
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//                 <div className="grid grid-cols-2 gap-2">
//                   <div>
//                     <label className="text-sm block">From</label>
//                     <input
//                       type="date"
//                       value={from}
//                       onChange={(e) => setFrom(e.target.value)}
//                       className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm block">To</label>
//                     <input
//                       type="date"
//                       value={to}
//                       onChange={(e) => setTo(e.target.value)}
//                       className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
//                     />
//                   </div>
//                 </div>
//                 <button
//                   type="submit"
//                   className="w-full py-2 rounded-xl bg-black text-white"
//                 >
//                   Refresh
//                 </button>
//                 {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
//               </form>
//             </div>
//           </div>
//         </section>

//         {/* Footer */}
//         <footer className="text-xs opacity-60 dark:text-gray-400">
//           Built with React + Tailwind • Data: GitHub GraphQL API
//         </footer>
//       </div>
//     </div>
//   );
// } // considered

// import { useEffect, useState } from "react";
// import dayjs from "dayjs";
// import Heatmap from "./components/Heatmap";
// // import { fetchContributionCalendar } from "./api/github";
// // import { computeStats } from "./utils/computeStats";
// // import ProfileHeader from "./components/ProfileHeader";
// // import StatsCards from "./components/StatsCards";
// // import ThemeToggle from "./components/ThemeToggle";
// // import HourBarChart from "./components/charts/HourBarChart";
// // import RepoBarChart from "./components/charts/RepoBarChart";
// // import LanguagePieChart from "./components/charts/LanguagePiChart";
// // import QuickRanges from "./components/QuickRangeComponent"; // NEW

// import {
//   fetchContributionCalendar,
//   fetchRepoContribAndLangs,
//   fetchUserEvents,
// } from "./api/github";

// import {
//   computeStats,
//   reposBarData,
//   languagePieData,
//   hoursHistogramFromEvents,
// } from "./utils/computeStats";

// export default function App() {
//   const initialUsername = import.meta.env.VITE_GITHUB_USERNAME || "octocat";
//   const [username, setUsername] = useState(initialUsername);
//   const [from, setFrom] = useState(
//     dayjs().startOf("year").format("YYYY-MM-DD")
//   );
//   const [to, setTo] = useState(dayjs().endOf("day").format("YYYY-MM-DD"));

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [user, setUser] = useState(null);
//   const [days, setDays] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [hourlyData, setHourlyData] = useState([]);
//   const [repoData, setRepoData] = useState([]);
//   const [langData, setLangData] = useState([]);
//   const [activeRangeKey, setActiveRangeKey] = useState("ytd"); // for QuickRanges

//   const [stats, setStats] = useState(null);

//   // 🌙 Dark Mode
//   const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

//   useEffect(() => {
//     if (dark) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//     }
//   }, [dark]);

//   async function load(u = username, f = from, t = to) {
//     try {
//       setLoading(true);
//       setError("");
//       const res = await fetchContributionCalendar(u, f, t);
//       setUser(res.user);
//       setDays(res.days);
//       setTotal(res.total);
//       // ✅ compute stats here
//       setStats(computeStats(res.days));
//     } catch (e) {
//       setError(e.message || "Failed to load");
//       setDays([]);
//       setTotal(0);
//       setUser(null);
//       setStats(null);
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function loadAnalytics(u = username, f = from, t = to) {
//     const repos = await fetchRepoContribAndLangs(u, f, t); // Fetch repo & language data
//     setRepoData(reposBarData(repos)); // process repo data
//     setLangData(languagePieData(repos)); // process language data

//     const events = await fetchUserEvents(u); // Fetch user events for commit hour analysis
//     setHourlyData(hoursHistogramFromEvents(events, f, t)); // process hourly data

//     console.log("Hourly Data: ", hourlyData); // <--- Log hourly data
//     console.log("Repo Data: ", repoData); // <--- Log repo data
//     console.log("Language Data: ", langData); // <--- Log language data
//   }

//   useEffect(() => {
//     load();
//     loadAnalytics();
//   }, [username, from, to]);

//   // ⏳ Loading Skeleton component
//   const LoadingSkeleton = () => (
//     <div className="p-6 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse space-y-2">
//       <div className="h-6 w-1/2 bg-gray-300 dark:bg-gray-600 rounded"></div>
//       <div className="h-6 w-2/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//       <div className="h-6 w-1/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//     </div>
//   );

//   return (
//     <div className="w-screen min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
//       <div className="max-w-7xl mx-auto min-h-screen p-6 space-y-6">
//         {/* Header */}
//         <header className="flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             {user && (
//               <img
//                 src={user.avatarUrl}
//                 alt={user?.login}
//                 className="w-12 h-12 rounded-full"
//               />
//             )}
//             <div>
//               <h1 className="text-2xl font-bold">GitHub Coding Heatmap</h1>
//               {user && (
//                 <p className="text-sm opacity-80">
//                   {user.name || user.login} • {user.login}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* 🌙 Dark Mode Toggle */}
//           <button
//             onClick={() => setDark(!dark)}
//             className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
//           >
//             {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
//           </button>
//         </header>
//         {/* Main Content */}
//         <section className="grid md:grid-cols-3 gap-6">
//           {/* Heatmap (Left 2 columns) */}
//           <div className="md:col-span-2 overflow-x-auto">
//             {loading ? (
//               <div className="p-6 rounded-2xl bg-white shadow">Loading…</div>
//             ) : (
//               <Heatmap data={days} from={from} to={to} />
//             )}
//           </div>

//           {/* Sidebar (Right column) */}
//           <div className="space-y-3">
//             <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//               <p className="text-sm opacity-70 dark:text-gray-300">
//                 Total contributions
//               </p>
//               <p className="text-3xl font-bold">{loading ? "…" : total}</p>
//             </div>

//             {/* ✅ New Stats Cards */}
//             {stats && (
//               <>
//                 <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//                   <p className="text-sm opacity-70 dark:text-gray-300">
//                     Current Streak
//                   </p>
//                   <p className="text-xl font-bold">
//                     {stats.currentStreak} days
//                   </p>
//                 </div>

//                 <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//                   <p className="text-sm opacity-70 dark:text-gray-300">
//                     Longest Streak
//                   </p>
//                   <p className="text-xl font-bold">
//                     {stats.longestStreak} days
//                   </p>
//                 </div>

//                 <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//                   <p className="text-sm opacity-70 dark:text-gray-300">
//                     Most Active Day
//                   </p>
//                   <p className="text-xl font-bold">
//                     {stats.mostActiveDay
//                       ? /* ? `${stats.mostActiveDay} (${stats.mostActiveCount})` */
//                         `${stats.mostActiveDay} (${stats.mostActiveCount})`
//                       : "N/A"}
//                   </p>
//                 </div>
//               </>
//             )}

//             {/* New Charts */}
//             <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//               <HourBarChart data={hourlyData} />
//             </div>
//             <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//               <RepoBarChart data={repoData} />
//             </div>
//             <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//               <LanguagePieChart data={langData} />
//             </div>

//             {/* Username + Date form */}
//             <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
//               <form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   load(username, from, to);
//                 }}
//                 className="space-y-2"
//               >
//                 <label className="text-sm block">GitHub Username</label>
//                 <input
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//                 <div className="grid grid-cols-2 gap-2">
//                   <div>
//                     <label className="text-sm block">From</label>
//                     <input
//                       type="date"
//                       value={from}
//                       onChange={(e) => setFrom(e.target.value)}
//                       className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm block">To</label>
//                     <input
//                       type="date"
//                       value={to}
//                       onChange={(e) => setTo(e.target.value)}
//                       className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
//                     />
//                   </div>
//                 </div>
//                 <button
//                   type="submit"
//                   className="w-full py-2 rounded-xl bg-black text-white"
//                 >
//                   Refresh
//                 </button>
//                 {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
//               </form>
//             </div>
//           </div>
//         </section>

//         {/* Footer */}
//         <footer className="text-xs opacity-60 dark:text-gray-400">
//           Built with React + Tailwind • Data: GitHub GraphQL API
//         </footer>
//       </div>
//     </div>
//   );
// }  considered- 1

import { useEffect, useState } from "react";
import dayjs from "dayjs";
import Heatmap from "./components/Heatmap";
import {
  fetchContributionCalendar,
  fetchRepoContribAndLangs,
  fetchUserEvents,
} from "./api/github";
import { computeStats } from "./utils/computeStats";

import HourBarChart from "./components/charts/HourBarChart";
import RepoBarChart from "./components/charts/RepoBarChart";
import LanguagePieChart from "./components/charts/LanguagePiChart";

export default function App() {
  const initialUsername = import.meta.env.VITE_GITHUB_USERNAME || "octocat";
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

      // Fetch heatmap contributions
      const contribRes = await fetchContributionCalendar(u, fromISO, toISO);
      setUser(contribRes.user);
      setDays(contribRes.days);
      setTotal(contribRes.total);

      // Fetch repo + language data
      const repos = await fetchRepoContribAndLangs(u, fromISO, toISO);

      // Fetch user events for hourly commits
      const events = await fetchUserEvents(u);

      // Compute all stats (streaks, most active, hourly, repo, lang)
      const newStats = computeStats(
        contribRes.days,
        repos,
        events,
        fromISO,
        toISO
      );
      setStats(newStats);

      // Debug logs
      console.log("✅ Stats:", newStats);
    } catch (e) {
      setError(e.message || "Failed to load");
      setUser(null);
      setDays([]);
      setTotal(0);
      setStats(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, [username, from, to]);

  // ⏳ Loading Skeleton
  const LoadingSkeleton = () => (
    <div className="p-6 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse space-y-2">
      <div className="h-6 w-1/2 bg-gray-300 dark:bg-gray-600 rounded"></div>
      <div className="h-6 w-2/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
      <div className="h-6 w-1/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
    </div>
  );

  return (
    <div className="w-screen min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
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
          {/* Heatmap (Left 2 columns) */}
          <div className="md:col-span-2 overflow-x-auto">
            {loading ? (
              <div className="p-6 rounded-2xl bg-white shadow">Loading…</div>
            ) : (
              <Heatmap data={days} from={from} to={to} />
            )}
          </div>

          {/* Sidebar (Right column) */}
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
              <p className="text-sm opacity-70 dark:text-gray-300">
                Total contributions
              </p>
              <p className="text-3xl font-bold">{loading ? "…" : total}</p>
            </div>

            {/* ✅ Stats Cards */}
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
              </>
            )}

            {/* ✅ Charts */}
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
