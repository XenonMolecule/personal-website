---
title: Unintended Impacts of LLM Alignment on Global Representation
authors:
- Michael J. Ryan
- William Held
- Diyi Yang
year: 2024
date: '2024-03-23'
venue: ACL 2024
venueShort: ACL
venueFull: 62nd Annual Meeting of the Association for Computational Linguistics
topics:
- Human Centered
featured: true
figure: unintendedconsequences.png
links:
- label: PDF
  url: https://arxiv.org/pdf/2402.15018
- label: Code
  url: https://github.com/SALT-NLP/unintended-impacts-of-alignment
- label: Data
  url: https://huggingface.co/datasets/SALT-NLP/AskRedditCountries
- label: Slides
  url: /publication/unintendedconsequences/Slides.pdf
- label: Poster
  url: /publication/unintendedconsequences/Poster.pdf
- label: Video
  url: https://youtu.be/SMTsPRUxMfI
bibtex: "@misc{ryan2024unintended,\n      title={Unintended Impacts of LLM Alignment on Global Representation}, \n      author={Michael J. Ryan and William Held and Diyi Yang},\n      year={2024},\n      eprint={2402.15018},\n      archivePrefix={arXiv},\n      primaryClass={cs.CL}\n}\n"
---

Before being deployed for user-facing applications, developers align Large Language Models (LLMs) to user preferences through a variety of procedures, such as Reinforcement Learning From Human Feedback (RLHF) and Direct Preference Optimization (DPO). Current evaluations of these procedures focus on benchmarks of instruction following, reasoning, and truthfulness. However, human preferences are not universal, and aligning to specific preference sets may have unintended effects. We explore how alignment impacts performance along three axes of global representation, English dialects, multilingualism, and opinions from and about countries worldwide. Our results show that current alignment procedures create disparities between English dialects and global opinions. We find alignment improves capabilities in several languages. We conclude by discussing design decisions that led to these unintended impacts and recommendations for more equitable preference tuning.
