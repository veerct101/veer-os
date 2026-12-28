import { Compass, Play, X } from 'lucide-react';
import { getCommandsByCategory } from '../../utils/commandRegistry.js';

const COMMAND_GROUPS = getCommandsByCategory();

/**
 * Clickable Command Explorer panel for visitors unfamiliar with CLI workflows.
 */
export function CommandExplorer({ onRunCommand, onClose }) {
  return (
    <aside className="command-explorer" aria-label="Command Explorer">
      <div className="explorer-header">
        <div className="explorer-title-row">
          <Compass size={15} aria-hidden="true" />
          <h2 className="explorer-title">Command Explorer</h2>
        </div>
        {onClose && (
          <button
            type="button"
            className="explorer-close-btn"
            onClick={onClose}
            aria-label="Close Command Explorer"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <p className="explorer-hint">
        Click any command below to run it directly inside the terminal.
      </p>

      <div className="explorer-groups">
        {COMMAND_GROUPS.map((group) => (
          <div className="explorer-group" key={group.category}>
            <p className="explorer-group-label">{group.category}</p>
            <ul className="explorer-list">
              {group.commands.map((cmd) => (
                <li key={cmd.name}>
                  <button
                    type="button"
                    className="explorer-cmd-btn"
                    onClick={() => onRunCommand(cmd.name)}
                  >
                    <div className="explorer-cmd-top">
                      <code className="explorer-cmd-name">{cmd.name}</code>
                      <Play
                        size={11}
                        className="explorer-play-icon"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="explorer-cmd-desc">
                      {cmd.description}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
