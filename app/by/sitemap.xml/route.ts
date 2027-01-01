import { BY_ORIGIN, BY_PAGES, IS_BY } from '@/lib/by';
export const dynamic = 'force-static';
export function GET() {
  if (!IS_BY) return new Response('Not found', { status: 404 });
  const urls = BY_PAGES.map((p) => `  <url><loc>${BY_ORIGIN}${p.path === '/' ? '' : p.path}</loc><lastmod>2027-01-01</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
