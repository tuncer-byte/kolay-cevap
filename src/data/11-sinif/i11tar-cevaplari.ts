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
    giris: `11. sınıf Tarih ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili tarihsel düşünme ve değerlendirme soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const tarih11Temalari: CevapSayfasi[][] = [
  [
    olustur(
      12,
      39,
      'Değişen Dünyada Osmanlı - Siyasi ve Askerî Mücadeleler',
      '1683 Viyana Kuşatması’nın başarısız olmasıyla başlayan savaşlar Osmanlı Devleti’ni Avusturya, Lehistan, Venedik ve Rusya gibi güçlerle uzun süreli mücadeleye sürükledi. 1699 Karlofça Antlaşması önemli toprak kayıplarını ve Avrupa karşısında savunma ağırlıklı yeni bir dönemi gösterir. XVIII. yüzyılda savaşların seyri, ittifaklar ve antlaşmalarla değişti; 1774 Küçük Kaynarca Antlaşması Rusya’nın etkisini artırıp Osmanlı’nın Karadeniz ve Kırım siyasetini zorladı. Olaylar değerlendirilirken savaşların nedenleri, antlaşmaların hükümleri ve uzun vadeli siyasi sonuçlar birbirinden ayrılır.',
    ),
    olustur(
      40,
      61,
      'Lale Devri’nin Devlet ve Toplum Hayatına Etkileri',
      '1718-1730 arasındaki Lale Devri’nde Avrupa’yla diplomatik ve kültürel temaslar arttı; elçilik faaliyetleri, yeni mimari ve sanat anlayışları, matbaanın kurulması ve bazı teknik yenilikler devlet ve toplum yaşamını etkiledi. İbrahim Müteferrika matbaası Türkçe eserlerin basımını kolaylaştırdı. Yenilikler bütün toplumsal kesimlere aynı biçimde ulaşmadı ve ekonomik-siyasi gerilimler sürdü. 1730 Patrona Halil İsyanı dönemin sona ermesine yol açtı. Dönem, yenileşme girişimleri ve bunlara verilen tepkiler birlikte incelenerek değerlendirilir.',
    ),
    olustur(
      62,
      82,
      '1755 Lizbon ve 1766 İstanbul Depremleri',
      'Lizbon ve İstanbul depremleri yalnızca yapı hasarına değil; yönetim, barınma, ulaşım, üretim ve temel ihtiyaçların karşılanmasına ilişkin sorunlara da yol açtı. Lizbon depreminde tsunami ve yangınların etkisi, İstanbul depreminde ise konut ve kamu yapılarındaki hasar, afetin sonuçlarının yerel koşullara göre değiştiğini gösterir. Yeniden inşa, yardım dağıtımı, güvenli yapı ve toplumsal dayanışma önlemleri kaynaklardan kanıtlarla incelenir. İki deprem karşılaştırılırken ortak etkiler ve şehirlerin farklı coğrafi/toplumsal özellikleri ayrı ayrı belirtilir.',
    ),
    olustur(
      83,
      121,
      'Sanayi Devrimi ve 1. Ünite Değerlendirmesi',
      'Sanayi Devrimi makineleşmeyi ve fabrika üretimini hızlandırdı; üretim miktarı ve ulaşım kapasitesi artarken kentleşme ve ücretli işçilik yaygınlaştı. Burjuvazi ve işçi sınıfı arasındaki farklar belirginleşti; yeni pazar ve ham madde arayışı emperyalist rekabeti, çevre kirliliğini ve çalışma sorunlarını güçlendirdi. Osmanlı ekonomisi Avrupa’dan gelen sanayi ürünleri ve dış ticaret baskısıyla karşılaştı; yerli üretimi geliştirme ihtiyacı arttı. Değerlendirmelerde kısa ve uzun vadeli siyasi, sosyal, ekonomik ve çevresel sonuçlar nedenleriyle ilişkilendirilir.',
    ),
  ],
  [
    olustur(
      124,
      150,
      'Dönüşüm Sürecinde Osmanlı - Fransız İhtilali',
      'Fransız İhtilali; eşitlik, vatandaşlık, millî egemenlik ve ulusçuluk düşüncelerini Avrupa’ya yaydı. Bu fikirler çok uluslu Osmanlı toplumunda ayrılıkçı hareketleri etkilerken anayasal yönetim ve hak arayışı gibi düşünceleri de gündeme taşıdı. İhtilalin Osmanlı’ya etkisi tek yönlü ya da ani olmadı; farklı topluluklar, devlet yöneticileri ve reform girişimleri gelişmelere farklı tepkiler verdi. Tarihsel çıkarım yapılırken fikirlerin yayılması, imparatorluğun yapısı ve dönemin siyasi koşulları birlikte değerlendirilir.',
    ),
    olustur(
      151,
      197,
      '1789-1908 Arasında Siyasi, Askerî ve İdari Gelişmeler',
      'III. Selim’in Nizam-ı Cedid girişimleri, II. Mahmud dönemindeki merkezîleşme adımları, Tanzimat ve Islahat Fermanları ile meşrutiyet denemeleri Osmanlı Devleti’nin değişen koşullara uyum arayışını gösterir. Yeni kurum ve orduların kurulması, yönetim ve hukuk düzenlemeleri merkezî yapıyı güçlendirmeyi amaçladı; uygulamalar savaşlar, mali sorunlar ve toplumsal tepkilerle sınırlandı. 1877-1878 Osmanlı-Rus Savaşı ve Berlin Antlaşması siyasi dengeleri etkiledi; 1908’de II. Meşrutiyet yeniden ilan edildi. Gelişmeler kronoloji, amaç, uygulama ve sonuç başlıklarıyla karşılaştırılır.',
    ),
    olustur(
      198,
      225,
      'Bilim, Sanat ve Teknoloji Alanındaki Gelişmeler',
      'XVIII. ve XIX. yüzyıllarda yeni eğitim kurumları, basın-yayın faaliyetleri, çeviriler, tıp eğitimi, telgraf ve demir yolu gibi yenilikler Osmanlı toplumunun bilgi ve iletişim imkânlarını değiştirdi. Batı’dan alınan teknik ve kurumsal örnekler yerel ihtiyaçlara göre uyarlanırken geleneksel kurumlar da varlığını sürdürdü. Değişim yalnızca teknolojiyle sınırlı kalmadı; şehir yaşamı, sanat, eğitim ve devlet-toplum ilişkilerini de etkiledi. Örnekleri incelerken yeniliğin ortaya çıkış amacı, yayılma biçimi ve toplumsal etkisi birlikte açıklanır.',
    ),
    olustur(
      226,
      263,
      'Osmanlı’da Sanayileşme Çabaları ve 2. Ünite Değerlendirmesi',
      'Osmanlı sanayileşme çabalarında askerî gereksinimler, devlet fabrikaları, yeni üretim teknikleri ve ulaşım altyapısı öne çıktı. Avrupa sanayisinin ölçek ve maliyet üstünlüğü, sermaye ve teknoloji eksikliği, dış ticaret koşulları ve siyasi istikrarsızlık yerli üretimin gelişmesini zorlaştırdı. Buna rağmen üretim tesisleri, demir yolu ve teknik eğitim girişimleri modernleşme arayışının parçaları oldu. Değerlendirme sorularında girişimlerin amacı ve sınırları, Avrupa’daki Sanayi Devrimi ile Osmanlı ekonomisinin etkileşimi üzerinden tartışılır.',
    ),
  ],
  [
    olustur(
      266,
      307,
      'Savaşlar Sarmalında Osmanlı - Siyasi ve Askerî Gelişmeler',
      '1908’de II. Meşrutiyet’in ilanını 31 Mart Vakası ve Bâbıâli Baskını gibi siyasi gelişmeler izledi. Trablusgarp ve Balkan Savaşları toprak kayıplarını ve nüfus hareketlerini artırdı. Osmanlı Devleti I. Dünya Savaşı’na İttifak Devletleri yanında katıldı; Çanakkale, Kafkasya, Irak, Kanal ve Suriye-Filistin cephelerinde farklı askerî koşullarla mücadele etti. 1918 Mondros Mütarekesi savaş dönemini sona erdirdi. Her gelişme değerlendirilirken neden, cephe koşulları, sonuç ve toplum üzerindeki etkiler ayrı ayrı ele alınır.',
    ),
    olustur(
      308,
      325,
      '1908-1918 Arasında Kitlesel Göç ve Salgınlar',
      'Balkan Savaşları ve I. Dünya Savaşı sırasında çatışma, güvenlik kaygısı ve toprak kaybı nedeniyle çok sayıda insan yaşadığı yerden göç etmek zorunda kaldı. Göç yollarındaki uzun yolculuklar, barınma ve beslenme sorunları, salgın hastalıkların yayılma riskini artırdı. Limanlar, istasyonlar ve geçici kamplar toplanma ve geçiş alanlarına dönüştü; yerleşim, sağlık hizmeti ve yardım ihtiyacı devlet ve toplum üzerinde baskı oluşturdu. Harita ve tanıklıklar kullanılarak göç güzergâhı ile insanların karşılaştığı koşullar ilişkilendirilir.',
    ),
    olustur(
      326,
      339,
      'Osmanlı Devleti’nin İnsanlık Tarihine Katkıları',
      'Osmanlı mirası farklı coğrafyalarda mimari, sanat, bilim, müzik, haritacılık ve gündelik yaşam örnekleriyle iz bırakmıştır. Mehter müziğinin Avrupa bandolarını etkilemesi, İznik çinileri ve Türk halılarının farklı ülkelerde benimsenmesi, Piri Reis’in haritaları ve Osmanlı mimarisinden esinlenen yapılar kültürel etkileşimin örnekleridir. Katkılar yalnızca tek yönlü bir aktarım olarak görülmemeli; toplumlar arası alışveriş ve yerel uyarlamalar da dikkate alınmalıdır. Bir örnek sunulurken eserin kaynağı, niteliği ve farklı toplumlarda bıraktığı etki açıklanır.',
    ),
    olustur(
      340,
      342,
      '3. Ünite Ölçme ve Değerlendirme',
      'Ünite değerlendirmesinde 1908-1918 dönemindeki siyasi-askerî gelişmeler, göç ve salgınların toplum üzerindeki etkileri ve Osmanlı kültürel mirasının farklı coğrafyalardaki izleri birlikte ele alınır. Olayların kronolojisi doğru kurulmalı; harita, görsel ve yazılı kaynaklardan elde edilen bilgiler kanıt olarak kullanılmalıdır. Neden-sonuç açıklamalarında tek bir etkene bağlı kalınmamalı; kişisel yorumlar tarihsel bilgi ve kaynaklarla desteklenmelidir.',
    ),
  ],
];
