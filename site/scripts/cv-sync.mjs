#!/usr/bin/env node
// Adds the site's papers to the CV: cv/main.tex, a clone of its Overleaf project (see README.md).
//
//   node scripts/cv-sync.mjs [path/to/main.tex] [--dry-run] [--reorder] [--summary <file>]
//
// The CV's publications run newest first by when each paper came out: the conference's date
// (venueDates in papers.config.json) or, for a preprint, its own date.
// - A paper on the site that isn't on the CV gets an entry, placed by that date.
// - A CV entry still labeled ARXIV or PREPRINT gets its venue once the site has one, and moves to
//   the conference's date.
// - Either change sets the CV's "Last updated" date (\lastupdated) to the current month.
// - --reorder sorts every entry by date (entries not on the site go by their year).
// Otherwise entries are never changed or moved, so edits made on Overleaf stay put. CV entries are
// matched to papers by title (or an older title under aliases:), then by arXiv id.

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const HERE = dirname(fileURLToPath(import.meta.url));
const PUBS = join(HERE, '../src/content/publications');
const CONFIG = JSON.parse(readFileSync(join(HERE, '../papers.config.json'), 'utf8'));
const MAX_AUTHORS = 20; // longer lists show the first three, Michael, and the last two
const SEP = '\n\n\\vspace{0.1 cm}\n\n'; // between two entries

const args = process.argv.slice(2);
const summaryAt = args.indexOf('--summary');
const summaryFile = summaryAt >= 0 ? args[summaryAt + 1] : undefined;
const dryRun = args.includes('--dry-run');
const reorder = args.includes('--reorder');
const texArg = args.find((a, i) => !a.startsWith('--') && (summaryAt < 0 || i !== summaryAt + 1));
const TEX = resolve(texArg ?? join(HERE, '../../cv/main.tex'));
const notes = [];

// ---------- the site's papers

function sitePapers() {
  return readdirSync(PUBS)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parseYaml(readFileSync(join(PUBS, f), 'utf8').split(/^---\s*$/m)[1] || '') || {})
    .filter((p) => p.title && p.authors?.length && !p.placeholder);
}

