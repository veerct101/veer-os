import { AnimatePresence, motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { TerminalWindow } from './TerminalWindow.jsx';
import './TerminalDock.css';

/**
 * Persistent Quick Terminal dock accessible while browsing any dashboard.
 * Shares the exact same session state as the full Terminal view.
 */
export function TerminalDock({ session, onOpenFullTerminal }) {
  return (
    <div className="terminal-dock-root">
      <AnimatePresence>
        {session.isDockOpen && (
          <motion.div
            className="terminal-dock-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <TerminalWindow
              session={session}
              compact
              onExpandToFull={() => {
                session.setIsDockOpen(false);
                onOpenFullTerminal();
              }}
              onCloseDock={() => session.setIsDockOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`terminal-dock-fab ${session.isDockOpen ? 'is-open' : ''}`}
        onClick={session.toggleDock}
        aria-expanded={session.isDockOpen}
        aria-label={
          session.isDockOpen ? 'Hide quick terminal' : 'Open quick terminal'
        }
        title="Quick Terminal (Ctrl+`)"
      >
        <Terminal size={17} aria-hidden="true" />
        <span>{session.isDockOpen ? 'Hide Terminal' : 'Terminal'}</span>
      </button>
    </div>
  );
}
