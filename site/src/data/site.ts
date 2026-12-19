// Site-wide settings: name, links, which sections show.

export const SITE = {
  name: 'Michael Ryan',
  url: 'https://michryan.com',
  // First sentence of the bio, used for search results and link previews.
  description:
    "Hi, I'm Michael Ryan and I'm a PhD student and Knight-Hennessy scholar studying Artificial Intelligence at Stanford University.",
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
