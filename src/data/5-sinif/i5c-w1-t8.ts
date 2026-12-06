import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT8: CevapSayfasi[] = [
  {
    slug: 'sayfa-65-72', sayfalar: Array.from({ length: 8 }, (_, i) => i + 65), guncelleme: G,
    konu: 'Life in the Universe',
    giris: 'Güneş sistemi, gezegenler, uzay ve Dünya’daki hava/iklim koşulları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Planets and the universe', sayfa: 66,
      sorular: [
        {
          no: '1-3', soru: 'Gezegen adlarını karışık harflerden bulunuz; uzay terimlerini tanımlarıyla eşleştirip çoktan seçmeli soruları cevaplayınız.',
          cevap: '<p>Gezegenler: <em>Venus, Mercury, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.</em> Tanım eşleştirmeleri: <strong>1-e, 2-d, 3-h, 4-a, 5-b, 6-c, 7-f.</strong> Çoktan seçmeli örnekler: Kızıl Gezegen <strong>Mars</strong>; Dünya’nın ısınan özelliği <strong>climate</strong>; yaşam bulunan tek bilinen gezegen <strong>habitable</strong> gezegendir.</p>',
        },
        {
          no: '4-7', soru: 'Gezegenlerle ilgili cümleleri doğru biçimde tamamlayıp yanlış ifadeleri düzeltiniz.',
          cevap: '<p>Genel gerçekler geniş zamanla yazılır: <em>Earth moves around the Sun. The Moon moves around the Earth. Jupiter is the biggest planet in the solar system.</em> Yanlış ifadeler gezegenlerin doğru özellikleriyle düzeltilir. Koşul bildiren cümlelerde <em>if + present simple</em> kullanılır.</p>',
        },
        {
          no: '8-10', soru: 'Koşul cümlelerini ve iklim/gezegenlerle ilgili doğru seçenekleri tamamlayınız.',
          cevap: '<p>Örnek: <em>If we pollute the Earth, the climate will get warmer. If we protect nature, we can help animals.</em> Olumsuz koşulda <em>if ... don’t/doesn’t</em> kullanılır. Dünya üzerindeki yaşam ve hava koşulları metindeki bilgiye göre cevaplanır.</p>',
          ornekCevap: true,
        },
        {
          no: '11-13', soru: 'Alper Gezeravcı ile yapılacak röportaj için notlarınızı kullanarak sorular ve cevaplar yazınız.',
          cevap: '<p>Örnek: <em>What do you do? — I am an astronaut. Where have you travelled? — I have travelled into space. What did you learn? — I learned about life and scientific research in space.</em> Öğrencinin kendi röportaj soruları da kabul edilir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
