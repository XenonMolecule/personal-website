#!/usr/bin/env node
// Finds papers that aren't on the site yet and drafts their files.
//
//   node scripts/papers.mjs check                 list new papers (writes nothing)
//   node scripts/papers.mjs check --write         also draft a file for each new paper
//        [--summary path]                         and write a summary (used as the pull request text)
//   node scripts/papers.mjs add <id>              draft one paper: arXiv:2406.11695, ACL:2024.acl-long.853,
//        [--out dir]                              DOI:10.xxxx/..., a Semantic Scholar paper id, or an arXiv /
//                                                 ACL Anthology / Semantic Scholar URL
//
// Data comes from Semantic Scholar (and the arXiv API or ACL Anthology for abstracts and BibTeX).
// Settings, including papers to skip for good, are in papers.config.json.
// Set S2_API_KEY to use a Semantic Scholar API key (fewer rate-limit waits).

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBS = join(ROOT, 'src/content/publications');
const CONFIG = JSON.parse(readFileSync(join(ROOT, 'papers.config.json'), 'utf8'));
const ME = 'Michael J. Ryan';
const MY_IDS = new Set(CONFIG.semanticScholarAuthorIds);
const TOPICS = ['Open Source', 'Human Centered', 'Multilingual', 'Speech']; // keep in step with src/data/site.ts
const S2 = 'https://api.semanticscholar.org/graph/v1';
const FIELDS = 'title,year,venue,publicationVenue,externalIds,authors,abstract,publicationDate,openAccessPdf,fieldsOfStudy,url';

/* ---------- fetching ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, { json = true, method = 'GET', body, s2 = false } = {}) {
  const headers = { 'User-Agent': 'static-site-build' };
  if (s2 && process.env.S2_API_KEY) headers['x-api-key'] = process.env.S2_API_KEY;
  if (body) headers['Content-Type'] = 'application/json';
  for (let i = 0; i < 7; i++) {
    const res = await fetch(url, { method, headers, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000) });
    if (res.status === 429 || res.status >= 500) {
      await sleep(Math.min(60000, 3000 * 2 ** i)); // Semantic Scholar's shared anonymous pool is often busy
      continue;
    }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    return json ? res.json() : res.text();
  }
  throw new Error(`${url}: still rate-limited after several tries`);
}
const s2 = (path, opts = {}) => get(S2 + path, { ...opts, s2: true });

async function authorPapers(id) {
  const out = [];
  for (let offset = 0; ; offset += 500) {
    const page = await s2(`/author/${id}/papers?fields=${FIELDS}&limit=500&offset=${offset}`);
    out.push(...(page?.data ?? []));
    if (!page?.next) return out;
  }
}

/* ---------- matching ---------- */
const norm = (t) => (t || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const shortName = (t) => { const k = (t || '').indexOf(':'); const s = k > 0 ? norm(t.slice(0, k)) : ''; return s.length >= 5 ? s : ''; };
const words = (t) => new Set((t || '').toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1));
function similar(a, b) {
  const A = words(a), B = words(b);
  if (A.size < 4 || B.size < 4) return false;
  let n = 0;
  for (const w of A) if (B.has(w)) n++;
  return n / (A.size + B.size - n) >= 0.75;
}
const keysOf = (p) => {
  const ex = p.externalIds || {};
  return [
    ex.ArXiv && 'arxiv:' + ex.ArXiv,
    ex.ACL && 'acl:' + ex.ACL.toLowerCase(),
    ex.DOI && 'doi:' + ex.DOI.toLowerCase(),
    p.paperId && 's2:' + p.paperId,
    norm(p.title) && 't:' + norm(p.title),
    shortName(p.title) && 'n:' + shortName(p.title),
  ].filter(Boolean);
};

// Coauthors. A paper by another Michael Ryan almost never shares a coauthor with Michael's own
// papers, so a new paper must share at least one with a paper already on the site (set
// "requireSharedCoauthor": false in papers.config.json to turn this off). The list grows by itself
// as papers are added. Names are compared loosely: accents, initials and punctuation are ignored.
const nameParts = (n) => (n || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\*/g, '')
  .toLowerCase().replace(/[^a-z\s-]/g, ' ').split(/[\s-]+/).filter(Boolean);
