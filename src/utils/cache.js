const CACHE_PREFIX = 'veer_os_cache_v1:';

export function readCache(key, maxAgeMs = Infinity) {
  try {
    const raw = window.localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.fetchedAt !== 'number') return null;

    const age = Date.now() - parsed.fetchedAt;
    if (age > maxAgeMs) return null;

    return parsed;
  } catch {
    return null;
  }
}

export function writeCache(key, data) {
  try {
    const payload = {
      data,
      fetchedAt: Date.now(),
    };
    window.localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(payload));
    return payload.fetchedAt;
  } catch {
    return Date.now();
  }
}
