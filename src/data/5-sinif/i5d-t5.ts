import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT5: CevapSayfasi[] = [
  {
    slug: 'sayfa-83-96', sayfalar: Array.from({ length: 14 }, (_, i) => i + 83), guncelleme: G,
    konu: 'Life in the Neighbourhood & City: places and homes',
    giris: 'Mahalledeki yerleri, ev türlerini ve sahiplik ilişkilerini there is/are, geniş zaman ve karşılaştırma yapılarıyla anlatıyoruz.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'Neighbourhood and city', sayfa: 83,
      sorular: [
        {
          no: '1', soru: 'Mahalledeki yerleri there is/are ile tanıtınız.',
          cevap: '<em>There is a library next to the park. There are two cafés on this street.</em>',
        },
        {
          no: '2', soru: 'İki ev veya yeri sıfatların karşılaştırma biçimiyle kıyaslayınız.',
          cevap: '<em>A flat is smaller than a detached house. The park is quieter than the main street.</em> Kısa sıfatlara genellikle <strong>-er</strong> eklenir ve ardından <strong>than</strong> kullanılır.',
        },
        {
          no: '3', soru: 'Sahiplik ilişkisini apostrophe-s ile ifade ediniz.',
          cevap: '<em>This is my sister’s room. The teacher’s desk is near the board.</em> Tekil sahibin adına <strong>’s</strong> eklenir.',
        },
        {
          no: '4', soru: 'Bir evin konumunu ve özelliklerini tanıtan kısa bir paragraf yazınız.',
          cevap: '<em>My house is near the city centre. There are three bedrooms and a small garden. The kitchen is bigger than the bathroom.</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
