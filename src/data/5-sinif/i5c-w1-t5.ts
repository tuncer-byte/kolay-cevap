import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT5: CevapSayfasi[] = [
  {
    slug: 'sayfa-41-48', sayfalar: Array.from({ length: 8 }, (_, i) => i + 41), guncelleme: G,
    konu: 'Life in the Neighbourhood & City',
    giris: 'Mahallede ve şehirde ulaşım, hizmetler, turistik yerler ve geçmişte yaşanan olaylar.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'City places and transportation', sayfa: 42,
      sorular: [
        {
          no: '1-3', soru: 'Ulaşım araçlarını bulmacada bulup görsellerle eşleştiriniz; tanımları uygun şehir yerleriyle tamamlayınız.',
          cevap: '<p>Bulmacadaki ulaşım araçları: <em>helicopter, ambulance, coach, car, bus, motorcycle, underground, aeroplane, lorry, van, boat, ship, train</em>. Tanımlardaki yer örnekleri: çocukların eğlendiği yer <em>an amusement park</em>; seyahatte konaklama yeri <em>a hotel</em>; spor maçlarının izlendiği yer <em>a sports stadium</em>; tarih, bilim veya sanat öğrenilen yer <em>a museum</em>.</p>',
        },
        {
          no: '4-8', soru: 'Diyaloğu, yer edatlarını, ilgi zamirlerini ve geçmişte yapılan etkinlikleri tamamlayınız.',
          cevap: '<p>Geçmişte tamamlanan eylemler için fiilin ikinci hâli kullanılır: <em>We visited the museum and travelled by train.</em> İlgi zamirleri: insanlar için <em>who</em>, yer için <em>where</em>, zaman için <em>when</em>, sahiplik için <em>whose</em>, nesne/durum için <em>that</em>. Yer edatları görseldeki konuma göre seçilir.</p>',
          ornekCevap: true,
        },
        {
          no: '9-11', soru: 'Diyalogdaki doğru seçeneği işaretleyiniz; okuma metninin konusunu ve parantez içindeki kelimelerin doğru sıralamasını belirleyiniz.',
          cevap: '<p>Diyalog ve okuma soruları şehirdeki ulaşım, hizmetler ve gezilecek yerler hakkındaki metne göre cevaplanır. Parantez içindeki kelimeler cümlede gereken sıfat/zarf biçimine getirilir.</p>',
        },
        {
          no: '12-15', soru: 'Metne göre tabloyu doldurunuz, soruları cevaplayınız ve hatalı cümleleri düzeltiniz.',
          cevap: '<p>Tablo ve cevaplar okuma metnindeki kişi, yer ve geçmişteki etkinlik bilgilerine dayanır. Yanlış cümlelerde özne, yer veya eylem metindeki bilgiyle değiştirilir. Örnek: <em>They went to the city centre by bus.</em></p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
