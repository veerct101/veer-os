import { useCallback, useRef, useState } from 'react';

/**
 * Maintains session command history and supports ArrowUp/ArrowDown traversal
 * while preserving the user's unsent draft input.
 */
export function useCommandHistory(maxEntries = 100) {
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1); // -1 means currently editing draft
  const draftRef = useRef('');

  const pushCommand = useCallback(
    (command) => {
      const cleaned = String(command ?? '').trim();
      if (!cleaned) return;

      setHistory((prev) => {
        if (prev[prev.length - 1] === cleaned) return prev;
        const next = [...prev, cleaned];
        return next.length > maxEntries ? next.slice(next.length - maxEntries) : next;
      });
      setCursor(-1);
      draftRef.current = '';
    },
    [maxEntries]
  );

  const navigateUp = useCallback(
    (currentInput) => {
      if (history.length === 0) return null;

      if (cursor === -1) {
        draftRef.current = currentInput;
        const nextCursor = history.length - 1;
        setCursor(nextCursor);
        return history[nextCursor];
      }

      if (cursor > 0) {
        const nextCursor = cursor - 1;
        setCursor(nextCursor);
        return history[nextCursor];
      }

      return history[0];
    },
    [history, cursor]
  );

  const navigateDown = useCallback(() => {
    if (cursor === -1) return null;

    if (cursor < history.length - 1) {
      const nextCursor = cursor + 1;
      setCursor(nextCursor);
      return history[nextCursor];
    }

    setCursor(-1);
    return draftRef.current;
  }, [history, cursor]);

  const resetCursor = useCallback(() => {
    setCursor(-1);
    draftRef.current = '';
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    setCursor(-1);
    draftRef.current = '';
  }, []);

  return {
    history,
    isBrowsingHistory: cursor !== -1,
    pushCommand,
    navigateUp,
    navigateDown,
    resetCursor,
    clearHistory,
  };
}
