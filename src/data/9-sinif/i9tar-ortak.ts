import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Tarih ders kitabı ${konu} konu özeti ve değerlendirme çalışmaları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ünite çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili kaynak inceleme, tarihsel analiz ve ölçme soruları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export { G, olustur };
