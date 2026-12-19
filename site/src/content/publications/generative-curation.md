---
title: "Generative Curation Yields Bigger and Better Data for Pretraining LLMs"
authors:
- "Michael J. Ryan"
- "William Held"
- "Suhas Kotha"
- "Yejin Choi"
- "Diyi Yang"
- "Percy Liang"
year: 2026
date: "2026-12-01"
venue: "Preprint"
venueShort: "Preprint"
venueFull: "arXiv preprint"
topics:
- Open Source
featured: true
figure: generative-curation.png
links:
- label: "PDF"
  url: "https://arxiv.org/pdf/2612.02061"
- label: "Code"
  url: "https://github.com/marin-community/atlantic-cc"
- label: "Data"
  url: "https://huggingface.co/datasets/commoncrawl/atlantic-cc-v1.0"
- label: "Models"
  url: "https://huggingface.co/collections/marin-community/atlantic-cc"
bibtex: |
  @misc{ryan2026generative,
      title = "Generative Curation Yields Bigger and Better Data for Pretraining {LLM}s",
      author = "Ryan, Michael J. and
        Held, William and
        Kotha, Suhas and
        Choi, Yejin and
        Yang, Diyi and
        Liang, Percy",
      year = "2026",
      eprint = "2612.02061",
      archivePrefix = "arXiv",
      url = "https://arxiv.org/abs/2612.02061"
  }
---
Modern large language models (LLMs) are pretrained largely on data curated from the internet. Because of the web's vast scale, pretraining relies on inexpensive curation: heuristic rules and classifiers to extract text from HTML and filter documents. We introduce Generative Curation with LLMs (GC-LLM), which replaces both stages with an LLM and a natural language specification of useful training data. The LLM follows the spec to transform raw HTML into training text or discard unsuitable documents. On a fixed pool of Common Crawl data, GC-LLM yields 13.5 times as many training tokens as DCLM and 1.3 times as many as Nemotron-CC. Across models with 157M, 1B, and 2.9B parameters and two LM evaluation suites, models pretrained on these tokens achieve lower bits per byte (bpb) than both baselines by up to 12.9%. To make this approach practical at web scale, we distill GC-LLM into a fast cascade comprising FastText, a 26M-param transformer, and a 68M-param BERT model, which we call Generative Curation with Cascade (GC-Cascade). GC-Cascade agrees with the LLM curator on 94.6% of filtering decisions and further reduces best observed bpb by 5.3-9.1% on 1B and 2.9B models. We use this cascade to construct Atlantic-CC, a 17.1T-token dataset, and release code and models to reproduce our data.
