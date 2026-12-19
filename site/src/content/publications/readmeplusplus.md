---
title: 'ReadMe++: Benchmarking Multilingual Language Models for Multi-Domain Readability Assessment'
aliases:
- Towards Massively Multi-domain Multilingual Readability Assessment
authors:
- Tarek Naous
- Michael J. Ryan
- Anton Lavrouk
- Mohit Chandra
- Wei Xu
year: 2024
date: '2023-05-23'
venue: EMNLP 2024
venueShort: EMNLP
venueFull: 2024 Conference on Empirical Methods in Natural Language Processing
topics:
- Multilingual
links:
- label: PDF
  url: https://aclanthology.org/2024.emnlp-main.682.pdf
- label: Data
  url: https://github.com/tareknaous/readme
bibtex: |
  @inproceedings{naous-etal-2024-readme,
      title = "{R}ead{M}e++: Benchmarking Multilingual Language Models for Multi-Domain Readability Assessment",
      author = "Naous, Tarek  and
        Ryan, Michael J  and
        Lavrouk, Anton  and
        Chandra, Mohit  and
        Xu, Wei",
      editor = "Al-Onaizan, Yaser  and
        Bansal, Mohit  and
        Chen, Yun-Nung",
      booktitle = "Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing",
      month = nov,
      year = "2024",
      address = "Miami, Florida, USA",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2024.emnlp-main.682",
      doi = "10.18653/v1/2024.emnlp-main.682",
      pages = "12230--12266",
  }
---

We present ReadMe++, a massively multi-domain multilingual dataset for automatic readability assessment. Prior work on readability assessment has been mostly restricted to the English language and one or two text domains. Additionally, the readability levels of sentences used in many previous datasets are assumed on the document-level other than sentence-level, which raises doubt about the quality of previous evaluations. We address those gaps in the literature by providing an annotated dataset of 9,757 sentences in Arabic, English, Hindi, French, and Russian collected from 112 different data sources. Unlike previous datasets, ReadMe++ offers more domain and language diversity and is manually annotated at a sentence level using the Common European Framework of Reference for Languages (CEFR) and through a Rank-and-Rate annotation framework that reduces subjectivity in annotation. Our experiments demonstrate that models fine-tuned using ReadMe++ achieve strong cross-lingual transfer capabilities and generalization to unseen domains. ReadMe++ will be made publicly available to the research community.
