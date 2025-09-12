export default function BadgeSection({ stats }) {
  if (!stats) return null;

  // ✅ Define only 4 badges now
  const badges = [
    {
      id: "commitMaster",
      label: "🔥 Commit Master",
      description: "Made over 500 total commits",
      earned: stats.total >= 500,
    },
    {
      id: "streakKeeper",
      label: "⏳ Streak Keeper",
      description: "Maintained a streak of 7+ days",
      earned: stats.longestStreak >= 7,
    },
    {
      id: "repoCreator",
      label: "📂 Repo Creator",
      description: "Created 5+ repositories",
      earned: stats.repoData.length >= 5,
    },
    {
      id: "polyglot",
      label: "🌍 Polyglot",
      description: "Used 3+ programming languages",
      earned: stats.langData.length >= 3,
    },
    // {
    //   id: "focusedDev",
    //   label: "🎯 Focused Dev",
    //   description: "At least one repository with 100+ commits",
    //   earned: stats.focusedDev,
    // },
  ];

  const earnedBadges = badges.filter((b) => b.earned);

  return (
    <div className="mt-6 p-4 shadow-lg rounded-2xl bg-white dark:bg-gray-800">
      <h2 className="text-xl font-bold mb-4">🏆 Achievements</h2>
      {earnedBadges.length === 0 ? (
        <p className="text-gray-500">No badges earned yet</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {earnedBadges.map((badge) => (
            <div
              key={badge.id}
              title={badge.description} // ✅ hover tooltip shows description
              className="flex items-center gap-3 p-3 border rounded-xl bg-gray-50 dark:bg-gray-700 hover:shadow-md transition"
            >
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-semibold">{badge.label}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
