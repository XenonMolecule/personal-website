# michryan.com

The site is built with Astro. Run `npm install` once, then:

- `npm run dev`: a local preview at http://localhost:4321 that updates as you edit
- `npm run build`: builds the site into `dist/`

## Where things live

| To change | Edit |
|---|---|
| Bio | `src/data/bio.md` |
| Contact links, top-bar links, publication topics, Mentoring switch | `src/data/site.ts` |
| News | `src/data/news.ts` |
| Publications | one file per paper in `src/content/publications/` (the body is the abstract) |
| Paper figures (Selected view) | `src/assets/figures/`, named in the paper's `figure:` field |
| Open Source | `src/data/opensource.ts` (logo marks in `src/assets/logos/`) |
| Talks | `src/data/talks.ts` |
| Teaching | `src/data/teaching.ts` |
| Service | `src/data/service.ts` |
| Photo | `src/assets/photo.jpg` |
| CV | on Overleaf; `npm run cv` updates `public/uploads/cv.pdf` (see below) |
| Other PDFs | `public/` (served at the same path, e.g. `public/uploads/resume.pdf` is `/uploads/resume.pdf`) |

Old site addresses redirect to the matching section (`public/_redirects`). Every file from the
old publication pages is kept at `/publication/<paper>/<file>`.

GitHub stars and Hugging Face likes are looked up when the site builds, and each build publishes
the counts it used at `/stats.json`. If a lookup fails, the build uses the count the live site last
published there; only if that's missing too is the count left out. `.github/workflows/daily-rebuild.yml` rebuilds the site daily once a Netlify
build hook is saved as the `NETLIFY_BUILD_HOOK` secret.

Any entry marked `placeholder: true` stops the build, so stand-in text never reaches the live site.

## CV

The CV's source is a private Overleaf project, cloned with Overleaf's Git integration into `cv/` at the top
of the repo. This repo ignores that folder, so the source never becomes public and nobody can change it
from here.

`.github/workflows/cv.yml` keeps the CV in step with the site and with Overleaf:

- A paper on the site that isn't on the CV is added to it (`scripts/cv-sync.mjs`), and the change is pushed
  to Overleaf. A CV entry still labeled ARXIV gets its venue once the site has one. Existing entries are
  never rewritten, so edits made on Overleaf stay.
- The CV's publications run newest first by when each paper came out: the conference's date, or a
  preprint's own date. Conference dates are under `venueDates` in `papers.config.json`; when a paper gets a
  venue that isn't listed there yet, add its date (the sync notes any that are missing).
  `node scripts/cv-sync.mjs --reorder` re-sorts the whole list.
- When the Overleaf project changes, the CV is rebuilt and `public/uploads/cv.pdf` is updated, which
  redeploys the site.
- It runs when papers change on `main`, daily, and on demand ("Run workflow", or `gh workflow run cv.yml`).
  It needs the repository secrets `OVERLEAF_PROJECT_ID` and `OVERLEAF_TOKEN`. Overleaf Git tokens expire
  after a year; the workflow fails (and GitHub emails you) until a new one is saved.

Locally:

- `npm run cv` builds a preview of `cv/` and opens it.
- `node scripts/cv-sync.mjs --dry-run` lists what the sync would add.
- Edits in `cv/` go to Overleaf with `git commit` and `git push` inside `cv/`.
- To set up `cv/` on another computer: `git clone <the Git address from Overleaf's menu> cv`, signing in
  with the username `git` and an Overleaf Git token as the password.

## Last updated

The footer's date (`lastUpdated` in `src/data/site.ts`) and the CV's (`\lastupdated` near the top of
`main.tex`) move only when something changes, never on a rebuild. Adding a paper moves both automatically;
after another change worth noting, move them by hand.

## New papers

- `npm run papers` lists papers on your Semantic Scholar profiles that aren't on the site. It changes nothing.
- `npm run add-paper -- arXiv:2604.06552` drafts one paper file in `src/content/publications/`. It also accepts
  an ACL Anthology id (`ACL:2024.acl-long.853`), a DOI, or an arXiv, ACL Anthology or Semantic Scholar URL.
- `.github/workflows/new-papers.yml` runs the check every Monday and opens a pull request with a drafted
  file per new paper, asking you to review it (GitHub emails you). Nothing goes live until you merge it;
  merging also adds the papers to the CV.

A drafted file still needs you: equal-contribution marks (`*`), topics, extra links (Code, Slides),
and `featured: true` plus a figure if it belongs in the Selected view. A wrong venue name, too.

A new paper is only drafted if it shares at least one coauthor with a paper already on the site, which
keeps out other Michael Ryans' papers; the list of coauthors grows as papers are added. Skipped papers are
listed in the check's output and pull request. If one is yours (say, all new coauthors), add it with
`npm run add-paper`, or set `requireSharedCoauthor` to `false`.

Settings are in `papers.config.json`: which Semantic Scholar author profiles to read, the earliest
year, `requireSharedCoauthor`, `ignore` (paper ids to skip for good, each with a reason), and `venueDates`
(when each conference took place, which orders the CV). A paper whose title changed can list
its old title under `aliases:`, so the check knows it's already on the site.
Semantic Scholar rate-limits anonymous use; a free API key (as `S2_API_KEY`) helps.
