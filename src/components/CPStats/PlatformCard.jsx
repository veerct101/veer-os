import { ExternalLink, Info } from 'lucide-react';
import { AnimatedCounter } from '../Common/AnimatedCounter.jsx';
import { DataSourceBadge } from '../Common/DataSourceBadge.jsx';
import { formatTimestamp } from '../../utils/formatters.js';

export function PlatformCard({ platform }) {
  const {
    name,
    username,
    profileUrl,
    accent,
    source,
    fetchedAt,
    currentRating,
    maxRating,
    tierLabel,
    problemsSolved,
    contests,
    globalRank,
    ratingSource,
    note,
  } = platform;

  return (
    <article
      className="glass-panel cp-platform-card"
      style={{ '--platform-accent': accent }}
    >
      <div className="cp-card-header">
        <div>
          <span className="cp-platform-eyebrow mono">{name}</span>
          <h2 className="cp-platform-handle">@{username}</h2>
        </div>
        <DataSourceBadge source={source} timestamp={fetchedAt} />
      </div>

      <div className="cp-tier-row">
        <span className="cp-tier-pill">{tierLabel}</span>
        {fetchedAt && (
          <span className="cp-fetched-time mono">
            {formatTimestamp(fetchedAt)}
          </span>
        )}
      </div>

      <div className="cp-metrics-grid">
        <div className="cp-metric-box">
          <span className="cp-metric-label">
            Current Rating
            {ratingSource === 'baseline' && (
              <span className="cp-inline-tag">Baseline</span>
            )}
          </span>
          <strong className="cp-metric-value">
            <AnimatedCounter value={currentRating} />
          </strong>
        </div>

        <div className="cp-metric-box">
          <span className="cp-metric-label">Max Rating</span>
          <strong className="cp-metric-value">
            <AnimatedCounter value={maxRating} />
          </strong>
        </div>

        <div className="cp-metric-box">
          <span className="cp-metric-label">Problems Solved</span>
          <strong className="cp-metric-value">
            <AnimatedCounter value={problemsSolved} />
          </strong>
        </div>

        <div className="cp-metric-box">
          <span className="cp-metric-label">Contests</span>
          <strong className="cp-metric-value">
            <AnimatedCounter value={contests} />
          </strong>
        </div>
      </div>

      {typeof globalRank === 'number' && (
        <div className="cp-global-rank">
          <span className="cp-metric-label">Global Ranking</span>
          <span className="mono cp-rank-num">
            #<AnimatedCounter value={globalRank} />
          </span>
        </div>
      )}

      {note && (
        <p className="cp-card-note">
          <Info size={13} aria-hidden="true" />
          <span>{note}</span>
        </p>
      )}

      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="cp-profile-link"
      >
        <span>Open {name} Profile</span>
        <ExternalLink size={14} aria-hidden="true" />
      </a>
    </article>
  );
}
