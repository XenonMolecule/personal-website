---
title: 'AudioJudge: Understanding What Works in Large Audio Model Based Speech Evaluation'
authors:
- Potsawee Manakul*
- Woody Haosheng Gan*
- Michael J. Ryan
- Ali Sartaz Khan
- Warit Sirichotedumrong
- Kunat Pipatanakul
- William Held
- Diyi Yang
year: 2026
date: '2025-07-01'
venue: EACL 2026
venueShort: EACL
venueFull: Conference of the European Chapter of the Association for Computational Linguistics (EACL 2026)
topics:
- Speech
links:
- label: PDF
  url: https://arxiv.org/pdf/2507.12705
- label: Code
  url: https://github.com/Woodygan/AudioJudge
bibtex: "@misc{manakul2025audiojudgeunderstandingworkslarge,\n      title={AudioJudge: Understanding What Works in Large Audio Model Based Speech Evaluation}, \n      author={Potsawee Manakul and Woody Haosheng Gan and Michael J. Ryan and Ali Sartaz Khan and Warit Sirichotedumrong and Kunat Pipatanakul and William Held and Diyi Yang},\n      year={2025},\n      eprint={2507.12705},\n      archivePrefix={arXiv},\n      primaryClass={cs.CL},\n      url={https://arxiv.org/abs/2507.12705}, \n}\n"
---

Current speech evaluation suffers from two critical limitations - the need and difficulty of designing specialized systems targeting individual audio characteristics, and poor correlation between automatic evaluation methods and human preferences. This work presents a systematic study of Large Audio Model (LAM) as a Judge, AudioJudge, investigating whether it can provide a unified evaluation framework that addresses both challenges. We systematically explore AudioJudge across audio characteristic detection tasks, including pronunciation, speaking rate, speaker identification and speech quality, and system-level human preference simulation for automated benchmarking. We investigate different prompt engineering strategies, finding that audio concatenation combined with in-context learning significantly improves performance across both audio characteristic detection and human preference simulation tasks. We further introduce a multi-aspect ensemble AudioJudge to enable general-purpose multi-aspect audio evaluation. This method decomposes speech assessment into specialized judges for lexical content, speech quality, and paralinguistic features, achieving up to 0.91 Spearman correlation with human preferences on our system ranking benchmark. Robustness analysis reveals that while LAMs maintain strong performance under acoustic noise, they exhibit significant verbosity and positional biases that require careful mitigation.
