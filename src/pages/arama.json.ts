import type { APIRoute } from 'astro';
import { aktifSiniflar, kitapSayfalari, kitapYolu, sayfaYolu, kitapTuru } from '../data/katalog';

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
          url: kitapYolu(sinif, ders, kitap),
          sayfalar,
        };
      }),
    ),
  );
  return new Response(JSON.stringify(kitaplar), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
