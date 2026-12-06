import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT4: CevapSayfasi[] = [
  {
    slug: 'sayfa-27-32', sayfalar: [27, 28, 29, 30, 31, 32], guncelleme: G,
    konu: 'Family Life: family routines and activities',
    giris: 'Geniş zaman ile şimdiki zamanı ayırma, aile üyelerinin hobilerini ve o sırada yaptıklarını anlatma etkinlikleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Family life', sayfa: 27,
      sorular: [
        {
          no: '1', soru: 'Aile üyelerinin düzenli alışkanlıklarını geniş zamanda yazınız.',
          cevap: '<em>My father usually plays football at weekends. My mother reads a book every evening.</em>',
        },
        {
          no: '2', soru: 'Cümlelerde düzenli alışkanlık ve şu an yapılan eylemi doğru biçimde kullanınız.',
          cevap: '<em>I usually watch TV in the evenings, but now I am reading a magazine. My grandparents usually play board games, but today they are visiting a museum.</em>',
        },
        {
          no: '3', soru: 'Şu anki bir aile etkinliği hakkında kısa paragraf yazınız.',
          cevap: '<em>Hello, everyone! I usually help my family at home. Right now, I am writing this message. My sister is listening to music and my parents are preparing dinner.</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
