import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT6: CevapSayfasi[] = [
  {
    slug: 'sayfa-107-122', sayfalar: Array.from({ length: 16 }, (_, i) => i + 107), guncelleme: G,
    konu: 'Life in the World',
    giris: 'Kıtalar, ülkeler, milletler ve diller; dünya mutfakları ve yemek festivalleri.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Food cultures and festivals', sayfa: 110,
      sorular: [
        {
          no: '1-3', soru: 'Yemek festivallerini ülkelerle eşleştiriniz ve dünya mutfakları hakkındaki metni cevaplayınız.',
          cevap: '<p>Festival eşleştirmeleri: <em>Pizzafest—Italy; The Dumpling Festival—China; The Ikura Festival—Japan; The National Cherry Festival—the USA; Orange Blossom Festival—Türkiye; Chocolate Festival—France.</em> Hikâyede sunucu, Türkiye’deki Hamsi Festivali’nde şef Maksut’u tanıtır; şef Türk mutfağından ve başka ülkelerdeki yemek festivali deneyimlerinden söz eder.</p>',
        },
        {
          no: '4-6', soru: 'Yemek ve malzemelerle ilgili kelime etkinliklerini, Crispy Anchovies with Spicy Sauce tarifini tamamlayınız.',
          cevap: '<p>Kelime kutusundaki cümleler bağlama uygun yiyecek ve içeceklerle tamamlanır. Tarif sırası: büyük bir buz banyosu hazırla; suyu kaynat; balığı kaynar suda yaklaşık altı dakika pişir; soğuması için buz banyosuna al; hamsilerin başını ve kılçıklarını çıkar; baharat, yağ, limon suyu, sarımsak ve suyu karıştır; balığı marine et; yaklaşık beş dakika fırında pişir; kızarmış soğan ve mantarla servis et.</p>',
        },
        {
          no: '7-9', soru: 'Ülkeler, mutfak kültürleri ve farklı yiyecekler hakkındaki okuma/dinleme sorularını cevaplayınız.',
          cevap: '<p>Metinlerdeki temel bilgiler: Antarktika’da kalıcı yerleşik nüfus yoktur; bozbash Azerbaycan mutfağındandır; taco ve burrito Meksika ile özdeşleşir. Ülkeler ve mutfaklarıyla ilgili deneyim sorularında <em>Have you ever ...?</em> sorusuna <em>Yes, I have. / No, I haven’t.</em> ile cevap verilir.</p>',
        },
        {
          no: '10-11', soru: 'Bir yemek festivali veya en unutulmaz gününüz hakkında kısa bir paragraf yazınız.',
          cevap: '<p>Örnek: <em>I have visited a food festival in my city. I have tasted traditional dishes and learned about different cultures. It was the most exciting day of my holiday.</em> Kişisel deneyim ve “ever” sorularının yanıtı öğrenciye göre değişir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
