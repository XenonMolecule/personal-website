---
title: Having Beer after Prayer? Measuring Cultural Bias in Large Language Models
authors:
- Tarek Naous
- Michael J. Ryan
- Alan Ritter
- Wei Xu
year: 2024
date: '2023-05-23'
venue: ACL 2024
venueShort: ACL
venueFull: 62nd Annual Meeting of the Association for Computational Linguistics
topics:
- Human Centered
- Multilingual
award: Best Social Impact Paper Award
links:
- label: PDF
  url: https://aclanthology.org/2024.acl-long.862.pdf
- label: Data
  url: https://github.com/tareknaous/camel
bibtex: |
  @inproceedings{naous-etal-2024-beer,
      title = "Having Beer after Prayer? Measuring Cultural Bias in Large Language Models",
      author = "Naous, Tarek  and
        Ryan, Michael J  and
        Ritter, Alan  and
        Xu, Wei",
      editor = "Ku, Lun-Wei  and
        Martins, Andre  and
        Srikumar, Vivek",
      booktitle = "Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",
      month = aug,
      year = "2024",
      address = "Bangkok, Thailand",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2024.acl-long.862",
      doi = "10.18653/v1/2024.acl-long.862",
      pages = "16366--16393",
  }
---

Are language models culturally biased? It is important that language models conform to the cultural aspects of the communities they serve. However, we show in this paper that language models suffer from a significant bias towards Western culture when handling and generating text in Arabic, often preferring, and producing Western-fitting content as opposed to the relevant Arab content. We quantify this bias through a likelihood scoring-based metric using naturally occurring contexts that we collect from online social media. Our experiments reveal that both Arabic monolingual and multilingual models exhibit bias towards Western culture in eight different cultural aspects (person names, food, clothing, location, literature, beverage, religion, and sports). Models also tend to exhibit more bias when prompted with Arabic sentences that are more linguistically aligned with English. These findings raise concerns about the cultural relevance of current language models. Our analyses show that providing culture-indicating tokens or culturally-relevant demonstrations to the model can help in debiasing.
