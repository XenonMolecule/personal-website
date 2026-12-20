import { SITE } from '../data/site';

export const esc = (s: unknown) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// Inline Markdown links only: "see [this](https://...)" -> escaped HTML with <a>.
export const mdLinks = (s: string) =>
  esc(s).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, (_m, text, url) => `<a href="${url}">${text}</a>`);

// 39574 -> "39.6k"
export const fmtN = (n: number) =>
  n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n);

// The build stops if any stand-in entry is left in the data.
export function realOnly<T>(name: string, items: T[]): T[] {
  const bad = items.filter((x) => (x as { placeholder?: boolean })?.placeholder);
  if (bad.length) throw new Error(`${name}: ${bad.length} placeholder entr${bad.length === 1 ? 'y' : 'ies'} left. Replace or remove them before building.`);
  return items;
}

// "December 2026", from SITE.lastUpdated.
export function lastUpdated(): string {
  const [y, m] = SITE.lastUpdated.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 15)).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
