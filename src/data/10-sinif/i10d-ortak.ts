import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (
  sayfalar: number[],
  konu: string,
  cevap: string,
  ornekCevap = false,
): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf İngilizce ders kitabı ${konu} cevapları ve örnek çalışmaları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki okuma, dil bilgisi ve üretim çalışmaları`,
      cevap,
      ornekCevap,
    }],
  }],
});

export { G, olustur };
