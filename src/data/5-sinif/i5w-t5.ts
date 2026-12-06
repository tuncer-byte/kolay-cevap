import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT5: CevapSayfasi[] = [
  {
    slug: 'sayfa-33-38', sayfalar: [33, 34, 35, 36, 37, 38], guncelleme: G,
    konu: 'Life in the Neighbourhood & City: homes and places',
    giris: 'Mahalledeki yerleri ve evleri karşılaştırma, konum bildirme ve ev ilanı hazırlama etkinlikleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Neighbourhood and city', sayfa: 33,
      sorular: [
        {
          no: '1', soru: 'İki yeri veya evi karşılaştırma sıfatlarıyla kıyaslayınız.',
          cevap: '<em>A house is bigger than a flat. The park is quieter than the shopping centre.</em>',
        },
        {
          no: '2', soru: 'Yönergelerdeki ev ve mahalle kelimelerini kullanarak boşlukları tamamlayınız.',
          cevap: 'Örnek eşleşmeler: <strong>flat, bedrooms, sofa, sports centre, city</strong>. Cümleler: <em>I live in a flat. There are three bedrooms. I have got a comfortable sofa. There is a sports centre nearby. Living in the city is convenient.</em>',
        },
        {
          no: '3', soru: 'Satılık bir evi tanıtan kısa ilan yazınız.',
          cevap: '<em>Beautiful house for sale! It has got three bedrooms and a bright kitchen. There is a garden in front of the house. It is near the park and the bus stop.</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
