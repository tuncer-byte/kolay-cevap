import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT1: CevapSayfasi[] = [
  {
    slug: 'sayfa-9-14', sayfalar: [9, 10, 11, 12, 13, 14], guncelleme: G,
    konu: 'School Life: rules, clubs and celebrations',
    giris: 'Okul yaşamı çalışma kitabındaki ülke adları, to be, kurallar, okuma ve e-posta yazma etkinliklerine örnek çözümler.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'School life', sayfa: 9,
      sorular: [
        {
          no: '1', soru: 'Bayrak bulmacasındaki ülke adlarını İngilizce yazınız.',
          cevap: 'Ülke adları bayrak görsellerine göre yazılır; örnekler: <strong>Türkiye, the United Kingdom, Italy, Spain, France</strong>. Ülke adları büyük harfle başlar.',
        },
        {
          no: '2', soru: 'Boşlukları am/is/are ile tamamlayınız.',
          cevap: '<strong>a) am  b) is  c) are  d) is  e) am.</strong>',
        },
        {
          no: '3', soru: 'Okul kurallarını doğru kelime sırasıyla yazınız.',
          cevap: '<ol><li>You mustn’t make noise.</li><li>You can’t fish in the lake.</li><li>You mustn’t cut the trees.</li><li>You can’t eat or drink in the classroom.</li></ol>',
        },
        {
          no: '4', soru: 'Jennifer hakkında okuma sorularına örnek yanıt veriniz.',
          cevap: 'Jennifer is ten years old and lives in the United Kingdom. Her favourite subject is maths. She is in the music club and plays the guitar. Her best friend is John.',
        },
        {
          no: '5', soru: 'Yeni bir e-arkadaşa kendinizi tanıtan kısa bir e-posta yazınız.',
          cevap: '<em>Hi Alex,<br>My name is Elif. My favourite subject is English. I am in the art club. My best friend is Ada. I like reading and playing volleyball in my free time.<br>Best wishes,<br>Elif</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
