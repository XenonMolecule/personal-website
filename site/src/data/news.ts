// News, newest first. The first five show; the rest open under More.
// `date` is shown as written ("Sep 2025", or just "2026" when the month isn't known).
// Links use Markdown style: [text](url).
//
// Drafted by Claude from the June 2026 CV and the site's existing files, for Michael to review.

export type NewsItem = { date: string; text: string; placeholder?: boolean };

export const NEWS: NewsItem[] = [
  {
    date: '2026',
    text: 'Named a [Knight-Hennessy Scholar](https://undergraduate.gatech.edu/georgia-tech-alumnus-receives-prestigious-knight-hennessy-scholarship/).',
  },
  {
    date: '2026',
    text: 'Two papers accepted to ICLR 2026: [AutoMetrics](https://arxiv.org/abs/2512.17267) and [GEPA](https://arxiv.org/abs/2507.19457).',
  },
  {
    date: '2026',
    text: '[AudioJudge](https://arxiv.org/abs/2507.12705) accepted to EACL 2026.',
  },
  {
    date: 'Sep 2025',
    text: 'Started my PhD at Stanford, advised by [Diyi Yang](https://cs.stanford.edu/~diyiy/) and [Percy Liang](https://cs.stanford.edu/~pliang/), with the James D. Plummer and Johnston Family Graduate Fellowships.',
  },
  {
    date: 'Jul 2025',
    text: 'Three papers at ACL 2025 in Vienna: [SynthesizeMe!](https://aclanthology.org/2025.acl-long.397/), [Mind the Gap](https://aclanthology.org/2025.acl-long.428/), and [DiVA](https://aclanthology.org/2025.acl-long.388/).',
  },
  {
    date: 'Jun 2025',
    text: 'Finished my MS in Computer Science at Stanford.',
  },
  {
    date: 'Nov 2024',
    text: 'Two papers at EMNLP 2024, [MIPRO](https://aclanthology.org/2024.emnlp-main.525/) and [ReadMe++](https://aclanthology.org/2024.emnlp-main.682/), and a talk on DSPy prompt optimization.',
  },
  {
    date: 'Nov 2024',
    text: 'The Stanford AI Lab blog featured our paper on the [unintended impacts of LLM alignment on global representation](https://ai.stanford.edu/blog/teaser-global/).',
  },
  {
    date: 'Sep 2024',
    text: 'Spoke on the unintended consequences of preference tuning LLMs at The Digitalist Papers: Artificial Intelligence and Democracy in America, at Stanford.',
  },
  {
    date: 'Aug 2024',
    text: '[Having Beer after Prayer?](https://aclanthology.org/2024.acl-long.862/) won the Best Social Impact Paper Award at ACL 2024.',
  },
  {
    date: 'Aug 2024',
    text: 'Stanford HAI covered our work in [The Challenge of Aligning AI ChatBots](https://hai.stanford.edu/news/challenge-aligning-ai-chatbots).',
  },
  {
    date: 'Jul 2024',
    text: 'Featured in the BBC article [An AI walks into a bar... Can artificial intelligence be genuinely funny?](https://www.bbc.com/future/article/20240724-can-artificial-intelligence-be-genuinely-funny)',
  },
  {
    date: 'Jun 2024',
    text: 'Started a research internship at [Snowflake](https://www.snowflake.com/en/), working with Daniel Campos and Danmei Xu.',
  },
  {
    date: 'Jun 2024',
    text: 'MarkTechPost covered [MIPRO](https://www.marktechpost.com/2024/06/24/mipro-a-novel-optimizer-that-outperforms-baselines-on-five-of-six-diverse-language-model-lm-programs-using-a-best-in-class-open-source-model-llama-3-8b-by-12-9-accuracy/), our optimizer for multi-stage language model programs.',
  },
  {
    date: 'Mar 2024',
    text: 'VentureBeat covered our study of cultural bias in LLMs: [LLMs exhibit significant Western cultural bias, study finds](https://venturebeat.com/ai/large-language-models-exhibit-significant-western-cultural-bias-study-finds/).',
  },
  {
    date: 'Dec 2023',
    text: 'Joined the DSPy optimizers team with Chris Potts and Omar Khattab.',
  },
  {
    date: 'Sep 2023',
    text: "Started my MS in Computer Science at Stanford and joined Diyi Yang's SALT Lab.",
  },
  {
    date: 'Jul 2023',
    text: '[MultiSim](https://aclanthology.org/2023.acl-long.269/) received an Outstanding Paper Honorable Mention at ACL 2023.',
  },
  {
    date: 'May 2023',
    text: 'Graduated from Georgia Tech with a BS in Computer Science.',
  },
];
