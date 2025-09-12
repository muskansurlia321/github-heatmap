// export function computeStats(contributions) {
//   if (!contributions || contributions.length === 0) return null;

//   const total = contributions.reduce((sum, d) => sum + d.count, 0);

//   // most active day
//   const mostActive = contributions.reduce(
//     (max, d) => (d.count > max.count ? d : max),
//     { date: null, count: 0 }
//   );

//   // streaks
//   let currentStreak = 0;
//   let longestStreak = 0;
//   let temp = 0;

//   contributions.forEach((d) => {
//     if (d.count > 0) {
//       temp++;
//       if (temp > longestStreak) longestStreak = temp;
//     } else {
//       temp = 0;
//     }
//   });

//   // current streak (walk backwards)
//   for (let i = contributions.length - 1; i >= 0; i--) {
//     if (contributions[i].count > 0) currentStreak++;
//     else break;
//   }

//   return {
//     total,
//     currentStreak,
//     longestStreak,
//     mostActiveDay: mostActive.date,
//     mostActiveCount: mostActive.count,
//   };
// }

// import dayjs from "dayjs";

// export function computeStats(contributions) {
//   if (!contributions || contributions.length === 0) return null;

//   // Ensure chronological order
//   const sorted = [...contributions].sort(
//     (a, b) => new Date(a.date) - new Date(b.date)
//   );

//   const total = sorted.reduce((sum, d) => sum + d.count, 0);

//   // Most active day
//   const mostActive = sorted.reduce(
//     (max, d) => (d.count > max.count ? d : max),
//     { date: null, count: 0 }
//   );

//   // Streaks
//   let currentStreak = 0;
//   let longestStreak = 0;
//   let temp = 0;

//   sorted.forEach((d) => {
//     if (d.count > 0) {
//       temp++;
//       if (temp > longestStreak) longestStreak = temp;
//     } else {
//       temp = 0;
//     }
//   });

//   // Current streak (walk backwards)
//   for (let i = sorted.length - 1; i >= 0; i--) {
//     if (sorted[i].count > 0) currentStreak++;
//     else break;
//   }

//   return {
//     total,
//     currentStreak,
//     longestStreak,
//     mostActiveDay: mostActive.date
//       ? dayjs(mostActive.date).format("MMM D, YYYY")
//       : null,
//     mostActiveCount: mostActive.count,
//   };
// }

// export function computeStats(contributions) {
//   if (!contributions || contributions.length === 0) return null;

//   // Filter only days that have a valid count
//   const activeDays = contributions.filter((d) => d.count > 0);

//   const total = contributions.reduce((sum, d) => sum + d.count, 0);

//   // Most active day
//   const mostActive = activeDays.length
//     ? activeDays.reduce((max, d) => (d.count > max.count ? d : max))
//     : { date: null, count: 0 };

//   // Longest streak
//   let longestStreak = 0;
//   let currentStreak = 0;
//   let temp = 0;

//   contributions.forEach((d) => {
//     if (d.count > 0) {
//       temp++;
//       longestStreak = Math.max(longestStreak, temp);
//     } else {
//       temp = 0;
//     }
//   });

//   // Current streak (walk backwards)
//   for (let i = contributions.length - 1; i >= 0; i--) {
//     if (contributions[i].count > 0) currentStreak++;
//     else break;
//   }

//   return {
//     total,
//     currentStreak,
//     longestStreak,
//     mostActiveDay: mostActive.date,
//     mostActiveCount: mostActive.count,
//   };
// }

// export function computeStats(contributions) {
//   if (!contributions || contributions.length === 0) return null;

//   const total = contributions.reduce(
//     (sum, d) => sum + (d.count ?? d.contributionCount ?? 0),
//     0
//   );

//   // most active day
//   const mostActive = contributions.reduce(
//     (max, d) =>
//       (d.count ?? d.contributionCount ?? 0) > (max.count ?? 0) ? d : max,
//     { date: null, count: 0 }
//   );

//   // streaks
//   let currentStreak = 0;
//   let longestStreak = 0;
//   let temp = 0;

