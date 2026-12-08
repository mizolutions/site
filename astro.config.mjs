// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import {
  publishedBlogSlugs,
  rehypeUnpublishedLinks,
} from './src/utils/rehype-unpublished-links.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://mizolutions.com',
  output: 'static',
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap()],
  markdown: {
    // Queued posts are cross-linked before they are live: unwrap links to
    // not-yet-published siblings so the weekly drip never ships a 404.
    rehypePlugins: [[rehypeUnpublishedLinks, { live: publishedBlogSlugs() }]],
  },
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
