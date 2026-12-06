import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf Türk Dili ve Edebiyatı ders kitabı ${konu} sayfa cevapları ve konu özeti.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki okuma, inceleme ve anlatma çalışmaları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export { G, olustur };
