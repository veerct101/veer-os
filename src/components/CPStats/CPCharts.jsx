import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatNumber } from '../../utils/formatters.js';

function RatingHistoryTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  const deltaSign = point.delta >= 0 ? '+' : '';

  return (
    <div className="cp-chart-tooltip">
      <p className="tooltip-title">{point.contestName}</p>
      <p className="tooltip-row">
        <span>Rating:</span>
        <strong className="accent-green">{point.rating}</strong>
        {typeof point.delta === 'number' && (
          <span className={point.delta >= 0 ? 'delta-up' : 'delta-down'}>
            ({deltaSign}
            {point.delta})
          </span>
        )}
      </p>
      {point.rank && (
        <p className="tooltip-row">
          <span>Rank:</span>
          <strong>#{formatNumber(point.rank)}</strong>
        </p>
      )}
      {point.date && <p className="tooltip-date">{point.date}</p>}
    </div>
  );
}

function ComparisonTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="cp-chart-tooltip">
      <p className="tooltip-title">{item.platform}</p>
      <p className="tooltip-row">
        <span>Rating:</span>
        <strong>{item.rating}</strong>
      </p>
      <p className="tooltip-date">{item.sourceLabel}</p>
    </div>
  );
}

export function CPCharts({ platforms }) {
  const { codeforces, leetcode, codechef } = platforms;

  const historyOptions = [
    {
      id: 'codeforces',
      label: 'Codeforces',
      data: codeforces.ratingHistory ?? [],
      color: '#38bdf8',
      source: codeforces.source,
    },
    ...(leetcode.ratingHistory?.length
      ? [
          {
            id: 'leetcode',
            label: 'LeetCode',
            data: leetcode.ratingHistory,
            color: '#ffa116',
            source: leetcode.source,
          },
        ]
      : []),
    ...(codechef.ratingHistory?.length
      ? [
          {
            id: 'codechef',
            label: 'CodeChef',
            data: codechef.ratingHistory,
            color: '#f5b942',
            source: codechef.source,
          },
        ]
      : []),
  ];

  const [selectedChartId, setSelectedChartId] = useState('codeforces');
  const activeHistory =
    historyOptions.find((h) => h.id === selectedChartId) ?? historyOptions[0];

  const comparisonData = [
    ...(typeof leetcode.currentRating === 'number'
      ? [
          {
            platform: 'LeetCode',
            rating: leetcode.currentRating,
            fill: '#ffa116',
            sourceLabel:
              leetcode.ratingSource === 'live'
                ? 'Live API'
                : 'Supplied Baseline',
          },
        ]
      : []),
    ...(typeof codeforces.currentRating === 'number'
      ? [
          {
            platform: 'CF Current',
            rating: codeforces.currentRating,
            fill: '#38bdf8',
            sourceLabel:
              codeforces.source === 'live' ? 'Live API' : 'Last Fetched',
          },
        ]
      : []),
    ...(typeof codeforces.maxRating === 'number'
      ? [
          {
            platform: 'CF Max',
            rating: codeforces.maxRating,
            fill: '#818cf8',
            sourceLabel:
              codeforces.source === 'live' ? 'Live API' : 'Supplied Baseline',
          },
        ]
      : []),
    ...(typeof codechef.currentRating === 'number'
      ? [
          {
            platform: 'CodeChef',
            rating: codechef.currentRating,
            fill: '#f5b942',
            sourceLabel: 'Live API',
          },
        ]
      : []),
  ];

  const lcDiff = leetcode.difficultyBreakdown;
  const difficultyData = lcDiff
    ? [
        { name: 'Easy', solved: lcDiff.easy, fill: '#10b981' },
        { name: 'Medium', solved: lcDiff.medium, fill: '#f5b942' },
        { name: 'Hard', solved: lcDiff.hard, fill: '#f87171' },
      ]
    : [];

  return (
    <div className="cp-charts-grid">
      {/* Rating Progression Chart */}
      <section className="glass-panel cp-chart-card cp-chart-wide">
        <div className="cp-chart-header">
          <div>
            <h3 className="cp-chart-title">Rating Progression</h3>
            <p className="cp-chart-subtitle">
              Contest-by-contest rating trajectory ({activeHistory.label})
            </p>
          </div>

          <div className="cp-chart-tabs" role="tablist">
            {historyOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={activeHistory.id === opt.id}
                className={`cp-tab-btn ${
                  activeHistory.id === opt.id ? 'is-active' : ''
                }`}
                onClick={() => setSelectedChartId(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {activeHistory.data.length > 0 ? (
          <div className="cp-chart-box">
            <ResponsiveContainer width="100%" height={270}>
              <AreaChart
                data={activeHistory.data}
                margin={{ top: 10, right: 14, left: -12, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="cpRatingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={activeHistory.color}
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="95%"
                      stopColor={activeHistory.color}
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="rgba(152, 170, 179, 0.1)"
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="date"
                  tick={{ fill: '#5d707a', fontSize: 11 }}
                  axisLine={{ stroke: 'rgba(152, 170, 179, 0.16)' }}
                  tickLine={false}
                  minTickGap={26}
                />
                <YAxis
                  domain={['dataMin - 80', 'dataMax + 80']}
                  tick={{ fill: '#5d707a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<RatingHistoryTooltip />} />
                <Area
                  type="monotone"
                  dataKey="rating"
                  stroke={activeHistory.color}
                  strokeWidth={2.2}
                  fill="url(#cpRatingGrad)"
                  activeDot={{ r: 5, fill: '#39ff14', stroke: '#06080a' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="cp-chart-empty">
            No live contest rating history available for {activeHistory.label}{' '}
            right now.
          </div>
        )}
      </section>

      {/* Platform Comparison Chart */}
      <section className="glass-panel cp-chart-card">
        <div className="cp-chart-header">
          <div>
            <h3 className="cp-chart-title">Platform Rating Comparison</h3>
            <p className="cp-chart-subtitle">
              Numeric ratings across platforms (CodeChef tier: {codechef.tierLabel})
            </p>
          </div>
        </div>

        {comparisonData.length > 0 ? (
          <div className="cp-chart-box">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={comparisonData}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="rgba(152, 170, 179, 0.1)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="platform"
                  tick={{ fill: '#98aab3', fontSize: 11 }}
                  axisLine={{ stroke: 'rgba(152, 170, 179, 0.16)' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#5d707a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={<ComparisonTooltip />}
                  cursor={{ fill: 'rgba(57, 255, 20, 0.05)' }}
                />
                <Bar dataKey="rating" radius={[6, 6, 0, 0]} maxBarSize={54}>
                  {comparisonData.map((entry) => (
                    <Cell key={entry.platform} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="cp-chart-empty">
            No numeric ratings available to compare.
          </div>
        )}
      </section>

      {/* LeetCode Difficulty Breakdown */}
      <section className="glass-panel cp-chart-card">
        <div className="cp-chart-header">
          <div>
            <h3 className="cp-chart-title">LeetCode Problem Distribution</h3>
            <p className="cp-chart-subtitle">
              Solved breakdown by difficulty ({leetcode.username})
            </p>
          </div>
        </div>

        {difficultyData.length > 0 ? (
          <div className="cp-chart-box">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={difficultyData}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="rgba(152, 170, 179, 0.1)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#98aab3', fontSize: 11 }}
                  axisLine={{ stroke: 'rgba(152, 170, 179, 0.16)' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#5d707a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(57, 255, 20, 0.05)' }}
                  contentStyle={{
                    background: 'rgba(8, 12, 16, 0.96)',
                    border: '1px solid rgba(57, 255, 20, 0.25)',
                    borderRadius: '8px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="solved" radius={[6, 6, 0, 0]} maxBarSize={58}>
                  {difficultyData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="cp-chart-empty">
            LeetCode difficulty breakdown is unavailable right now.
          </div>
        )}
      </section>
    </div>
  );
}
