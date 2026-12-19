---
title: 'LangProBe: a Language Programs Benchmark'
authors:
- Shangyin Tan
- Lakshya A Agrawal
- Arnav Singhvi
- Liheng Lai
- Michael J. Ryan
- Dan Klein
- Omar Khattab
- Koushik Sen
- Matei Zaharia
year: 2025
date: '2025-05-01'
venue: EMNLP 2025 (Findings)
venueShort: EMNLP Findings
venueFull: 'Findings of the Association for Computational Linguistics: EMNLP 2025'
topics:
- Open Source
links:
- label: PDF
  url: https://arxiv.org/pdf/2502.20315
bibtex: "@misc{tan2025langprobelanguageprogramsbenchmark,\n      title={LangProBe: a Language Programs Benchmark}, \n      author={Shangyin Tan and Lakshya A Agrawal and Arnav Singhvi and Liheng Lai and Michael J Ryan and Dan Klein and Omar Khattab and Koushik Sen and Matei Zaharia},\n      year={2025},\n      eprint={2502.20315},\n      archivePrefix={arXiv},\n      primaryClass={cs.CL},\n      url={https://arxiv.org/abs/2502.20315}, \n}\n"
---

Composing language models (LMs) into multi-step language programs and automatically optimizing their modular prompts is now a mainstream paradigm for building AI systems, but the tradeoffs in this space have only scarcely been studied before. We introduce LangProBe, the first large-scale benchmark for evaluating the architectures and optimization strategies for language programs, with over 2000 combinations of tasks, architectures, optimizers, and choices of LMs. Using LangProBe, we are the first to study the impact of program architectures and optimizers (and their compositions together and with different models) on tradeoffs of quality and cost. We find that optimized language programs offer strong cost--quality Pareto improvement over raw calls to models, but simultaneously demonstrate that human judgment (or empirical decisions) about which compositions to pursue is still necessary for best performance. We will open source the code and evaluation data for LangProBe.
