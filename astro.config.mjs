// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkTokens from './src/lib/remark-tokens.ts';

// SITE_URL and BASE_PATH make the same build work on Cloudflare Pages (defaults) and GitHub Pages
// (e.g. SITE_URL=https://user.github.io BASE_PATH=/repo). The domain itself lives in src/config/site.ts.
const SITE_URL = process.env.SITE_URL || 'https://www.example.com';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  // CSS is small, so it's inlined: no render-blocking stylesheet requests.
  build: { format: 'directory', inlineStylesheets: 'always' },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !/\/(thanks|404)\/?$/.test(page) }),
  ],
  // {product} and other tokens are filled inside Markdown and MDX by this plugin (MDX inherits the processor).
  markdown: { processor: unified({ remarkPlugins: [remarkTokens] }) },
  devToolbar: { enabled: false },
});
