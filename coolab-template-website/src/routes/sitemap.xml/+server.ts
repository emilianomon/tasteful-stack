import { routes, seo } from '@self/consts';

const publicRoutes = [
  {
    changeFrequency: 'weekly',
    path: routes.home,
    priority: '1.0',
  },
  {
    changeFrequency: 'weekly',
    path: routes.serviceStatus,
    priority: '0.5',
  },
];

export function GET() {
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...publicRoutes.map(resolveRouteEntry),
    '</urlset>',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Cache-Control': 'max-age=0, s-maxage=3600',
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}

function resolveRouteEntry(route: (typeof publicRoutes)[number]) {
  const url = new URL(route.path, seo.siteUrl).toString();

  return [
    '  <url>',
    `    <loc>${url}</loc>`,
    `    <changefreq>${route.changeFrequency}</changefreq>`,
    `    <priority>${route.priority}</priority>`,
    '  </url>',
  ].join('\n');
}
