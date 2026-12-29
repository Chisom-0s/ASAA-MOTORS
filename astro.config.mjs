// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * ASAA MOTORS — Astro Configuration
 * Phase 1: Static frontend foundation targeting Cloudflare Pages deployment.
 * Replace `site` with the production domain before Phase 4/5 SEO finalization.
 */
export default defineConfig({
  site: 'https://asaamotors.example',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    assets: '_assets',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
