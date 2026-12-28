import { useCallback, useEffect, useState } from 'react';
import { fetchAllCPStats } from '../services/cpService.js';

export function useCPStats() {
  const [platforms, setPlatforms] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const data = await fetchAllCPStats();
      setPlatforms(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load(false);
  }, [load]);

  return {
    platforms,
    loading,
    refreshing,
    refresh: () => load(true),
  };
}
