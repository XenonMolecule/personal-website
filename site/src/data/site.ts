// Site-wide settings: name, links, which sections show.

export const SITE = {
  name: 'Michael Ryan',
  // The browser tab and search-result title; "Stanford" tells this Michael Ryan apart from the others.
  title: 'Michael Ryan · Stanford',
  url: 'https://michryan.com',
  // The snippet under the title in search results, and the text in link previews (aim for under ~155 characters).
  description:
    'Stanford PhD student and Knight-Hennessy Scholar working on open-source, human-centered AI. Core contributor to DSPy and the Marin Project.',
  // The footer's "Last updated" month. Rebuilds don't change it: move it after a change worth noting.
  // .github/workflows/cv.yml moves it when a new paper is added.
  lastUpdated: '2026-12-19',
};

// The row at the end of the bio. The footer repeats all but the CV.
export const CONTACT = [
  { label: 'Email', title: 'Email', icon: 'i-mail', href: 'mailto:michaeljryan@stanford.edu' },
  { label: 'Scholar', title: 'Google Scholar', icon: 'i-scholar', href: 'https://scholar.google.com/citations?user=8APGEEkAAAAJ' },
  { label: 'GitHub', title: 'GitHub', icon: 'i-github', href: 'https://github.com/XenonMolecule' },
  { label: 'Twitter', title: 'Twitter', icon: 'i-bird', href: 'https://x.com/michaelryan207' },
  { label: 'CV', title: 'CV', icon: 'i-cv', href: '/uploads/cv.pdf' },
];

// Links in the top bar. Add { label: 'Blog', href: '/blog/' } once the first post exists.
export const NAV = [
  { label: 'News', href: '/#news' },
  { label: 'Publications', href: '/#publications' },
  { label: 'Open Source', href: '/#open-source' },
  { label: 'Teaching', href: '/#teaching' },
];

// Publication topic chips, in this order (a topic shows once a paper uses it).
export const TOPICS = ['Open Source', 'Human Centered', 'Multilingual', 'Speech'];

// Turn on once there are mentees to list in src/data/service.ts.
// The section then becomes "Service & Mentoring".
export const SHOW_MENTORING = false;
