# michryan.com

The source for [michryan.com](https://michryan.com), Michael Ryan's personal site. It's built with
[Astro](https://astro.build) and deployed on Netlify from `main`.

## Run it locally

```sh
cd site
npm install
npm run dev    # a live preview at http://localhost:4321
```

## What's where

- `site/` is the site itself. [`site/README.md`](site/README.md) says where each kind of content is
  edited (bio, news, publications, open source, talks, teaching, service) and how the new-paper check works.
- `cv/` (not in this repo) is a private clone of the CV's Overleaf project. A workflow keeps the CV and the
  site in step; [`site/README.md`](site/README.md#cv) has the details.
- [`DESIGN.md`](DESIGN.md) logs the design decisions and the reasons for them.
- `netlify.toml` tells Netlify to build `site/`.
- `.github/workflows/` has the daily rebuild, which keeps GitHub stars and Hugging Face likes fresh;
  the weekly check for new papers, which opens a pull request when it finds one; and the CV sync.
