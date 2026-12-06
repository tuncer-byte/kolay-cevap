import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string, ornekCevap = false): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Türk Dili ve Edebiyatı ders kitabı ${konu} sayfa cevapları ve konu özeti.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki okuma, dinleme/izleme, yazma ve konuşma çalışmaları`,
      cevap,
      ornekCevap,
    }],
  }],
});

export { G, olustur };
