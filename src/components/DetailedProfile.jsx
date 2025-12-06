import React from "react";
import "./detailedProfile.css";

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const DetailedProfile = ({ user, repoData = [] }) => {
  if (!user) return null;

  return (
    <div className="detailed-profile-container">
      <div className="repos-container">
        <h3>All Repositories</h3>
        
        {repoData.length === 0 ? <p style={{textAlign: "center"}}>This user has no public repositories !!</p> : Array.isArray(repoData) && repoData.map((currentRepo) => (
          <a key={currentRepo.id} href={currentRepo.html_url} target="_blank" rel="noopener noreferrer" className="repo-card">
            <div className="repo-header">
              <h4>{currentRepo.name}</h4>
              {currentRepo.language && <span className="repo-language">{currentRepo.language}</span>}
            </div>
            <p className="repo-description">{currentRepo.description}</p>
            <div className="repo-footer">
                <div className="repo-stats">
                    <span>⭐ {currentRepo.stargazers_count}</span>
                    <span><svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" className="octicon octicon-repo-forked">
    <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.5 0a.75.a.75 0 1 0-1.5 0 .75.a.75 0 0 0 1.5 0Zm-4.5 8a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"></path>
</svg> {currentRepo.forks_count}</span>
                </div>
                <span className="repo-update">Updated on {formatDate(currentRepo.pushed_at)}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default DetailedProfile;