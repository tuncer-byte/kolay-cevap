import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT8: CevapSayfasi[] = [
  {
    slug: 'sayfa-125-138', sayfalar: Array.from({ length: 14 }, (_, i) => i + 125), guncelleme: G,
    konu: 'Life in the Universe & Future: holidays and plans',
    giris: 'Gezegenimiz, tatil yerleri ve gelecek planları için be going to yapısıyla örnek cümleler.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'Holiday plans', sayfa: 125,
      sorular: [
        {
          no: '1', soru: 'Be going to yapısıyla gelecek planı kurunuz.',
          cevap: '<em>I am going to visit a national park. We are going to stay near the lake. My parents are going to take photos.</em>',
        },
        {
          no: '2', soru: 'Be going to yapısının olumsuz ve soru biçimlerini oluşturunuz.',
          cevap: '<em>She isn’t going to travel in winter. Are they going to visit the museum? Yes, they are.</em>',
        },
        {
          no: '3', soru: 'Tatil planını anlatan kısa bir paragraf yazınız.',
          cevap: '<em>Next summer, I am going to visit the seaside with my family. We are going to swim, build sandcastles and try local food. I am going to take my camera.</em>',
          ornekCevap: true,
        },
        {
          no: '4', soru: 'Tatil yeri seçerken çevreye duyarlı davranışlara örnek veriniz.',
          cevap: 'Doğal alanları temiz bırakmak, atıkları ayrıştırmak, canlıların yaşam alanlarına zarar vermemek ve suyu dikkatli kullanmak gerekir.',
          ornekCevap: true,
        },
      ],
    }],
  },
];
