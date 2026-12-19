// /stats.json: the GitHub stars and Hugging Face likes this build used. The next build reads it
// as a fallback when a lookup fails (see src/lib/stats.ts). Lookups are shared with the
// Open Source section, so this adds no extra API calls.
import type { APIRoute } from 'astro';
import { SOFTWARE, DATASETS } from '../data/opensource';
import { githubStars, hfLikes } from '../lib/stats';

export const GET: APIRoute = async () => {
  const github: Record<string, number> = {};
  const hf: Record<string, number> = {};
  for (const p of [...SOFTWARE, ...DATASETS]) {
    if (p.repo) {
      const n = await githubStars(p.repo);
      if (typeof n === 'number') github[p.repo] = n;
    }
    if (p.hf) {
      const n = await hfLikes(p.hf);
      if (typeof n === 'number') hf[p.hf] = n;
    }
  }
  return new Response(JSON.stringify({ updated: new Date().toISOString(), github, hf }, null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
};
