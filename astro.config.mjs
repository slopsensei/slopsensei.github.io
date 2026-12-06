import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served at https://slopsensei.shipronin.com (GitHub Pages, org site slopsensei/slopsensei.github.io).
// build.format 'file' keeps the old paths working: /download.html, /privacy.html, /license.html, /support.html.
export default defineConfig({
  site: 'https://slopsensei.shipronin.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
