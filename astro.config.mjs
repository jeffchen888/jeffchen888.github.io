// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jeffchen888.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },

  // Old URLs from the Jekyll site. `/about.html` is a static file in public/.
  redirects: {
    '/resume': '/cv/',
    '/about': '/',
  },

  integrations: [
    sitemap({
      filter: (page) => !/\/(resume|about)\/$/.test(new URL(page).pathname),
    }),
  ],
});
