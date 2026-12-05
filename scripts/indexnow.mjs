// Yayından sonra yeni/değişen sayfaları IndexNow ile Bing, Yandex vb. arama motorlarına bildirir.
// Kullanım: npm run build && node scripts/indexnow.mjs            (sitemap'teki tüm adresler)
//           node scripts/indexnow.mjs /7-sinif/matematik/...        (yalnızca verilen yollar)
// Anahtar dosyası public/<anahtar>.txt olarak sitede yayında olmalıdır.
import { readFileSync, readdirSync } from 'node:fs';

const SITE = process.env.SITE_URL || 'https://www.kolay-cevap.com';
const anahtar = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace('.txt', '');
if (!anahtar) throw new Error('public/ içinde IndexNow anahtar dosyası yok');

let adresler = process.argv.slice(2).map((y) => new URL(y, SITE).href);
if (!adresler.length) {
  const xml = readdirSync('dist').filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(`dist/${f}`, 'utf8')).join('');
  adresler = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const host = new URL(SITE).host;
const yanit = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: anahtar, keyLocation: `${SITE}/${anahtar}.txt`, urlList: adresler.slice(0, 10000) }),
});
console.log(`IndexNow: ${adresler.length} adres gönderildi → HTTP ${yanit.status}`);
