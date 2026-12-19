// Teaching, one entry per course, newest first. From the CV and the old Teaching pages.

export type Course = {
  code: string;
  name: string;
  school: string;
  url?: string; // the official course site for Michael's run, shown as a [Website] link
  runs: string[]; // each time taught, newest first
  links?: { label: string; url: string }[];
  placeholder?: boolean;
};

export const TEACHING: Course[] = [
  {
    code: 'CS329Z',
    name: 'Engineering AI Agents',
    school: 'Stanford',
    url: 'https://cs329z.stanford.edu/',
    runs: ['Instructor and co-creator, Autumn 2026'],
    links: [
      { label: 'Lectures', url: 'https://www.youtube.com/playlist?list=PLPRcF5HR02_U' },
      { label: 'Assignment 1', url: 'https://github.com/cs329z/assignment1-harness' },
      { label: 'Assignment 2', url: 'https://github.com/cs329z/assignment2-evals' },
    ],
  },
  {
    code: 'CS221',
    name: 'Artificial Intelligence Principles and Techniques',
    school: 'Stanford',
    url: 'https://stanford-cs221.github.io/spring2024/',
    runs: ['Head CA, Spring 2024', 'CA, Autumn 2023'],
  },
  {
    code: 'CS124',
    name: 'From Languages to Information',
    school: 'Stanford',
    url: 'https://web.stanford.edu/class/archive/cs/cs124/cs124.1244/',
    runs: ['CA, Winter 2024'],
    links: [{ label: 'Code', url: 'https://github.com/cs124/pa7-chatbot/tree/main' }],
  },
  {
    code: 'CS3600',
    name: 'Introduction to Artificial Intelligence',
    school: 'Georgia Tech',
    runs: ['Head TA, 2021\u201323'],
    links: [{ label: 'Video', url: 'https://www.youtube.com/watch?v=o2ZBPCSyCd4' }],
  },
];
