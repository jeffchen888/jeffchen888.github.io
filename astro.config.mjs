// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const newsreader = '@fontsource-variable/newsreader/files/newsreader-latin-opsz';
const plexSans = '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin';
const plexMono = '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin';

export default defineConfig({
  site: 'https://jeffchen888.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },

  // Old URLs from the Jekyll site. `/about.html` is a static file in public/.
  redirects: {
    '/resume': '/cv/',
    '/about': '/',
  },

  // Self-hosted from npm packages: visitors' browsers make no third-party font requests.
  // Metric-matched fallbacks are defined in src/styles/global.css.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      fallbacks: [],
      options: {
        variants: [
          { src: [`${newsreader}-normal.woff2`], weight: '200 800', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-plex-sans',
      fallbacks: [],
      options: {
        variants: [
          { src: [`${plexSans}-400-normal.woff2`], weight: 400, style: 'normal' },
          { src: [`${plexSans}-500-normal.woff2`], weight: 500, style: 'normal' },
          { src: [`${plexSans}-600-normal.woff2`], weight: 600, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-plex-mono',
      fallbacks: [],
      options: {
        variants: [
          { src: [`${plexMono}-400-normal.woff2`], weight: 400, style: 'normal' },
          { src: [`${plexMono}-500-normal.woff2`], weight: 500, style: 'normal' },
        ],
      },
    },
  ],

  integrations: [
    sitemap({
      filter: (page) => !/\/(resume|about)\/$/.test(new URL(page).pathname),
    }),
  ],
});
