import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const theme6: CevapSayfasi[] = [
  {
    slug: 'sayfa-49-55', sayfalar: Array.from({ length: 7 }, (_, i) => i + 49), guncelleme: G,
    konu: 'Life in the World & Culture: Countries, food and traditions',
    giris: 'Farklı kültürleri, yemek geleneklerini ve geçmiş deneyimleri anlatan etkinliklerin cevapları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Cultures and food traditions', sayfa: 49,
      sorular: [
        { no: '1-12', soru: 'Ülkeler, yemekler ve kültürel etkinliklerle ilgili kelimeleri tamamlayıp metinleri cevaplayınız.', cevap: 'Activity 12: a) flag b) historic c) capital d) languages e) culture. Activity 13 odd-one-out: a) French b) Spain c) sour d) cuisine e) to experience f) Italian g) spicy h) competition i) Swedish. Activity 16: a) experienced b) dried c) heated d) enjoyed e) ordered f) travelled g) tasted. Activity 17: a) Did they stay in a gorgeous hotel by the sea last summer? b) Did Alex see historic places in Poland? c) Did you go to the capital of Denmark? d) Did your mum taste English dishes when she was in England? e) Where did you visit in the Turkish Republic of Northern Cyprus last weekend?' },
        { no: '13-23', soru: 'Ceren ve Emirhan’ın kültür konuşmalarını ve kişisel yemek paragrafını cevaplayınız.', cevap: 'Ceren talked about <strong>France, Germany and Italy</strong>; Emirhan talked about <strong>Poland, Denmark and England</strong>. Doğru/yanlış: a) T b) F c) F d) T e) T f) F. Örnek kişisel paragraf: <em>My family usually cooks traditional food at weekends. We enjoy soup, rice and vegetables. Last summer, I tasted a different cuisine at a festival. I liked learning about its ingredients and traditions.</em>', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-56', sayfalar: [56], guncelleme: G,
    konu: 'Life in the World & Culture: Theme review',
    giris: 'Altıncı temanın geçmiş zaman sorularının cevapları.',
    etkinlikler: [{
      tur: 'Review', baslik: 'Theme 6 answer key', sayfa: 56,
      sorular: [
        { no: '1-5', soru: 'Geçmiş zaman sorularını ve question tag seçeneklerini cevaplayınız.', cevap: '<strong>1-a, 2-b, 3-c, 4-b, 5-a.</strong> Soru ekleri: <em>You learned Dutch, French, and German in Belgium, didn’t you?</em> <em>Sam and his friends didn’t enjoy the main course, did they?</em>' },
      ],
    }],
  },
];
