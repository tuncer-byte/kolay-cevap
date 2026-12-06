import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT16: CevapSayfasi[] = [
  {
    slug: 'sayfa-65-72', sayfalar: Array.from({ length: 8 }, (_, i) => i + 65), guncelleme: G,
    konu: 'Life in the Universe & Future',
    giris: 'Uzay araçları ve astronotlar, uzay keşifleri ve gelecekteki yaşam.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Space exploration and future life', sayfa: 66,
      sorular: [
        {
          no: '1-4', soru: 'Uzay sözcüklerini tanımlarıyla eşleştiriniz; cümleleri tamamlayıp kelimeleri doğru kategorilere ayırınız.',
          cevap: '<p>Tanım eşleştirmeleri: <strong>1-C, 2-E, 3-D, 4-A, 5-B.</strong> Boşluklar: <strong>1) space mission, 2) atmosphere, 3) faster-than-light, 4) launch.</strong> Kategorilere ayırırken <em>astronaut</em> people/beings; <em>rocket, launcher, space capsule</em> machines/vehicles; <em>asteroid, comet, surface, atmosphere</em> space/natural things; <em>telescope, space suit, airlock</em> equipment/parts olarak değerlendirilir.</p>',
        },
        {
          no: '5-8', soru: 'Uzay görsellerini adlandırınız; geçmişte gerçekleşmemiş durumları anlatan cümleleri ve metin sorularını tamamlayınız.',
          cevap: '<p>Geçmişte gerçekleşmemiş koşullar için <em>If + Past Perfect, would/might have + past participle</em> kullanılır. Örnek: <em>If the space mission hadn’t been successful, the crew wouldn’t have returned.</em> Uzay yolculuğu ve astronot yaşamına ilişkin cevaplar metindeki bilgiye göre verilir.</p>',
          ornekCevap: true,
        },
        {
          no: '9-11', soru: 'Uzay araştırmaları ve gelecekteki teknolojilerle ilgili doğru/yanlış ifadeleri düzeltiniz.',
          cevap: '<p>Uzay istasyonu, uzay turisti, astronot ve uzay araçları metinde verilen tanımlarla eşleştirilir. Yanlış ifadeler metindeki olaylara göre düzeltilir. Örnek: <em>An airlock separates a spacecraft from outer space.</em></p>',
        },
        {
          no: '12-13', soru: 'Alper Gezeravcı ile ilgili notlarınıza dayanarak kısa bir röportaj yazınız.',
          cevap: '<p>Örnek: <em>Interviewer: What was your mission? Astronaut: I travelled to the International Space Station. Interviewer: What did you do there? Astronaut: I carried out scientific experiments.</em> Röportaj soruları ve cevapları öğrencinin çalışmasına göre değişebilir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
