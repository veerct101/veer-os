import { ExternalLink, GitFork, Sparkles, Star } from 'lucide-react';
import { formatRelativeDate } from '../../utils/formatters.js';

export function FeaturedRepos({ repos }) {
  if (!repos || repos.length === 0) return null;

  return (
    <section className="gh-featured-section" aria-labelledby="gh-featured-title">
      <div className="gh-section-heading">
        <div>
          <span className="gh-section-eyebrow mono">
            <Sparkles size={13} aria-hidden="true" />
            Prioritized Highlights
          </span>
          <h2 id="gh-featured-title" className="gh-section-title">
            Featured Repositories
          </h2>
        </div>
      </div>

      <div className="gh-featured-grid">
        {repos.map((repo) => (
          <article className="glass-panel gh-repo-card is-featured" key={repo.id}>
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
              {repo.description || 'No repository description provided.'}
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
                Updated {formatRelativeDate(repo.updated_at)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
