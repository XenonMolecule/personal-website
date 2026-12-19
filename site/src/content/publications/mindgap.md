---
title: 'Mind the Gap: Static and Interactive Evaluations of Large Audio Models'
authors:
- Ella Li*
- William Held*
- Michael J. Ryan
- Kunat Pipatanakul
- Potsawee Manakul
- Hao Zhu
- Diyi Yang
year: 2025
date: '2025-07-22'
venue: ACL 2025
venueShort: ACL
venueFull: 63rd Annual Meeting of the Association for Computational Linguistics
topics:
- Speech
links:
- label: PDF
  url: https://aclanthology.org/2025.acl-long.428.pdf
- label: Code
  url: https://github.com/SALT-NLP/talk-arena/
- label: Website
  url: https://talkarena.org
bibtex: |
  @inproceedings{li-etal-2025-mind,
      title = "Mind the Gap: Static and Interactive Evaluations of Large Audio Models",
      author = "Li, Minzhi  and
        Held, William  and
        Ryan, Michael J.  and
        Pipatanakul, Kunat  and
        Manakul, Potsawee  and
        Zhu, Hao  and
        Yang, Diyi",
      editor = "Che, Wanxiang  and
        Nabende, Joyce  and
        Shutova, Ekaterina  and
        Pilehvar, Mohammad Taher",
      booktitle = "Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",
      month = jul,
      year = "2025",
      address = "Vienna, Austria",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2025.acl-long.428/",
      doi = "10.18653/v1/2025.acl-long.428",
      pages = "8749--8766",
      ISBN = "979-8-89176-251-0",
  }
---

As AI chatbots become ubiquitous, voice interaction presents a compelling way to enable rapid, high-bandwidth communication for both semantic and social signals. This has driven research into Large Audio Models (LAMs) to power voice-native experiences. However, aligning LAM development with user goals requires a clear understanding of user needs and preferences to establish reliable progress metrics. This study addresses these challenges by introducing an interactive approach to evaluate LAMs and collecting 7,500 LAM interactions from 484 participants. Through topic modeling of user queries, we identify primary use cases for audio interfaces. We then analyze user preference rankings and qualitative feedback to determine which models best align with user needs. Finally, we evaluate how static benchmarks predict interactive performance - our analysis reveals no individual benchmark strongly correlates with interactive results (𝜏 ≤ 0.33 for all benchmarks). While combining multiple coarse-grained features yields modest predictive power (R2=0.30), only two out of twenty datasets on spoken question answering and age prediction show significantly positive correlations. This suggests a clear need to develop LAM evaluations that better correlate with user preferences.
