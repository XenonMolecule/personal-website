// Talks, from the CV. Each talk once; places newest first.
// Talks are ordered by their most recent place. Over three talks, the rest fold under More.

export type Talk = {
  title: string;
  slides?: string;
  places: [date: string, place: string][];
  placeholder?: boolean;
};

export const TALKS: Talk[] = [
  {
    title: 'DSPy: Prompt Optimization for LM Programs',
    slides: '/publication/mipro/Slides.pdf',
    places: [
      ['Jun 2025', 'Trail of Bits'],
      ['Jan 2025', 'JPMorgan Chase'],
      ['Nov 2024', 'EMNLP 2024'],
      ['Sep 2024', 'Transformers at Work 2024'],
      ['Sep 2024', 'Bay Area AI'],
      ['Sep 2024', 'Snowflake'],
      ['Jul 2024', 'UC Berkeley LLM Meetup'],
    ],
  },
  {
    title: 'The Unintended Consequences of Preference Tuning LLMs',
    slides: '/publication/unintendedconsequences/Slides.pdf',
    places: [
      ['Sep 2024', 'The Digitalist Papers: Artificial Intelligence and Democracy in America (Stanford University)'],
      ['Feb 2024', 'Carnegie Mellon University - Qatar'],
      ['Jan 2024', 'Snowflake'],
    ],
  },
  {
    title: 'A Survey of Non-English Parallel Corpora for Text Simplification',
    places: [['Apr 2023', 'Georgia Tech Undergraduate Research Symposium']],
  },
];
