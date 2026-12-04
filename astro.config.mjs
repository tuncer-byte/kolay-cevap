import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı alınınca SITE_URL ortam değişkenini (Vercel > Settings > Environment Variables) ayarlayın.
const site = process.env.SITE_URL || 'https://sayfacevap.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
