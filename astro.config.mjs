import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address, used in canonical links, the sitemap and share previews.
// Change it here when the domain changes. SITE_URL overrides it.
const site = process.env.SITE_URL || 'https://furkan-demirci.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', tr: 'tr' } },
      filter: (page) => /\/(en|tr)\//.test(page),
    }),
  ],
});
