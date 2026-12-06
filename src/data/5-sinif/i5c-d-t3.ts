import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT3: CevapSayfasi[] = [
  {
    slug: 'sayfa-59-74', sayfalar: Array.from({ length: 16 }, (_, i) => i + 59), guncelleme: G,
    konu: 'Personal Life',
    giris: 'Dış görünüş ve kişilik özellikleri, kıyafetler, vücut sağlığı ve kişisel tercihler.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Appearance, clothes and personality', sayfa: 60,
      sorular: [
        {
          no: '1-3', soru: 'Dijital hikâyedeki kişileri, kıyafetleri ve kişilik özelliklerini görsellerle eşleştiriniz.',
          cevap: '<p>Kıyafet örnekleri: <em>a purple jacket, black socks, an orange blouse, silver earrings, rings, a necklace</em>. Görünüş <em>What does she look like?</em>, kişilik ise <em>What is she like?</em> sorusuyla sorulur. Örnek: <em>She is short and slim. She is kind and friendly.</em></p>',
          ornekCevap: true,
        },
        {
          no: '4-5', soru: 'Sarah’nın görünüşü, kişiliği ve mevsimlere göre giydikleri hakkındaki metni cevaplayınız.',
          cevap: '<p>1-b (short and thin), 2-a (kind and friendly), 3-a (a coat, boots, and gloves), 4-b (make a snowman), 5-b (a dress, sandals, and sunglasses).</p>',
        },
        {
          no: '6-8', soru: 'Kıyafet tercihlerini, vücut bölümlerini ve sağlıkla ilgili okuma/dinleme etkinliklerini tamamlayınız.',
          cevap: '<p>Kıyafet tercihi için <em>like, love, prefer, dislike, hate</em> kullanılır. Örnek: <em>I prefer wearing trainers because they are comfortable.</em> Vücut ve sağlık söz varlığında <em>eyes, heart, brain, stomach</em> gibi kelimeler kullanılır. Metinlerde organların görevleri ve sağlıklı alışkanlıklar ele alınır.</p>',
          ornekCevap: true,
        },
        {
          no: '9-11', soru: 'Karşılaştırma cümlelerini, karakterlerin özelliklerini ve kişisel görünüş/giysi etkinliklerini cevaplayınız.',
          cevap: '<p>Karşılaştırmalarda kısa sıfatlara <em>-er</em>, uzun sıfatların başına <em>more</em> gelir; en üstünlükte <em>the -est / the most</em> kullanılır. Örnek: <em>Alice is taller than Melis. This is the most comfortable outfit.</em> Kişisel tanıtım ve kıyafet çizimi etkinlikleri öğrencinin kendi tercihine göre yanıtlanır.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
