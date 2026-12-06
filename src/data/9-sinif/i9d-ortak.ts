import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (
  slug: string,
  sayfalar: number[],
  konu: string,
  cevap: string,
  ornekCevap = false,
): CevapSayfasi => ({
  slug,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf İngilizce ders kitabının ${sayfalar.join(', ')}. sayfalarındaki seçili etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Cevap anahtarı',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Cevaplar',
      soru: konu,
      cevap,
      ...(ornekCevap ? { ornekCevap: true } : {}),
    }],
  }],
});

export { G, olustur };