//   contributions.forEach((d) => {
//     const val = d.count ?? d.contributionCount ?? 0;
//     if (val > 0) {
//       temp++;
//       if (temp > longestStreak) longestStreak = temp;
//     } else {
//       temp = 0;
//     }
//   });

//   // current streak (walk backwards)
//   for (let i = contributions.length - 1; i >= 0; i--) {
//     const val =
//       contributions[i].count ?? contributions[i].contributionCount ?? 0;
//     if (val > 0) currentStreak++;
//     else break;
//   }

//   return {
//     total,
//     currentStreak,
//     longestStreak,
//     mostActiveDay: mostActive.date,
//     mostActiveCount: mostActive.count ?? mostActive.contributionCount ?? 0,
//   };
// }

/****************************************************************************************************** */

// export function computeStats(contributions, repos = []) {
//   if (!contributions || contributions.length === 0) return null;

//   const total = contributions.reduce(
//     (sum, d) => sum + (d.count ?? d.contributionCount ?? 0),
//     0
//   );

//   // most active day
//   const mostActive = contributions.reduce(
//     (max, d) =>
//       (d.count ?? d.contributionCount ?? 0) > (max.count ?? 0) ? d : max,
//     { date: null, count: 0 }
//   );

//   // streaks
//   let currentStreak = 0;
//   let longestStreak = 0;
//   let temp = 0;

//   contributions.forEach((d) => {
//     const val = d.count ?? d.contributionCount ?? 0;
//     if (val > 0) {
//       temp++;
//       if (temp > longestStreak) longestStreak = temp;
//     } else {
//       temp = 0;
//     }
//   });

//   // current streak (walk backwards)
//   for (let i = contributions.length - 1; i >= 0; i--) {
//     const val =
//       contributions[i].count ?? contributions[i].contributionCount ?? 0;
//     if (val > 0) currentStreak++;
//     else break;
//   }

//   // ----------------------------------------
//   // ✅ NEW: Hourly Distribution
//   // ----------------------------------------
//   const hourly = Array(24).fill(0);
//   contributions.forEach((d) => {
//     if (!d.date) return;
//     const hour = new Date(d.date).getHours();
//     hourly[hour] += d.count ?? d.contributionCount ?? 0;
//   });
//   const hourlyData = hourly.map((count, hour) => ({
//     hour,
//     commits: count,
//   }));

//   // ----------------------------------------
//   // ✅ NEW: Repo Stats
//   // ----------------------------------------
//   const repoData = repos.map((r) => ({
//     name: r.name,
//     commits: r.commits ?? 0,
//   }));

//   // ----------------------------------------
//   // ✅ NEW: Language Usage
//   // ----------------------------------------
//   const langMap = {};
//   repos.forEach((r) => {
//     if (r.languages) {
//       r.languages.forEach((lang) => {
//         langMap[lang.name] = (langMap[lang.name] || 0) + lang.size;
//       });
//     }
//   });
//   const langData = Object.entries(langMap).map(([name, size]) => ({
//     name,
//     size,
//   }));

//   return {
//     total,
//     currentStreak,
//     longestStreak,
//     mostActiveDay: mostActive.date,
//     mostActiveCount: mostActive.count ?? mostActive.contributionCount ?? 0,

//     // ✅ new fields for charts
//     hourlyData,
//     repoData,
//     langData,
//   };
// }

/**************************************************************************************************************** */

// export function computeStats(contributions, repos = []) {
//   if (!contributions || contributions.length === 0) return null;

//   const total = contributions.reduce(
//     (sum, d) => sum + (d.count ?? d.contributionCount ?? 0),
//     0
//   );

//   // most active day
//   const mostActive = contributions.reduce(
//     (max, d) =>
//       (d.count ?? d.contributionCount ?? 0) > (max.count ?? 0) ? d : max,
//     { date: null, count: 0 }
//   );

//   // streaks
//   let currentStreak = 0;
//   let longestStreak = 0;
//   let temp = 0;

//   contributions.forEach((d) => {
//     const val = d.count ?? d.contributionCount ?? 0;
//     if (val > 0) {
//       temp++;
//       if (temp > longestStreak) longestStreak = temp;
//     } else {
//       temp = 0;
//     }
//   });

