import React, { useState, useEffect } from "react";
import "./index.css";

const languages = [
  "JavaScript",
  "Python",
  "Java",
  "C++",
  "C#",
  "Ruby",
  "Go",
  "TypeScript",
  "PHP",
  "Swift",
  "Kotlin",
  "Rust",
  "Dart",
  "HTML",
  "CSS",
  "Shell",
  "C",
  "Scala",
  "R",
  "Perl",
];

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Handle scroll event to show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch repositories from GitHub API
  const fetchRepositories = async (language, pageNum, shouldAppend = false) => {
    if (!language) {
      setRepositories([]);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const response = await fetch(
        `https://api.github.com/search/repositories?q=language:${language}&sort=stars&order=desc&per_page=30&page=${pageNum}`
      );

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      if (data.items.length === 0) {
        setHasMore(false);
        setLoading(false);
        return;
      }

      if (shouldAppend) {
        setRepositories((prev) => [...prev, ...data.items]);
      } else {
        setRepositories(data.items);
      }

      setHasMore(data.items.length === 30);
      setLoading(false);
    } catch (err) {
      console.error("Error:", err);
      setError(true);
      setLoading(false);
    }
  };

  // Handle language selection change
  const handleLanguageChange = (e) => {
    const language = e.target.value;
    setSelectedLanguage(language);
    setPage(1);
    setHasMore(true);
    fetchRepositories(language, 1, false);
  };

  // Handle load more button click
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchRepositories(selectedLanguage, nextPage, true);
  };

  // Handle retry on error
  const handleRetry = () => {
    setPage(1);
    setHasMore(true);
    fetchRepositories(selectedLanguage, 1, false);
  };

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
            GitHub Repository Finder
          </h1>

          {/* Language Selector */}
          <div className="mb-6">
            <select
              value={selectedLanguage}
              onChange={handleLanguageChange}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-gray-700"
            >
              <option value="">Select a language</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          {/* Results count */}
          {repositories.length > 0 && (
            <p className="text-gray-600 text-sm mb-4">
              Showing {repositories.length} repositories for {selectedLanguage}
            </p>
          )}
        </div>

        {/* Empty State */}
        {!selectedLanguage &&
          !loading &&
          !error &&
          repositories.length === 0 && (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <p className="text-gray-500 text-lg">
                Please select a language to get started
              </p>
            </div>
          )}

        {/* Loading State (initial load) */}
        {loading && repositories.length === 0 && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-blue-600 text-lg">Loading repositories...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && repositories.length === 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <p className="text-red-700 mb-4">Error fetching repositories</p>
              <button
                onClick={handleRetry}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
              >
                Click to retry
              </button>
            </div>
          </div>
        )}

        {/* Repository List */}
        {repositories.length > 0 && (
          <div className="space-y-4">
            {repositories.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-blue-600 hover:underline mb-2">
                      {repo.name}
                    </h2>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {repo.description || "No description available"}
                    </p>

                    <div className="flex items-center gap-6 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <span>⭐</span>
                        <span>{repo.stargazers_count.toLocaleString()}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <span>🍴</span>
                        <span>{repo.forks_count.toLocaleString()}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <span>📝</span>
                        <span>{repo.open_issues_count.toLocaleString()}</span>
                      </span>
                      {repo.language && (
                        <span className="flex items-center gap-1">
                          <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                          <span>{repo.language}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <img
                        src={repo.owner.avatar_url}
                        alt={repo.owner.login}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-gray-600">
                        {repo.owner.login}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {repositories.length > 0 && hasMore && !error && (
          <div className="mt-8 text-center">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 disabled:cursor-not-allowed"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}

        {/* No more results message */}
        {repositories.length > 0 && !hasMore && (
          <div className="mt-8 text-center">
            <p className="text-gray-500">No more repositories to load</p>
          </div>
        )}
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 z-50"
          aria-label="Scroll to top"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

export default App;
