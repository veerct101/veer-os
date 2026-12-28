import { CP_PROFILES } from '../data/cpProfiles.js';
import { readCache, writeCache } from '../utils/cache.js';

const REQUEST_TIMEOUT_MS = 7000;

async function fetchJson(url, timeoutMs = REQUEST_TIMEOUT_MS) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

function capitalizeRank(rank) {
  if (!rank) return 'Unrated';
  return String(rank)
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function fetchCodeforcesStats() {
  const meta = CP_PROFILES.codeforces;
  const cacheKey = `cp_codeforces_${meta.username}`;

  try {
    const [infoRes, ratingRes] = await Promise.all([
      fetchJson(
        `https://codeforces.com/api/user.info?handles=${encodeURIComponent(meta.username)}`
      ),
      fetchJson(
        `https://codeforces.com/api/user.rating?handle=${encodeURIComponent(meta.username)}`
      ),
    ]);

    if (infoRes.status !== 'OK' || !Array.isArray(infoRes.result) || !infoRes.result[0]) {
      throw new Error('Unexpected Codeforces user.info payload');
    }

    const user = infoRes.result[0];
    const historyRaw = ratingRes.status === 'OK' && Array.isArray(ratingRes.result)
      ? ratingRes.result
      : [];

    // Optional quick solved-count fetch with short timeout so it never blocks the dashboard
    let problemsSolved = null;
    try {
      const statusRes = await fetchJson(
        `https://codeforces.com/api/user.status?handle=${encodeURIComponent(meta.username)}&from=1&count=1000`,
        4500
      );
      if (statusRes.status === 'OK' && Array.isArray(statusRes.result)) {
        const solvedSet = new Set();
        for (const sub of statusRes.result) {
          if (sub.verdict === 'OK' && sub.problem) {
            solvedSet.add(`${sub.problem.contestId ?? 'g'}-${sub.problem.index}`);
          }
        }
        problemsSolved = solvedSet.size;
      }
    } catch {
      problemsSolved = null;
    }

    const ratingHistory = historyRaw.map((item, idx) => ({
      index: idx + 1,
      contestId: item.contestId,
      contestName: item.contestName,
      rank: item.rank,
      oldRating: item.oldRating,
      rating: item.newRating,
      delta: item.newRating - item.oldRating,
      date: new Date(item.ratingUpdateTimeSeconds * 1000).toLocaleDateString(
        'en-US',
        { month: 'short', day: 'numeric', year: '2-digit' }
      ),
      timestamp: item.ratingUpdateTimeSeconds * 1000,
    }));

    const data = {
      ...meta,
      source: 'live',
      fetchedAt: Date.now(),
      avatar: user.titlePhoto || user.avatar || null,
      currentRating: typeof user.rating === 'number' ? user.rating : null,
      maxRating: typeof user.maxRating === 'number' ? user.maxRating : meta.baseline.maxRating,
      tierLabel: capitalizeRank(user.rank || meta.baseline.tierLabel),
      maxTierLabel: capitalizeRank(user.maxRank),
      problemsSolved,
      contests: ratingHistory.length,
      globalRank: null, // Codeforces user.info does not expose global standing rank
      ratingHistory,
      ratingSource: 'live',
      note:
        problemsSolved === null
          ? 'Live profile and contest history from Codeforces API. Submissions endpoint timed out for solved count.'
          : 'Live profile, solved count, and contest history from Codeforces official API.',
    };

    writeCache(cacheKey, data);
    return data;
  } catch (err) {
    const cached = readCache(cacheKey);
    if (cached?.data) {
      return {
        ...cached.data,
        source: 'cached',
        fetchedAt: cached.fetchedAt,
        error: `Live Codeforces fetch failed (${err.message}). Showing last successfully fetched data.`,
      };
    }

    return {
      ...meta,
      source: 'baseline',
      fetchedAt: null,
      currentRating: meta.baseline.currentRating,
      maxRating: meta.baseline.maxRating,
      tierLabel: meta.baseline.tierLabel,
      problemsSolved: null,
      contests: null,
      globalRank: null,
      ratingHistory: [],
      ratingSource: 'baseline',
      error: `Codeforces API unavailable (${err.message}). Showing supplied baseline.`,
      note: meta.baseline.note,
    };
  }
}

export async function fetchLeetCodeStats() {
  const meta = CP_PROFILES.leetcode;
  const cacheKey = `cp_leetcode_${meta.username}`;

  try {
    const stats = await fetchJson(
      `https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(meta.username)}`
    );

    if (typeof stats.totalSolved !== 'number') {
      throw new Error('Invalid LeetCode stats payload');
    }

    // Optional live contest rating fetch (falls back cleanly to supplied baseline 1843)
    let liveContestRating = null;
    let liveContestsCount = null;
    let contestHistory = [];

    try {
      const contestData = await fetchJson(
        `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(meta.username)}/contest`,
        4500
      );
      if (typeof contestData?.contestRating === 'number') {
        liveContestRating = Math.round(contestData.contestRating);
      }
      if (typeof contestData?.contestAttend === 'number') {
        liveContestsCount = contestData.contestAttend;
      }
      if (Array.isArray(contestData?.contestParticipation)) {
        contestHistory = contestData.contestParticipation
          .filter((c) => c.attended)
          .map((c, idx) => ({
            index: idx + 1,
            contestName: c.contest?.title || `Contest #${idx + 1}`,
            rating: Math.round(c.rating),
            rank: c.ranking,
          }));
      }
    } catch {
      // Contest mirror timed out or unavailable; use supplied baseline for rating
    }

    const usingBaselineRating = liveContestRating === null;

    const data = {
      ...meta,
      source: usingBaselineRating ? 'mixed' : 'live',
      fetchedAt: Date.now(),
      currentRating: liveContestRating ?? meta.baseline.currentRating,
      ratingSource: usingBaselineRating ? 'baseline' : 'live',
      maxRating: null,
      tierLabel: usingBaselineRating
        ? `Rating ${meta.baseline.currentRating} (Baseline)`
        : `Rating ${liveContestRating}`,
      problemsSolved: stats.totalSolved,
      difficultyBreakdown: {
        easy: stats.easySolved ?? 0,
        totalEasy: stats.totalEasy ?? 0,
        medium: stats.mediumSolved ?? 0,
        totalMedium: stats.totalMedium ?? 0,
        hard: stats.hardSolved ?? 0,
        totalHard: stats.totalHard ?? 0,
      },
      contests: liveContestsCount,
      globalRank: typeof stats.ranking === 'number' ? stats.ranking : null,
      ratingHistory: contestHistory,
      note: usingBaselineRating
        ? 'Solved count & global rank are live; contest rating (1843) is your supplied baseline because LeetCode contest mirror was unavailable.'
        : 'Live solved count, global ranking, and contest rating.',
    };

    writeCache(cacheKey, data);
    return data;
  } catch (err) {
    const cached = readCache(cacheKey);
    if (cached?.data) {
      return {
        ...cached.data,
        source: 'cached',
        fetchedAt: cached.fetchedAt,
        error: `Live LeetCode fetch failed (${err.message}). Showing last successfully fetched data.`,
      };
    }

    return {
      ...meta,
      source: 'baseline',
      fetchedAt: null,
      currentRating: meta.baseline.currentRating,
      ratingSource: 'baseline',
      maxRating: null,
      tierLabel: meta.baseline.tierLabel,
      problemsSolved: null,
      difficultyBreakdown: null,
      contests: null,
      globalRank: null,
      ratingHistory: [],
      error: `LeetCode endpoint unavailable (${err.message}). Showing supplied baseline.`,
      note: meta.baseline.note,
    };
  }
}

export async function fetchCodeChefStats() {
  const meta = CP_PROFILES.codechef;
  const cacheKey = `cp_codechef_${meta.username}`;

  try {
    const res = await fetchJson(
      `https://codechef-api.vercel.app/handle/${encodeURIComponent(meta.username)}`,
      5000
    );

    if (!res || res.success === false || typeof res.currentRating !== 'number') {
      throw new Error('CodeChef mirror returned incomplete data');
    }

    const data = {
      ...meta,
      source: 'live',
      fetchedAt: Date.now(),
      currentRating: res.currentRating,
      maxRating: typeof res.highestRating === 'number' ? res.highestRating : null,
      tierLabel: res.stars || meta.baseline.tierLabel,
      problemsSolved: null,
      contests: Array.isArray(res.ratingData) ? res.ratingData.length : null,
      globalRank: typeof res.globalRank === 'number' ? res.globalRank : null,
      ratingHistory: Array.isArray(res.ratingData)
        ? res.ratingData.map((item, idx) => ({
            index: idx + 1,
            contestName: item.name || item.code || `Contest #${idx + 1}`,
            rating: Number(item.rating),
            rank: Number(item.rank) || null,
            date: item.end_date || '',
          }))
        : [],
      ratingSource: 'live',
      note: 'Live data from public CodeChef mirror endpoint.',
    };

    writeCache(cacheKey, data);
    return data;
  } catch (err) {
    const cached = readCache(cacheKey);
    if (cached?.data) {
      return {
        ...cached.data,
        source: 'cached',
        fetchedAt: cached.fetchedAt,
        error: `CodeChef endpoint unavailable (${err.message}). Showing last successfully fetched data.`,
      };
    }

    return {
      ...meta,
      source: 'baseline',
      fetchedAt: null,
      currentRating: null,
      maxRating: null,
      tierLabel: meta.baseline.tierLabel,
      problemsSolved: null,
      contests: null,
      globalRank: null,
      ratingHistory: [],
      ratingSource: 'baseline',
      error: `CodeChef public endpoint unavailable (${err.message}). Showing supplied baseline.`,
      note: meta.baseline.note,
    };
  }
}

export async function fetchAllCPStats() {
  const [codeforces, leetcode, codechef] = await Promise.all([
    fetchCodeforcesStats(),
    fetchLeetCodeStats(),
    fetchCodeChefStats(),
  ]);

  return { codeforces, leetcode, codechef };
}
