import { LayoutGrid } from 'lucide-react';
import { APP_META } from '../../data/modules.js';
import './TopBar.css';

export function TopBar({
  isOnline,
  matrixEnabled = false,
  onToggleMatrix,
  onReplayBoot,
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button
          type="button"
          className="topbar-brand"
          onClick={onReplayBoot}
          title="VEER.OS"
        >
          <span className="topbar-v-badge" aria-hidden="true">
            V
          </span>
          <span className="topbar-brand-name">
            VEER<span className="accent-green">.OS</span>
          </span>
        </button>

        <div className="topbar-status" role="status" aria-live="polite">
          <span
            className={`topbar-status-dot ${isOnline ? 'is-online' : 'is-offline'}`}
            aria-hidden="true"
          />
          <span className="mono">
            {isOnline ? 'SYSTEM ONLINE' : 'SYSTEM OFFLINE'} // {APP_META.location}
          </span>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className={`topbar-square-btn ${matrixEnabled ? 'is-active' : ''}`}
            onClick={onToggleMatrix}
            title="Toggle Matrix visual mode"
            aria-pressed={matrixEnabled}
            aria-label="Toggle Matrix visual mode"
          >
            <LayoutGrid size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
