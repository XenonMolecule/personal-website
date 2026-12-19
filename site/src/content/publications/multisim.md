---
title: 'Revisiting non-English Text Simplification: A Unified Multilingual Benchmark'
authors:
- Michael J. Ryan
- Tarek Naous
- Wei Xu
year: 2023
date: '2023-07-10'
venue: ACL 2023
venueShort: ACL
venueFull: 61st Annual Meeting of the Association for Computational Linguistics
topics:
- Multilingual
award: Outstanding Paper Honorable Mention
links:
- label: PDF
  url: /publication/multisim/2023.acl-long.269.pdf
- label: Code
  url: https://github.com/xenonmolecule/multisim
- label: Data
  url: https://huggingface.co/datasets/MichaelR207/MultiSim
- label: Slides
  url: /publication/multisim/MultiSim_slides.pdf
- label: Poster
  url: /publication/multisim/MultiSimPoster.pdf
- label: Video
  url: https://youtu.be/J81KIBXxkSY
bibtex: |
  @inproceedings{ryan-etal-2023-revisiting,
      title = "Revisiting non-{E}nglish Text Simplification: A Unified Multilingual Benchmark",
      author = "Ryan, Michael  and
        Naous, Tarek  and
        Xu, Wei",
      booktitle = "Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",
      month = jul,
      year = "2023",
      address = "Toronto, Canada",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2023.acl-long.269",
      doi = "10.18653/v1/2023.acl-long.269",
      pages = "4898--4927",
  }
---

Recent advancements in high-quality, large-scale English resources have pushed the frontier of English Automatic Text Simplification (ATS) research. However, less work has been done on multilingual text simplification due to the lack of a diverse evaluation benchmark that covers complex-simple sentence pairs in many languages. This paper introduces the MultiSim benchmark, a collection of 27 resources in 12 distinct languages containing over 1.7 million complex-simple sentence pairs. This benchmark will encourage research in developing more effective multilingual text simplification models and evaluation metrics. Our experiments using MultiSim with pre-trained multilingual language models reveal exciting performance improvements from multilingual training in non-English settings. We observe strong performance from Russian in zero-shot cross-lingual transfer to low-resource languages. We further show that few-shot prompting with BLOOM-176b achieves comparable quality to reference simplifications outperforming fine-tuned models in most languages. We validate these findings through human evaluation.
