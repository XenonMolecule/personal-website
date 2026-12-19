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

GitHub stars and Hugging Face likes are looked up when the site builds. If a lookup fails, that
count is left out. `.github/workflows/daily-rebuild.yml` rebuilds the site daily once a Netlify
build hook is saved as the `NETLIFY_BUILD_HOOK` secret.

Any entry marked `placeholder: true` stops the build, so stand-in text never reaches the live site.
