// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Kept in public/ because niki-design.css (/newsletter-archive) links to them there.
const FONT_DIR = './public/assets/fonts';
const local = (file, weight, style = 'normal') => ({ src: [`${FONT_DIR}/${file}`], weight, style });

// The old site's URLs have no trailing slash and no .html (e.g. /about, /writing/<slug>), and inbound links
// must keep working. `file` builds about.html, which GitHub Pages serves at /about.
export default defineConfig({
  site: 'https://nikitisza.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  // The old site redirected /projects. GitHub Pages cannot send a 301, so Astro builds a meta-refresh page.
  redirects: { '/projects': '/resources' },
  // The old site showed the text as typed (straight quotes, "..."); smart punctuation would change it.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  // Size-matched fallbacks stop text jumping when the real font arrives.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Europa Nuova',
      cssVariable: '--sans',
      fallbacks: ['Verdana', 'sans-serif'],
      display: 'swap',
      options: {
        variants: [
          local('6156cae3771c7b74fa12ee84_EuropaNuovaRegular.woff', 400),
          local('6156cae3bc74b667e96dccb5_EuropaNuovaItalic.woff', 400, 'italic'),
          local('6156cae32f7d93b60a0b63fc_EuropaNuovaBold.woff', 700),
          local('6156cae3e6bbfc1ea1096a12_EuropaNuovaExtraBold.woff', 800),
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Minion Pro',
      cssVariable: '--serif',
      fallbacks: ['Georgia', 'serif'],
      display: 'swap',
      options: {
        variants: [
          local('6156c1f4a132182e79808280_MinionPro-Regular.woff', 400),
          local('6156c1f456aae0fb028570cd_MinionPro-It.woff', 400, 'italic'),
          local('6156c1f44a284fbdbeba591e_MinionPro-Semibold.woff', 600),
        ],
      },
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Mono',
      cssVariable: '--mono',
      weights: [400, 500],
      styles: ['normal'],
      fallbacks: ['ui-monospace', 'monospace'],
      // Plex Mono has no arrows; this keeps "→" in Menlo instead of a resized Courier New.
      optimizedFallbacks: false,
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Caveat',
      cssVariable: '--hand',
      weights: [600],
      styles: ['normal'],
      fallbacks: ['cursive'],
      display: 'swap',
    },
  ],
});
