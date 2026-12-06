import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT14: CevapSayfasi[] = [
  {
    slug: 'sayfa-95-110', sayfalar: Array.from({ length: 16 }, (_, i) => i + 95), guncelleme: G,
    konu: 'Life in the World & Culture',
    giris: 'Ülkelerin başkentleri, önemli yapılar, spor etkinlikleri ve adil oyun.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'World capitals, landmarks and sports', sayfa: 98,
      sorular: [
        {
          no: '1-3', soru: 'Ülkeleri başkentleri ve başkentlerdeki önemli yerlerle eşleştiriniz.',
          cevap: '<p>Başkentler: <em>France—Paris; India—New Delhi; the United Kingdom—London; Japan—Tokyo; Türkiye—Ankara; China—Beijing.</em> Önemli yerler: Paris’te Eiffel Tower, Beijing yakınlarında Great Wall, London’da Buckingham Palace, Ankara’da Atatürk’s Mausoleum.</p>',
        },
        {
          no: '4-6', soru: 'Dijital hikâyedeki şehirleri ve spor etkinliklerini; zorunluluk, yasak ve dolaylı anlatım ifadelerini cevaplayınız.',
          cevap: '<p>Roma’da Colosseum ve Roman Forum, Berlin’de Pergamon Museum, Madrid’de kültürel etkinlikler bulunur. Kural ve zorunlulukta <em>must/mustn’t</em> kullanılır. Bir kişinin söylediğini aktarırken zaman ve kişi zamirleri bağlama göre değişir: <em>He said that Ankara is the capital of Türkiye.</em> Spor etkinliklerinde fair play kurallarına uyulmalıdır.</p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Spor kültürü, ünlü şehirler ve gezi önerileri hakkındaki okuma/dinleme sorularını cevaplayınız.',
          cevap: '<p>Şehir-başkent sorularında ilgili ülkenin başkenti yazılır. Yer sormak için <em>What is Paris famous for?</em>, yanıtlamak için <em>It is famous for the Eiffel Tower.</em> kullanılır. Spor etkinliklerinde kurallara göre oynamak ve kazanırken nazik olmak vurgulanır.</p>',
        },
        {
          no: '10-11', soru: 'Bir başkent ve önemli yapıları hakkında kısa tanıtım yazınız.',
          cevap: '<p>Örnek: <em>Ankara is the capital of Türkiye. You can visit Atatürk’s Mausoleum there. People should respect the rules at historical places.</em></p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
