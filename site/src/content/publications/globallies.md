---
title: "To Lie or Not to Lie? Investigating The Biased Spread of Global Lies by LLMs"
authors:
- "Zohaib Khan"
- "Mustafa Dogan"
- "Ifeoma Okoh"
- "Pouya Sadeghi"
- "Siddhartha Shrestha"
- "Sergius Justus Chesami Nyah"
- "Mahmoud O. Mokhiamar"
- "Michael J. Ryan"
- "Tarek Naous"
year: 2026
date: "2026-04-08"
venue: "ACL 2026"
venueShort: "ACL"
venueFull: "64th Annual Meeting of the Association for Computational Linguistics"
topics:
- Multilingual
award: SAC Highlight Award
links:
- label: "PDF"
  url: "https://aclanthology.org/2026.acl-long.695.pdf"
- label: "Code"
  url: "https://github.com/zohaib-khan5040/globallies"
- label: "Video"
  url: "https://aclanthology.org/2026.acl-long.695.mp4"
s2: ["e6f8f9c7eead11a36da4c41a72c1e47d3600eeaa"]
bibtex: |
  @inproceedings{khan-etal-2026-lie,
      title = "To Lie or Not to Lie? Investigating The Biased Spread of Global Lies by {LLM}s",
      author = "Khan, Zohaib  and
        Dogan, Mustafa  and
        Okoh, Ifeoma  and
        Sadeghi, Pouya  and
        Shrestha, Siddhartha  and
        Nyah, Sergius Justus Chesami  and
        Mokhiamar, Mahmoud O.  and
        Ryan, Michael J  and
        Naous, Tarek",
      editor = "Liakata, Maria  and
        Moreira, Viviane P.  and
        Zhang, Jiajun  and
        Jurgens, David",
      booktitle = "Proceedings of the 64th Annual Meeting of the {A}ssociation for {C}omputational {L}inguistics (Volume 1: Long Papers)",
      month = jul,
      year = "2026",
      address = "San Diego, California, United States",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2026.acl-long.695/",
      doi = "10.18653/v1/2026.acl-long.695",
      pages = "15209--15228",
      ISBN = "979-8-89176-390-6"
  }
---
Misinformation is on the rise, and the strong writing capabilities of LLMs lower the barrier for malicious actors to produce and disseminate false information. We study how LLMs behave when prompted to spread misinformation across languages and target countries, and introduce GlobalLies, a multilingual parallel dataset of 440 misinformation generation prompt templates and 6,867 entities, spanning 8 languages and 195 countries. Using both human annotations and large-scale LLM-as-a-judge evaluations across hundreds of thousands of generations from state-of-the-art models, we show that misinformation generation varies systematically based on the country being discussed. Propagation of lies by LLMs is substantially higher in many lower-resource languages and for countries with a lower Human Development Index (HDI). We find that existing mitigation strategies provide uneven protection: input safety classifiers exhibit cross-lingual gaps, and retrieval-augmented fact-checking remains inconsistent across regions due to unequal information availability. We release GlobalLies for research purposes, aiming to support the development of mitigation strategies to reduce the spread of global misinformation: https://github.com/zohaib-khan5040/globallies
