import type { APIRoute } from 'astro';
import { SITE_ADI, SITE_SLOGAN, aktifSiniflar, kitapYolu, kitapTuru, kitapSayfalari } from '../data/katalog';
import { rehberler, rehberYolu } from '../data/rehberler';

/**
 * llms.txt: yapay zekâ asistanlarının siteyi hızlıca anlaması için düz metin özet (https://llmstxt.org).
 * Katalogdan otomatik üretilir; yeni kitap eklendikçe kendiliğinden güncellenir.
 */
export const GET: APIRoute = ({ site }) => {
  const u = (yol: string) => new URL(yol, site).href;
  const satirlar: string[] = [
    `# ${SITE_ADI}`,
    '',
    `> ${SITE_SLOGAN}. 1-12. sınıf MEB ders kitabı ve çalışma kitabı cevapları (Türkiye Yüzyılı Maarif Modeli, 2026-2027). Lise içerikleri en çok talep gören derslerden başlayarak eklenir.`,
    '',
    'Bu site Millî Eğitim Bakanlığı ile bağlantılı değildir. Cevaplar ve açıklamalar ekibimiz tarafından yazılır; kitap metni veya görseli yayımlanmaz. Alıntılarken ilgili sayfaya bağlantı verin.',
    '',
    'Adres yapısı: /{sınıf}/{ders}/{kitap}/sayfa-{numara}/ (ör. /7-sinif/matematik/ders-kitabi-1/sayfa-18/). Bir sayfa numarasının cevabı için kitap sayfasındaki sayfa listesini kullanın.',
    '',
    '## Genel',
    `- [Ana sayfa](${u('/')}): Sayfa numarasıyla cevap bulma`,
    `- [Tüm ders kitapları](${u('/siniflar/')}): Sınıf ve derse göre kitap listesi`,
    `- [Hakkımızda](${u('/hakkimizda/')}): Cevapları nasıl hazırladığımız`,
    `- [Düzeltme kaydı](${u('/duzeltmeler/')}): Düzeltilen cevaplar`,
    '',
    '## Rehberler',
    `- [Tüm rehberler](${u('/rehberler/')}): Maarif Modeli, yeni müfredat, LGS ve okul takvimi`,
    ...rehberler.map((r) => `- [${r.baslik}](${u(rehberYolu(r))}): ${r.ozet[0]}`),
  ];
  for (const sinif of aktifSiniflar()) {
    satirlar.push('', `## ${sinif.ad}`);
    for (const ders of sinif.dersler)
      for (const kitap of ders.kitaplar) {
        const n = kitapSayfalari(kitap).length;
        if (!n) continue;
        satirlar.push(
          `- [${sinif.ad} ${ders.ad} ${kitapTuru(kitap)}${kitap.no ? ` ${kitap.no}. Kitap` : ''} Cevapları (${kitap.yayinevi})](${u(kitapYolu(sinif, ders, kitap))}): ${kitap.temalar.map((t) => t.ad).join(', ')}`,
        );
      }
  }
  return new Response(satirlar.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
