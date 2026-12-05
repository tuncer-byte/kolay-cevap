import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap, 3. Ünite: Vücudumuzdaki Sistemler (sayfa 88-100).
 * Ön Değerlendirme ve 1. Bölüm: Sindirim Sistemi.
 */
const G = '2026-12-05';

export const sayfalar88_100: CevapSayfasi[] = [
  {
    slug: 'sayfa-88', sayfalar: [88], guncelleme: G,
    konu: 'Ön Değerlendirme: Hücre, sistem, besinler ve toplumsal dayanışma',
    giris: "3. üniteye giriş sayfası olan 88. sayfada önceki sınıflardan hatırlanan hücre, sistem, besin içerikleri ve toplumsal dayanışma sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Temel bilgiler hatırlatma', sayfa: 88,
      sorular: [
        { no: '1', soru: 'Hücre kavramı ile ilgili neler hatırlıyorsunuz?',
          cevap: 'Hücre, canlıların canlılık özelliği gösteren <strong>en küçük yapı ve görev birimidir</strong>. Temel kısımları hücre zarı, sitoplazma ve çekirdektir.' },
        { no: '2', soru: 'Sistem kavramını açıklayınız.',
          cevap: 'Benzer görevleri yerine getirmek üzere bir araya gelen organların uyum içinde oluşturduğu bütüne <strong>sistem</strong> denir (hücre → doku → organ → sistem → organizma).' },
        { no: '3', soru: 'Protein, karbohidrat bakımından zengin besinlere ve düzenleyici besinlere örnekler veriniz.',
          cevap: `<ul>
<li><strong>Protein bakımından zenginler:</strong> Et, tavuk, balık, yumurta, süt ve süt ürünleri, kuru baklagiller (mercimek, nohut, fasulye).</li>
<li><strong>Karbohidrat bakımından zenginler:</strong> Ekmek, makarna, pirinç, bulgur, patates, tahıllar ve meyveler.</li>
<li><strong>Düzenleyici olarak görev yapanlar:</strong> Vitaminler, mineraller ve su (proteinler de yapıcı-onarıcı olmanın yanında düzenleyici görev üstlenir).</li>
</ul>` },
        { no: '4', soru: 'Karbohidrat, protein ve yağların görevleri nelerdir? Eksik veya fazla alınmasında neler yaşanabilir?',
          cevap: `<ul>
<li><strong>Karbohidratlar:</strong> Vücudun birinci dereceden enerji kaynağıdır. Eksikliğinde hâlsizlik, fazlasında ise yağa dönüşerek aşırı kilo (obezite) görülebilir.</li>
<li><strong>Proteinler:</strong> Yapıcı ve onarıcıdır; büyüme, gelişme ve yaraların iyileşmesini sağlar. Eksikliğinde büyüme geriliği ve bağışıklık zayıflığı; aşırı tüketiminde böbrek ve karaciğer yorgunluğu oluşabilir.</li>
<li><strong>Yağlar:</strong> Yüksek enerji verir, organları korur ve vücut ısısını dengeler. Eksikliğinde bazı vitaminlerin emilimi zorlaşır; fazlası kilo artışı ve damar tıkanıklığına yol açabilir.</li>
</ul>` },
        { no: '5', soru: 'Toplumsal dayanışma kavramını açıklayınız.',
          cevap: 'Bir toplumu oluşturan bireylerin ortak amaçlar ve ihtiyaçlar doğrultusunda birbirine destek olması, yardımlaşması ve birlik içinde hareket etmesidir.' },
        { no: '6', soru: 'Toplumsal dayanışmanın bireyler ve toplum üzerindeki etkileri nelerdir? Örneklerle açıklayınız.', ornekCevap: true,
          cevap: 'Bireyler kendilerini güvende ve değerli hisseder; toplumda birlik, huzur ve güven güçlenir. Afet zamanlarında yardım kampanyaları düzenlenmesi, kan ve organ bağışında bulunulması veya ihtiyaç sahiplerine destek olunması toplumsal dayanışmanın en güzel örnekleridir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-89', sayfalar: [89], guncelleme: G,
    konu: 'Sindirim Sistemi: Elmanın vücudumuzdaki yolculuğu',
    giris: "Sayfa 89'da Burçak'ın yediği elmanın ağızdan başlayıp anüse kadar izlediği yolu ve organların elma üzerindeki etkilerini açıklıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Besinlerin izlediği yol', sayfa: 89,
      sorular: [
        { no: '1', soru: 'Elma, ısırılıp yenmeye başlandığı andan itibaren vücutta hangi organlardan geçerek dışarı atılır?',
          cevap: '<strong>Ağız → Yutak → Yemek borusu → Mide → İnce bağırsak → Kalın bağırsak → Anüs</strong>' },
        { no: '2', soru: 'Elmanın izlediği yolda bulunan organlar elmaya nasıl bir etkide bulunur?',
          cevap: 'Ağızda dişlerle çiğnenip tükürükle ıslatılır; yutak ve yemek borusundan geçerek mideye ulaşır. Midede kas hareketleri ve mide öz suyuyla parçalanıp bulamaç hâline gelir. İnce bağırsakta sindirimi tamamlanarak yararlı kısımları kana emilir. Kalın bağırsakta kalan su ve mineraller emildikten sonra posası anüsten dışarı atılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-90-91', sayfalar: [90, 91], guncelleme: G,
    konu: 'Etkinlik Noktası 1-2: Sindirim sistemi yapı ve organları',
    giris: "Sayfa 90 ve 91'de sindirim sistemini oluşturan yapı ve organların beyin fırtınası tanımlarını ve model/poster gözlemi sonucunda belirlenen görevlerini özetliyoruz.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-1', baslik: 'Sindirim sistemi yapı ve organları', sayfa: 90,
        sorular: [
          { no: '1', soru: '“Sindirim Sistemi Yapı ve Organları” başlığıyla ilgili akla gelen kavramlar ve değerlendirme tanımı nedir?', ornekCevap: true,
            cevap: '<strong>Kavramlar:</strong> Ağız, dişler, tükürük, yutak, yemek borusu, mide, ince bağırsak, kalın bağırsak, anüs, karaciğer, pankreas, enzim.<br><strong>Tanım:</strong> Sindirim sistemi; besinleri vücuda alıp kana geçebilecek kadar küçük yapı taşlarına ayıran, yararlı maddeleri emip atıkları vücuttan uzaklaştıran ve birbiriyle uyum içinde çalışan organlar topluluğudur.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-2', baslik: 'Yapı ve organların gözlenen görevleri', sayfa: 91,
        sorular: [
          { no: 'Değerlendirme', soru: 'Sindirim sistemini oluşturan yapı ve organlara yönelik tespit edilen özellikler nelerdir?',
            cevap: `<ul>
<li><strong>Ağız:</strong> Besinleri dişlerle parçalar (fiziksel) ve tükürükle karbohidrat sindirimini başlatır (kimyasal).</li>
<li><strong>Yutak ve Yemek Borusu:</strong> Besinleri sindirmeden mideye iletir.</li>
<li><strong>Mide:</strong> Çalkalama hareketiyle fiziksel, mide öz suyuyla proteinlerin kimyasal sindirimini yapar.</li>
<li><strong>İnce Bağırsak:</strong> Tüm besinlerin sindirimini tamamlar ve villuslarla kana emilimini sağlar.</li>
<li><strong>Kalın Bağırsak:</strong> Kalan su, mineral ve bazı vitaminlerin emilimini gerçekleştirir.</li>
<li><strong>Anüs:</strong> Sindirilemeyen atıkları vücut dışına atar.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-92', sayfalar: [92], guncelleme: G,
    konu: 'Bilgi kutusu: Fiziksel ve kimyasal sindirim, yardımcı organlar',
    giris: "Sayfa 92'de soru yok; fiziksel ve kimyasal sindirim tanımları, enzim kavramı ve karaciğer ile pankreasın sindirime yardımı anlatılıyor. Aşağıda özeti ve kendi pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Fiziksel (mekanik) sindirim çiğneme, kas hareketleri ve safra gibi sıvılarla besin yüzey alanını artırır.',
      'Kimyasal sindirim enzimler ve su yardımıyla besinleri kana geçebilecek küçük yapı taşlarına ayırır.',
      'Karaciğer salgıladığı safrayı, pankreas ise pankreas öz suyunu bir kanalla ince bağırsağa gönderir.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sindirim türlerini pekiştir', sayfa: 92,
      sorular: [
        { no: '1', soru: 'Fiziksel sindirim neden kimyasal sindirimin gerçekleşmesini kolaylaştırır?',
          cevap: 'Büyük besin parçalarını daha küçük parçalara ayırarak besinlerin <strong>yüzey alanını artırır</strong>; böylece enzimler besinlere daha kolay ve hızlı etki eder.' },
        { no: '2', soru: 'Karaciğer ve pankreas salgılarını sindirim kanalının hangi organına gönderir?',
          cevap: 'İkisi de salgılarını (safra ve pankreas öz suyu) bir kanal yardımıyla <strong>ince bağırsağa</strong> gönderir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-93', sayfalar: [93], guncelleme: G,
    konu: 'Kontrol Noktası: Sindirim organlarının görevleri',
    giris: "Sayfa 93'te kalın bağırsak, mide, ağız ve ince bağırsağın görevlerini açıklıyor ve hangilerinde hem fiziksel hem kimyasal sindirim olduğunu belirliyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Sindirim organları ve sindirim türleri', sayfa: 93,
      sorular: [
        { no: '1', soru: 'Kalın bağırsak, mide, ağız ve ince bağırsağın görevleri nelerdir?',
          cevap: `<ul>
<li><strong>Kalın bağırsak:</strong> İnce bağırsaktan gelen posadaki fazla suyun, minerallerin ve bazı vitaminlerin emilimini sağlar; atıkları anüse iletir. Burada sindirim gerçekleşmez.</li>
<li><strong>Mide:</strong> Kasların kasılıp gevşemesiyle besinlerin fiziksel sindirimini yapar; mide öz suyundaki enzimlerle proteinlerin kimyasal sindirimini başlatır.</li>
<li><strong>Ağız:</strong> Dişler ve dil yardımıyla besinlerin fiziksel sindirimini, tükürükteki enzimlerle karbohidratların kimyasal sindirimini başlatır.</li>
<li><strong>İnce bağırsak:</strong> Karbohidrat, protein ve yağların kimyasal sindirimini tamamlar; villuslar sayesinde sindirilmiş besinlerin kana emilimini sağlar.</li>
</ul>` },
        { no: '2', soru: 'Kalın bağırsak, ağız ve ince bağırsaktan hangilerinde hem fiziksel hem kimyasal sindirim gerçekleşir?',
          cevap: '<strong>Ağız ve ince bağırsak.</strong>',
          aciklama: 'Ağızda çiğneme (fiziksel) ve tükürükle karbohidrat sindirimi (kimyasal) vardır. İnce bağırsakta safra ile yağların fiziksel sindirimi ve enzimlerle tüm besinlerin kimyasal sindirimi tamamlanır. Kalın bağırsakta sindirim olmaz.' },
      ],
    }],
  },
  {
    slug: 'sayfa-94-95', sayfalar: [94, 95], guncelleme: G,
    konu: 'Performans Görevi (Sindirim Sistemi Posteri) ve organ şeması',
    giris: "Sayfa 94 ve 95'te sindirim sistemi organları posteri performans görevi için özet bilgi metni hazırlanıyor ve sayfa 95'teki şemada organların görevleri ayrıntılı gösteriliyor.",
    konuOzeti: [
      'Yutak ve yemek borusunda sindirim gerçekleşmez; besinler kas hareketleriyle mideye iletilir.',
      'İnce bağırsak iç yüzeyindeki villus adlı girintili çıkıntılı yapılar emilim yüzeyini genişleterek besinlerin hızlıca kana geçmesini sağlar.',
    ],
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Sindirim sistemini tanıyalım poster özeti', sayfa: 94,
      sorular: [
        { no: 'Özet', soru: 'Poster için sindirim sistemi yapı ve organlarının özet bilgileri nasıl hazırlanabilir?', ornekCevap: true,
          cevap: `<ul>
<li><strong>Ağız:</strong> Fiziksel ve kimyasal sindirim burada başlar (karbohidratların kimyasal sindirimi).</li>
<li><strong>Yutak ve Yemek Borusu:</strong> Besinleri mideye iletir; sindirim yapılmaz.</li>
<li><strong>Mide:</strong> Proteinlerin kimyasal sindirimi başlar; kas hareketleriyle fiziksel sindirim sürer.</li>
<li><strong>İnce Bağırsak:</strong> Tüm besinlerin sindirimi biter, villuslarla kana emilir (karaciğerden gelen safra yağları fiziksel parçalar; pankreas öz suyu tüm besinleri kimyasal sindirir).</li>
<li><strong>Kalın Bağırsak ve Anüs:</strong> Kalın bağırsak su/mineral emer, anüs atıkları dışarı atar.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-96', sayfalar: [96], guncelleme: G,
    konu: 'Etkinlik Noktası-3: Sindirim sistemi sağlığı (Ruhi’nin öyküsü)',
    giris: "Sayfa 96'da masabaşı çalışan ve düzensiz beslenen Ruhi'nin yaşadığı mide rahatsızlığı üzerinden sağlıklı beslenme ve egzersizin sindirim sistemine etkisini değerlendiriyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-3', baslik: 'Ruhi’nin sindirim rahatsızlığı', sayfa: 96,
      sorular: [
        { no: '1', soru: 'Doktor, Ruhi’nin verdiği cevaplardan yola çıkarak hangi tavsiyelerde bulunmuş olabilir?', ornekCevap: true,
          cevap: 'Sabah kahvaltısını kesinlikle atlamamasını, öğle ve akşam öğünlerini düzenli saatlerde yemesini, gece geç saatte yemekten kaçınmasını, bol su içmesini ve düzenli fiziksel aktivite yapmasını tavsiye etmiş olabilir.' },
        { no: '2', soru: 'Ruhi, beslenme şeklinde ne gibi değişiklikler yapmalıdır?', ornekCevap: true,
          cevap: 'Atıştırmalık ve hazır gıdalar yerine ev yapımı, lifli, sebze-meyve ve protein içeren dengeli öğünler tercih etmeli; lokmalarını iyi çiğneyerek yavaş yemelidir.' },
        { no: '3', soru: 'Egzersiz yapmak sindirim sistemi sağlığını nasıl etkiler?',
          cevap: 'Düzenli egzersiz bağırsakların kasılma ve gevşeme hareketlerini hızlandırır, kan dolaşımını ve metabolizmayı artırır ve stresi azaltarak sindirim sisteminin düzenli çalışmasına katkı sağlar.' },
        { no: '4', soru: 'Sindirim sisteminin sağlığını korumanın önemi konusunda neler söyleyebilirsiniz?', ornekCevap: true,
          cevap: 'Vücudun enerji ve yapı taşı ihtiyacını karşılayan ilk sistem sindirim sistemidir. Bu sistem sağlıklı çalışmazsa diğer organlar da gerekli besinleri yeterince alamaz ve yaşam kalitemiz düşer.' },
      ],
    }],
  },
  {
    slug: 'sayfa-97-98', sayfalar: [97, 98], guncelleme: G,
    konu: 'Etkinlik Noktası-4, Performans Görevi ve Kontrol Noktası: Beslenme günlüğü',
    giris: "Sayfa 97 ve 98'de 5 günlük beslenme alışkanlıkları tablosu, sindirim sağlığı posteri özeti ve hatalı beslenme alışkanlıklarının düzeltilmesi soruları yer alıyor.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-4 & Performans', baslik: '5 günlük beslenme tablosu ve poster özeti', sayfa: 97,
        sorular: [
          { no: 'Tablo', soru: '5 günlük sağlıklı öğün tablosu nasıl doldurulabilir?', ornekCevap: true,
            cevap: '<strong>Örnek 1. Gün kaydı:</strong><br>• <em>Sabah Kahvaltısı:</em> Yer: Ev · Saat: 07.30 · Yenme şekli: Oturarak, yavaş · Yemek: Yumurta, peynir, zeytin, domates, tam buğday ekmeği.<br>• <em>Öğle Yemeği:</em> Yer: Okul · Saat: 12.15 · Yenme şekli: Masada, yavaş · Yemek: Çorba, tavuk/et yemeği, salata.<br>• <em>Akşam Yemeği:</em> Yer: Ev · Saat: 18.30 · Yenme şekli: Oturarak, iyi çiğneyerek · Yemek: Sebze yemeği, yoğurt, bulgur pilavı.' },
          { no: 'Poster (s.98)', soru: 'Sindirim sisteminin sağlığını korumak için alınması gereken başlıca önlemler nelerdir?', ornekCevap: true,
            cevap: 'Yeterli ve dengeli beslenmek, günde yeterli su içmek, aşırı yağlı-baharatlı ve paketli gıdalardan uzak durmak, yemekleri oturarak ve iyi çiğneyerek yemek, düzenli spor yapmak ve ekran başında uzun süre hareketsiz kalmamak.' },
        ],
      },
      {
        tur: 'Kontrol Noktası', baslik: 'Yanlış beslenme uygulamalarını düzeltme', sayfa: 98,
        sorular: [
          { no: '1', soru: 'Sağlıklı beslenme ve sindirim sağlığı konusunda yapılan yanlış uygulamalar neler olabilir?', ornekCevap: true,
            cevap: 'Kahvaltıyı atlamak, yemekleri hızlı ve az çiğneyerek yutmak, teneffüste abur cubur veya asitli içecek tüketmek, su içmeyi unutmak ve geç saatlerde ağır yemek yemek.' },
          { no: '2', soru: 'Hatalı davranışları değiştirmek için neler yapılmalıdır?', ornekCevap: true,
            cevap: 'Her gün kahvaltı yapmak, öğün saatlerini sabitlemek, okulda hazır gıda yerine meyve/kuruyemiş tüketmek, masada su şişesi bulundurmak ve ekran süresini azaltıp yürüyüş yapmak.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-99', sayfalar: [99], guncelleme: G,
    konu: 'Bilgi kutusu: Sindirim sağlığı için beslenme, spor ve ekran süresi',
    giris: "Sayfa 99'da soru yok; dengeli beslenmenin, düzenli egzersizin ve teknoloji bağımlılığının sindirim sistemine etkileri anlatılıyor. Aşağıda özeti ve pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Aşırı yağlı, baharatlı, paketli ve ayaküstü yiyecekler mide rahatsızlıklarına yol açar.',
      'Düzenli fiziksel aktivite bağırsak hareketlerini uyarır ve stresi azaltır.',
      'Uzun süre ekran başında öne eğik ve hareketsiz oturmak bağırsakları yavaşlatır, mideye baskı yapar ve farkında olmadan aşırı yemeye yol açar.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sindirim sağlığını pekiştir', sayfa: 99,
      sorular: [
        { no: '1', soru: 'Ekran başında uzun süre kalmak sindirim sistemini nasıl olumsuz etkiler?',
          cevap: 'Hareketsiz kalmak bağırsak hareketlerini yavaşlatır; ekran başında öne eğilerek oturmak mide ve bağırsaklara baskı yapar; dikkat dağınıklığı nedeniyle yemekler hızlı ve gereğinden fazla yenebilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-100', sayfalar: [100], guncelleme: G,
    konu: 'Neler Öğrendik? Özden’in beslenme alışkanlıkları (A) ve dallanmış ağaç (B)',
    giris: "Sayfa 100'de 1. bölüm sonu değerlendirmesi olarak Özden'in beslenme alışkanlıklarını inceliyor (A) ve sindirim sistemi tanılayıcı dallanmış ağacında doğru çıkışa ulaşıyoruz (B).",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · A', baslik: 'Özden’in beslenme alışkanlıkları', sayfa: 100,
        sorular: [
          { no: 'a', soru: 'Özden’in doğru beslenme alışkanlıkları nelerdir?',
            cevap: 'Her sabah düzenli olarak peynir, zeytin, yumurta, domates, salatalık ve bal içeren <strong>sağlıklı ve dengeli bir kahvaltı yapması</strong> doğru bir alışkanlıktır.' },
          { no: 'b', soru: 'Özden’in doğru beslenme alışkanlıkları edinmesi için hangi davranışlarını değiştirmesi gerekir?',
            cevap: `<ul>
<li>Teneffüslerde abur cubur yemeyi bırakıp öğle yemeğini düzenli yemelidir.</li>
<li>Akşam yemeklerinde büyük porsiyon ve yalnızca karbohidrat ağırlıklı yemek yerine dengeli porsiyonlar tercih etmelidir.</li>
<li>Yemekleri hızlı ve çiğnemeden yutmak yerine yavaş ve iyice çiğneyerek yemelidir.</li>
<li>Hazır içecekler yerine su, ayran gibi doğal içecekler içmeli; sebze ve meyve tüketimini artırmalıdır.</li>
</ul>` },
          { no: 'c', soru: 'Özden sağlıklı yaşam tarzını benimsediğinde ne gibi değişiklikler yaşamış olabilir?', ornekCevap: true,
            cevap: 'Sindirim sistemi sorunları (şişkinlik, hazımsızlık, karın ağrısı) ortadan kalkmış, kendini daha enerjik hissetmeye başlamış, bağışıklığı güçlenmiş ve sağlıklı kilo dengesini korumuştur.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 100,
        sorular: [
          { no: 'B', soru: 'İfadelerin doğru/yanlış yönlerini izleyerek hangi çıkışa ulaşılır?',
            cevap: '<strong>6. Çıkış</strong>',
            aciklama: '1. ifade: "Proteinlerin kimyasal sindirimi ağızda başlar, ince bağırsakta son bulur." → <strong>Y</strong> (midede başlar). 2. ifade: "Pankreas öz suyu protein, karbohidrat ve yağların kimyasal sindirimini gerçekleştirir." → <strong>D</strong>. 3. ifade: "Suyun kimyasal sindirimi kalın bağırsakta tamamlanır." → <strong>Y</strong> (su sindirilmeden doğrudan emilir). Bu yol <strong>6. Çıkış</strong>’a ulaşır.' },
        ],
      },
    ],
  },
];
