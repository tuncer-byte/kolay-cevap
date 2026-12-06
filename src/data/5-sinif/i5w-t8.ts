import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT8: CevapSayfasi[] = [
  {
    slug: 'sayfa-51-56', sayfalar: [51, 52, 53, 54, 55, 56], guncelleme: G,
    konu: 'Life in the Universe & Future: holiday plans',
    giris: 'Gelecek tatil planlarını be going to ile anlatma ve arkadaşınıza e-posta yazma etkinlikleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Holiday plans', sayfa: 51,
      sorular: [
        {
          no: '1', soru: 'Be going to yapısıyla bir tatil planını anlatınız.',
          cevap: '<em>I am going to visit Cappadocia next summer. I am going to see the fairy chimneys and take photographs. My family is going to stay at a small hotel.</em>',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Hayalinizdeki tatil için gidilecek yer, görülecek yerler ve etkinlikleri planlayınız.',
          cevap: 'Where to go: <em>the seaside</em>. Places to see: <em>a museum and a lighthouse</em>. Activities: <em>swimming and walking</em>. Plans: <em>We are going to visit the town centre.</em>',
          ornekCevap: true,
        },
        {
          no: '3', soru: 'Bir arkadaşınıza tatil planınızı anlatan e-posta yazınız.',
          cevap: '<em>Hi Sam,<br>Next month, I am going to visit the seaside with my family. We are going to swim and explore the town. I am going to take my camera. What are you going to do during the holiday?<br>See you,<br>Deniz</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
