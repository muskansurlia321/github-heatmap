import React, { useEffect } from "react";

function useTheme() {
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      document.documentElement.classList.toggle("dark", saved === "dark");
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", !isDark);
    localStorage.setItem("theme", !isDark ? "dark" : "light");
  };

  return toggleTheme;
}

const ThemeToggle = () => {
  const toggleTheme = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-lg bg-gray-700 text-sm"
    >
      Toggle Theme
    </button>
  );
};

export default ThemeToggle;
