import { useCallback, useEffect, useMemo, useState } from 'react';
import { getCommandSuggestions } from '../utils/commandRegistry.js';

/**
 * Manages dynamic command suggestions, keyboard highlight navigation,
 * Tab completion, and Escape dismissal for the terminal input.
 */
export function useAutocomplete(inputValue, { enabled = true, limit = 6 } = {}) {
  const [dismissedForValue, setDismissedForValue] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const suggestions = useMemo(() => {
    if (!enabled) return [];
    const trimmed = inputValue.trim();
    if (!trimmed) return [];
    return getCommandSuggestions(trimmed, limit);
  }, [enabled, inputValue, limit]);

  const isOpen =
    suggestions.length > 0 && dismissedForValue !== inputValue;

  // Reset highlight whenever input text changes
  useEffect(() => {
    setSelectedIndex(-1);
    if (dismissedForValue !== null && dismissedForValue !== inputValue) {
      setDismissedForValue(null);
    }
  }, [inputValue, dismissedForValue]);

  const highlightNext = useCallback(() => {
    if (!isOpen || suggestions.length === 0) return false;
    setSelectedIndex((prev) =>
      prev < suggestions.length - 1 ? prev + 1 : 0
    );
    return true;
  }, [isOpen, suggestions.length]);

  const highlightPrev = useCallback(() => {
    if (!isOpen || suggestions.length === 0) return false;
    setSelectedIndex((prev) =>
      prev > 0 ? prev - 1 : suggestions.length - 1
    );
    return true;
  }, [isOpen, suggestions.length]);

  const closeSuggestions = useCallback(() => {
    setDismissedForValue(inputValue);
    setSelectedIndex(-1);
  }, [inputValue]);

  const getTabCompletion = useCallback(() => {
    if (suggestions.length === 0) return null;
    const targetIndex = selectedIndex >= 0 ? selectedIndex : 0;
    return suggestions[targetIndex]?.name ?? null;
  }, [suggestions, selectedIndex]);

  const getSelectedSuggestion = useCallback(() => {
    if (!isOpen || selectedIndex < 0) return null;
    return suggestions[selectedIndex] ?? null;
  }, [isOpen, selectedIndex, suggestions]);

  return {
    suggestions: isOpen ? suggestions : [],
    isOpen,
    selectedIndex,
    setSelectedIndex,
    highlightNext,
    highlightPrev,
    closeSuggestions,
    getTabCompletion,
    getSelectedSuggestion,
  };
}