const norm = (s) =>
  String(s ?? '').replace(/\\[a-zA-Z]+/g, '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]/g, '');
const arxivIn = (s) => String(s ?? '').match(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/i)?.[1];
const paperArxiv = (p) =>
  (p.links ?? []).map((l) => arxivIn(l.url)).find(Boolean) ??
  String(p.bibtex ?? '').match(/eprint\s*=\s*["{](\d{4}\.\d{4,5})/)?.[1];
const isPreprint = (p) => /^(preprint|arxiv)$/i.test(String(p.venueShort ?? '').trim());
const day = (d) => (d instanceof Date ? d.toISOString() : String(d ?? '')).slice(0, 10);
const venueKey = (p) => `${String(p.venueShort ?? '').replace(/\s+Findings$/i, '').trim()} ${p.year}`;

// When the paper came out: the conference's date, or its own date for a preprint.
function outDate(p) {
  const own = day(p.date) || `${p.year}-01-01`;
  if (isPreprint(p)) return own;
  const d = CONFIG.venueDates?.[venueKey(p)];
  if (d) return d;
  const note = `No date for ${venueKey(p)} in papers.config.json's venueDates, so its papers are placed by their own dates.`;
  if (!notes.includes(note)) notes.push(note);
  return own;
}

// ---------- writing an entry in the CV's style

const UNICODE = { '\u02bb': '\\textquoteleft{}', '\u2018': '`', '\u2019': "'", '\u201c': '``', '\u201d': "''",
  '\u2013': '--', '\u2014': '---', '\u2026': '\\ldots{}', '\u00a0': '~' };
const tex = (s) => String(s)
  .replace(/[\\{}]/g, (c) => ({ '\\': '\\textbackslash{}', '{': '\\{', '}': '\\}' })[c])
  .replace(/[&%$#_]/g, (c) => '\\' + c)
  .replace(/~/g, '\\textasciitilde{}')
  .replace(/\^/g, '\\textasciicircum{}')
  .replace(/[\u02bb\u2018\u2019\u201c\u201d\u2013\u2014\u2026\u00a0]/g, (c) => UNICODE[c]);
const texUrl = (u) => u.replace(/[%#]/g, (c) => '\\' + c);

const bare = (name) => name.replace(/\*+\s*$/, '').trim();
const isMe = (name) => {
  const parts = bare(name).replace(/\./g, ' ').split(/\s+/);
  return /^m/i.test(parts[0]) && /^ryan$/i.test(parts.at(-1));
};

// "Lakshya A Agrawal*" -> "LA Agrawal*"; Michael is always "\textbf{MJ Ryan}".
function shortName(full) {
  const star = /\*\s*$/.test(full) ? '*' : '';
  if (isMe(full)) return `\\textbf{MJ Ryan}${star}`;
  const parts = bare(full).split(/\s+/);
  const last = parts.pop();
  const initials = parts.flatMap((p) => p.split('-'))
    .map((p) => p.replace(/[^\p{L}]/gu, '').charAt(0).toUpperCase()).join('');
  return tex(initials ? `${initials} ${last}` : last) + star;
}

function authorLine(authors) {
  const names = authors.map(shortName);
  if (names.length <= MAX_AUTHORS) return names.join(', ');
  const me = authors.findIndex(isMe);
  const keep = new Set([0, 1, 2, names.length - 2, names.length - 1, me]);
  const out = [];
  let skipped = false;
  names.forEach((n, i) => {
    if (!keep.has(i)) return void (skipped = true);
    if (skipped) out.push('\\ldots');
    out.push(n);
    skipped = false;
  });
  return out.join(', ');
}

// The CV's left column: "ACL 2026", "EMNLP 2025 \\ (Findings)", "ARXIV 2026".
function venueLabel(p) {
  const v = String(p.venueShort ?? '').trim();
  if (isPreprint(p)) return `${paperArxiv(p) ? 'ARXIV' : 'PREPRINT'} ${p.year}`;
  const findings = v.match(/^(.+?)\s+Findings$/i);
  return findings ? `${findings[1]} ${p.year} \\\\ (Findings)` : `${v} ${p.year}`;
}
const plainLabel = (label) => label.replace(/\s*\\\\\s*/g, ' ');

// arXiv and ACL Anthology links go to the paper's page rather than straight to the PDF.
function paperUrl(p) {
  const links = p.links ?? [];
  const url = (links.find((l) => /^pdf$/i.test(l.label)) ?? links[0])?.url;
  if (!url) return undefined;
  const ax = arxivIn(url);
  if (ax) return `https://arxiv.org/abs/${ax}`;
  const acl = url.match(/^(https:\/\/aclanthology\.org\/[^/]+?)\.pdf$/i);
  return acl ? `${acl[1]}/` : url;
}

function entryFor(p) {
  const url = paperUrl(p);
  const title = tex(p.title.trim());
  const stop = /[.?!]$/.test(p.title.trim()) ? '' : '.';
  const lines = [(url ? `\\href{${texUrl(url)}}{${title}}` : title) + stop, authorLine(p.authors)];
  if (p.authors.some((a) => /\*\s*$/.test(a))) lines.push('*Equal Contribution');
  if (p.award) lines.push(`\\textbf{\\faTrophy \\; ${tex(p.award)}}`);
  return `\\begin{publicationentry}{${venueLabel(p)}}\n    ${lines.join('\\\\\n    ')}\n\\end{publicationentry}`;
}

// ---------- reading the CV

function section(src) {
  const start = src.search(/\\section\{Publications/);
  if (start < 0) throw new Error(`No "Publications" section in ${TEX}.`);
  const after = src.slice(start + 1).search(/\\section\{|\\end\{document\}/);
  return { start, end: after < 0 ? src.length : start + 1 + after };
}

// Each entry, with the site paper it matches (if any) and its date.
function entries(src, papers) {
  const { start, end } = section(src);
  const re = /\\begin\{publicationentry\}\{([^{}]*)\}([\s\S]*?)\\end\{publicationentry\}/g;
  return [...src.slice(start, end).matchAll(re)].map((m) => {
    const body = m[2];
    const title = norm(body.match(/\\href\{[^}]*\}\{((?:[^{}]|\{[^{}]*\})*)\}/)?.[1] ?? body.trim().split('\n')[0]);
    const arxiv = arxivIn(body);
    const paper = papers.find((p) => [p.title, ...(p.aliases ?? [])].map(norm).includes(title)) ??
      (arxiv ? papers.find((p) => paperArxiv(p) === arxiv) : undefined);
    const year = m[1].match(/(?:19|20)\d{2}/g)?.at(-1);
    return {
      start: start + m.index,
      end: start + m.index + m[0].length,
      label: m[1],
      preprint: /arxiv|preprint/i.test(m[1]),
      paper,
      date: paper ? outDate(paper) : year ? `${year}-01-01` : undefined,
    };
  });
}

// Before the first entry that came out earlier; after the last entry if none did.
function place(src, list, text, date) {
  const next = list.find((e) => e.date !== undefined && e.date < date);
  if (next) return src.slice(0, next.start) + text + SEP + src.slice(next.start);
  if (list.length) return src.slice(0, list.at(-1).end) + SEP + text + src.slice(list.at(-1).end);
  const line = src.indexOf('\n', section(src).start) + 1;
  return src.slice(0, line) + '\n' + text + '\n' + src.slice(line);
}

// Takes an entry out along with one of the spacers beside it.
function remove(src, e) {
  const before = src.slice(0, e.start);
  const after = src.slice(e.end);
  const next = after.match(/^\s*\\vspace\{0\.1 ?cm\}\s*/);
  if (next) return before + after.slice(next[0].length);
  const prev = before.match(/\s*\\vspace\{0\.1 ?cm\}\s*$/);
  return prev ? before.slice(0, -prev[0].length) + after : before + after;
}

// ---------- main

let src = readFileSync(TEX, 'utf8');
const papers = sitePapers();
const changes = []; // new papers and venues; these move the "Last updated" date
const other = [];

for (const p of papers) {
  const e = entries(src, papers).find((x) => x.paper === p);
  if (!e || !e.preprint || isPreprint(p)) continue;
  const label = venueLabel(p);
  const text = src.slice(e.start, e.end).replace(`{${e.label}}`, `{${label}}`);
  src = remove(src, e);
  src = place(src, entries(src, papers), text, outDate(p));
  changes.push(`Venue: ${p.title} (${plainLabel(e.label)} -> ${plainLabel(label)})`);
}

const onCv = new Set(entries(src, papers).map((e) => e.paper).filter(Boolean));
const missing = papers.filter((p) => !onCv.has(p)).sort((a, b) => outDate(b).localeCompare(outDate(a)));
for (const p of missing) {
  src = place(src, entries(src, papers), entryFor(p), outDate(p));
  changes.push(`Added: ${p.title} (${plainLabel(venueLabel(p))})`);
}

if (reorder) {
  const list = entries(src, papers);
  for (let i = 1; i < list.length; i++) {
    if (!/^\s*(\\vspace\{[^}]*\}\s*)?$/.test(src.slice(list[i - 1].end, list[i].start))) {
      throw new Error('Something other than spacing sits between two publications, so they need reordering by hand.');
    }
  }
  const was = list.map((e) => src.slice(e.start, e.end));
  const now = list.map((e, i) => ({ e, i }))
    .sort((a, b) => (b.e.date ?? '').localeCompare(a.e.date ?? '') || a.i - b.i)
    .map(({ e }) => src.slice(e.start, e.end));
  if (now.join('\n') !== was.join('\n')) {
    src = src.slice(0, list[0].start) + now.join(SEP) + src.slice(list.at(-1).end);
    other.push('Reordered the publications by date');
  }
}

if (changes.length) {
  const month = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'America/Los_Angeles' });
  if (/\\newcommand\{\\lastupdated\}\{[^}]*\}/.test(src)) {
    src = src.replace(/(\\newcommand\{\\lastupdated\}\{)[^}]*\}/, `$1${month}}`);
  } else {
    notes.push('No \\lastupdated date in the CV, so the date was left alone.');
  }
}
const all = [...changes, ...other];
if (all.length && !dryRun) writeFileSync(TEX, src);

const report = [...(all.length ? all : ['The CV already has every paper on the site.']), ...notes].join('\n');
console.log((dryRun && all.length ? '(dry run, nothing written)\n' : '') + report);
if (summaryFile) writeFileSync(summaryFile, changes.length ? [...all, ...notes].join('\n') : '');
