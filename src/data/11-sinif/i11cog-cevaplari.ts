import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const aralik = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

const olustur = (ilk: number, son: number, konu: string, cevap: string): CevapSayfasi => {
  const sayfalar = aralik(ilk, son);
  return {
    slug: `sayfa-${ilk}-${son}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `11. sınıf Coğrafya ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili coğrafi düşünme ve değerlendirme soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const cografya11Temalari: CevapSayfasi[][] = [
  [
    olustur(
      18,
      29,
      'Coğrafyanın Doğası - Mekânsal Sorunlar',
      'Mekânsal bir sorunu incelerken önce sorunun nerede görüldüğü ve kimleri etkilediği belirlenir; ardından güvenilir konum verileri toplanıp dağılış ve ilişkiler harita üzerinde analiz edilir. Nedenler doğal ve beşerî etkenler olarak ayrıştırılır, farklı çözüm seçeneklerinin olası etkileri karşılaştırılır. Sonuçlar ölçek, veri kaynağı ve güncellik dikkate alınarak yorumlanır. Coğrafi yaklaşım, sorunu yalnızca bulunduğu yerde değil çevresindeki sistemlerle bağlantılı biçimde açıklamayı sağlar.',
    ),
  ],
  [
    olustur(
      33,
      49,
      'Mekânsal Bilgi Teknolojileri - Web Tabanlı CBS',
      'Web tabanlı Coğrafi Bilgi Sistemleri, konuma bağlı verileri internet üzerinden katmanlar hâlinde görüntülemeye, sorgulamaya ve paylaşmaya imkân verir. Kullanıcı; altlık harita, uydu görüntüsü ve tematik katmanları birlikte inceleyerek örüntüleri karşılaştırabilir. Afet, ulaşım, çevre, sağlık ve şehir planlama uygulamalarında harita araçları karar desteği sağlar. Harita yorumunda veri kaynağı, tarih, ölçek, gösterim yöntemi ve konum doğruluğu kontrol edilmeli; çevrim içi haritadaki her bilginin güncel ve hatasız olduğu varsayılmamalıdır.',
    ),
  ],
  [
    olustur(
      56,
      68,
      'Doğal Sistemler - Su Kaynakları',
      'Yeryüzündeki su; okyanus ve denizlerde, buzullarda, yer altı sularında, akarsularda, göllerde ve atmosferde bulunur. Hidrolojik döngü bu depolar arasında buharlaşma, yoğuşma, yağış, yüzey akışı ve sızma yoluyla sürekli madde alışverişi sağlar. Kullanılabilir tatlı su, toplam su miktarına göre sınırlıdır ve yeryüzüne eşit dağılmaz. Su kaynaklarını değerlendirirken miktar, kalite, mevsimsel değişim, havza özellikleri ve insan kullanımı birlikte ele alınır.',
    ),
    olustur(
      69,
      81,
      'Türkiye’deki Su Kaynaklarının Etkileri',
      'Türkiye’de yağış, yer şekilleri ve jeolojik yapı su kaynaklarının bölgelere ve mevsimlere göre değişmesine neden olur. Akarsular, göller ve yer altı suları içme-kullanma, tarım, sanayi, enerji üretimi ve doğal yaşam açısından önem taşır; nüfus ve ekonomik faaliyetler de suya olan talebi artırır. Baraj ve sulama projeleri suyun kullanımını düzenlerken ekosistem, yerleşme ve akış rejimi üzerinde değişiklik oluşturabilir. Su kaynaklarının etkisi tartışılırken yararlar, çevresel sonuçlar ve havza ölçeğindeki sürdürülebilirlik birlikte değerlendirilir.',
    ),
  ],
  [
    olustur(
      85,
      94,
      'Beşerî Sistemler - Yerleşmelerin Mekânsal Organizasyonu',
      'Yerleşmelerin mekânsal organizasyonu; konut, iş, yönetim, ticaret, sanayi ve açık alanların şehir içindeki dağılışı ve birbirleriyle bağlantısını ifade eder. Yer şekilleri, su kaynakları, ulaşım, tarihî gelişim, arazi değeri ve planlama bu dağılışı etkiler. Merkezî iş alanları hizmet ve ulaşım bağlantılarının yoğunlaştığı yerlerdir; kent büyüdükçe işlevler çevre alanlara yayılabilir. Yerleşme planı incelenirken harita üzerindeki örüntüler nüfus ve ekonomik faaliyetlerle ilişkilendirilir.',
    ),
    olustur(
      95,
      109,
      'Yerleşmelerin Etki Alanları ve Ünite Değerlendirmesi',
      'Bir yerleşmenin etki alanı, sunduğu hizmet ve işlevler nedeniyle çevresindeki nüfus ve yerleşmelerle kurduğu ilişkilerin kapsadığı alandır. Hizmetin türü, erişim süresi, ulaşım ağı, yerleşmenin büyüklüğü ve çevredeki alternatif merkezler etki alanını değiştirir. Daha üst düzey merkezler daha geniş alanlara hizmet verebilir; ancak sınırlar kesin ve her hizmet için aynı değildir. Yerleşmeler karşılaştırılırken hizmet çeşitliliği, erişilebilirlik ve günlük hareketlilik gibi kanıtlar kullanılır.',
    ),
  ],
  [
    olustur(
      114,
      137,
      'Ekonomik Faaliyetler - Tarım ve Gıda Güvencesi',
      'Tarımın dağılışını iklim, su, toprak, yer şekilleri, teknoloji, iş gücü ve pazara erişim etkiler. Gıda güvencesi, insanların yeterli ve besleyici gıdaya sürekli fiziksel ve ekonomik erişebilmesini gerektirir; yalnızca toplam üretim miktarıyla ölçülmez. Kuraklık, afet, çatışma, gelir eşitsizliği ve tedarik zincirindeki aksaklıklar gıda erişimini zayıflatabilir. Üretim ve tüketim verileri yorumlanırken ürün çeşitliliği, ithalat-ihracat ve nüfusun erişim koşulları birlikte değerlendirilir.',
    ),
    olustur(
      138,
      155,
      'Sürdürülebilir Tarım, Stratejik ve Kritik Madenler',
      'Sürdürülebilir tarım; toprağın verimliliğini, su kaynaklarını ve biyolojik çeşitliliği koruyarak uzun vadeli üretimi sürdürmeyi amaçlar. Toprak ve suyu verimli kullanma, ürün çeşitlendirme, erozyonu azaltma ve uygun teknoloji kullanımı bu hedefe katkı sağlar. Stratejik ve kritik madenler ekonomik ve teknolojik faaliyetler için önemli olup arzının kesintiye uğrama riski yüksek kaynaklardır. Maden değerlendirmesinde rezerv ve kullanım alanlarının yanında çıkarma maliyeti, çevresel etki, işleme kapasitesi ve tedarik güvenliği de dikkate alınır.',
    ),
    olustur(
      156,
      175,
      'Enerji Kaynakları, Sanayileşme ve 5. Ünite Değerlendirmesi',
      'Enerji kaynakları yenilenebilir ve yenilenemeyen olarak sınıflandırılabilir; kaynak seçimini coğrafi dağılış, teknoloji, maliyet, güvenilirlik ve çevresel etki belirler. Sanayi tesislerinin kuruluş yeri ham madde, enerji, iş gücü, ulaşım, pazar ve kümelenme avantajlarıyla ilişkilidir. Sanayileşme istihdamı ve üretimi artırabilir; aynı zamanda kentleşme, kaynak tüketimi, kirlilik ve bölgesel eşitsizlikleri etkileyebilir. Değerlendirmede üretim zinciri ile çevresel ve toplumsal sonuçlar birlikte ele alınır.',
    ),
  ],
  [
    olustur(
      179,
      196,
      'Afetler ve Sürdürülebilir Çevre - Gezegen Sınırı ve İklim',
      'Gezegen sınırları, insan faaliyetlerinin Dünya sistemlerinin güvenli işleyişini zorlayabileceği kritik çevresel süreçleri tanımlar. İklim değişikliği sera gazı salımlarındaki artışla güçlenir; sıcaklık ve yağış düzenlerini, deniz seviyesini ve aşırı olayların riskini etkileyebilir. Azaltım, emisyonları düşürmeye; uyum ise beklenen etkiler karşısında toplum ve ekosistemlerin zarar görebilirliğini azaltmaya yöneliktir. Çözüm önerileri enerji, ulaşım, üretim ve arazi kullanımı gibi kaynaklarıyla ilişkilendirilmelidir.',
    ),
    olustur(
      197,
      225,
      'Türkiye’de Suyun Sürdürülebilir Kullanımı',
      'Sürdürülebilir su yönetimi, havzadaki su miktarı ve kalitesini korurken içme-kullanma, tarım, sanayi ve ekosistem gereksinimlerini birlikte gözetir. Verimli sulama, kayıp-kaçakların azaltılması, yağmur suyu hasadı, arıtma ve yeniden kullanım talebi azaltmaya yardımcı olur. Yer altı suyunun aşırı çekilmesi, kirlilik, kuraklık ve plansız kullanım uzun vadeli riskler oluşturur. Havza verileri ve farklı kullanıcıların ihtiyaçları değerlendirilerek tasarruf, koruma ve adil paylaşım önerileri geliştirilir.',
    ),
  ],
  [
    olustur(
      230,
      232,
      'Bölgeler ve Küresel Bağlantılar - Türkiye’nin Kültürel Hinterlandı',
      'Kültürel hinterland, tarihî ilişkiler, göçler, dil, inanç, ticaret ve ortak kültür unsurlarıyla bir merkezin çevresinde gelişen etkileşim alanını ifade eder. Türkiye’nin çevre bölgelerle ilişkileri tarih boyunca farklı yönlerde ve dönemlerde değişmiştir. Bu ilişkiler değerlendirilirken ortaklıklar kadar toplulukların çeşitliliği ve karşılıklı kültürel alışveriş de dikkate alınır. Harita ve tarihî örnekler, mekânsal bağlantıları açıklamak için kanıt olarak kullanılır.',
    ),
    olustur(
      233,
      259,
      'Ülke Örnekleri - Tarım, Sanayi, Madencilik ve Enerji',
      'Hollanda tarımında verimli teknoloji, yoğun üretim ve lojistik; Almanya ve Mısır’ın sanayileşme süreçlerinde farklı tarihî, nüfus ve kaynak koşulları; Avustralya madenciliğinde geniş rezervler ve ihracat bağlantıları; Rusya ile Suudi Arabistan’ın enerji faaliyetlerinde kaynak dağılışı ve küresel pazar etkisi öne çıkar. Ülke örnekleri karşılaştırılırken doğal kaynak, sermaye, teknoloji, iş gücü, devlet politikası ve ulaşım ölçütleri kullanılır. Bir ülkenin modelini başka bir yere doğrudan aktarmak yerine yerel koşulların rolü açıklanır.',
    ),
    olustur(
      260,
      265,
      '7. Ünite Ölçme ve Değerlendirme',
      'Ünite değerlendirmesinde Türkiye’nin kültürel ilişkileri ile ülkelerin tarım, sanayi, madencilik ve enerji faaliyetleri arasındaki mekânsal bağlantılar yorumlanır. Harita, grafik ve tablo sorularında başlık, lejant, ölçek, tarih ve ölçü birimi kontrol edilir. Karşılaştırma yapılırken benzerlik ve farklılıklar belirli ölçütlere dayanmalı; ekonomik sonuçlar doğal çevre ve toplum üzerindeki etkilerle birlikte açıklanmalıdır.',
    ),
  ],
];
