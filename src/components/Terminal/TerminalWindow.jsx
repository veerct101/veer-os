import { useCallback, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { APP_META } from '../../data/modules.js';
import { getPublicCommands } from '../../utils/commandRegistry.js';
import { TerminalOutput } from './TerminalOutput.jsx';
import { TerminalInput } from './TerminalInput.jsx';
import './TerminalWindow.css';

const EXPLORER_COMMANDS = getPublicCommands().filter(
  (cmd) => !['clear', 'home', 'whoami', 'random', 'matrix', 'sudo hire-me'].includes(cmd.name)
);

export function TerminalWindow({ session }) {
  const inputRef = useRef(null);

  // `/` keyboard shortcut focuses the terminal input (when not already typing in an input)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== '/') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const focusInput = useCallback(() => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const handleRunCommand = useCallback(
    (cmd) => {
      session.executeCommand(cmd);
      inputRef.current?.focus({ preventScroll: true });
    },
    [session]
  );

  return (
    <section
      className="terminal-editorial-wrap"
      aria-label="VEER.OS Interactive Terminal"
    >
      <div className="terminal-shell">
        <header className="terminal-window-bar">
          <div className="terminal-window-left">
            <div className="terminal-window-dots" aria-hidden="true">
              <button
                type="button"
                className="win-dot dot-red"
                onClick={session.clearOutput}
                title="Clear terminal"
                tabIndex={-1}
              />
              <button
                type="button"
                className="win-dot dot-amber"
                onClick={session.resetTerminal}
                title="Reset session"
                tabIndex={-1}
              />
              <span className="win-dot dot-green" />
            </div>

            <span className="terminal-window-title mono">
              <TerminalIcon size={13} aria-hidden="true" />
              <span>{APP_META.promptHost}:~</span>
            </span>
          </div>

          <div className="terminal-window-meta mono">
            <span>interactive shell</span>
            <span className="accent-green">{APP_META.version}</span>
          </div>
        </header>

        <div className="terminal-scroll-area" onClick={focusInput}>
          <TerminalOutput
            entries={session.entries}
            bootPlayed={session.bootPlayed}
            onBootFinish={() => session.setBootPlayed(true)}
            onRunCommand={handleRunCommand}
          />
        </div>

        <TerminalInput
          ref={inputRef}
          onExecute={handleRunCommand}
          commandHistory={session.commandHistory}
        />
      </div>

      {/* Inline Command Explorer Strip */}
      <div className="terminal-explorer-strip">
        <span className="explorer-strip-label mono">COMMAND EXPLORER</span>

        <div className="explorer-strip-buttons">
          {EXPLORER_COMMANDS.map((cmd) => (
            <button
              key={cmd.name}
              type="button"
              className="explorer-strip-btn mono"
              onClick={() => handleRunCommand(cmd.name)}
              title={cmd.description}
            >
              {cmd.name}
            </button>
          ))}
        </div>

        <div className="explorer-strip-hints mono">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> history
          </span>
          <span>
            <kbd>/</kbd> focus
          </span>
        </div>
      </div>
    </section>
  );
}
