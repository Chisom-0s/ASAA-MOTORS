import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@data/site';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? SITE_CONFIG.seo.canonicalBase).replace(/\/$/, '');

  const body = `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
