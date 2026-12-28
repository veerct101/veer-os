import './StatusIndicator.css';

export function StatusIndicator({ status = 'online', label, compact = false }) {
  const displayLabel =
    label ?? (status === 'online' ? 'System Online' : 'Offline');

  return (
    <span
      className={`status-indicator status-${status} ${compact ? 'is-compact' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="status-dot" aria-hidden="true" />
      <span className="status-label">{displayLabel}</span>
    </span>
  );
}
