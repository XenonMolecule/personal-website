// GitHub stars and Hugging Face likes, fetched once per build (visitors never call these APIs).
// Each build also publishes the counts it used at /stats.json (src/pages/stats.json.ts). When a
// lookup fails (GitHub's anonymous rate limit, an outage), the build uses the count the live site
// last published instead, so a bad day shows yesterday's number rather than none. A count is left
// out only when both the lookup and that fallback fail.
// Set GITHUB_TOKEN in the build environment to avoid GitHub's low anonymous rate limit.

type Published = { github?: Record<string, number>; hf?: Record<string, number> };

const memo = new Map<string, Promise<number | undefined>>();
let published: Promise<Published> | undefined;

// The counts the live site published on its last build; empty if that can't be read.
function lastPublished(): Promise<Published> {
  published ??= (async () => {
    const url = new URL('/stats.json', import.meta.env.SITE).href;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as Published;
    } catch (e) {
      console.warn(`[stats] ${url}: ${(e as Error).message}; no fallback counts`);
      return {};
    }
  })();
  return published;
}

async function getCount(url: string, field: string, headers: Record<string, string> = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const n = (await res.json())[field];
  if (typeof n !== 'number') throw new Error(`no ${field} in the response`);
  return n;
}

function once(kind: 'github' | 'hf', id: string, url: string, field: string, headers?: Record<string, string>) {
  const key = `${kind}:${id}`;
  if (!memo.has(key)) {
    memo.set(
      key,
      getCount(url, field, headers).catch(async (e) => {
        const prev = (await lastPublished())[kind]?.[id];
        const note = typeof prev === 'number' ? `using the last published count (${prev})` : 'count left out';
        console.warn(`[stats] ${url}: ${(e as Error).message}; ${note}`);
        return typeof prev === 'number' ? prev : undefined;
      }),
    );
  }
  return memo.get(key)!;
}

export const githubStars = (repo: string) => {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'static-site-build' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return once('github', repo, `https://api.github.com/repos/${repo}`, 'stargazers_count', headers);
};

export const hfLikes = (id: string) => once('hf', id, `https://huggingface.co/api/datasets/${id}`, 'likes');
