import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT7: CevapSayfasi[] = [
  {
    slug: 'sayfa-123-138', sayfalar: Array.from({ length: 16 }, (_, i) => i + 123), guncelleme: G,
    konu: 'Life in Nature',
    giris: 'Doğadaki hayvanlar ve yaşam alanları, doğa etkinlikleri ve çevreyi koruma.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Animals, habitats and nature activities', sayfa: 126,
      sorular: [
        {
          no: '1-3', soru: 'Hayvanları yaşam alanları ve doğa etkinlikleriyle eşleştiriniz; Duru’nun rüyasını anlatınız.',
          cevap: '<p>Hayvan ve yaşam alanı örnekleri: <em>polar bear—the Arctic; camel—the desert; frog—a wetland; dolphin—the ocean; zebra—the savanna; parrot—the rainforest.</em> Duru rüyasında tropikal yağmur ormanında koşup yaprak toplarken kuşların sesini duyar ve ağaçta sallanan bir maymun görür. Geçmişte devam eden eylem: <em>She was jogging when she saw a monkey.</em></p>',
        },
        {
          no: '4-6', soru: 'Millî parktaki hayvanlarla ilgili metni, doğa etkinliklerini ve geçmişteki yetenekleri cevaplayınız.',
          cevap: '<p>Parkta çiftlik hayvanları, ılıman orman/savan hayvanları ve okyanus hayvanları farklı bölgelerde görülür. Ziyaretçiler hayvanları beslememeli veya rahatsız etmemeli; güvenli mesafede durmalıdır. Geçmişteki yetenek <em>could</em> ile ifade edilir: <em>I could see birds in the forest.</em></p>',
        },
        {
          no: '7-9', soru: 'Nesli tehlikedeki hayvanlar ve yaşam alanlarının korunması ile ilgili söz varlığı ve metin sorularını tamamlayınız.',
          cevap: '<p><em>Protect</em> korumak, <em>destroy</em> yok etmek, <em>exist</em> var olmak, <em>endangered</em> nesli tehlikede, <em>habitat</em> yaşam alanı demektir. Öneri örnekleri: <em>We should protect wild animals. We mustn’t destroy their habitats. We can plant trees and save water.</em></p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Doğa ve çevreyi korumak için öneri, vaat ve zorunluluk bildiren cümleler yazınız.',
          cevap: '<p><em>We should pick up litter. We must save water. We don’t have to feed wild animals. I will help protect nature.</em> Poster ve kişisel öneri etkinlikleri öğrencinin kendi fikirlerine göre tamamlanır.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
