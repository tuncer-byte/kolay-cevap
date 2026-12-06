import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT7: CevapSayfasi[] = [
  {
    slug: 'sayfa-57-64', sayfalar: Array.from({ length: 8 }, (_, i) => i + 57), guncelleme: G,
    konu: 'Life in Nature',
    giris: 'Doğadaki hayvanlar ve yaşam alanları, geçmişte devam eden eylemler ve çevre etkinlikleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Animals and nature', sayfa: 58,
      sorular: [
        {
          no: '1-4', soru: 'Hayvanları görsellerle adlandırınız, kelime bulmacasında bulunuz ve doğa sözcüklerini sınıflandırınız.',
          cevap: '<p>Hayvan isimleri görsellere göre yazılır; bulmacada aynı isimler aranır. Sıfat/isim ayrımında <em>endangered</em> bir sıfat, <em>ocean/sea</em> ve <em>savanna/grassland</em> yaşam alanlarıdır; <em>jogging</em> ve <em>hiking</em> etkinlik bildirir.</p>',
        },
        {
          no: '5-8', soru: 'Tanımlara uygun doğa sözcüklerini seçiniz; cümleleri ve geçmişteki doğa olaylarını tamamlayınız.',
          cevap: '<p>Hayvan, yaşam alanı ve etkinlik ifadeleri bağlama göre seçilir. Geçmişte sürmekte olan bir eylem, onu kesen tamamlanmış eylemle birlikte kullanılır: <em>The children were hiking when they saw a deer.</em> Geçmiş yetenek <em>could</em> ile anlatılır.</p>',
          ornekCevap: true,
        },
        {
          no: '9-10', soru: 'Durumlara uygun tavsiye ve gereklilik cümlelerini; need to/needn’t yapılarını tamamlayınız.',
          cevap: '<p>Gereklilik için <em>need to</em>, gerek olmadığında <em>needn’t</em> kullanılır. Örnek: <em>You need to protect wild animals. You needn’t feed them.</em> Tavsiye: <em>We should keep nature clean.</em></p>',
        },
        {
          no: '11-17', soru: 'Blog yazılarını okuyup yerleri, çocukların isimlerini, doğru/yanlış ifadeleri ve ziyaret edilen yer hakkındaki yazma etkinliğini tamamlayınız.',
          cevap: '<p>Blog metinleri farklı doğa alanlarını ve çocukların gezilerini anlatır. Yer adları görsellerin altına yazılır; çocukların adları metinlerdeki etkinliklerle eşleştirilir. Kısa blog örneği: <em>Last summer, I visited a forest. I went hiking and saw many birds. We should keep the place clean.</em></p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
