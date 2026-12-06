import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf İngilizce çalışma kitabı ${konu} cevapları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Çalışma kitabı etkinlikleri',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki alıştırmalar`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export { G, olustur };
