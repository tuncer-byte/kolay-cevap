import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT6: CevapSayfasi[] = [
  {
    slug: 'sayfa-49-56', sayfalar: Array.from({ length: 8 }, (_, i) => i + 49), guncelleme: G,
    konu: 'Life in the World',
    giris: 'Dünya mutfakları, yemekler ve pişirme yöntemleri, ülkeler ve yemek festivalleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Food, countries and festivals', sayfa: 50,
      sorular: [
        {
          no: '1-5', soru: 'Yiyecek ve mutfak sözcüklerini tanımlarla eşleştiriniz; festival menüsünü tamamlayıp pişirme yöntemlerini yiyeceklerle eşleştiriniz.',
          cevap: '<p>Menü: <em>As a starter, I have boiled some dumplings. As my main dish, I have grilled lobster for people who like seafood and steak for people who prefer meat. For drinking, you can have soda water. I have prepared croissants from France as a dessert. It is delicious. French people love it.</em> Pişirme yöntemleri: <em>fry eggs; bake a cake; boil pasta; roast beef.</em></p>',
        },
        {
          no: '6-9', soru: 'Ülke, millet ve dil adlarını; festivalleri ve “for/since” yapılarını tamamlayınız.',
          cevap: '<p>Ülke-millet-dil: <em>Türkiye—Turkish—Turkish; Australia—Australian—English; Japan—Japanese—Japanese.</em> Süre bildiren ifadelerde başlangıç noktası için <em>since</em>, süre miktarı için <em>for</em> kullanılır. Festival adları metindeki ülke ve yemekle eşleştirilir.</p>',
        },
        {
          no: '10-13', soru: 'Yemek ve ülke söz varlığını kullanarak cümle kurunuz; Carl’ın katıldığı festivalleri ve tattığı yemekleri metne göre bulunuz.',
          cevap: '<p>Metindeki deneyimler <em>have/has + past participle</em> ile anlatılır. Örnek: <em>Carl has attended a food festival. He has tried traditional dishes.</em> Festival ve yemek eşleştirmeleri okuma parçasındaki ülke bilgilerine göre yapılır.</p>',
          ornekCevap: true,
        },
        {
          no: '14-16', soru: 'Paragrafı kelime kutusuyla tamamlayınız ve Carl’ın deneyimleriyle ilgili soruları cevaplayınız.',
          cevap: '<p>Carl’ın hangi festivale katıldığı ve her ülkede ne tattığı metinden bulunur. Kişisel deneyim sorularında örnek yanıt: <em>I have been to a food festival, but I have never tried dumplings.</em></p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
