// GitHub stars and Hugging Face likes, fetched once per build (visitors never call these APIs).
// A failed fetch leaves the count out rather than showing a stale or wrong number.
// Set GITHUB_TOKEN in the build environment to avoid GitHub's low anonymous rate limit.

const memo = new Map<string, Promise<number | undefined>>();

async function getCount(url: string, field: string, headers: Record<string, string> = {}) {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const n = (await res.json())[field];
    return typeof n === 'number' ? n : undefined;
  } catch (e) {
    console.warn(`[stats] ${url}: ${(e as Error).message}; count left out`);
    return undefined;
  }
}

function once(key: string, f: () => Promise<number | undefined>) {
  if (!memo.has(key)) memo.set(key, f());
  return memo.get(key)!;
}

export const githubStars = (repo: string) =>
  once('gh:' + repo, () => {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'static-site-build' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    return getCount(`https://api.github.com/repos/${repo}`, 'stargazers_count', headers);
  });

export const hfLikes = (id: string) =>
  once('hf:' + id, () => getCount(`https://huggingface.co/api/datasets/${id}`, 'likes'));
