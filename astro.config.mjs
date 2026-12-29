// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * ASAA MOTORS — Astro Configuration
 * Static output tailored for Cloudflare Pages deployment.
 * Set `SITE_URL` in Cloudflare Pages environment variables (e.g. https://asaamotors.com)
 * to automatically update canonical links, Open Graph URLs, sitemap.xml, and robots.txt.
 */
const runtimeEnv = /** @type {{ process?: { env?: Record<string, string | undefined> } }} */ (
  globalThis
).process?.env;
const siteUrl = runtimeEnv?.SITE_URL || 'https://asaamotors.example';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    assets: '_assets',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
