import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { tumCevapSayfalari, sayfaYolu } from './src/data/katalog.ts';

// Alan adı alınınca SITE_URL ortam değişkenini (Vercel > Settings > Environment Variables) ayarlayın.
const site = process.env.SITE_URL || 'https://sayfacevap.vercel.app';

// Cevap sayfalarının son güncelleme tarihi sitemap'e lastmod olarak yazılır.
const guncellemeler = new Map(
  tumCevapSayfalari().map((k) => [sayfaYolu(k.sinif, k.ders, k.kitap, k.sayfa), k.sayfa.guncelleme]),
);

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const tarih = guncellemeler.get(new URL(item.url).pathname);
        return tarih ? { ...item, lastmod: new Date(tarih + 'T12:00:00Z').toISOString() } : item;
      },
    }),
  ],
});
