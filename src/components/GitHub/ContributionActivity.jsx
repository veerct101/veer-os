import { Activity, ExternalLink } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatRelativeDate } from '../../utils/formatters.js';

export function ContributionActivity({
  contributions,
  activityTrend,
  recentActivity,
  languages,
}) {
  return (
    <section className="gh-activity-section" aria-label="Contribution activity">
      <div className="gh-activity-grid">
        {/* Heatmap */}
        <article className="glass-panel gh-panel gh-panel-wide">
          <div className="gh-panel-header">
            <div>
              <h2 className="gh-panel-title">Contribution Graph</h2>
              <p className="gh-panel-sub">
                Source: {contributions.sourceLabel} · {contributions.total}{' '}
                recorded contributions/events
              </p>
            </div>
          </div>

          <div className="gh-heatmap-scroll">
            <div className="gh-heatmap-grid" role="grid" aria-label="Contribution activity grid">
              {contributions.cells.map((cell) => (
                <div
                  key={cell.date}
                  className={`gh-heat-cell level-${cell.level}`}
                  title={`${cell.date}: ${cell.count} contribution${cell.count === 1 ? '' : 's'}`}
                />
              ))}
            </div>
          </div>

          <div className="gh-heatmap-legend">
            <span>Less</span>
            <span className="gh-heat-cell level-0" />
            <span className="gh-heat-cell level-1" />
            <span className="gh-heat-cell level-2" />
            <span className="gh-heat-cell level-3" />
            <span className="gh-heat-cell level-4" />
            <span>More</span>
          </div>
        </article>

        {/* Contribution Trend */}
        <article className="glass-panel gh-panel">
          <div className="gh-panel-header">
            <div>
              <h2 className="gh-panel-title">Activity Trend</h2>
              <p className="gh-panel-sub">Weekly public event volume</p>
            </div>
          </div>

          {activityTrend.length > 0 ? (
            <div className="gh-chart-box">
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart
                  data={activityTrend}
                  margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="ghTrendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f5b942" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#f5b942" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="rgba(152, 170, 179, 0.1)"
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#5d707a', fontSize: 11 }}
                    axisLine={{ stroke: 'rgba(152, 170, 179, 0.16)' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: '#5d707a', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(8, 12, 16, 0.96)',
                      border: '1px solid rgba(57, 255, 20, 0.25)',
                      borderRadius: '8px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="events"
                    stroke="#f5b942"
                    strokeWidth={2}
                    fill="url(#ghTrendGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="cp-chart-empty">
              No recent public events recorded.
            </div>
          )}
        </article>

        {/* Repository Languages */}
        <article className="glass-panel gh-panel">
          <div className="gh-panel-header">
            <div>
              <h2 className="gh-panel-title">Top Languages</h2>
              <p className="gh-panel-sub">Across public repositories</p>
            </div>
          </div>

          {languages.length > 0 ? (
            <div className="gh-chart-box">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={languages}
                  margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke="rgba(152, 170, 179, 0.1)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="language"
                    tick={{ fill: '#98aab3', fontSize: 11 }}
                    axisLine={{ stroke: 'rgba(152, 170, 179, 0.16)' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: '#5d707a', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(0, 229, 255, 0.06)' }}
                    contentStyle={{
                      background: 'rgba(8, 12, 16, 0.96)',
                      border: '1px solid rgba(0, 229, 255, 0.25)',
                      borderRadius: '8px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar
                    dataKey="count"
                    fill="#38bdf8"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={42}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="cp-chart-empty">
              No repository languages detected.
            </div>
          )}
        </article>

        {/* Recent Public Activity Feed */}
        <article className="glass-panel gh-panel gh-panel-wide">
          <div className="gh-panel-header">
            <div>
              <h2 className="gh-panel-title">Recent Activity</h2>
              <p className="gh-panel-sub">
                Latest public events from GitHub API
              </p>
            </div>
          </div>

          {recentActivity.length > 0 ? (
            <ul className="gh-activity-list">
              {recentActivity.map((item) => (
                <li className="gh-activity-item" key={item.id}>
                  <Activity
                    size={14}
                    className="gh-activity-icon"
                    aria-hidden="true"
                  />
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gh-activity-summary"
                  >
                    <span>{item.summary}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <span className="gh-activity-time mono">
                    {formatRelativeDate(item.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="cp-chart-empty">
              No recent public activity available.
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
