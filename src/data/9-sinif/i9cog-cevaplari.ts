import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Coğrafya ders kitabı ${konu} konu özeti ve sayfa çalışmaları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ünite çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili harita, veri, tablo ve ölçme değerlendirme soruları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const cografya9Temalari: CevapSayfasi[][] = [
  [
    olustur([15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], 'Coğrafyanın Doğası', '<strong>Coğrafya biliminin konusu.</strong> Fizikî, beşerî ve ekonomik coğrafya mekânın doğal ve insanî özelliklerini, dağılışını, etkileşimini ve değişimini inceler. Coğrafya soruları “ne, nerede, neden, nasıl, ne gibi sonuçlar” çerçevesinde ele alınır. Harita, grafik, tablo ve gözlem coğrafi verilerin temel araçlarıdır. 1. Ünite değerlendirmesinde coğrafyanın bölümleri, yaşama katkıları ve bilimsel gelişim ilişkilendirilir.'),
  ],
  [
    olustur([35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71], 'Mekânsal Bilgi Teknolojileri', '<strong>Harita okuryazarlığı:</strong> Ölçek, yön, projeksiyon, koordinat, sembol, lejant ve yükselti hesapları mekânsal veriyi yorumlamayı sağlar. <strong>Türkiye’nin coğrafi konumu:</strong> Matematik konum enlemlere-boylamlara, özel konum ise kıta, boğaz, deniz ve komşulara göre belirlenir. <strong>Mekânsal bilgi teknolojileri:</strong> CBS, uzaktan algılama ve GPS veriyi toplar, analiz eder ve sunar. 2. Ünite ölçmelerinde ölçek, koordinat ve konum sonuçları birbiriyle ilişkilendirilir.'),
  ],
  [
    olustur([77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88], 'İklim Sistemi - Hava Olayları', 'Günlük hava durumu sıcaklık, basınç, nem, yağış, rüzgâr ve bulutlulukla belirlenir. İklim uzun yıllara yayılan ortalama hava durumudur. İzobar, izoterm, yağış ve rüzgâr verileri atmosferin hareketini yorumlamaya yardım eder.'),
    olustur([89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132], 'İklim Sisteminde Türler ve Değişimler', 'İklim türleri enlem, yükseklik, karasal- denizel konum, kıta ve hava kütlelerinin etkisiyle oluşur. Türkiye’de Akdeniz, Karadeniz ve karasal iklim özellikleri bölgesel dağılım gösterir. İklim değişikliği doğal süreç ve insan etkilerinin kesişiminde küresel sıcaklık, yağış örüntüsü ve aşırı hava olaylarını değiştirebilir. Ünite ölçmeleri hava durumu-iklim ayrımı, iklim etkenleri, iklim türleri ve değişimin etkilerini ölçer.'),
  ],
  [
    olustur([141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166], 'Beşerî Sistemler - Nüfus Dinamikleri', '<strong>Nüfus tarihi ve dağılışı.</strong> Doğum, ölüm ve göç nüfusun değişimini belirler. Nüfus yoğunluğu toplam nüfusun yaşanılan alanla ilişkisidir. <strong>Demografik dönüşüm:</strong> Yüksek doğum ve ölüm oranlarından düşük doğum ve ölüm oranlarına geçiştir. <strong>Nüfus piramitleri:</strong> Yaş, cinsiyet ve yapıdaki değişimleri gösterir. Nüfus politikaları sağlıklı, eğitimli ve sürdürülebilir gelişimi hedefler. 4. Ünite değerlendirmesinde piramit yorumlama, göç, dağılış ve politikalara ilişkin kanıtlar kullanılır.'),
  ],
  [
    olustur([173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184], 'Ekonomik Faaliyetler ve Coğrafi Faktörler', 'Ekonomik faaliyetler doğal kaynaklar, iklim, toprak, su, enerji ve beşerî faktörlerden yerleşim, nüfus, sermaye, teknoloji, ulaşım ve piyasa talebinden etkilenir. Tarım, hayvancılık, madencilik, sanayi, ticaret, turizm ve hizmetler mekâna göre çeşitlenir. Bir ekonomik faaliyetin dağılışı “kaynak + ulaşım + emek + piyasa” bileşimiyle açıklanır.'),
  ],
  [
    olustur([189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210], 'Afetler ve Sürdürülebilir Çevre', '<strong>Tehlike:</strong> olası zarar yaratıcı süreç; <strong>risk:</strong> tehlikenin hasar yaratma olasılığı; <strong>afet:</strong> toplumsal dayanımı aşan hasar. Afet türleri doğal, teknolojik ve insan kaynaklıdır. Bütüncül afet yönetimi zarar azaltma, hazırlık, müdahale ve iyileştirme aşamalarını kapsar. Sürdürülebilirlik bugünün ihtiyaçlarını gelecek nesillerin ihtiyaçlarını tehdit etmeyen biçimde karşılamayı amaçlar.'),
  ],
  [
    olustur([217, 218, 219, 220, 221, 222, 223, 224, 225, 226], 'Bölgeler, Ülkeler ve Küresel Bağlantılar', 'Bölge ortak doğal, beşerî veya ekonomik özelliklere göre sınırlandırılmış mekânsal bir birimdir. Resmî idari sınırlar ile işlevsel bölgeler farklı ölçütlere dayanır. Ülkeler arasında küresel bağlantılar ticaret, ulaşım, göç, bilgi, kültür, enerji ve çevre alanlarında kurulur. 7. Ünite değerlendirmesinde bölge sınırı, ülke karşılaştırması ve küresel etkileşim kanıtlarla yorumlanır.'),
  ],
];
