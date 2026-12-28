import { useCallback, useState } from 'react';
import { getModuleById } from '../data/modules.js';

/**
 * Coordinates OS dashboard navigation between Sidebar, WelcomeView,
 * and Terminal command execution.
 */
export function useDashboardNav(initialModuleId = 'terminal') {
  const [activeModuleId, setActiveModuleId] = useState(initialModuleId);
  const [previousModuleId, setPreviousModuleId] = useState(null);

  const navigateTo = useCallback((nextId) => {
    const resolved = getModuleById(nextId).id;
    setActiveModuleId((current) => {
      if (current !== resolved) {
        setPreviousModuleId(current);
      }
      return resolved;
    });
  }, []);

  const returnToTerminal = useCallback(() => {
    navigateTo('terminal');
  }, [navigateTo]);

  const returnToOverview = useCallback(() => {
    navigateTo('overview');
  }, [navigateTo]);

  const activeModule = getModuleById(activeModuleId);

  return {
    activeModuleId,
    activeModule,
    previousModuleId,
    isTerminalView: activeModuleId === 'terminal',
    navigateTo,
    returnToTerminal,
    returnToOverview,
  };
}
