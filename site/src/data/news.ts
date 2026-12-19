// News, newest first. The first five show; the rest open under More.
// `date` is shown as written ("Sep 2025", or just "2026" when the month isn't known).
// Links use Markdown style: [text](url).
//
// Drafted by Claude from the June 2026 CV and the site's existing files, for Michael to review.
// Kept short: milestones, acceptances and awards, one line each. Talks live in Talks; press is left out.
// Written the way PhD students' news usually reads: full first-person sentences, "our" papers,
// the venue and city, and an exclamation mark only on the big moments. (Rewritten 2026-12-19.)

export type NewsItem = { date: string; text: string; placeholder?: boolean };

export const NEWS: NewsItem[] = [
  {
    date: 'Sep 2026',
    text: 'Excited to teach [CS329Z: Engineering AI Agents](https://cs329z.stanford.edu/), a new Stanford course I co-created, alongside Diyi Yang and John Yang! The lectures are [on YouTube](https://www.youtube.com/playlist?list=PLPRcF5HR02_U).',
  },
  {
    date: 'May 2026',
    text: 'Honored to be named a [Knight-Hennessy Scholar](https://undergraduate.gatech.edu/georgia-tech-alumnus-receives-prestigious-knight-hennessy-scholarship/)!',
  },
  {
    date: 'Jan 2026',
    text: 'Our papers [AutoMetrics](https://arxiv.org/abs/2512.17267) and [GEPA](https://arxiv.org/abs/2507.19457) were accepted to ICLR 2026, and [AudioJudge](https://arxiv.org/abs/2507.12705) to EACL 2026!',
  },
  {
    date: 'Sep 2025',
    text: 'Excited to start my PhD at Stanford, advised by Diyi Yang and Percy Liang!',
  },
  {
    date: 'Jul 2025',
    text: 'Three of our papers appeared at ACL 2025 in Vienna: [SynthesizeMe!](https://aclanthology.org/2025.acl-long.397/), [Mind the Gap](https://aclanthology.org/2025.acl-long.428/), and [DiVA](https://aclanthology.org/2025.acl-long.388/).',
  },
  {
    date: 'Nov 2024',
    text: 'Our papers [MIPRO](https://aclanthology.org/2024.emnlp-main.525/) and [ReadMe++](https://aclanthology.org/2024.emnlp-main.682/) were presented at EMNLP 2024 in Miami.',
  },
  {
    date: 'Aug 2024',
    text: 'Our paper [Having Beer after Prayer?](https://aclanthology.org/2024.acl-long.862/) won the Best Social Impact Paper Award at ACL 2024!',
  },
  {
    date: 'Jun 2024',
    text: 'Joined Snowflake as a research intern.',
  },
  {
    date: 'Sep 2023',
    text: "Started my MS in Computer Science at Stanford, working with Diyi Yang in the SALT Lab.",
  },
  {
    date: 'Jul 2023',
    text: 'Our paper [MultiSim](https://aclanthology.org/2023.acl-long.269/) received an Outstanding Paper Honorable Mention at ACL 2023!',
  },
  {
    date: 'May 2023',
    text: 'Graduated from Georgia Tech with a BS in Computer Science.',
  },
];
