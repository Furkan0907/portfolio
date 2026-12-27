import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the production domain, also after a custom
// domain is added. SITE_URL overrides it on any other host.
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;

export default defineConfig({
  site: SITE_URL || (VERCEL_PROJECT_PRODUCTION_URL ? `https://${VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4321'),
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', tr: 'tr' } },
      filter: (page) => /\/(en|tr)\//.test(page),
    }),
  ],
});
