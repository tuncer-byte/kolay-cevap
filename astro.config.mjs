import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { tumCevapSayfalari, sayfaYolu, siniflar } from './src/data/katalog.ts';

// Alan adı: www.kolay-cevap.com (kolay-cevap.com → www'ye 308 ile yönlenir, Vercel alan adı ayarı).
// Önizleme ortamları için SITE_URL ortam değişkeniyle değiştirilebilir.
const site = process.env.SITE_URL || 'https://www.kolay-cevap.com';

// Cevap sayfalarının son güncelleme tarihi sitemap'e lastmod olarak yazılır.
const guncellemeler = new Map(
  tumCevapSayfalari().map((k) => [sayfaYolu(k.sinif, k.ders, k.kitap, k.sayfa), k.sayfa.guncelleme]),
);

const bosSiniflar = siniflar.filter((s) => s.dersler.length === 0).map((s) => s.slug);

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap({
      // noindex sayfalar (404, arama, cevabı olmayan sınıflar) sitemap'e girmez.
      filter: (page) => !page.includes('/404') && new URL(page).pathname !== '/ara/' && !bosSiniflar.some((s) => new URL(page).pathname === `/${s}/`),
      serialize(item) {
        const tarih = guncellemeler.get(new URL(item.url).pathname);
        return tarih ? { ...item, lastmod: new Date(tarih + 'T12:00:00Z').toISOString() } : item;
      },
    }),
  ],
});
