import { useState } from "react";
import { ProfileCard } from "./ProfileCard";
import "./github.css";
import DetailedProfile from "./DetailedProfile";

export const Github = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchUserDetails = async (username) => {
    setIsLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);

    try {
      const userResponse = await fetch(
        `https://api.github.com/users/${username}`
      );
      if (userResponse.status === 404) {
        throw new Error("User not found");
      }
      if (!userResponse.ok) {
        throw new Error("Failed to fetch user data");
      }
      const userData = await userResponse.json();
      setUser(userData);

      const repoResponse = await fetch(userData.repos_url);
      if (!repoResponse.ok) {
        throw new Error("Failed to fetch repository data");
      }
      const repoData = await repoResponse.json();
      setRepos(repoData);
    } catch (error) {
      setError(error.message);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const searchUsers = async (query) => {
    setIsLoading(true);
    setError(null);
    setUser(null); 
    setSearchResults([]);

    try {
      const response = await fetch(
        `https://api.github.com/search/users?q=${query}`
      );
      if (!response.ok) {
        throw new Error("Failed to search for users.");
      }
      const data = await response.json();
      if (data.items.length === 0) {
        throw new Error(`No users found for "${query}"`);
      }
      if (data.items.length === 1) {
        await fetchUserDetails(data.items[0].login);
      } else {
        setSearchResults(data.items);
      }
      setSearchResults(data.items);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    if (searchTerm) {
      searchUsers(searchTerm);
    }
  };

  const handleSelectUser = (username) => {
    fetchUserDetails(username);
    setSearchResults([]);
  };

  return (
    <>
      <div className="container">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search GitHub Profile..."
            className="search-box"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <button type="submit" className="search-button" disabled={isLoading}>
            {isLoading ? "Searching..." : "Search"}
          </button>
        </form>

        {isLoading && <p className="loading-message">Searching...</p>}
        {error && <p className="error-message">{error}</p>}

        {!isLoading && !error && user && (
          <>
            <ProfileCard user={user} />
            <DetailedProfile user={user} repoData={repos} />
          </>
        )}

        {!isLoading && !error && !user && searchResults.length > 0 && (
          <div className="search-results-container">
            {searchResults.map((result) => (
              <div
                key={result.id}
                className="search-result-card"
                onClick={() => handleSelectUser(result.login)}
              >
                <img
                  src={result.avatar_url}
                  alt={`${result.login}'s avatar`}
                  className="search-result-avatar"
                />
                <p>{result.login}</p>
              </div>
            ))}
          </div>
        )}
        {!isLoading && !error && !user && searchResults.length === 0 && (
          <p className="initial-message">
            Please search for a GitHub profile to begin.
          </p>
        )}
      </div>
    </>
  );
};
