import { ArrowLeft, Layers, Terminal } from 'lucide-react';
import './ModulePending.css';

export function ModulePending({
  module,
  onBackToOverview,
  onBackToTerminal,
}) {
  const Icon = module.icon ?? Layers;

  return (
    <section
      className="glass-panel module-pending"
      aria-labelledby="module-pending-title"
    >
      <div className="module-pending-header">
        <div className="module-pending-icon" aria-hidden="true">
          <Icon size={22} />
        </div>
        <span className="module-pending-badge">Not Yet Implemented</span>
      </div>

      <h2 id="module-pending-title" className="module-pending-title">
        {module.label}
      </h2>

      <p className="module-pending-description">{module.description}</p>

      <div className="module-pending-meta">
        <div className="module-pending-meta-item">
          <span className="meta-key">Route Path</span>
          <code className="meta-val">{module.path}</code>
        </div>
        <div className="module-pending-meta-item">
          <span className="meta-key">Planned Command</span>
          <code className="meta-val">
            <Terminal size={13} aria-hidden="true" />
            {module.command}
          </code>
        </div>
      </div>

      <p className="module-pending-note">
        This slot is reserved in the VEER.OS shell so the module can be plugged
        in during its dedicated task without redesigning the layout.
      </p>

      <div className="module-pending-actions">
        {onBackToTerminal && (
          <button
            type="button"
            className="module-pending-action"
            onClick={onBackToTerminal}
          >
            <Terminal size={15} aria-hidden="true" />
            <span>Back to Terminal</span>
          </button>
        )}

        <button
          type="button"
          className="module-pending-action is-secondary"
          onClick={onBackToOverview}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Return to Overview</span>
        </button>
      </div>
    </section>
  );
}
