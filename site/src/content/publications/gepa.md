---
title: 'GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning'
authors:
- Lakshya A Agrawal
- Shangyin Tan
- Dilara Soylu
- Noah Ziems
- Rishi Khare
- Krista Opsahl-Ong
- Arnav Singhvi
- Herumb Shandilya
- Michael J. Ryan
- Meng Jiang
- Christopher Potts
- Koushik Sen
- Alexandros G. Dimakis
- Ion Stoica
- Dan Klein
- Matei Zaharia
- Omar Khattab
year: 2026
date: '2025-08-01'
venue: ICLR 2026
venueShort: ICLR
venueFull: International Conference on Learning Representations (ICLR 2026)
topics:
- Open Source
links:
- label: PDF
  url: https://arxiv.org/pdf/2507.19457
bibtex: |
  @inproceedings{ICLR2026_0e9e708b,
   author = {Agrawal, Lakshya A and Tan, Shangyin and Soylu, Dilara and Ziems, Noah and Khare, Rishi and Opsahl-Ong, Krista and Singhvi, Arnav and Shandilya, Herumb and Ryan, Michael J and Jiang, Meng and Potts, Christopher and Sen, Koushik and Dimakis, Alex and Stoica, Ion and Klein, Dan and Zaharia, Matei and Khattab, Omar},
   booktitle = {International Conference on Learning Representations},
   editor = {C. Vondrick and B. Hariharan and C. Raffel and L. Pinto and D. Yang and A. Faust},
   pages = {8479--8565},
   title = {GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning},
   url = {https://proceedings.iclr.cc/paper_files/paper/2026/file/0e9e708b6f48e14fd0ac29e167413f76-Paper-Conference.pdf},
   volume = {2026},
   year = {2026}
  }
---

Large language models (LLMs) are increasingly adapted to downstream tasks via reinforcement learning (RL) methods like Group Relative Policy Optimization (GRPO), which often require thousands of rollouts to learn new tasks. We argue that the interpretable nature of language can often provide a much richer learning medium for LLMs, compared with policy gradients derived from sparse, scalar rewards. To test this, we introduce GEPA (Genetic-Pareto), a prompt optimizer that thoroughly incorporates natural language reflection to learn high-level rules from trial and error. Given any AI system containing one or more LLM prompts, GEPA samples system-level trajectories (e.g., reasoning, tool calls, and tool outputs) and reflects on them in natural language to diagnose problems, propose and test prompt updates, and combine complementary lessons from the Pareto frontier of its own attempts. As a result of GEPA's design, it can often turn even just a few rollouts into a large quality gain. Across four tasks, GEPA outperforms GRPO by 10% on average and by up to 20%, while using up to 35x fewer rollouts. GEPA also outperforms the leading prompt optimizer, MIPROv2, by over 10% across two LLMs, and demonstrates promising results as an inference-time search strategy for code optimization.
