import type { APIRoute } from 'astro';
import { DEMO_VEHICLES } from '@data/demo-vehicles';
import { SITE_CONFIG } from '@data/site';

export const prerender = true;

interface SitemapEntry {
  path: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? SITE_CONFIG.seo.canonicalBase).replace(/\/$/, '');
  const lastmod = new Date().toISOString().split('T')[0];

  const staticRoutes: SitemapEntry[] = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/vehicles', changefreq: 'weekly', priority: '0.9' },
    { path: '/about', changefreq: 'monthly', priority: '0.7' },
    { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  ];

  const vehicleRoutes: SitemapEntry[] = DEMO_VEHICLES.map((v) => ({
    path: `/vehicles/${v.slug}`,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  const urls = [...staticRoutes, ...vehicleRoutes]
    .map(
      (entry) => `  <url>
    <loc>${base}${entry.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
