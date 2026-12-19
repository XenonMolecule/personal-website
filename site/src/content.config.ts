import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per paper in src/content/publications/.
// Front matter holds the metadata; the body is the abstract (leave it empty for no Abstract link).
const publications = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1), // end a name with * for equal contribution
    year: z.number().int(), // the year group in the All view (the venue's year)
    date: z.coerce.date().optional(), // orders papers within a year, newest first
    venue: z.string(), // Selected view, e.g. "ACL 2025"
    venueShort: z.string(), // All view's left column, e.g. "ACL"
    venueFull: z.string().optional(), // searchable only
    topics: z.array(z.string()).default([]),
    award: z.string().optional(),
    featured: z.boolean().default(false), // shown in the Selected view, with its figure
    figure: z.string().optional(), // file name in src/assets/figures/
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    bibtex: z.string(),
    s2: z.array(z.string()).optional(), // Semantic Scholar ids, so the paper check knows it's on the site
    aliases: z.array(z.string()).optional(), // older titles the paper check should treat as this paper
    placeholder: z.boolean().optional(), // stand-in entries fail the build
  }),
});

export const collections = { publications };
