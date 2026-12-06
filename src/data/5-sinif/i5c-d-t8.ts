import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT8: CevapSayfasi[] = [
  {
    slug: 'sayfa-139-154', sayfalar: Array.from({ length: 16 }, (_, i) => i + 139), guncelleme: G,
    konu: 'Life in the Universe',
    giris: 'Güneş sistemi, gezegenlerin özellikleri, Dünya ve aşırı hava olayları.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Planets, Earth and the universe', sayfa: 142,
      sorular: [
        {
          no: '1-3', soru: 'Gezegenleri özellikleriyle eşleştiriniz ve Güneş sistemi hakkındaki metni tamamlayınız.',
          cevap: '<p>Güneş sistemindeki gezegenler: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Jupiter en büyük gezegendir; Mercury Güneş’e en yakın, Neptune en uzak gezegendir; Venus en sıcak, Mars kırmızı gezegen olarak bilinir; Saturn en belirgin halkalara sahiptir. Boşluk doldurma metninde Dünya Güneş’in, Ay Dünya’nın çevresinde dolanır; yıldızlar gece gökyüzünde parlar.</p>',
        },
        {
          no: '4-6', soru: 'Dünya’nın özellikleri, doğal afetler ve aşırı hava koşulları hakkındaki metinleri cevaplayınız.',
          cevap: '<p>Dünya, üzerinde yaşam olduğu bilinen tek gezegendir. Metinlerde gezegenler, hava olayları, kirlilik ve geri dönüşümün önemi ele alınır. Genel gerçeklerde geniş zaman kullanılır: <em>Earth moves around the Sun. The Moon moves around the Earth.</em></p>',
        },
        {
          no: '7-9', soru: 'Koşul bildiren cümleleri ve Dünya’yı korumaya yönelik etkinlikleri tamamlayınız.',
          cevap: '<p>Gerçek veya olası koşullarda <em>If + geniş zaman, geniş zaman / will / can + fiil</em> yapısı kullanılır. Örnekler: <em>If we recycle paper, we can save trees. If people don’t keep the Earth clean, pollution will increase. If it rains heavily, the streets may flood.</em></p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Güneş sistemi ve Dünya’yı koruma hakkında kısa konuşma veya poster hazırlayınız.',
          cevap: '<p>Örnek: <em>Jupiter is the biggest planet in the solar system. Earth is our home. If we reduce pollution, we will protect our planet.</em> Görsel ve kişisel görüş etkinliklerinin yanıtları öğrencinin çalışmasına göre değişir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