//   // current streak (walk backwards)
//   for (let i = contributions.length - 1; i >= 0; i--) {
//     const val =
//       contributions[i].count ?? contributions[i].contributionCount ?? 0;
//     if (val > 0) currentStreak++;
//     else break;
//   }

//   // ----------------------------------------
//   // ✅ Hourly Distribution
//   // ----------------------------------------
//   const hourly = Array(24).fill(0);
//   contributions.forEach((d) => {
//     if (!d.date) return;
//     const hour = new Date(d.date).getHours();
//     hourly[hour] += d.count ?? d.contributionCount ?? 0;
//   });
//   const hourlyData = hourly.map((count, hour) => ({
//     hour,
//     commits: count,
//   }));

//   // ----------------------------------------
//   // ✅ Repo Stats
//   // ----------------------------------------
//   const repoData = repos.map((r) => ({
//     name: r.name,
//     commits: r.commits ?? 0,
//     stars: r.stars ?? 0,
//   }));

//   // ----------------------------------------
//   // ✅ Language Usage
//   // ----------------------------------------
//   const langMap = {};
//   repos.forEach((r) => {
//     if (r.languages) {
//       r.languages.forEach((lang) => {
//         langMap[lang.name] = (langMap[lang.name] || 0) + lang.size;
//       });
//     }
//   });
//   const langData = Object.entries(langMap).map(([name, size]) => ({
//     name,
//     size,
//   }));

//   // ----------------------------------------
//   // ✅ Total Stars
//   // ----------------------------------------
//   const totalStars = repos.reduce((sum, r) => sum + (r.stars ?? 0), 0);

//   return {
//     total,
//     currentStreak,
//     longestStreak,
//     mostActiveDay: mostActive.date,
//     mostActiveCount: mostActive.count ?? mostActive.contributionCount ?? 0,

//     // charts
//     hourlyData,
//     repoData,
//     langData,

//     // ⭐ new field
//     totalStars,
//   };
// }

// export function computeStats(contributions, repos = []) {
//   if (!contributions || contributions.length === 0) return null;

//   // ✅ Total contributions from calendar
//   const total = contributions.reduce(
//     (sum, d) => sum + (d.count ?? d.contributionCount ?? 0),
//     0
//   );

//   // ✅ Most active day
//   const mostActive = contributions.reduce(
//     (max, d) =>
//       (d.count ?? d.contributionCount ?? 0) > (max.count ?? 0) ? d : max,
//     { date: null, count: 0 }
//   );

//   // ✅ Streaks
//   let currentStreak = 0;
//   let longestStreak = 0;
//   let temp = 0;

//   contributions.forEach((d) => {
//     const val = d.count ?? d.contributionCount ?? 0;
//     if (val > 0) {
//       temp++;
//       if (temp > longestStreak) longestStreak = temp;
//     } else {
//       temp = 0;
//     }
//   });

//   // ✅ Current streak (walk backwards)
//   for (let i = contributions.length - 1; i >= 0; i--) {
//     const val =
//       contributions[i].count ?? contributions[i].contributionCount ?? 0;
//     if (val > 0) currentStreak++;
//     else break;
//   }

//   // ----------------------------------------
//   // ✅ Hourly Distribution
//   // ----------------------------------------
//   const hourly = Array(24).fill(0);
//   contributions.forEach((d) => {
//     if (!d.date) return;
//     const hour = new Date(d.date).getHours();
//     hourly[hour] += d.count ?? d.contributionCount ?? 0;
//   });
//   const hourlyData = hourly.map((count, hour) => ({
//     hour,
//     commits: count,
//   }));

//   // ----------------------------------------
//   // ✅ Repo Stats
//   // ----------------------------------------
//   const repoData = repos.map((r) => ({
//     name: r.name,
//     commits: r.commits ?? 0,
//     stars: r.stars ?? 0, // keep stars if available
//   }));

