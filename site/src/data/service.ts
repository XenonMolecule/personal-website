// Service, from the CV. One line per role, venues newest first.
// Area Chair or Program Chair go above Reviewer once they exist.

export const ROLES: [role: string, venues: string[]][] = [
  ['Reviewer', ['ACL 2026', 'ICLR 2026', 'EMNLP 2025', 'ACL 2025 SRW', 'TSAR 2024 @ EMNLP']],
];

export const OTHER_SERVICE: [what: string, years: string][] = [
  ['GT Honors Program Application Review Committee', '2020\u201322'],
  ['Bits of Good Web Development for Atlanta Non-profit Organizations', '2020\u201322'],
];

// Shown only when SHOW_MENTORING is true in site.ts: [name, program and years].
export const MENTORING: [name: string, detail: string][] = [];