const nameKeys = (n) => {
  const w = nameParts(n);
  if (w.length < 2) return [];
  const first = w[0], last = w[w.length - 1];
  return [w.join(' '), `${first[0]} ${last}`];
};
const isMeName = (n) => { const w = nameParts(n); return w.length > 1 && w[0][0] === 'm' && w[w.length - 1] === 'ryan'; };
function knownCoauthors(site) {
  const names = new Map(); // key -> name as written on the site
  for (const p of site) for (const a of p.authors || []) {
    if (isMeName(a)) continue;
    for (const k of nameKeys(a)) if (!names.has(k)) names.set(k, a.replace(/\*/g, '').trim());
  }
  return names;
}
function sharedCoauthors(group, known) {
  const hits = new Set();
  for (const p of group) for (const a of p.authors || []) {
    if (isMeName(a.name)) continue;
    const k = nameKeys(a.name).find((key) => known.has(key));
    if (k) hits.add(known.get(k));
  }
  return [...hits];
}

// What's already on the site: ids found in each paper file, plus its title.
function sitePapers() {
  return readdirSync(PUBS).filter((f) => f.endsWith('.md')).map((f) => {
    const text = readFileSync(join(PUBS, f), 'utf8');
    const fm = parseYaml(text.split(/^---\s*$/m)[1] || '') || {};
    const blob = text;
    const keys = new Set();
    for (const m of blob.matchAll(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/gi)) keys.add('arxiv:' + m[1]);
    for (const m of blob.matchAll(/eprint\s*=\s*["{](\d{4}\.\d{4,5})/gi)) keys.add('arxiv:' + m[1]);
    for (const m of blob.matchAll(/aclanthology\.org\/(\d{4}\.[a-z0-9-]+\.\d+)/gi)) keys.add('acl:' + m[1].toLowerCase());
    for (const m of blob.matchAll(/doi\s*=\s*["{]([^"}]+)/gi)) keys.add('doi:' + m[1].toLowerCase());
    for (const id of fm.s2 || []) keys.add('s2:' + id);
    for (const t of [fm.title, ...(fm.aliases || [])]) {
      if (norm(t)) keys.add('t:' + norm(t));
      if (shortName(t)) keys.add('n:' + shortName(t));
    }
    return { file: f, title: fm.title, venue: fm.venue, authors: fm.authors || [], keys, slug: f.replace(/\.md$/, '') };
  });
}

// Group Semantic Scholar entries that are versions of one paper (arXiv and venue copies, renamed drafts).
function groupVersions(list) {
  const parent = list.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const seen = new Map();
  list.forEach((p, i) => {
    for (const k of keysOf(p)) {
      if (k.startsWith('s2:')) continue;
      if (seen.has(k)) parent[find(i)] = find(seen.get(k));
      else seen.set(k, i);
    }
    for (let j = 0; j < i; j++) if (similar(p.title, list[j].title)) parent[find(i)] = find(j);
  });
  const groups = new Map();
  list.forEach((p, i) => { const r = find(i); groups.set(r, [...(groups.get(r) || []), p]); });
  return [...groups.values()];
}

/* ---------- venues ---------- */
const VENUES = [
  [/annual meeting of the association for computational linguistics/i, 'ACL'],
  [/empirical methods in natural language processing/i, 'EMNLP'],
  [/north american chapter of the association for computational linguistics/i, 'NAACL'],
  [/european chapter of the association for computational linguistics/i, 'EACL'],
  [/transactions of the association for computational linguistics/i, 'TACL'],
  [/international conference on learning representations/i, 'ICLR'],
  [/neural information processing systems/i, 'NeurIPS'],
  [/international conference on machine learning/i, 'ICML'],
  [/conference on language modeling/i, 'COLM'],
  [/human factors in computing systems/i, 'CHI'],
  [/aaai conference on artificial intelligence/i, 'AAAI'],
];
const ACL_EVENTS = { acl: 'ACL', emnlp: 'EMNLP', naacl: 'NAACL', eacl: 'EACL', tacl: 'TACL', coling: 'COLING', 'aacl': 'AACL' };
// Returns { venue, venueShort, venueFull, year, check } — `check` notes anything a person should confirm.
function venueOf(p) {
  const acl = p.externalIds?.ACL;
  if (acl) {
    const m = acl.match(/^(\d{4})\.([a-z]+)-([a-z]+)\.\d+$/i);
    if (m) {
      const [, y, a, b] = m;
      if (a.toLowerCase() === 'findings' && ACL_EVENTS[b.toLowerCase()]) {
        const ev = ACL_EVENTS[b.toLowerCase()];
        return { venue: `${ev} ${y} (Findings)`, venueShort: `${ev} Findings`, venueFull: `Findings of the Association for Computational Linguistics: ${ev} ${y}`, year: Number(y) };
      }
      if (ACL_EVENTS[a.toLowerCase()]) {
        const ev = ACL_EVENTS[a.toLowerCase()];
        return { venue: `${ev} ${y}`, venueShort: ev, venueFull: p.venue || ev, year: Number(y) };
      }
      return { venue: `${a.toUpperCase()} ${y}`, venueShort: a.toUpperCase(), venueFull: p.venue || acl, year: Number(y), check: `venue from ACL Anthology id ${acl}; check the name` };
    }
  }
  const name = p.publicationVenue?.name || p.venue || '';
  if (!name || /arxiv/i.test(name)) return { venue: 'Preprint', venueShort: 'Preprint', venueFull: 'arXiv preprint', year: p.year };
  for (const [re, short] of VENUES) if (re.test(name)) return { venue: `${short} ${p.year}`, venueShort: short, venueFull: name, year: p.year };
  return { venue: `${name} ${p.year}`, venueShort: name, venueFull: name, year: p.year, check: `unfamiliar venue "${name}"; shorten it for the left column` };
}

/* ---------- building a paper file ---------- */
// Prefer the version with a venue: ACL Anthology id first, then any non-arXiv venue, then the newest.
function pickMain(versions) {
  const score = (p) => (p.externalIds?.ACL ? 4 : 0) + (p.venue && !/arxiv/i.test(p.venue) ? 2 : 0) + (p.abstract ? 1 : 0);
  return [...versions].sort((a, b) => score(b) - score(a) || (b.year || 0) - (a.year || 0))[0];
}
const isMe = (a) => MY_IDS.has(a.authorId) || /^michael (j\.? |joseph )?ryan$/i.test((a.name || '').trim());
const authorName = (a) => (isMe(a) ? ME : (a.name || '').trim());

let lastArxiv = 0;
async function arxivMeta(id) {
  const wait = lastArxiv + 3000 - Date.now(); // arXiv asks for 3 seconds between API calls
  if (wait > 0) await sleep(wait);
  lastArxiv = Date.now();
  const xml = await get(`https://export.arxiv.org/api/query?id_list=${id}`, { json: false });
  const entry = xml && xml.split('<entry>')[1];
  if (!entry) return null;
  const tag = (t) => (entry.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1]?.replace(/\s+/g, ' ').trim();
  const dec = (s) => s?.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  return {
    title: dec(tag('title')),
    abstract: dec(tag('summary')),
    published: tag('published')?.slice(0, 10),
    authors: [...entry.matchAll(/<name>([\s\S]*?)<\/name>/g)].map((m) => dec(m[1].trim())),
  };
}

const bibName = (n) => { const parts = n.replace(/\*$/, '').split(/\s+/); const last = parts.pop(); return parts.length ? `${last}, ${parts.join(' ')}` : last; };
function miscBib({ key, title, authors, year, arxiv, url }) {
  const lines = [`    title = "${title}"`, `    author = "${authors.map(bibName).join(' and\n      ')}"`, `    year = "${year}"`];
  if (arxiv) lines.push(`    eprint = "${arxiv}"`, `    archivePrefix = "arXiv"`, `    url = "https://arxiv.org/abs/${arxiv}"`);
  else if (url) lines.push(`    url = "${url}"`);
  return `@misc{${key},\n${lines.join(',\n')}\n}`;
}

const STOP = new Set('a an and are as at be by can for from how in into is it its of on or our the their to toward towards using via what when where which who whose why with without not'.split(' '));
function slugFor(title, taken) {
  const k = title.indexOf(':');
  const head = k > 0 ? title.slice(0, k) : title;
  const ws = head.toLowerCase().normalize('NFKD').replace(/\+/g, ' plus ').split(/[^a-z0-9]+/).filter(Boolean);
  const keep = k > 0 ? ws : ws.filter((w) => !STOP.has(w)).slice(0, 4);
  let base = '';
  for (const w of keep) if ((base + '-' + w).length <= 40) base = base ? `${base}-${w}` : w;
  base ||= 'paper';
  let slug = base, n = 2;
  while (taken.has(slug)) slug = `${base}-${n++}`;
  taken.add(slug);
  return slug;
}

const q = (s) => JSON.stringify(String(s)); // a JSON string is a valid YAML double-quoted string

async function draft(versions, taken) {
  const main = pickMain(versions);
  const ids = Object.assign({}, ...versions.map((v) => v.externalIds || {}), main.externalIds || {});
  const notes = [];
  const v = venueOf({ ...main, externalIds: { ...main.externalIds, ACL: ids.ACL } });
  if (v.check) notes.push(v.check);
  // Author names: ACL Anthology BibTeX or arXiv (entered by the authors) over Semantic Scholar,
  // which sometimes shortens first names to initials.
  let authors = (main.authors || []).map(authorName).filter(Boolean);
  let abstract = versions.map((x) => x.abstract).find(Boolean) || '';
  let date = main.publicationDate || versions.map((x) => x.publicationDate).find(Boolean) || '';
  let bib = ids.ACL ? await get(`https://aclanthology.org/${ids.ACL}.bib`, { json: false }).catch(() => null) : null;
  const bibAuthors = bib && (bib.match(/author\s*=\s*"([^"]*)"/) || [])[1];
  const ax = ids.ArXiv ? await arxivMeta(ids.ArXiv).catch(() => null) : null;
  const fix = (list) => list.map((n) => n.replace(/\s+/g, ' ').trim()).filter(Boolean).map((n) => (isMe({ name: n }) ? ME : n));
  if (bibAuthors) authors = fix(bibAuthors.split(/\s+and\s+/).map((n) => { const [last, first] = n.split(/,\s*/); return first ? `${first} ${last}` : last; }));
  else if (ax?.authors.length) authors = fix(ax.authors);
  if (ax) { abstract ||= ax.abstract || ''; date ||= ax.published || ''; }
  if (!authors.includes(ME)) notes.push('Michael is not in the author list Semantic Scholar has; check it is your paper');
  if (!abstract) notes.push('no abstract found');
  const links = [];
  if (ids.ACL) links.push({ label: 'PDF', url: `https://aclanthology.org/${ids.ACL}.pdf` });
  else if (ids.ArXiv) links.push({ label: 'PDF', url: `https://arxiv.org/pdf/${ids.ArXiv}` });
  else if (main.openAccessPdf?.url) links.push({ label: 'PDF', url: main.openAccessPdf.url });
  else if (main.url) { links.push({ label: 'Paper', url: main.url }); notes.push('no PDF link found; the link goes to Semantic Scholar'); }
  if (bib) bib = bib.trim().replace(/\n\s*abstract\s*=\s*[{"][\s\S]*?["}],?\n/, '\n');
  else {
    const first = authors[0]?.split(/\s+/).pop()?.toLowerCase().replace(/[^a-z]/g, '') || 'paper';
    const word = (main.title.match(/[A-Za-z]{4,}/) || ['paper'])[0].toLowerCase();
    bib = miscBib({ key: `${first}${v.year}${word}`, title: main.title, authors, year: v.year, arxiv: ids.ArXiv, url: main.url });
  }
  const slug = slugFor(main.title, taken);
  const front = [
    '---',
    '# Drafted from Semantic Scholar. Before merging, check the authors (mark equal contribution with *),',
    `# the venue, and the links (add Code, Slides and so on); pick topics from: ${TOPICS.join(', ')};`,
    '# set featured: true and add a figure to show it in the Selected view.',
    `title: ${q(main.title)}`,
    'authors:',
    ...authors.map((a) => `- ${q(a)}`),
    `year: ${v.year}`,
    date && `date: ${q(date)}`,
    `venue: ${q(v.venue)}`,
    `venueShort: ${q(v.venueShort)}`,
    `venueFull: ${q(v.venueFull)}`,
    'topics: []',
    'links:',
    ...links.flatMap((l) => [`- label: ${q(l.label)}`, `  url: ${q(l.url)}`]),
    versions.some((x) => x.paperId) && `s2: [${versions.filter((x) => x.paperId).map((x) => q(x.paperId)).join(', ')}]`,
    'bibtex: |',
    ...bib.split('\n').map((l) => '  ' + l),
    '---',
  ].filter(Boolean);
  const text = front.join('\n') + '\n\n' + (abstract ? abstract.replace(/\s+/g, ' ').trim() + '\n' : '');
  return { slug, text, title: main.title, venue: v.venue, notes, versions };
}

/* ---------- commands ---------- */
function arg(name) { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; }

async function check() {
  const write = process.argv.includes('--write');
  const site = sitePapers();
  const siteKeys = new Map();
  for (const p of site) for (const k of p.keys) siteKeys.set(k, p);
  const all = new Map();
  for (const id of CONFIG.semanticScholarAuthorIds) for (const p of await authorPapers(id)) all.set(p.paperId, p);
  const fields = new Set(CONFIG.fieldsOfStudy || []);
  const relevant = [...all.values()].filter((p) => !CONFIG.ignore?.[p.paperId]);
  const groups = groupVersions(relevant);
  const fresh = [], updates = [], skipped = [];
  const known = knownCoauthors(site);
  for (const g of groups) {
    const onSite = g.map((p) => keysOf(p).map((k) => siteKeys.get(k)).find(Boolean)).find(Boolean);
    if (onSite) {
      const main = pickMain(g), v = venueOf(main);
      if (onSite.venue === 'Preprint' && v.venue !== 'Preprint') updates.push(`**${onSite.title}** (\`${onSite.file}\`) is a preprint on the site; Semantic Scholar now lists it at ${v.venue}.`);
      continue;
    }
    if (!g.some((p) => p.year && p.year >= CONFIG.minYear)) continue;
    if (fields.size && !g.some((p) => !p.fieldsOfStudy || p.fieldsOfStudy.some((f) => fields.has(f)))) continue;
    const shared = sharedCoauthors(g, known);
    if (CONFIG.requireSharedCoauthor !== false && !shared.length) {
      skipped.push({ title: pickMain(g).title, ids: g.map((p) => p.paperId) });
      continue;
    }
    fresh.push({ g, shared });
  }
  const taken = new Set(site.map((p) => p.slug));
  const drafts = [];
  for (const { g, shared } of fresh) drafts.push({ ...(await draft(g, taken)), shared });
  for (const d of drafts) {
    console.log(`NEW  ${d.title}  [${d.venue}]  -> ${d.slug}.md`);
    if (d.shared.length) console.log(`       coauthors also on the site: ${d.shared.join(', ')}`);
    for (const n of d.notes) console.log(`       check: ${n}`);
    for (const x of d.versions) console.log(`       s2 ${x.paperId}  ${x.year ?? '----'}  ${x.venue || '(no venue)'}`);
  }
  for (const u of updates) console.log('UPDATE ' + u.replace(/\*\*|`/g, ''));
  for (const x of skipped) console.log(`SKIP ${x.title}  (no coauthors in common with the site's papers; if it is yours, add it with npm run add-paper)`);
  if (!drafts.length && !updates.length) console.log('Nothing new: every matching paper on Semantic Scholar is already on the site.');
  if (write) {
    for (const d of drafts) writeFileSync(join(PUBS, d.slug + '.md'), d.text);
    const summary = arg('--summary');
    if (summary) writeFileSync(summary, prBody(drafts, updates, skipped));
  }
}

function prBody(drafts, updates, skipped = []) {
  const out = ['The weekly paper check found papers on Semantic Scholar that are not on the site yet. Each one has a drafted file; nothing goes live until this pull request is merged.', ''];
  if (drafts.length) {
    out.push('**New papers**', '');
    for (const d of drafts) {
      out.push(`- **${d.title}** (${d.venue}): \`site/src/content/publications/${d.slug}.md\``);
      if (d.shared?.length) out.push(`  - Coauthors also on the site: ${d.shared.join(', ')}`);
      for (const n of d.notes) out.push(`  - Check: ${n}`);
    }
    out.push('');
  }
  if (updates.length) out.push('**Papers on the site whose venue may have changed** (not edited here)', '', ...updates.map((u) => `- ${u}`), '');
  if (skipped.length) out.push('**Skipped: no coauthors in common with the papers on the site** (probably another Michael Ryan; if one is yours, add it with `npm run add-paper`)', '', ...skipped.map((x) => `- ${x.title}`), '');
  out.push(
    '**Before merging**, for each new file: check the authors (mark equal contribution with `*`), the venue, and the links; pick topics; set `featured: true` and add a figure if it belongs in the Selected view.',
    '',
    '**To skip a paper for good** (not yours, or not one you want listed): delete its file in this pull request and add each id from its `s2:` line to `ignore` in `site/papers.config.json`, with a short reason.',
  );
  return out.join('\n') + '\n';
}

async function add(id) {
  if (!id) throw new Error('Usage: node scripts/papers.mjs add <arXiv:…|ACL:…|DOI:…|Semantic Scholar id|URL>');
  let ref = id.trim();
  const m =
    ref.match(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/i)?.[1] && 'ARXIV:' + ref.match(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/i)[1] ||
    ref.match(/aclanthology\.org\/(\d{4}\.[a-z0-9-]+\.\d+)/i)?.[1] && 'ACL:' + ref.match(/aclanthology\.org\/(\d{4}\.[a-z0-9-]+\.\d+)/i)[1] ||
    ref.match(/semanticscholar\.org\/paper\/(?:[^/]+\/)?([0-9a-f]{40})/i)?.[1];
  if (m) ref = m;
  else if (/^arxiv:/i.test(ref)) ref = 'ARXIV:' + ref.slice(6);
  else if (/^\d{4}\.\d{4,5}$/.test(ref)) ref = 'ARXIV:' + ref;
  let p = await s2(`/paper/${encodeURIComponent(ref).replace(/%3A/gi, ':')}?fields=${FIELDS}`);
  if (!p && /^ARXIV:/i.test(ref)) {
    // too new for Semantic Scholar: fall back to arXiv
    const ax = await arxivMeta(ref.slice(6));
    if (!ax) throw new Error(`Not found on Semantic Scholar or arXiv: ${id}`);
    p = { paperId: '', title: ax.title, year: Number(ax.published.slice(0, 4)), venue: 'arXiv.org', externalIds: { ArXiv: ref.slice(6) }, authors: ax.authors.map((name) => ({ name })), abstract: ax.abstract, publicationDate: ax.published };
  }
  if (!p) throw new Error(`Not found on Semantic Scholar: ${id}`);
  const site = sitePapers();
  const hit = keysOf(p).map((k) => site.find((s) => s.keys.has(k))).find(Boolean);
  if (hit) console.log(`Note: this looks like ${hit.file}, which is already on the site.`);
  const d = await draft([p], new Set(site.map((s) => s.slug)));
  const dir = arg('--out') || PUBS;
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const file = join(dir, d.slug + '.md');
  writeFileSync(file, d.text);
  console.log(`Wrote ${file}`);
  for (const n of d.notes) console.log(`  check: ${n}`);
}

const cmd = process.argv[2];
(cmd === 'check' ? check() : cmd === 'add' ? add(process.argv[3]) : Promise.reject(new Error('Commands: check [--write] [--summary file], add <id> [--out dir]')))
  .catch((e) => { console.error(e.message); process.exit(1); });
