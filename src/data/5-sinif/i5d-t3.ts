import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT3: CevapSayfasi[] = [
  {
    slug: 'sayfa-55-68', sayfalar: Array.from({ length: 14 }, (_, i) => i + 55), guncelleme: G,
    konu: 'Personal Life: appearance, clothes and routines',
    giris: 'Kişisel özellikler, kıyafetler ve günlük etkinlikleri geniş zaman, sıklık zarfları ve soru ekleriyle anlatıyoruz.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'Personal life', sayfa: 55,
      sorular: [
        {
          no: '1', soru: 'Bir kişinin fiziksel özelliklerini anlatan örnek cümleler yazınız.',
          cevap: '<em>She has long curly hair and brown eyes. He is tall and strong.</em>',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Sıklık zarflarının yerini örnekleyiniz.',
          cevap: '<em>I always do my homework. She usually walks to school. We sometimes play chess. They never arrive late.</em> Sıklık zarfı çoğunlukla asıl fiilden önce gelir; “be” fiilinden sonra kullanılır.',
        },
        {
          no: '3', soru: 'Olumlu bir cümleye uygun question tag ekleyiniz.',
          cevap: '<em>You like this jacket, don’t you? She gets up early, doesn’t she?</em> Olumlu cümleye olumsuz kısa soru eklenir.',
        },
        {
          no: '4', soru: 'Bir kıyafet tercihini açıklayınız.',
          cevap: '<em>I prefer comfortable clothes. I like wearing a blue T-shirt and trainers.</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
