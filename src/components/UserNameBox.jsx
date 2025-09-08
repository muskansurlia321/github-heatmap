import React from "react";

export default function UsernameInput({ username, setUsername }) {
  return (
    <div className="mb-4">
      <label className="block text-lg font-semibold mb-2">
        GitHub Username
      </label>
      <input
        type="text"
        className="px-4 py-2 rounded-xl bg-gray-200 w-full"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub username"
      />
    </div>
  );
}
