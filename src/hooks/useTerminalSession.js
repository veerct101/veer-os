import { useCallback, useRef, useState } from 'react';
import { processCommand } from '../utils/commandProcessor.js';
import { useCommandHistory } from './useCommandHistory.js';

function createEntryId(prefix = 'entry') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Holds shared terminal session state (entries, history, Matrix mode,
 * docked drawer visibility) so navigating between dashboards preserves context.
 */
export function useTerminalSession({ onNavigate }) {
  const [entries, setEntries] = useState([]);
  const [matrixEnabled, setMatrixEnabled] = useState(false);
  const [isDockOpen, setIsDockOpen] = useState(false);
  const [bootPlayed, setBootPlayed] = useState(false);
  const lastFactRef = useRef(null);

  const commandHistory = useCommandHistory();

  const executeCommand = useCallback(
    (rawInput) => {
      const result = processCommand(rawInput, {
        matrixEnabled,
        lastFact: lastFactRef.current,
      });

      if (result.status === 'noop') return result;

      commandHistory.pushCommand(result.command);

      if (result.lastFact) {
        lastFactRef.current = result.lastFact;
      }

      if (result.effect?.kind === 'clear') {
        setEntries([]);
        return result;
      }

      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });

      setEntries((prev) => [
        ...prev,
        {
          id: createEntryId(),
          command: result.command,
          timestamp,
          status: result.status,
          kind: result.kind ?? 'standard',
          groups: result.groups ?? null,
          lines: result.lines ?? [],
        },
      ]);

      if (result.effect?.kind === 'toggleMatrix') {
        setMatrixEnabled(result.effect.value);
      }

      if (result.effect?.kind === 'navigate' && onNavigate) {
        onNavigate(result.effect.target);
        if (result.effect.target === 'terminal') {
          setIsDockOpen(false);
        }
      }

      return result;
    },
    [commandHistory, matrixEnabled, onNavigate]
  );

  const clearOutput = useCallback(() => {
    setEntries([]);
  }, []);

  const resetTerminal = useCallback(() => {
    setEntries([]);
    setBootPlayed(false);
    commandHistory.resetCursor();
  }, [commandHistory]);

  const toggleMatrix = useCallback(() => {
    setMatrixEnabled((prev) => !prev);
  }, []);

  const toggleDock = useCallback(() => {
    setIsDockOpen((prev) => !prev);
  }, []);

  return {
    entries,
    matrixEnabled,
    isDockOpen,
    bootPlayed,
    setBootPlayed,
    setIsDockOpen,
    toggleDock,
    toggleMatrix,
    executeCommand,
    clearOutput,
    resetTerminal,
    commandHistory,
  };
}
