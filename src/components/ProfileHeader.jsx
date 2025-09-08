import React from "react";

const ProfileHeader = ({ profile }) => {
  if (!profile) return null;

  return (
    <div className="flex items-center gap-3 mb-6">
      <img
        src={profile.avatarUrl}
        alt={profile.login}
        className="w-12 h-12 rounded-full"
      />
      <div>
        <h2 className="text-xl font-bold">{profile.name || profile.login}</h2>
        <a
          href={profile.url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:underline"
        >
          @{profile.login}
        </a>
      </div>
    </div>
  );
};

export default ProfileHeader;
