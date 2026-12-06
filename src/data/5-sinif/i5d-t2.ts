import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT2: CevapSayfasi[] = [
  {
    slug: 'sayfa-41-54', sayfalar: Array.from({ length: 14 }, (_, i) => i + 41), guncelleme: G,
    konu: 'Classroom Life: objects, timetable and routines',
    giris: 'Sınıf eşyaları, ders programı, saat sorma ve sınıf sorumlulukları için there is/are ve geniş zaman örnekleri.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'Classroom life', sayfa: 41,
      sorular: [
        {
          no: '1', soru: 'There is ve there are yapılarını kullanarak sınıfı tanıtınız.',
          cevap: '<em>There is a map on the wall. There are twenty desks in the classroom.</em> Tekil isimle <strong>there is</strong>, çoğul isimle <strong>there are</strong> kullanılır.',
        },
        {
          no: '2', soru: 'Ders programı ve günlük sınıf rutinleri hakkında cümle yazınız.',
          cevap: '<em>We have science on Monday. Our English lesson starts at ten. I usually bring my books to school.</em>',
          ornekCevap: true,
        },
        {
          no: '3', soru: 'Bir etkinliğin saatini sormak ve cevaplamak için örnek veriniz.',
          cevap: '<em>What time does the lesson start? It starts at nine o’clock.</em> Tekil he/she/it öznesiyle soru kurarken <strong>does</strong> kullanılır.',
        },
        {
          no: '4', soru: 'Sınıf sorumluluklarını geniş zamanda ifade ediniz.',
          cevap: '<em>We keep our classroom clean. I help my friends. Our teacher checks our homework.</em>',
        },
      ],
    }],
  },
];
