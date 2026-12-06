import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Waymark İngilizce ders kitabı ${konu} cevapları. Ses kayıtlarına bağlı etkinlikler ayrıca belirtilmiştir.`,
  etkinlikler: [{
    tur: 'Ders kitabı cevapları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: konu,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export { G, olustur };
