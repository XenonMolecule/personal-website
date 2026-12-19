---
title: 'AutoMetrics: Approximate Human Judgements with Automatically Generated Evaluators'
authors:
- Michael J. Ryan
- Yanzhe Zhang
- Amol Salunkhe
- Yi Chu
- Di Xu
- Diyi Yang
year: 2026
date: '2025-12-19'
venue: ICLR 2026
venueShort: ICLR
venueFull: International Conference on Learning Representations (ICLR 2026)
topics:
- Open Source
links:
- label: PDF
  url: https://arxiv.org/pdf/2512.17267
- label: Code
  url: https://github.com/SALT-NLP/AutoMetrics
bibtex: |
  @misc{ryan2025autometrics,
      title = "AutoMetrics: Approximate Human Judgements with Automatically Generated Evaluators",
      author = "Ryan, Michael J. and
        Zhang, Yanzhe and
        Salunkhe, Amol and
        Chu, Yi and
        Xu, Di and
        Yang, Diyi",
      year = "2025",
      eprint = "2512.17267",
      archivePrefix = "arXiv",
      url = "https://arxiv.org/abs/2512.17267"
  }
---

Evaluating user-facing AI applications remains a central challenge, especially in open-ended domains such as travel planning, clinical note generation, or dialogue. The gold standard is user feedback (e.g., thumbs up/down) or behavioral signals (e.g., retention), but these are often scarce in prototypes and research projects, or too-slow to use for system optimization. We present AutoMetrics, a framework for synthesizing evaluation metrics under low-data constraints. AutoMetrics combines retrieval from MetricBank, a collection of 48 metrics we curate, with automatically generated LLM-as-a-Judge criteria informed by lightweight human feedback. These metrics are composed via regression to maximize correlation with human signal. AutoMetrics takes you from expensive measures to interpretable automatic metrics. Across 5 diverse tasks, AutoMetrics improves Kendall correlation with human ratings by up to 33.4% over LLM-as-a-Judge while requiring fewer than 100 feedback points. We show that AutoMetrics can be used as a proxy reward to equal effect as a verifiable reward. We release the full AutoMetrics toolkit and MetricBank to accelerate adaptive evaluation of LLM applications.
