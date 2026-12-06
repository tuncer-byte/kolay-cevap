import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT2: CevapSayfasi[] = [
  {
    slug: 'sayfa-15-20', sayfalar: [15, 16, 17, 18, 19, 20], guncelleme: G,
    konu: 'Classroom Life: subjects, timetables and objects',
    giris: 'Sınıf eşyaları, there is/are, ders programı, saatler ve düşlenen sınıfı tanıtma etkinlikleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Classroom life', sayfa: 15,
      sorular: [
        {
          no: '1', soru: 'Sınıftaki eşyaları there is/are ile tanımlayınız.',
          cevap: '<em>There is a board in the classroom. There are twenty desks. There is a clock on the wall.</em>',
        },
        {
          no: '2', soru: 'Ders saati sormak ve yanıtlamak için örnek veriniz.',
          cevap: '<em>What time is the English lesson? It is at ten o’clock.</em>',
        },
        {
          no: '3', soru: 'Hayalinizdeki sınıfı birkaç cümleyle tanıtınız.',
          cevap: '<em>There is a big smart board in my dream classroom. There are comfortable chairs and a reading corner. There is a small garden outside.</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
