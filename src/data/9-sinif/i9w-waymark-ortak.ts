import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const cevapSayfasi = (tema: number, konu: string, cevap: string): CevapSayfasi => {
  const ilk = 9 + (tema - 1) * 6;
  const sayfalar = Array.from({ length: 6 }, (_, index) => ilk + index);
  return {
    slug: `sayfa-${ilk}-${ilk + 5}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `9. sınıf Waymark İngilizce çalışma kitabı ${konu} cevapları. Ses kayıtlarına bağlı etkinlikler ayrıca belirtilmiştir.`,
    etkinlikler: [{
      tur: 'Çalışma kitabı cevapları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: konu,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export { G, cevapSayfasi };
