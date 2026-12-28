import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export function TerminalOutput({
  entries,
  bootPlayed,
  onBootFinish,
  onRunCommand,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!bootPlayed) {
      onBootFinish?.();
    }
  }, [bootPlayed, onBootFinish]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [entries.length]);

  return (
    <div
      className="terminal-output"
      role="log"
      aria-live="polite"
      aria-label="Terminal output"
    >
      <div className="terminal-init-block">
        <p className="terminal-entry-header">
          <span className="prompt-prefix">root@veer:~$</span>
          <span className="terminal-init-cmd">./init --portfolio</span>
        </p>
        <div className="terminal-init-lines">
          <p>Welcome, visitor. Identity verified.</p>
          <p>
            Type{' '}
            <button
              type="button"
              className="inline-cmd-link"
              onClick={() => onRunCommand('help')}
            >
              help
            </button>{' '}
            to explore the system.
          </p>
        </div>
      </div>

      {entries.length > 0 && (
        <div className="terminal-entries">
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              className="terminal-entry"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              <div className="terminal-entry-header">
                <span className="prompt-prefix">root@veer:~$</span>
                <span className="terminal-entry-cmd">{entry.command}</span>
              </div>

              {entry.kind === 'help' && entry.groups && (
                <div className="terminal-help-grid">
                  {entry.groups.map((group) => (
                    <div className="terminal-help-group" key={group.category}>
                      <p className="terminal-help-category">{group.category}</p>
                      <div className="terminal-help-list">
                        {group.commands.map((cmd) => (
                          <button
                            type="button"
                            key={cmd.name}
                            className="terminal-help-row"
                            onClick={() => onRunCommand(cmd.name)}
                          >
                            <code className="terminal-help-name">
                              {cmd.name}
                            </code>
                            <span className="terminal-help-desc">
                              {cmd.description}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {entry.lines.length > 0 && (
                <div className="terminal-entry-lines">
                  {entry.lines.map((line, index) => (
                    <p
                      key={`${entry.id}-line-${index}`}
                      className={`terminal-line line-${line.type ?? 'text'}`}
                    >
                      {line.text}
                    </p>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
