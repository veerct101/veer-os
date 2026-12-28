import { useMemo, useState } from 'react';
import { ExternalLink, GitFork, Search, Star } from 'lucide-react';
import { formatRelativeDate } from '../../utils/formatters.js';

export function RepoExplorer({ repos }) {
  const [query, setQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState('All');
  const [sortBy, setSortBy] = useState('updated');

  const languages = useMemo(() => {
    const set = new Set();
    for (const r of repos) {
      if (r.language) set.add(r.language);
    }
    return ['All', ...Array.from(set).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();

    return repos
      .filter((repo) => {
        if (selectedLang !== 'All' && repo.language !== selectedLang) {
          return false;
        }
        if (!q) return true;
        return (
          repo.name.toLowerCase().includes(q) ||
          (repo.description ?? '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') {
          return (
            b.stargazers_count - a.stargazers_count ||
            b.forks_count - a.forks_count
          );
        }
        if (sortBy === 'forks') {
          return b.forks_count - a.forks_count;
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return (
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
      });
  }, [repos, query, selectedLang, sortBy]);

  return (
    <section className="gh-explorer-section" aria-labelledby="gh-explorer-title">
      <div className="gh-explorer-header">
        <div>
          <h2 id="gh-explorer-title" className="gh-section-title">
            Repository Explorer
          </h2>
          <p className="gh-panel-sub">
            Showing {filteredRepos.length} of {repos.length} public repositories
          </p>
        </div>

        <div className="gh-explorer-controls">
          <div className="gh-search-wrap">
            <Search size={14} className="gh-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="gh-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories..."
              aria-label="Search repositories"
            />
          </div>

          <select
            className="gh-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort repositories"
          >
            <option value="updated">Sort: Recently Updated</option>
            <option value="stars">Sort: Most Stars</option>
            <option value="forks">Sort: Most Forks</option>
            <option value="name">Sort: Name (A–Z)</option>
          </select>
        </div>
      </div>

      <div className="gh-lang-filters" role="group" aria-label="Filter by language">
        {languages.map((lang) => (
          <button
            key={lang}
            type="button"
            className={`gh-filter-pill ${selectedLang === lang ? 'is-active' : ''}`}
            onClick={() => setSelectedLang(lang)}
          >
            {lang}
          </button>
        ))}
      </div>

      {filteredRepos.length > 0 ? (
        <div className="gh-repos-grid">
          {filteredRepos.map((repo) => (
            <article className="glass-panel gh-repo-card" key={repo.id}>
              <div className="gh-repo-top">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-repo-name"
                >
                  <span>{repo.name}</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                {repo.language && (
                  <span className="gh-lang-badge">{repo.language}</span>
                )}
              </div>

              <p className="gh-repo-desc">
                {repo.description || 'No description provided.'}
              </p>

              <div className="gh-repo-meta">
                <span className="gh-repo-stat">
                  <Star size={13} aria-hidden="true" />
                  {repo.stargazers_count}
                </span>
                <span className="gh-repo-stat">
                  <GitFork size={13} aria-hidden="true" />
                  {repo.forks_count}
                </span>
                <span className="gh-repo-updated mono">
                  {formatRelativeDate(repo.updated_at)}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cp-chart-empty">
          No repositories match the current search or language filter.
        </div>
      )}
    </section>
  );
}
