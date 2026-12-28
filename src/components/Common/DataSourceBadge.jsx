import './DataSourceBadge.css';

const SOURCE_LABELS = {
  live: 'Live API',
  cached: 'Last Fetched',
  baseline: 'Supplied Baseline',
  mixed: 'Live + Baseline',
};

export function DataSourceBadge({ source = 'baseline', label, timestamp }) {
  const text = label ?? SOURCE_LABELS[source] ?? 'Supplied Baseline';

  return (
    <span
      className={`data-source-badge source-${source}`}
      title={timestamp ? `Updated: ${new Date(timestamp).toLocaleString()}` : text}
    >
      <span className="source-dot" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
