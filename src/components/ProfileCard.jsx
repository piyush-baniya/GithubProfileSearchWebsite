import React from "react";

export const ProfileCard = ({ user }) => {
  if (!user) {
    return null;
  }

  return (
      <div className="profileCard detailed-view">
        <div className="profile-header">
          <img
            src={user.avatar_url}
            alt={`${user.name}'s avatar`}
            className="avatar"
          />
          <div className="profile-info">
            <h2>{user.name}</h2>
            <p className="username">@{user.login}</p>
          </div>
        </div>
        <div className="detailed-stats">
            <a href={`${user.html_url}?tab=repositories`} target="_blank" rel="noopener noreferrer"><strong>{user.public_repos}</strong> Repos</a>
            <a href={`${user.html_url}?tab=followers`} target="_blank" rel="noopener noreferrer"><strong>{user.followers}</strong> Followers</a>
            <a href={`${user.html_url}?tab=following`} target="_blank" rel="noopener noreferrer"><strong>{user.following}</strong> Following</a>
        </div>
        <div className="additional-details">
            <p className="bio">{user.bio || "This user has no bio."}</p>
            {user.location && <p>📍 {user.location}</p>}
            {user.company && <p>🏢 {user.company}</p>}
            {user.blog && <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} target="_blank" rel="noopener noreferrer">🌐 {user.blog}</a>}
            {user.twitter_username && <a href={`https://twitter.com/${user.twitter_username}`} target="_blank" rel="noopener noreferrer">🐦 @{user.twitter_username}</a>}
        </div>
         <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="view-profile-btn github-link"
        >
          View on GitHub
        </a>
      </div>
  );
};