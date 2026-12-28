import { RefreshCw, Terminal, Trophy } from 'lucide-react';
import { useCPStats } from '../../hooks/useCPStats.js';
import { DataSourceBadge } from '../Common/DataSourceBadge.jsx';
import { PlatformCard } from './PlatformCard.jsx';
import { CPCharts } from './CPCharts.jsx';
import './CPDashboard.css';

export function CPDashboard({ onBackToTerminal }) {
  const { platforms, loading, refreshing, refresh } = useCPStats();

  return (
    <div className="cp-dashboard">
      <div className="cp-legend-bar" aria-label="Data provenance legend">
        <span className="cp-legend-label mono">SOURCE:</span>
        <DataSourceBadge source="live" />
        <DataSourceBadge source="mixed" />
        <DataSourceBadge source="cached" />
        <DataSourceBadge source="baseline" />

        <button
          type="button"
          className="btn-secondary cp-refresh-btn"
          onClick={refresh}
          disabled={loading || refreshing}
        >
          <RefreshCw
            size={13}
            className={refreshing ? 'spin-icon' : ''}
            aria-hidden="true"
          />
          <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
        </button>
      </div>

      {loading ? (
        <div className="cp-loading-grid" aria-label="Loading CP statistics">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass-panel cp-skeleton-card" />
          ))}
        </div>
      ) : (
        <>
          <section className="cp-cards-grid" aria-label="Platform profiles">
            <PlatformCard platform={platforms.leetcode} />
            <PlatformCard platform={platforms.codeforces} />
            <PlatformCard platform={platforms.codechef} />
          </section>

          <CPCharts platforms={platforms} />
        </>
      )}
    </div>
  );
}
