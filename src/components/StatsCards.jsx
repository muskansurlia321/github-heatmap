// import React from "react";

// const StatsCards = ({ stats }) => {
//   if (!stats) return null;

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
//       <div className="bg-white/10 p-4 rounded-xl">
//         <p className="text-sm text-gray-400">Total commits</p>
//         <p className="text-2xl font-bold">{stats.total}</p>
//       </div>
//       <div className="bg-white/10 p-4 rounded-xl">
//         <p className="text-sm text-gray-400">Current streak</p>
//         <p className="text-2xl font-bold">{stats.currentStreak} days</p>
//       </div>
//       <div className="bg-white/10 p-4 rounded-xl">
//         <p className="text-sm text-gray-400">Most active day</p>
//         <p className="text-2xl font-bold">
//           {stats.mostActiveDay} ({stats.mostActiveCount} commits)
//         </p>
//       </div>
//     </div>
//   );
// };

// export default StatsCards;

import React from "react";

export default function StatsCards({ stats }) {
  if (!stats) return null;

  return (
    <div className="space-y-3">
      {/* Total Contributions */}
      <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
        <p className="text-sm opacity-70 dark:text-gray-300">
          Total Contributions
        </p>
        <p className="text-3xl font-bold">{stats.total}</p>
      </div>

      {/* Current Streak */}
      <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
        <p className="text-sm opacity-70 dark:text-gray-300">Current Streak</p>
        <p className="text-2xl font-semibold">{stats.currentStreak} days</p>
      </div>

      {/* Longest Streak */}
      <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
        <p className="text-sm opacity-70 dark:text-gray-300">Longest Streak</p>
        <p className="text-2xl font-semibold">{stats.longestStreak} days</p>
      </div>

      {/* Most Active Day */}
      <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow">
        <p className="text-sm opacity-70 dark:text-gray-300">Most Active Day</p>
        {stats.mostActiveDay ? (
          <p className="text-lg font-semibold">
            {stats.mostActiveDay}{" "}
            <span className="opacity-70">
              ({stats.mostActiveCount} commits)
            </span>
          </p>
        ) : (
          <p className="text-lg font-semibold">N/A</p>
        )}
      </div>
    </div>
  );
}
