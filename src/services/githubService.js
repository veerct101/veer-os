import { readCache, writeCache } from '../utils/cache.js';

export const GITHUB_USERNAME = 'veerct101';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

const REQUEST_TIMEOUT_MS = 8000;

async function fetchGitHubJson(url, timeoutMs = REQUEST_TIMEOUT_MS) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (response.status === 403 || response.status === 429) {
    const remaining = response.headers.get('x-ratelimit-remaining');
    const resetHeader = response.headers.get('x-ratelimit-reset');
    const resetTime = resetHeader
      ? new Date(Number(resetHeader) * 1000).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      : null;

    if (remaining === '0' || response.status === 429) {
      throw new Error(
        resetTime
          ? `GitHub API rate limit reached. Resets around ${resetTime}.`
          : 'GitHub API rate limit reached. Please try again later.'
      );
    }
  }

  if (!response.ok) {
    throw new Error(`GitHub API returned HTTP ${response.status}`);
  }

  return response.json();
}

function buildHeatmapFromEvents(events) {
  const days = 84; // 12 weeks of real public event activity
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const countByDate = new Map();
  for (const event of events) {
    if (!event.created_at) continue;
    const key = event.created_at.slice(0, 10);
    const weight =
      event.type === 'PushEvent'
        ? Math.max(1, event.payload?.size ?? 1)
        : 1;
    countByDate.set(key, (countByDate.get(key) ?? 0) + weight);
  }

  const cells = [];
  let total = 0;

  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const count = countByDate.get(iso) ?? 0;
    total += count;

    let level = 0;
    if (count >= 6) level = 4;
    else if (count >= 4) level = 3;
    else if (count >= 2) level = 2;
    else if (count >= 1) level = 1;

    cells.push({ date: iso, count, level });
  }

  return {
    sourceType: 'github-events',
    sourceLabel: 'GitHub Public Events API (last 12 weeks)',
    total,
    cells,
  };
}

function buildTrendFromEvents(events) {
  const weekBuckets = new Map();

  for (const event of events) {
    if (!event.created_at) continue;
    const date = new Date(event.created_at);
    const day = date.getDay();
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - day);
    const key = weekStart.toISOString().slice(0, 10);

    const label = weekStart.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

    const existing = weekBuckets.get(key) ?? { key, label, events: 0 };
    existing.events += 1;
    weekBuckets.set(key, existing);
  }

  return Array.from(weekBuckets.values())
    .sort((a, b) => a.key.localeCompare(b.key))
    .slice(-10);
}

function formatEventSummary(event) {
  const repoName = event.repo?.name?.replace(`${GITHUB_USERNAME}/`, '') ?? 'repository';

  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.size ?? event.payload?.commits?.length ?? 1;
      return `Pushed ${count} commit${count === 1 ? '' : 's'} to ${repoName}`;
    }
    case 'CreateEvent':
      return `Created ${event.payload?.ref_type || 'item'} in ${repoName}`;
    case 'PullRequestEvent':
      return `${event.payload?.action || 'Updated'} pull request in ${repoName}`;
    case 'IssuesEvent':
      return `${event.payload?.action || 'Updated'} issue in ${repoName}`;
    case 'WatchEvent':
      return `Starred ${event.repo?.name || repoName}`;
    case 'ForkEvent':
      return `Forked ${event.repo?.name || repoName}`;
    default:
      return `${event.type.replace('Event', '')} on ${repoName}`;
  }
}

function computeLanguageBreakdown(repos) {
  const counts = new Map();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 7);
}

function selectFeaturedRepos(repos) {
  return [...repos]
    .sort((a, b) => {
      const scoreA =
        (a.fork ? -50 : 20) +
        a.stargazers_count * 10 +
        a.forks_count * 5 +
        (a.description ? 8 : 0) +
        (a.homepage ? 5 : 0);
      const scoreB =
        (b.fork ? -50 : 20) +
        b.stargazers_count * 10 +
        b.forks_count * 5 +
        (b.description ? 8 : 0) +
        (b.homepage ? 5 : 0);

      if (scoreB !== scoreA) return scoreB - scoreA;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    })
    .slice(0, 4);
}

export async function fetchGitHubDashboardData() {
  const cacheKey = `github_dashboard_${GITHUB_USERNAME}`;

  try {
    const [profile, repos, events] = await Promise.all([
      fetchGitHubJson(`https://api.github.com/users/${GITHUB_USERNAME}`),
      fetchGitHubJson(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
      ),
      fetchGitHubJson(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`
      ),
    ]);

    // Try optional 365-day contribution calendar endpoint; fall back to official GitHub events
    let contributions = null;
    try {
      const contribRes = await fetchGitHubJson(
        `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
        4500
      );
      if (Array.isArray(contribRes?.contributions)) {
        const recentCells = contribRes.contributions.slice(-140);
        contributions = {
          sourceType: 'third-party-calendar',
          sourceLabel: 'GitHub Contributions Calendar (last 20 weeks)',
          total: contribRes.total?.lastYear ?? recentCells.reduce((s, c) => s + c.count, 0),
          cells: recentCells,
        };
      }
    } catch {
      contributions = null;
    }

    if (!contributions) {
      contributions = buildHeatmapFromEvents(Array.isArray(events) ? events : []);
    }

    const safeRepos = Array.isArray(repos) ? repos : [];
    const safeEvents = Array.isArray(events) ? events : [];

    const data = {
      source: 'live',
      fetchedAt: Date.now(),
      profile,
      repos: safeRepos,
      featuredRepos: selectFeaturedRepos(safeRepos),
      languages: computeLanguageBreakdown(safeRepos),
      contributions,
      activityTrend: buildTrendFromEvents(safeEvents),
      recentActivity: safeEvents.slice(0, 8).map((ev) => ({
        id: ev.id,
        type: ev.type,
        summary: formatEventSummary(ev),
        repoName: ev.repo?.name,
        repoUrl: ev.repo?.name ? `https://github.com/${ev.repo.name}` : GITHUB_PROFILE_URL,
        createdAt: ev.created_at,
      })),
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
        warning: `${err.message} Showing last successfully fetched GitHub data.`,
      };
    }

    throw err;
  }
}
