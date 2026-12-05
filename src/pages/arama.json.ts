import type { APIRoute } from 'astro';
import { aktifSiniflar, kitapSayfalari, kitapYolu, sayfaYolu, kitapTuru, mebKitaplar, icerikKitabi } from '../data/katalog';

/** Site içi arama dizini: kitap başına bir kayıt ve kitap sayfa no -> URL eşlemesi. */
export const GET: APIRoute = () => {
  const kitaplar = aktifSiniflar().flatMap((sinif) =>
    sinif.dersler.flatMap((ders) =>
      ders.kitaplar.map((kitap) => {
        const sayfalar: Record<number, [string, string]> = {};
        for (const { sayfa } of kitapSayfalari(kitap))
          for (const n of sayfa.sayfalar) sayfalar[n] = [sayfaYolu(sinif, ders, kitap, sayfa), sayfa.konu];
        return {
          ad: `${sinif.ad} ${ders.ad} ${kitapTuru(kitap)}${kitap.no ? ` ${kitap.no}. Kitap` : ''}`,
          sinif: sinif.no,
          ders: ders.ad,
          tur: kitap.tur,
          no: kitap.no ?? null,
          yayinevi: kitap.yayinevi,
          kapak: kitap.kapak ?? '',
          url: kitapYolu(sinif, ders, kitap),
          sayfalar,
        };
      }),
    ),
  );
  // Cevabı henüz olmayan MEB kitapları da (kapağıyla) bulunabilsin
  const yakinda = mebKitaplar.filter((m) => !icerikKitabi(m)).map((m) => ({
    ad: m.ad, sinif: m.sinif, ders: m.ders, tur: m.tur, no: m.no, yayinevi: 'MEB Yayınları', kapak: m.kapak,
    url: `/${m.sinif}-sinif/#${m.dersSlug}`, sayfalar: {}, yakinda: true,
  }));
  return new Response(JSON.stringify([...kitaplar, ...yakinda]), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