//   // ----------------------------------------
//   // ✅ Language Usage
//   // ----------------------------------------
//   const langSet = new Set();
//   repos.forEach((r) => {
//     if (r.languages) {
//       r.languages.forEach((lang) => {
//         langSet.add(lang.name);
//       });
//     }
//   });
//   const langData = Array.from(langSet).map((name) => ({
//     name,
//     size: repos.reduce(
//       (sum, r) =>
//         sum +
//         (r.languages
//           ?.filter((l) => l.name === name)
//           .reduce((s, l) => s + l.size, 0) ?? 0),
//       0
//     ),
//   }));

//   // ----------------------------------------
//   // ✅ Extra Badge Metrics
//   // ----------------------------------------
//   const totalRepos = repos.length;
//   const totalStars = repos.reduce((sum, r) => sum + (r.stars ?? 0), 0);

//   // ✅ Unique language count (fix Polyglot)
//   const languagesCount = langSet.size;

//   // ✅ Repo with 100+ commits
//   const repoWith100Commits = repos.some((r) => (r.commits ?? 0) >= 100);

//   // ✅ Total commits = calendar + repo commit histories (fix Commit Master)
//   const totalCommits =
//     total + repos.reduce((sum, r) => sum + (r.commits ?? 0), 0);

//   return {
//     total,
//     currentStreak,
//     longestStreak,
//     mostActiveDay: mostActive.date,
//     mostActiveCount: mostActive.count ?? mostActive.contributionCount ?? 0,

//     // charts
//     hourlyData,
//     repoData,
//     langData,

//     // badges
//     totalRepos,
//     totalStars,
//     languagesCount,
//     repoWith100Commits,
//     totalCommits,
//   };
// }

export function computeStats(contributions, repos = []) {
  if (!contributions || contributions.length === 0) return null;

  const total = contributions.reduce(
    (sum, d) => sum + (d.count ?? d.contributionCount ?? 0),
    0
  );

  // most active day
  const mostActive = contributions.reduce(
    (max, d) =>
      (d.count ?? d.contributionCount ?? 0) > (max.count ?? 0) ? d : max,
    { date: null, count: 0 }
  );

  // streaks
  let currentStreak = 0;
  let longestStreak = 0;
  let temp = 0;

  contributions.forEach((d) => {
    const val = d.count ?? d.contributionCount ?? 0;
    if (val > 0) {
      temp++;
      if (temp > longestStreak) longestStreak = temp;
    } else {
      temp = 0;
    }
  });

  // current streak (walk backwards)
  for (let i = contributions.length - 1; i >= 0; i--) {
    const val =
      contributions[i].count ?? contributions[i].contributionCount ?? 0;
    if (val > 0) currentStreak++;
    else break;
  }

  // ✅ Hourly Distribution
  const hourly = Array(24).fill(0);
  contributions.forEach((d) => {
    if (!d.date) return;
    const hour = new Date(d.date).getHours();
    hourly[hour] += d.count ?? d.contributionCount ?? 0;
  });
  const hourlyData = hourly.map((count, hour) => ({
    hour,
    commits: count,
  }));

  // ✅ Repo Stats
  const repoData = repos.map((r) => ({
    name: r.name,
    commits: r.commits ?? 0,
    stars: r.stars ?? 0,
  }));

  // ✅ Language Usage
  const langMap = {};
  repos.forEach((r) => {
    if (r.languages) {
      r.languages.forEach((lang) => {
        langMap[lang.name] = (langMap[lang.name] || 0) + lang.size;
      });
    }
  });
  const langData = Object.entries(langMap).map(([name, size]) => ({
    name,
    size,
  }));

  // ✅ Extra Badge Metrics
  const totalRepos = repos.length;
  const totalStars = repos.reduce((sum, r) => sum + (r.stars ?? 0), 0);
  const languagesCount = Object.keys(langMap).length;
  const repoWith100Commits = repos.some((r) => (r.commits ?? 0) >= 100);
  const focusedDev = repos.some((r) => (r.commits ?? 0) >= 100);

  return {
    totalCommits: total, // 🔥 for Commit Master badge
    currentStreak,
    longestStreak,
    mostActiveDay: mostActive.date,
    mostActiveCount: mostActive.count ?? mostActive.contributionCount ?? 0,

    // charts
    hourlyData,
    repoData,
    langData,

    // badges
    totalRepos,
    totalStars,
    languagesCount,
    focusedDev,
  };
}
