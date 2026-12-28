import { cargoCities, cargoPath } from '@/lib/cargoCities';

export const dynamic = 'force-static';

export function GET() {
  const urls = [cargoPath(), ...cargoCities.map(cargoPath)];
  const entries = urls.map(path => `  <url><loc>https://taopost.ru${path}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
