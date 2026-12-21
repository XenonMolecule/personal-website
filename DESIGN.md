# Site redesign: design decisions

A running log of the decisions for the new site, made together with Claude. Decisions are made one at a time; nothing here is final until it's marked as decided.

## Direction

A classic, polished academic homepage: clean, with good use of space and a bit of real CSS. No text-only minimalism, no experimental or illustrated layouts, and not a blog-first site.

- **Loved:** Nicholas Carlini (nicholas.carlini.com), Shreya Shankar (sh-reya.com), Jason Wei (jasonwei.net)
- **Good starting point:** Jon Barron (jonbarron.info)
- **Parts worth borrowing:** Mitchell Gordon (publication filtering), Sasha Rush (small figures on highlighted papers)
- The references show the kind of site, not fonts or colors to reuse.

Full reactions to the 47 sites: https://claude.ai/artifact/15NU8t6Wy5GcbTQXHYqimG

## Decided (2026-12-17)

| Decision | Choice |
|---|---|
| First screen | Bio on the left, large photo on the right |
| Structure | One long homepage (CV and teaching linked from it) |
| Color | White background, near-black text, one strong accent color |
| Type | Serif for name and headings, sans-serif for body text |
| Heading serif | Libre Caslon Text |
| Body sans | Public Sans |
| Accent color | Cardinal, #8C1515 |
| Header (desktop) | Name in a top bar with the site links on the right. The bar keeps one height whatever the name size; the links grow slightly with the name. A little extra space above the name: 14px top padding on desktop (2026-12-18). On phones the menu-button header uses 12px above and below, as the sandbox showed it. |
| Name | Large size (30px), regular case, no separate title line |
| Photo | Large: photo column about 1 : 1.65 against the bio, square crop, 6px corners |
| Contact links | A row at the end of the bio, left-aligned with the text: icon + label, 15.5px labels, 17px icons. Nothing under the photo. Email, Scholar, GitHub, Twitter, CV; CV is listed only here, not in the bar; Twitter bird; Cardinal. (Changed 2026-12-18: the small row under the photo felt ugly and boring, and the text too small.) |
| Site links (bar) | News, Publications, Open Source, Teaching (Blog hidden until the first post) |
| News | Date column; latest five, then an "Older news" button centered on a thin line across the column ("Hide older news" when open) that opens the rest in a capped, scrolling box. Michael picked the button on 2026-12-19, replacing the plain "More". |
| Phones | Photo centered above the bio. Header: name on the left, a menu button on the right that opens the site links as a list under the bar; picking a link closes it. (Changed 2026-12-18: the centered header left a link alone on a second line.) |
| Papers before 2023 | Left out of the publication list. Their PDFs stay online at the same addresses so Google Scholar keeps finding them. (2026-12-18) |
| Publication topics | Open Source, Human Centered, Multilingual, Speech. Keep each paper's tag focused; use two only when a paper truly spans both. Open Source: MIPRO, GEPA, LangProBe, Generative Curation. Human Centered: SynthesizeMe, EnronQA, Unintended Impacts, Having Beer after Prayer, Memory-Aware Reward Modeling, Test-Time Adaptation through Human-Agent Interaction, Reflections on Human-Centered LLMs, Whose Knowledge Counts?. Multilingual: MultiSim, ReadMe++, Having Beer after Prayer, To Lie or Not to Lie?. Speech: DiVA, Mind the Gap, AudioJudge. (2026-12-18; the six 2026 papers were tagged by Claude on 2026-12-19, for Michael to check) |
| Publication links | Bracketed text links, [PDF] [Code] and so on, in both the Selected and All views. No icons. Cardinal. Abstract and BibTeX links open a popup window (title, text, Copy button for BibTeX). (2026-12-18) |
| Publications: placement | On the homepage, with a Selected / All switch in the section heading. Opens on Selected (the featured papers). Search sits in the heading too; typing switches to All. (2026-12-18) |
| Publications: entry | Title first in sans, near-black (Cardinal on hover); authors with Michael in bold, full names; author lists over 10 shortened around Michael with an "all N" expander; "* equal contribution" note. (2026-12-18) |
| Publications: venue | All view: short venue in a left column (ACL, EMNLP, Preprint). Selected view: italic line under the authors (ACL 2025). Awards as filled Cardinal tags, aligned with the title. (2026-12-18) |
| Publications: years and figures | All view grouped by year, the year on a thin rule. Featured papers show a small figure on the left, in the Selected view only. On phones the figure sits above the entry, centered. (2026-12-18) |
| Publications: Selected papers | Generative Curation (Atlantic-CC), MIPRO, Unintended Impacts. SynthesizeMe! is no longer featured. (2026-12-19) |
| Generative Curation figure | The Atlantic-CC header from the marin-community/atlantic-cc repo, cropped just before the sailboat so the whole subtitle shows (1285 by 533 of the 1600 by 533 original). Michael preferred the real header to Claude's redrawings of it. (2026-12-19) |
| Atlantic-CC mark | "Two swells": the header's bright and deep blues (#0081fd, #004dba) as two wave bands edged in white, in a rounded square, drawn for the card and picked in the Atlantic-CC sandbox. The sailboat is kept for Marin. (2026-12-19) |
| Open Source: Selected software | DSPy, Marin, SynthesizeMe!, in that order. AutoMetrics is under All only, so the Selected / All switch now shows. Every dataset is Selected. (2026-12-19) |
| Open Source: more datasets | EnronQA (Hugging Face MichaelR207/enron_qa_0922) after Atlantic-CC, and ReadMe++ (tareknaous/readme) after MultiSim, both from links on the old site's paper pages. MultiSim gets a [V2] link to MichaelR207/MultiSimV2 next to its Hugging Face link. DSPy gets a [Website] link to dspy.ai. Then, under All only (selected: false): AudioJudge (Woodygan/AudioJudge, with a [PyPI] link) and Talk Arena (SALT-NLP/talk-arena, website talkarena.org, paper Mind the Gap) in Software, and GlobalLies (zohaib-khan5040/globallies, paper To Lie or Not to Lie?) in Datasets. None of the three has a Hugging Face dataset. The old student projects (Knock Knock, Sign Assist) stay off. (2026-12-19) |
| Marin | In Open Source software after DSPy, as a project Michael contributes to. Mark: the sailboat cut from the Atlantic-CC header (the wave under its hull whited out). Links: GitHub (marin-community/marin), Website (marin.community), and Paper, which goes to the Generative Curation / Atlantic-CC paper as Michael asked. (2026-12-19) |
| Publications: filters | Topic and year chips above the All list, with a count and Clear. On phones, filters sit behind a Filters button next to the search box. (2026-12-18) |
| Section order | News, Publications, Open Source, Talks, Teaching, Service. (2026-12-18) |
| Open Source | Section named "Open Source" (also in the bar). Software, then Datasets, each a grid of bordered cards. A small logo mark (24px in a 32px tile) beside the name where the project has one; no descriptions; the name and links only. GitHub stars and Hugging Face likes on every entry that has them, at the right end of the name line. A count of zero is left off (Michael, 2026-12-19). The software list names DSPy as a whole, not just MIPROv2, so it shows DSPy's star count. (2026-12-18) |
| Open Source: Selected / All | A Selected / All switch in the section heading, as in Publications, shown once some entries are left out of Selected. Selected shows the entries Michael marks; All lists every package and dataset, since many more are coming, in the same cards as Selected. (2026-12-18) |
| Stars and likes | Fetched from the GitHub and Hugging Face APIs at build time, with a daily rebuild to keep them fresh. Visitors' browsers never call those APIs. If a lookup fails (say GitHub's rate limit), the build falls back to the last count the live site published at `/stats.json`, so it shows yesterday's number instead of none (Michael's idea, 2026-12-19). The daily rebuild runs from a Netlify build hook saved as the `NETLIFY_BUILD_HOOK` secret (set up 2026-12-19). Shown as 39.6k above 1,000. (2026-12-18) |
| Talks | Each talk once, with the places it was given listed after it, newest first, separated by dots. After three places the rest fold into a "+N more" button that opens that talk's list (on desktop and phones). On phones: place names are cut at a colon ("The Digitalist Papers"), and the places line is smaller and grey. Dates never split across lines; a wrapped line never starts with a dot. More appears once there are over three different talks. (2026-12-18) |
| Teaching | One entry per course, each time Michael taught it listed under it. (2026-12-18) CS329Z Engineering AI Agents added first (2026-12-19): "Instructor and co-creator, Autumn 2026" (Michael's wording), so it reads as teaching the course, not as a TA. Links: Website, Lectures (the Stanford Online YouTube playlist), Assignment 1 and Assignment 2 (the starter repos). Course names are plain text; a course's official site for Michael's run is its own [Website] link, first among its links (Michael, 2026-12-19): CS329Z, CS221 Spring 2024, and CS124 Winter 2024 (the archived site, which lists him as a TA). CS3600 has none: the student-wiki link the old site used now goes to a scam page, so it was removed. |
| Service | One line per role, listing venues with years, newest first (Reviewer now; Area Chair and Program Chair get their own lines above it once they exist). Other service on its own lines with years. (2026-12-18) Reviewer: ICLR 2027 (added 2026-12-19), ACL 2026, EMNLP 2025, ACL 2025 SRW, TSAR 2024 @ EMNLP. |
| Section headings | A thin rule under each heading. (2026-12-18) |
| Links in bio and news | Cardinal, underlined on hover. (2026-12-18) |
| Footer | One line: "Last updated December 2026" on the left; Email, Scholar, GitHub and Twitter icons on the right. No copyright line. (2026-12-18) |
| Dark mode | Light only. (2026-12-18) |
| Homepage sections | Keep Teaching. Add Open Source (software and datasets), Talks, and Service. Mentoring is built but switched off (one flag in the code) until Michael has mentees who've finished a project; then the section becomes "Service & Mentoring" and its layout choice (two columns, one block, stacked) comes back. Until then there is no Mentoring heading or placeholder on the site. Drop Projects, Work Experience, Awards and Contact: Contact is covered by the links under the photo, and work experience and fellowships fit in the bio and CV. (2026-12-18) |

Layout locked 2026-12-17 from the layout sandbox (https://claude.ai/artifact/JEWU3UySCBMojiZVqBrYG5, `layout/main` v3; the icon style was the default shown, not a separate save). Publications locked 2026-12-18 from the publications sandbox (https://claude.ai/artifact/UQGiToM9SsQdFjKQ8XWYco, `pubs/main` v6). The rest of the homepage locked 2026-12-18 from the homepage sandbox (https://claude.ai/artifact/NvazqZ583tBJ3L5zaSXQBK, `rest/main` v85).

## Requirements

- Works well on phones. The photo stays a prominent opener on small screens.
- News is a focal section.
- Publications are grouped by year by default, with fast filtering and search.
- A few highlighted papers get a small figure; most entries are text only.
- Paper awards are shown on the entry.
- Adding a paper should eventually be semi-automated (for example from BibTeX).
- The writing is Michael's own, with no jokes.
- A Blog link in the site links, hidden until the first post exists.
- The current contact links (left-aligned under the photo) and the corner site links feel off. Carlini's name-in-the-header is a reference point.
- Don't copy Carlini's exact layout (for example his centered title-and-email caption under the photo).
- Phones get their own layout choices, but they must feel continuous with desktop.
- Contact links get icons (Simple Icons for GitHub, Scholar and Twitter; Material icons for Email and CV). The row stays within the photo's edges and never leaves one link alone on a second line.
- Publication search and filtering live in the Publications section of the homepage (one long page, no separate publications page).
- **No made-up content on the real site.** Sandbox text stays in the sandboxes and is never copied into the site, and that includes text written as drafts. The sandboxes hold placeholder news, talks, service and mentoring entries, draft one-line descriptions for software and datasets, and empty "Package name" / "Dataset name" entries in the Open Source All view. On the real site, every entry is Michael's own writing or comes straight from his existing content files, such as his teaching pages and paper metadata. A section with no real entries is hidden, never filled. If the build ever needs stand-in data, each stand-in entry is flagged as a placeholder and the build fails while any flag remains.
- Repo data to fix before launch: `content/publication/gepa/cite.bib` holds Mind the Gap's BibTeX; "Having Beer after Prayer?" and ReadMe++ are dated 2023 in their files but are ACL 2024 and EMNLP 2024; ReadMe++ uses its old arXiv title; DiVA's Video link points to a post on X.
- The CV (`static/uploads/cv.pdf`, June 2026) is newer than the site's publication files. Two CV papers have no page on the site: AutoMetrics (ICLR 2026) and CooperBench (arXiv 2026). Three venues have changed: GEPA is now ICLR 2026, AudioJudge EACL 2026, and LangProBe EMNLP 2025 Findings. ReadMe++'s EMNLP 2024 title, checked on the ACL Anthology (2024.emnlp-main.682), is "ReadMe++: Benchmarking Multilingual Language Models for Multi-Domain Readability Assessment". The site uses that title. The CV still has the old arXiv title, "Towards Massively Multi-Domain Multilingual Readability Assessment". The CV is also the source for Talks, Service, and the Software & Datasets entries and their descriptions.

## The build (started 2026-12-18)

- Tech stack: **Astro** (Michael confirmed 2026-12-18), deployed on Netlify. The new site lives in `site/` on the `redesign-astro` branch; the Hugo files stayed in place until launch. Launched 2026-12-19 (PR #1 merged); the Hugo files were then removed. Everything the site serves is under `site/`: the old `static/uploads/` PDFs and every old publication file are in `site/public/`, and the Knock Knock project PDF was kept at `/project/humor-bot/KnockKnock.pdf` so its old link still works. Paths below that start with `static/` or `content/` refer to the old Hugo layout. `site/README.md` says where each kind of content is edited.
- Fonts are self-hosted from npm (Fontsource), so visitors' browsers make no requests to Google.
- Slides: the MIPRO slides (`content/publication/mipro/Slides.pdf`) belong to the DSPy talk, and the Unintended Impacts slides (`content/publication/unintendedconsequences/Slides.pdf`) to the Unintended Consequences talk (Michael confirmed 2026-12-18). Each has a [Slides] link after the talk's title.
- **News was drafted by Claude at Michael's request** ("Simply releasing a paper is not always news"), only from facts in the June 2026 CV and the site's files. No "Released X" entries. The first draft had 19 entries; Michael found it "wayyy too cluttered" (2026-12-19), so it is now 10 one-line entries: milestones, acceptances and awards only. Left out: press coverage (BBC, Stanford HAI, VentureBeat, MarkTechPost, the SAIL blog), the Digitalist Papers talk (it's in Talks), finishing the MS, fellowship names, advisor links and the Snowflake link. Michael also cut the DSPy line: starting on DSPy isn't news (2026-12-19). Still waiting for Michael's review. Months added for the 2026 entries (2026-12-19): Knight-Hennessy May 2026 (the cohort was announced May 12, 2026), ICLR and EACL 2026 Jan 2026 (decisions came out Jan 22 and Jan 3). Same day, Michael found the clipped style weird ("Research internship at Snowflake."), so every entry was rewritten the way PhD students' news usually reads (looked at owenqueen.com, calebziems.com and rosewang2008.github.io): full first-person sentences, "our" papers, the venue and city, exclamation marks only on the big moments, no emoji. CS329Z added as the newest entry (Sep 2026, the first lecture was Sep 23), at Michael's request; News now has 11 entries.
- Publications were migrated with every fix listed under Requirements: CV venues and years, ReadMe++'s EMNLP title, GEPA's rebuilt BibTeX (also corrected in `/publication/gepa/cite.bib`), and the CV's award wording ("Best Social Impact Paper Award", "Outstanding Paper Honorable Mention"). Equal-contribution marks were added to Mind the Gap and AudioJudge, following the CV. AutoMetrics and CooperBench were added, with authors, links and BibTeX taken from their arXiv pages.
- Course names follow the CV ("CS221: Artificial Intelligence Principles and Techniques", "CS3600: Introduction to Artificial Intelligence").
- The bio is the sandbox version: the first paragraph of the current bio, plus its "Previously…" sentence. The research-interest sentence with links [1]–[5] and the CV/resume line are left out, as they were in the sandbox. Michael rewrote the bio on 2026-12-19 (three paragraphs, with Atlantic-CC, and "co-led the MIPROv2 prompt optimizer and contributed to GEPA"); Claude only filled in the Atlantic-CC, MIPROv2 and GEPA links.
- "Last updated" in the footer is the month of the latest git commit.
- The Open Source Selected / All switch appears once an entry is marked `selected: false`; until then there is nothing for All to add, so there is no switch. Michael agreed on 2026-12-19, after first reading the missing switch on the preview as broken. With no JavaScript, every entry shows.
- Old addresses: `/uploads/cv.pdf`, `/uploads/resume.pdf` and `/uploads/SOP.pdf` stay where they are. Every file from the old publication pages stays at `/publication/<paper>/<file>`. The old page addresses redirect to the matching homepage section.
- Stars and likes: fetched at build time. A daily rebuild is set up in `.github/workflows/daily-rebuild.yml`; it needs a Netlify build hook saved as the `NETLIFY_BUILD_HOOK` repository secret. A read-only `GITHUB_TOKEN` in Netlify's environment avoids GitHub's anonymous rate limit.
- Root `netlify.toml` now builds `site/`. Root `.gitignore` now ignores only the Hugo `/public/`, so `site/public/` is no longer ignored.

## Paper pipeline (2026-12-19)

- Michael asked whether new papers could be found automatically. Google Scholar has no API and blocks automated requests, so the pipeline uses Semantic Scholar's official API, with the arXiv API and ACL Anthology for full author names, abstracts and BibTeX.
- It never publishes on its own. A weekly GitHub Action (`.github/workflows/new-papers.yml`) opens a pull request with a drafted file per new paper. Michael checks the authors, topics and links, then merges. `npm run papers` and `npm run add-paper` do the same by hand. See `site/README.md`.
- Semantic Scholar splits Michael across four author profiles (all in `site/papers.config.json`): 2346983543 (most recent papers), 2072630251 ("Michael Joseph Ryan", 2018–2024), 2307018251 (MIPRO, GEPA, LangProBe), and 2282598077. Only EnronQA in 2282598077 is his; the rest (19 papers, from virology to orthodontics) belongs to other Michael J. Ryans. Its 2024 INCOSE paper "Traceability – A vision for now and tomorrow" got past the field filter (it lists no field), so 2282598077 was taken out of `papers.config.json` on 2026-12-19; EnronQA is already on the site. The check keeps only computer science and linguistics papers from 2023 on. Since 2026-12-19 a new paper must also share at least one coauthor with a paper already on the site (Michael's idea); papers that don't are listed as skipped, not drafted. Tested both ways: with 2282598077 put back, Traceability is skipped, and Memory-Aware Reward Modeling, hidden from the site, is still found (shared coauthors Shirley Wu, Jiaxin Pei). CooperBench moved to COLM 2026 the same day (checked on COLM's accepted papers list). GEPA's BibTeX is now the official one from the ICLR 2026 proceedings (also at its old address, `/publication/gepa/cite.bib`).
- The first check (2026-12-19) found six 2026 papers that are on Semantic Scholar but not on the site: Reflections and New Directions for Human-Centered LLMs, Efficient Test-Time Adaptation through Human-Agent Interaction, Generative Curation Yields Bigger and Better Data for Pretraining LLMs, Whose Knowledge Counts? (CHI 2026), To Lie or Not to Lie? (ACL 2026), and Memory-Aware Reward Modeling. It also found one paper that isn't his: "Traceability – A vision for now and tomorrow" (INCOSE 2024). None of them has been added.
- Preview: draft pull request #1 builds a Netlify deploy preview. Redirects, files, counts and the footer were checked on it.

- SEO (2026-12-19): `robots.txt` and `/sitemap.xml`; the photo as the link-preview image (`og:image`); a schema.org Person record (name, Stanford, Georgia Tech, and the Scholar, GitHub and Twitter links as `sameAs`); the name in the top bar is the homepage's `h1` (looks the same); a 96px favicon (Google wants multiples of 48px) and `/favicon.ico`; the netlify.app address redirects to michryan.com. The 404 page stays `noindex`, and Netlify already marks deploy previews `noindex`. Page title "Michael Ryan · Stanford" and search snippet "Stanford PhD student and Knight-Hennessy Scholar working on open-source, human-centered AI. Core contributor to DSPy and the Marin Project." (Michael approved, 2026-12-19); both live in `site/src/data/site.ts`.

- Layout shift (2026-12-20): Search Console flagged CLS above 0.1 on desktop (0.20 for `/`, 0.19 for the old `/publication/` pages). Its data runs to 2026-12-18, the day before launch, so it measures the old Hugo site. On the new site, the only shift found is text rewrapping when the fonts arrive on a first visit (Libre Caslon is about 7% wider than Georgia, Public Sans about 5% wider than Arial). Measured in Chrome with the fonts held back until after the first paint (worst case): 0.013 at desktop size and 0.07 to 0.09 at phone size, so already under 0.1. Fonts now come from Astro's font setup (`astro.config.mjs`), which adds size-matched stand-ins (Times New Roman at 117.7% for Libre Caslon, Arial at 104.9% for Public Sans) and preloads the two regular weights; the same worst case then measures 0.002 at desktop size and 0.065 at phone size. The font files are byte-for-byte the ones used before, so the finished page looks the same. Opening abstracts and switching filters don't count: Google ignores shifts within half a second of a click, and nothing on the site animates or changes size on hover.

## CV (2026-12-19)

- The CV's source is a private Overleaf project, cloned into `cv/` (ignored by this repo). Michael wants nobody else able to change it, so the source isn't in the public repo; only the PDF is.
- Not a git submodule: Netlify fetches submodules on every deploy, can only authenticate to private ones over SSH, and Overleaf's git takes only a token over HTTPS, so deploys would fail.
- `.github/workflows/cv.yml` adds the site's new papers to the CV (`site/scripts/cv-sync.mjs`), pushes that to Overleaf, and rebuilds `site/public/uploads/cv.pdf` whenever Overleaf changes. The flow Michael asked for: the weekly check opens a pull request and requests his review (GitHub emails him), he merges it if the papers are his, and the paper goes onto the site, onto the CV on Overleaf, and into the CV PDF.
- The sync only adds entries and fills in a venue for entries labeled ARXIV; it never rewrites one, so edits on Overleaf stay.
- Publication order (Michael, 2026-12-19): newest first by when each paper came out, the conference's date for conference papers and the arXiv date for preprints, so preprints and conferences mix within a year. Conference dates are in `venueDates` in `site/papers.config.json` (start dates from each conference's site: EACL Mar 24, CHI Apr 13, ICLR Apr 23, ACL Jul 2, COLM Oct 6, 2026). New papers are placed by date, and a preprint that gets a venue moves to the conference's date. The CV was re-sorted once this way; papers from the same conference keep their order. Entries copy the CV's style ("MJ Ryan" in bold, initials, arXiv and ACL Anthology landing pages). Author lists over 20 show the first three, Michael, and the last two.
- The CV lists only work that's mainly Michael's (2026-12-19): its Open Source section has Atlantic-CC added, but not Marin, the DSPy repo or GlobalLies, which the site lists.
- First sync (2026-12-19): the six 2026 papers added, CooperBench's venue set to COLM 2026, the AudioJudge link fixed, ReadMe++ given its published title, plus the SAC Highlight Award, CS329Z (Instructor and Co-Creator) and ICLR 2027 reviewing.
- "Last updated" (Michael, 2026-12-19): the dates on the site and the CV move only when something changes, never on a rebuild. Adding a paper moves both automatically; other changes worth noting move them by hand. The site's date is `lastUpdated` in `site/src/data/site.ts` (it used to come from the latest commit, so a README edit moved it). The CV's is `\lastupdated` in `main.tex`; Overleaf's git commits carry the time they were fetched, not edited, so they can't supply it.

## Still open

- [ ] Clean up the Semantic Scholar profiles (claim 2346983543, move papers into it, take EnronQA out of 2282598077), then trim `papers.config.json` to the one profile (2282598077 is already out of it)
- [x] The six 2026 papers found by the check are on the site (2026-12-19). Generative Curation (Atlantic-CC) is in Selected, and Atlantic-CC is the first entry in Open Source Datasets. To Lie or Not to Lie? carries its ACL 2026 SAC Highlight Award from the ACL Anthology. Michael's undergraduate thesis (A Survey of Non-English Parallel Corpora for Text Simplification, Georgia Tech) is left off on purpose.

- [ ] Michael reviews the rewritten News entries
- [x] AutoMetrics topic: Open Source (Michael, 2026-12-19: it's open source)
- [ ] Topic for CooperBench (none yet, so a topic filter hides it)
- [x] Abstracts for AutoMetrics and CooperBench, taken from their arXiv pages (2026-12-19)
- [ ] DSPy's [Paper] link in Open Source goes to the MIPRO paper; change it if the original DSPy paper or dspy.ai fits better
- [ ] DiVA's Video link still points to a post on X
- [x] The CV's AudioJudge link pointed to GEPA's arXiv page; fixed in the CV (2026-12-19)
- [x] "Ella Li" stays on the site for Mind the Gap and DiVA: her official name is Minzhi Li (kept in the BibTeX) but she goes by Ella (Michael, 2026-12-19)
- [ ] Minor details Michael is listing
- [ ] Favicon (the old "M" icon is used for now), and the link preview image for social shares
- [ ] Which photo (the current avatar is used for now)
- [ ] Launch: commit, open a Netlify deploy preview, check redirects there, then merge to go live

The live site is michryan.com (Netlify). The old config's `baseURL` still says michaelryan.tech; the new build sets it to michryan.com.
