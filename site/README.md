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
| PDFs, CV | `public/` (served at the same path, e.g. `public/uploads/cv.pdf` is `/uploads/cv.pdf`) |

Old site addresses redirect to the matching section (`public/_redirects`). Every file from the
old publication pages is kept at `/publication/<paper>/<file>`.

GitHub stars and Hugging Face likes are looked up when the site builds, and each build publishes
the counts it used at `/stats.json`. If a lookup fails, the build uses the count the live site last
published there; only if that's missing too is the count left out. `.github/workflows/daily-rebuild.yml` rebuilds the site daily once a Netlify
build hook is saved as the `NETLIFY_BUILD_HOOK` secret.

Any entry marked `placeholder: true` stops the build, so stand-in text never reaches the live site.

## New papers

- `npm run papers` lists papers on your Semantic Scholar profiles that aren't on the site. It changes nothing.
- `npm run add-paper -- arXiv:2604.06552` drafts one paper file in `src/content/publications/`. It also accepts
  an ACL Anthology id (`ACL:2024.acl-long.853`), a DOI, or an arXiv, ACL Anthology or Semantic Scholar URL.
- `.github/workflows/new-papers.yml` runs the check every Monday and opens a pull request with a drafted
  file per new paper. Nothing goes live until you merge it.

A drafted file still needs you: equal-contribution marks (`*`), topics, extra links (Code, Slides),
and `featured: true` plus a figure if it belongs in the Selected view. A wrong venue name, too.

A new paper is only drafted if it shares at least one coauthor with a paper already on the site, which
keeps out other Michael Ryans' papers; the list of coauthors grows as papers are added. Skipped papers are
listed in the check's output and pull request. If one is yours (say, all new coauthors), add it with
`npm run add-paper`, or set `requireSharedCoauthor` to `false`.

Settings are in `papers.config.json`: which Semantic Scholar author profiles to read, the earliest
year, `requireSharedCoauthor`, and `ignore` (paper ids to skip for good, each with a reason). A paper whose title changed can list
its old title under `aliases:`, so the check knows it's already on the site.
Semantic Scholar rate-limits anonymous use; a free API key (as `S2_API_KEY`) helps.
