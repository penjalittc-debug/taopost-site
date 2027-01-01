import { BY_ORIGIN, IS_BY } from '@/lib/by';
export const dynamic = 'force-static';
const BODY = `User-agent: *\nAllow: /\nDisallow: /api/\n\nUser-agent: Yandex\nAllow: /\nDisallow: /api/\nClean-param: utm_source&utm_medium&utm_campaign&utm_term&utm_content&yclid&gclid&_openstat&fbclid&from&ref&src /\n\nSitemap: ${BY_ORIGIN}/sitemap.xml\n`;
export function GET() {
  return IS_BY ? new Response(BODY, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }) : new Response('Not found', { status: 404 });
}
