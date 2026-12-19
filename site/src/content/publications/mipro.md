---
title: Optimizing Instructions and Demonstrations for Multi-Stage Language Model Programs
authors:
- Krista Opsahl-Ong*
- Michael J. Ryan*
- Josh Purtell
- David Broman
- Christopher Potts
- Matei Zaharia
- Omar Khattab
year: 2024
date: '2024-11-10'
venue: EMNLP 2024
venueShort: EMNLP
venueFull: 2024 Conference on Empirical Methods in Natural Language Processing
topics:
- Open Source
featured: true
figure: mipro.png
links:
- label: PDF
  url: https://aclanthology.org/2024.emnlp-main.525.pdf
- label: Code
  url: https://github.com/stanfordnlp/dspy
- label: Data
  url: https://github.com/stanfordnlp/dspy/tree/main/testing
- label: Slides
  url: /publication/mipro/Slides.pdf
- label: Video
  url: https://youtu.be/cEiB7_Wl53g
bibtex: |
  @inproceedings{opsahl-ong-etal-2024-optimizing,
      title = "Optimizing Instructions and Demonstrations for Multi-Stage Language Model Programs",
      author = "Opsahl-Ong, Krista  and
        Ryan, Michael J  and
        Purtell, Josh  and
        Broman, David  and
        Potts, Christopher  and
        Zaharia, Matei  and
        Khattab, Omar",
      editor = "Al-Onaizan, Yaser  and
        Bansal, Mohit  and
        Chen, Yun-Nung",
      booktitle = "Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing",
      month = nov,
      year = "2024",
      address = "Miami, Florida, USA",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2024.emnlp-main.525",
      doi = "10.18653/v1/2024.emnlp-main.525",
      pages = "9340--9366",
  }
---

Language Model Programs, i.e. sophisticated pipelines of modular language model (LM) calls, are increasingly advancing NLP tasks, but they require crafting prompts that are jointly effective for all modules. We study prompt optimization for LM programs, i.e. how to update these prompts to maximize a downstream metric without access to module-level labels or gradients. To make this tractable, we factorize our problem into optimizing the free-form instructions and few-shot demonstrations of every module and introduce several strategies to craft task-grounded instructions and navigate credit assignment across modules. Our strategies include (i) program- and data-aware techniques for proposing effective instructions, (ii) a stochastic mini-batch evaluation function for learning a surrogate model of our objective, and (iii) a meta-optimization procedure in which we refine how LMs construct proposals over time. Using these insights we develop MIPRO, a novel algorithm for optimizing LM programs. MIPRO outperforms baseline optimizers on five of seven diverse multi-stage LM programs using a best-in-class open-source model (Llama-3-8B), by as high as 13% accuracy. We have released our new optimizers and benchmark in DSPy at [http://dspy.ai](http://dspy.ai).
