import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const cevapSayfasi = (no: number, konu: string, cevap: string): CevapSayfasi => {
  const ilk = 9 + (no - 1) * 6;
  const sayfalar = Array.from({ length: 6 }, (_, index) => ilk + index);
  return {
    slug: `sayfa-${ilk}-${ilk + 5}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `9. sınıf İngilizce çalışma kitabı ${konu} cevapları. Dinleme etkinlikleri için kitaptaki ses kayıtlarını kullanın.`,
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
