import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT6: CevapSayfasi[] = [
  {
    slug: 'sayfa-97-110', sayfalar: Array.from({ length: 14 }, (_, i) => i + 97), guncelleme: G,
    konu: 'Life in the World: food and restaurants',
    giris: 'Yemekler, restoran siparişleri ve yemek tarifleri için sayılabilen/sayılamayan isimler ve temel kalıplar.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'Food and ordering', sayfa: 97,
      sorular: [
        {
          no: '1', soru: 'Sayılabilen ve sayılamayan yiyecek isimlerine örnek veriniz.',
          cevap: 'Sayılabilen: <em>an apple, two eggs, some tomatoes</em>. Sayılamayan: <em>some rice, some milk, some bread</em>. Sayılamayan isimler doğrudan çoğul eki almaz.',
        },
        {
          no: '2', soru: 'Have got/has got yapılarını kullanarak yiyeceklerden söz ediniz.',
          cevap: '<em>I have got some juice. She has got two sandwiches. We haven’t got any cheese.</em>',
        },
        {
          no: '3', soru: 'Restoranda izin isteme ve sipariş verme diyaloğu yazınız.',
          cevap: '<em>Can I have the menu, please? — Of course. Can I have a chicken sandwich and some water, please? — Certainly.</em>',
          ornekCevap: true,
        },
        {
          no: '4', soru: 'Basit bir yiyecek tarifi için yönerge cümleleri veriniz.',
          cevap: '<em>Wash the vegetables. Cut them into small pieces. Put them in a bowl and mix them.</em>',
        },
      ],
    }],
  },
];
