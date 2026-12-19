---
title: "Memory-Aware Reward Modeling: Learning Human Preferences for LLM Memory Use"
authors:
- "Yijiang River Dong"
- "Zexue He"
- "Cheng Yu"
- "Tiancheng Hu"
- "Michael J. Ryan"
- "Jan Batzner"
- "Zheng Hui"
- "Shaolong Wu"
- "Orestis Papakyriakopoulos"
- "Alex Pentland"
- "Nigel Collier"
- "Jiaxin Pei"
year: 2026
date: "2026-10-22"
venue: "Preprint"
venueShort: "Preprint"
venueFull: "arXiv preprint"
topics:
- Human Centered
links:
- label: "PDF"
  url: "https://arxiv.org/pdf/2610.31272"
- label: "Code"
  url: "https://github.com/dong-river/memory-aware-RM"
bibtex: |
  @misc{dong2026memory,
      title = "Memory-Aware Reward Modeling: Learning Human Preferences for {LLM} Memory Use",
      author = "Dong, Yijiang River and
        He, Zexue and
        Yu, Cheng and
        Hu, Tiancheng and
        Ryan, Michael J. and
        Batzner, Jan and
        Hui, Zheng and
        Wu, Shaolong and
        Papakyriakopoulos, Orestis and
        Pentland, Alex and
        Collier, Nigel and
        Pei, Jiaxin",
      year = "2026",
      eprint = "2610.31272",
      archivePrefix = "arXiv",
      url = "https://arxiv.org/abs/2610.31272"
  }
---
Memory enables language model assistants to maintain continuity across sessions and generate personalized responses, but knowing more about a user does not necessarily produce responses they prefer. Existing evaluations assess memory capabilities without directly establishing whether memory use benefits the user. To study this gap, we collect approximately 1,000 pairwise judgments from 87 participants using their own ChatGPT queries and personal memories. We find that memory-conditioned responses are not consistently preferred over responses generated without memory and in some cases, users strongly prefer the latter. Automatic evaluators also show limited agreement with users and favor memory-conditioned responses substantially more often than users do. Motivated by these gaps, we introduce a memory-aware reward model that learns from user judgments, achieving 72.8% preference prediction accuracy and outperforming the existing baselines. Our findings motivate evaluation and optimization objectives that align memory use with the preferences of the people whose information is being used. Our code is available at https://github.com/dong-river/memory-aware-RM.
