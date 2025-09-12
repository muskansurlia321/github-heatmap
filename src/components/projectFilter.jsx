import { useState } from "react";
import { fetchUserRepos } from "../api/github";

export default function ProjectFilter({ username }) {
  const [tech, setTech] = useState("");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setRepos([]);

    try {
      const allRepos = await fetchUserRepos(username);
      const filtered = allRepos.filter(
        (r) => r.language && r.language.toLowerCase() === tech.toLowerCase()
      );

      if (filtered.length === 0) {
        setError(`No projects found for ${tech}`);
      } else {
        setRepos(filtered);
      }
    } catch (err) {
      setError("Failed to fetch repositories");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow mt-4">
      <h2 className="text-lg font-bold mb-2">
        🔍 Filter Projects by Tech Stack
      </h2>
      <form onSubmit={handleSearch} className="space-y-2">
        <input
          type="text"
          placeholder="Enter Tech (e.g., JavaScript, Python)"
          value={tech}
          onChange={(e) => setTech(e.target.value)}
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700"
        />
        <button
          type="submit"
          className="w-full py-2 rounded-xl bg-black text-white"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="text-sm text-red-500 mt-2">{error}</p>}

      {repos.length > 0 && (
        <div className="mt-3 space-y-2">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-3 rounded-lg border bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
            >
              <p className="font-semibold">{repo.name}</p>
              <p className="text-xs opacity-70">
                ⭐ {repo.stargazers_count} | 🍴 {repo.forks_count} | Updated:{" "}
                {new Date(repo.updated_at).toLocaleDateString()}
              </p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
