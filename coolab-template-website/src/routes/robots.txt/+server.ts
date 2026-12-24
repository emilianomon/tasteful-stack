import { seo } from '@self/consts';

export function GET() {
  const body = [
    '# allow crawling everything by default',
    'User-agent: *',
    'Disallow:',
    '',
    `Sitemap: ${new URL('/sitemap.xml', seo.siteUrl).toString()}`,
  ].join('\n');

  return new Response(body, {
    headers: {
      'Cache-Control': 'max-age=0, s-maxage=3600',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
