import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT3: CevapSayfasi[] = [
  {
    slug: 'sayfa-21-26', sayfalar: [21, 22, 23, 24, 25, 26], guncelleme: G,
    konu: 'Personal Life: appearance and daily routines',
    giris: 'Görünüş, kıyafet, günlük rutin ve sıklık bildiren ifadelerle çalışma kitabı cevapları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Personal life', sayfa: 21,
      sorular: [
        {
          no: '1', soru: 'Bir kişinin görünüşünü ve kıyafetini anlatan cümleler kurunuz.',
          cevap: '<em>She has got long hair and green eyes. She is wearing a yellow dress and white shoes.</em>',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Günlük rutinleri sıklık zarflarıyla yazınız.',
          cevap: '<em>I usually get up at seven. I always brush my teeth. I sometimes play computer games after school. I never go to bed late on school days.</em>',
        },
        {
          no: '3', soru: 'Rutinlerle ilgili bir soru ve kısa yanıt yazınız.',
          cevap: '<em>You walk to school every day, don’t you? — Yes, I do.</em>',
        },
        {
          no: '4', soru: 'Günlük zaman kullanımınızı pasta grafiğinde gösterip paragraf yazınız.',
          cevap: 'Bu etkinlik kişisel programa göre değişir. Örnek: <em>I spend eight hours sleeping, six hours at school, two hours doing homework and the rest of the day with my family.</em> Grafikteki dilimlerin toplamı bütün günü göstermelidir.',
          ornekCevap: true,
        },
      ],
    }],
  },
];
