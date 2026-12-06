import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT6: CevapSayfasi[] = [
  {
    slug: 'sayfa-39-44', sayfalar: [39, 40, 41, 42, 43, 44], guncelleme: G,
    konu: 'Life in the World: food and restaurants',
    giris: 'Yemek isimlerini sayılabilme durumuna göre kullanma, izin isteme ve restoranda sipariş diyaloğu.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Food and ordering', sayfa: 39,
      sorular: [
        {
          no: '1', soru: 'Yemek isimlerini sayılabilen ve sayılamayan olarak ayırınız.',
          cevap: 'Sayılabilen örnekler: <em>an apple, two eggs, three biscuits</em>. Sayılamayan örnekler: <em>some rice, some soup, some milk</em>.',
        },
        {
          no: '2', soru: 'Restoranda izin isteyip sipariş veriniz.',
          cevap: '<em>Can I see the menu, please? — Of course. Can I have some soup and a glass of water, please? — Certainly.</em>',
          ornekCevap: true,
        },
        {
          no: '3', soru: 'Menü hazırlarken başlangıç, ana yemek, içecek ve tatlı başlıklarına örnekler yazınız.',
          cevap: 'Starter: <em>soup</em>; main dish: <em>chicken and rice</em>; drink: <em>lemonade</em>; dessert: <em>cake</em>.',
          ornekCevap: true,
        },
      ],
    }],
  },
];
