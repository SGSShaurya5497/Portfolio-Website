import { json } from '@remix-run/node';
import { LEETCODE, PROFILE, SIGNALS } from '~/data/portfolio';

async function fetchJsonWithTimeout(url, timeoutMs = 2600) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'shaurya-portfolio',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function loader() {
  const [ghUser, ghContrib, lcStats] = await Promise.all([
    fetchJsonWithTimeout(`https://api.github.com/users/${PROFILE.githubHandle}`),
    fetchJsonWithTimeout(
      `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubHandle}?y=last`
    ),
    fetchJsonWithTimeout(`https://leetcode-stats-api.herokuapp.com/${PROFILE.handle}`),
  ]);

  const liveGhRepos =
    typeof ghUser?.public_repos === 'number' && ghUser.public_repos > 0
      ? ghUser.public_repos
      : 33;

  const liveGhCommits =
    typeof ghContrib?.total?.lastYear === 'number' && ghContrib.total.lastYear > 0
      ? ghContrib.total.lastYear
      : 1067;

  // Build last 36 weeks (252 days) heatmap if GitHub API returned daily contributions
  let liveHeatmap = null;
  if (Array.isArray(ghContrib?.contributions) && ghContrib.contributions.length >= 252) {
    const recent = ghContrib.contributions.slice(-252);
    const weeks = [];
    for (let w = 0; w < 36; w++) {
      const col = recent.slice(w * 7, w * 7 + 7).map(day => ({
        level: Math.min(4, Math.max(0, Number(day?.level) || 0)),
        count: Number(day?.count) || 0,
        date: day?.date || '',
      }));
      weeks.push(col);
    }
    liveHeatmap = weeks;
  }

  const hasLiveLc =
    lcStats &&
    lcStats.status === 'success' &&
    typeof lcStats.totalSolved === 'number' &&
    lcStats.totalSolved > 0;

  const leetcode = hasLiveLc
    ? {
        ...LEETCODE,
        solved: lcStats.totalSolved,
        easy: { ...LEETCODE.easy, count: lcStats.easySolved ?? LEETCODE.easy.count },
        medium: { ...LEETCODE.medium, count: lcStats.mediumSolved ?? LEETCODE.medium.count },
        hard: { ...LEETCODE.hard, count: lcStats.hardSolved ?? LEETCODE.hard.count },
        rank:
          typeof lcStats.ranking === 'number'
            ? lcStats.ranking.toLocaleString('en-IN')
            : LEETCODE.rank,
      }
    : LEETCODE;

  const signals = SIGNALS.map(sig => {
    if (sig.id === 'commits') {
      return {
        ...sig,
        value: liveGhCommits,
        sub: `Past year · ${liveGhRepos} public repos`,
      };
    }
    if (sig.id === 'leetcode') {
      return {
        ...sig,
        value: leetcode.solved,
        sub: `${leetcode.easy.count} Easy · ${leetcode.medium.count} Med · ${leetcode.hard.count} Hard`,
      };
    }
    return sig;
  });

  const isLive = Boolean(ghUser || ghContrib || hasLiveLc);

  return json(
    {
      liveStats: {
        isLive,
        githubCommits: liveGhCommits,
        githubRepos: liveGhRepos,
        leetcode,
        signals,
        heatmap: liveHeatmap,
      },
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  );
}
