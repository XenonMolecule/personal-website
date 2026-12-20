// /sitemap.xml for search engines. The site is one page; the CV is listed too.
// The page's lastmod is the footer's "Last updated" date, so daily rebuilds don't change it.
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${url('/')}</loc><lastmod>${SITE.lastUpdated}</lastmod></url>`,
    `  <url><loc>${url('/uploads/cv.pdf')}</loc></url>`,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
