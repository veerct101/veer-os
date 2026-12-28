import {
  AlertTriangle,
  ExternalLink,
  GitBranch,
  MapPin,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { useGitHubStats } from '../../hooks/useGitHubStats.js';
import { GITHUB_PROFILE_URL, GITHUB_USERNAME } from '../../services/githubService.js';
import { AnimatedCounter } from '../Common/AnimatedCounter.jsx';
import { DataSourceBadge } from '../Common/DataSourceBadge.jsx';
import { formatShortDate } from '../../utils/formatters.js';
import { ContributionActivity } from './ContributionActivity.jsx';
import { FeaturedRepos } from './FeaturedRepos.jsx';
import { RepoExplorer } from './RepoExplorer.jsx';
import './GitHubDashboard.css';

export function GitHubDashboard({ onBackToTerminal }) {
  const { data, loading, refreshing, error, refresh } = useGitHubStats();

  return (
    <div className="gh-dashboard">
      <div className="gh-toolbar-row">
        <span className="mono gh-toolbar-handle">
          ACCOUNT // @{GITHUB_USERNAME}
        </span>
        <div className="cp-header-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={refresh}
            disabled={loading || refreshing}
          >
            <RefreshCw
              size={13}
              className={refreshing ? 'spin-icon' : ''}
              aria-hidden="true"
            />
            <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
          </button>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span>Open GitHub</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      {loading && (
        <div className="gh-loading-stack" aria-label="Loading GitHub data">
          <div className="glass-panel gh-skeleton-banner" />
          <div className="gh-loading-grid">
            <div className="glass-panel cp-skeleton-card" />
            <div className="glass-panel cp-skeleton-card" />
          </div>
        </div>
      )}

      {!loading && error && !data && (
        <section className="glass-panel gh-error-panel" role="alert">
          <AlertTriangle size={22} className="gh-error-icon" aria-hidden="true" />
          <div>
            <h2 className="gh-error-title">GitHub Data Unavailable</h2>
            <p className="gh-error-text">{error}</p>
          </div>
          <button type="button" className="btn-primary" onClick={refresh}>
            Retry Fetch
          </button>
        </section>
      )}

      {!loading && data && (
        <>
          {data.warning && (
            <div className="gh-warning-banner" role="status">
              <AlertTriangle size={15} aria-hidden="true" />
              <span>{data.warning}</span>
            </div>
          )}

          {/* Profile Overview */}
          <section className="glass-panel gh-profile-card" aria-label="GitHub profile overview">
            <div className="gh-profile-identity">
              {data.profile.avatar_url && (
                <img
                  src={data.profile.avatar_url}
                  alt={`${data.profile.login} avatar`}
                  className="gh-avatar"
                />
              )}
              <div className="gh-profile-info">
                <div className="gh-profile-top-row">
                  <h2 className="gh-profile-name">
                    {data.profile.name || data.profile.login}
                  </h2>
                  <DataSourceBadge
                    source={data.source}
                    timestamp={data.fetchedAt}
                  />
                </div>
                <p className="gh-profile-handle mono">@{data.profile.login}</p>
                {data.profile.bio && (
                  <p className="gh-profile-bio">{data.profile.bio}</p>
                )}
                <div className="gh-profile-meta-row">
                  {data.profile.location && (
                    <span className="gh-meta-item">
                      <MapPin size={13} aria-hidden="true" />
                      {data.profile.location}
                    </span>
                  )}
                  <span className="gh-meta-item mono">
                    Joined {formatShortDate(data.profile.created_at)}
                  </span>
                </div>
              </div>
            </div>

            <div className="gh-profile-stats">
              <div className="gh-stat-box">
                <span className="cp-metric-label">Public Repos</span>
                <strong className="cp-metric-value">
                  <AnimatedCounter value={data.profile.public_repos} />
                </strong>
              </div>
              <div className="gh-stat-box">
                <span className="cp-metric-label">Followers</span>
                <strong className="cp-metric-value">
                  <AnimatedCounter value={data.profile.followers} />
                </strong>
              </div>
              <div className="gh-stat-box">
                <span className="cp-metric-label">Following</span>
                <strong className="cp-metric-value">
                  <AnimatedCounter value={data.profile.following} />
                </strong>
              </div>
            </div>
          </section>

          <ContributionActivity
            contributions={data.contributions}
            activityTrend={data.activityTrend}
            recentActivity={data.recentActivity}
            languages={data.languages}
          />

          <FeaturedRepos repos={data.featuredRepos} />

          <RepoExplorer repos={data.repos} />
        </>
      )}
    </div>
  );
}
