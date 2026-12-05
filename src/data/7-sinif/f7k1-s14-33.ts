import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap, 1. Ünite: Uzay Çağı (sayfa 14-33).
 * Ön Değerlendirme ve 1. Bölüm: Türkiye ve Uzay Araştırmaları.
 */
const G = '2026-12-05';

export const sayfalar14_33: CevapSayfasi[] = [
  {
    slug: 'sayfa-14', sayfalar: [14], guncelleme: G,
    konu: 'Ön Değerlendirme: Işığın yansıması ve yansıma kanunları',
    giris: "1. üniteye giriş sayfası olan 14. sayfada önceki sınıflardan hatırlanan ışığın yansıması, yüzey normali ve düzgün-dağınık yansıma sorularını cevaplıyoruz.",
    konuOzeti: [
      'Yansıma kanunlarına göre gelme açısı yansıma açısına eşittir; gelen ışın, yüzey normali ve yansıyan ışın aynı düzlemdedir.',
      'Düzgün yüzeylerde (durgun su, ayna) düzgün yansıma olur ve görüntü net oluşur; pürüzlü yüzeylerde (dalgalı su) dağınık yansıma olur ve görüntü bulanıklaşır.',
    ],
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Işığın yansıması', sayfa: 14,
      sorular: [
        { no: '1a', soru: 'Gelme açısı hangi açıya eşittir?',
          cevap: '<strong>yansıma</strong>',
          aciklama: 'Yansıma kanununa göre gelen ışının normalle yaptığı gelme açısı, yansıyan ışının normalle yaptığı yansıma açısına her zaman eşittir.' },
        { no: '1b', soru: 'Yüzeye nasıl gelen ışın kendi üzerinden geri yansır?',
          cevap: '<strong>dik</strong>',
          aciklama: 'Yüzeye 90° (dik) gelen ışının normalle yaptığı açı 0° olduğundan yansıma açısı da 0° olur ve ışın geldiği yoldan geri döner.' },
        { no: '1c', soru: 'Gelen ışın, yüzey normali ve yansıyan ışın nasıl bir düzlemdedir?',
          cevap: '<strong>aynı</strong>',
          aciklama: 'Üçü de birbirinden farklı düzlemlere dağılmaz; tek bir düzlem üzerinde yer alır.' },
        { no: '2', soru: 'Az pürüzlü ve pürüzlü yansıtıcı yüzeylere gelen paralel ışınların normali ve yansıması nasıl çizilir?',
          cevap: '<ul><li><strong>Az pürüzlü yüzey:</strong> Yüzeye dik çizilen normaller birbirine paraleldir; paralel gelen ışınlar aynı açıyla <strong>birbirine paralel (düzgün yansıma)</strong> olarak yansır.</li><li><strong>Pürüzlü yüzey:</strong> Işınların değdiği her noktadaki eğim farklı olduğundan normaller farklı yönlere bakar; bu yüzden gelen paralel ışınlar <strong>farklı yönlere dağılarak (dağınık yansıma)</strong> yansır.</li></ul>',
          aciklama: 'Her bir ışın için değme noktasına yüzeye dik olacak şekilde kesikli normal doğrusu çizilir ve gelme açısına eşit açıyla yansıyan ışın gösterilir.' },
        { no: '3', soru: 'Durgun gölde (Görsel 1) oluşan görüntünün dalgalı gölden (Görsel 2) daha net olmasının nedeni nedir? Benzer örnekler veriniz.',
          cevap: 'Görsel 1’deki su yüzeyi durgun ve pürüzsüz olduğu için ışık ışınları <strong>düzgün yansır</strong> ve net bir görüntü oluşur. Görsel 2’deki dalgalı yüzey pürüzlü olduğundan ışınlar <strong>dağınık yansır</strong> ve görüntü bulanıklaşır.',
          aciklama: 'Benzer örnekler: Yeni parlatılmış çelik tepsi ile buruşturulmuş alüminyum folyo ya da yeni asılmış düz cam ile buzlu cam üzerindeki yansımalar.',
          ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-15', sayfalar: [15], guncelleme: G,
    konu: 'Türkiye ve Uzay Araştırmaları: Türksat 6A haberi',
    giris: "Sayfa 15'te Türkiye'nin ilk yerli ve millî haberleşme uydusu Türksat 6A hakkındaki haberi inceleyip uzay araştırmalarının önemi ile uzay araçlarının geliştirilmesine yönelik soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Türksat 6A ve uzay araştırmaları', sayfa: 15,
      sorular: [
        { no: '1', soru: 'Uzay araştırmaları alanında çalışmalar yapılması neden önemlidir?', ornekCevap: true,
          cevap: 'İletişim, hava tahmini, navigasyon, tarım, afet yönetimi ve savunma gibi alanlarda dışa bağımlılığı azaltır; evreni tanımamızı sağlar ve günlük yaşamı kolaylaştıran yeni teknolojilerin gelişmesine öncülük eder.' },
        { no: '2', soru: 'Uzay araçlarının geliştirilmesi için neler yapılabilir?', ornekCevap: true,
          cevap: 'Üniversiteler ve araştırma kurumları (TÜBİTAK UZAY, TUA gibi) desteklenebilir, mühendislik ve temel bilim eğitimine yatırım yapılabilir, daha hafif ve yeniden kullanılabilir roket malzemeleri üretilebilir ve gençlerin katıldığı TEKNOFEST gibi yarışmalar yaygınlaştırılabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-16', sayfalar: [16], guncelleme: G,
    konu: 'Uzay Teknolojileri: Uzay kavramı ve yerli teknolojiler',
    giris: "Sayfa 16'da uzay kavramının ne anlama geldiğini açıklıyor, ülkemizin ve diğer ülkelerin uzay araştırmalarıyla ilgili merak edilen sorulara örnek cevaplar veriyoruz.",
    konuOzeti: [
      'Uzay, Dünya atmosferinin dışında kalan; gök cisimlerini, çok az miktarda gazı, tozu ve parçacıkları barındıran çok geniş ortamdır.',
      'Yerli ve millî uydular sayesinde Kaan, Akıncı ve Bayraktar TB3 gibi hava araçlarının haberleşme ve yer-yön bulma sistemleri etkin şekilde kullanılmaktadır.',
    ],
    etkinlikler: [{
      tur: 'Uzay Teknolojileri', baslik: 'Uzay kavramı ve uzay araştırmaları', sayfa: 16,
      sorular: [
        { no: '1', soru: 'Uzay kavramı hakkında neler biliyorsunuz? Açıklayınız.', ornekCevap: true,
          cevap: 'Uzay, Dünya’nın atmosferi dışında kalan; içinde Güneş, Ay, yıldızlar, gezegenler, uydular ve bulutsular gibi gök cisimlerinin yer aldığı çok geniş alandır. Tamamen boş değildir; içinde seyrek hâlde gaz ve toz parçacıkları bulunur.' },
        { no: '2', soru: 'Ülkemiz ve diğer ülkelerin uzay araştırmaları ile ilgili neleri merak ediyorsunuz?', ornekCevap: true,
          cevap: 'Yerli uydularımızın yörüngede kaç yıl kesintisiz çalışabildiğini, Ay’a veya başka gezegenlere gönderilen araçların aşırı sıcak-soğuk koşullara nasıl dayandığını ve uzay görevlerinden dönen astronotların Dünya yaşamına nasıl uyum sağladığını merak ediyorum.' },
      ],
    }],
  },
  {
    slug: 'sayfa-17', sayfalar: [17], guncelleme: G,
    konu: 'Keşif Noktası: Uzay teknolojileri araştırması ve uydu sınıflandırması',
    giris: "Sayfa 17'deki Keşif Noktası etkinliğinde güvenilir kaynaklardan yapılacak araştırma planını örneklendiriyor, uzay teknolojilerini ve yapay uyduların kullanım alanlarını sınıflandırıyoruz.",
    etkinlikler: [{
      tur: 'Keşif Noktası', baslik: 'Uzay teknolojileri araştırması', sayfa: 17,
      sorular: [
        { no: 'Araştırma', soru: 'Yararlanılan güvenilir kaynaklar ve ulaşılan bilgiler nasıl özetlenebilir?', ornekCevap: true,
          cevap: '<ul><li><strong>Yararlanılan araçlar ve kaynakça:</strong> TÜBİTAK Bilim Genç (bilimgenc.tubitak.gov.tr), Türkiye Uzay Ajansı (tua.gov.tr), Anadolu Üniversitesi/ODTÜ edu uzantılı astronomi sayfaları ve ders kitabı.</li><li><strong>Ulaşılan bilgiler:</strong> Uzay sondaları gök cisimlerini yakından inceler; uzay roketleri araçları yörüngeye taşır; yapay uydular haberleşme ve gözlem yapar; uzay mekiği astronot ve malzeme taşır; uzay istasyonu deney ortamı sunar; uzay teleskopları atmosfer dışında net görüntü alır.</li></ul>' },
        { no: '1', soru: 'Uzay araştırmaları için geliştirilen teknolojileri benzerliklerine göre (kullanım amacı, süresi vb.) listeleyiniz.',
          cevap: '<ul><li><strong>Gözlem ve keşif amaçlılar:</strong> Uzay teleskobu, uzay sondası, yer gözlem uyduları.</li><li><strong>Taşıma amaçlılar:</strong> Uzay roketi, uzay mekiği.</li><li><strong>Yaşam ve deney alanı sunanlar:</strong> Uzay istasyonu.</li><li><strong>Yeniden kullanılabilenler:</strong> Uzay mekiği ve yeni nesil uzay roketleri.</li><li><strong>Güneş enerjisiyle çalışanlar:</strong> Yapay uydular, uzay sondaları, uzay istasyonu ve uzay teleskopları.</li></ul>',
          ornekCevap: true },
        { no: '2', soru: 'Yapay uyduları kullanım alanlarına göre sınıflandırınız.',
          cevap: '<ul><li><strong>Haberleşme uyduları:</strong> Televizyon, telefon, internet ve veri iletişimi (ör. Türksat 3A, 4A, 4B, 5A, 5B, 6A).</li><li><strong>Gözlem ve keşif uyduları:</strong> Haritalama, tarım, çevre, afet takibi ve savunma (ör. Göktürk 1, Göktürk 2, İmece).</li><li><strong>Hava tahmini (meteoroloji) uyduları:</strong> Bulut hareketleri, fırtına ve yağış takibi.</li><li><strong>Navigasyon uyduları:</strong> Konum ve yön bulma (GPS gibi sistemler).</li></ul>',
          aciklama: 'Türkiye’nin görev yapan uydularından altısı haberleşme, üçü ise yer gözlem ve keşif amacıyla kullanılmaktadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-18-19', sayfalar: [18, 19], guncelleme: G,
    konu: 'Uzay araçları ve Kontrol Noktası özellikleri tablosu',
    giris: "Sayfa 18 ve 19'da uzay sondası, uzay roketi, yapay uydular, uzay mekiği, uzay istasyonu ve teleskopların görevlerini öğrenip 19. sayfadaki Kontrol Noktası karşılaştırma tablosunu dolduruyoruz.",
    konuOzeti: [
      'Uzay sondası robotik keşif aracıdır; uzay roketi taşıma yapar; yapay uydular yörüngede iletişim/gözlem görevi yürütür.',
      'Uzay mekiği astronot ve malzeme taşır, tekrar kullanılabilir; uzay istasyonunda düşük yer çekimli ortamda deneyler yapılır; uzay teleskopları atmosfer dışında net gözlem sağlar.',
    ],
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Uzay araçlarının özellikleri tablosu', sayfa: 19,
      sorular: [
        { no: '1', soru: 'Haberleşme ve iletişim için hangi uzay aracı kullanılır?',
          cevap: '<strong>Yapay uydular</strong>' },
        { no: '2', soru: 'Astronotları gerekli malzemeler ile uzaya hangi araç taşır?',
          cevap: '<strong>Uzay mekiği</strong> (kalkışta roket sistemlerinden de yararlanılır ancak astronot ve malzeme taşıyıp geri dönebilen araç uzay mekiğidir).' },
        { no: '3', soru: 'Keşif ve gözlem için hangi uzay araçları kullanılır?',
          cevap: '<strong>Uzay sondası, yapay uydular, uzay teleskobu</strong> (ve astronotların gözlem/deney yaptığı <strong>uzay istasyonu</strong>).' },
        { no: '4', soru: 'Hangi araçlar yeniden kullanıma uygun değildir?',
          cevap: '<strong>Uzay sondası, uzay istasyonu, yapay uydular</strong> (ve geleneksel tek kullanımlık <strong>uzay roketleri</strong>; kitap yeni nesil roketlerin artık yeniden kullanılabilir üretildiğini belirtir).' },
        { no: '5', soru: 'Enerji kaynağı olarak güneş enerjisini kullananlar hangileridir?',
          cevap: '<strong>Uzay sondası, uzay istasyonu, yapay uydular</strong> ve <strong>uzay teleskobu</strong> (güneş panelleri ile elektrik üretirler).' },
        { no: '6-7', soru: 'Tablodaki boş satırlara iki yeni özellik yazıp uygun araçları işaretleyiniz.', ornekCevap: true,
          cevap: '<ul><li><strong>Dünya’dan kontrol edilir:</strong> Uzay sondası, uzay roketi, yapay uydular, uzay teleskobu.</li><li><strong>İçinde astronotların yaşayabileceği ortam bulunur:</strong> Uzay istasyonu, uzay mekiği.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-20-21', sayfalar: [20, 21], guncelleme: G,
    konu: 'Bilgi kutusu: Türkiye’nin yapay uyduları',
    giris: "Sayfa 20 ve 21'de soru yok; Türkiye'nin ilk uydu denemesi Türksat 1A'dan aktif görevdeki 9 uydusuna (Türksat 3A-6A, Göktürk 1-2, İmece) kadar olan bilgiler anlatılıyor. Aşağıda bu bilgileri özetleyip kendi pekiştirme sorularımızı ekledik.",
    konuOzeti: [
      'Türkiye’nin uzay yolculuğu 1994’te Türksat 1A’nın düşmesiyle başlamış, aynı yıl Türksat 1B’nin yörüngeye yerleşmesiyle başarıya ulaşmıştır.',
      'Aktif haberleşme uydularımız (6 adet): Türksat 3A, Türksat 4A, Türksat 4B, Türksat 5A, Türksat 5B ve ilk yerli-millî haberleşme uydumuz Türksat 6A (9 Temmuz 2024).',
      'Aktif yer gözlem ve keşif uydularımız (3 adet): Göktürk 2 (2012), Göktürk 1 (2016) ve İmece (15 Nisan 2023).',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Türkiye’nin uydularını pekiştir', sayfa: 20,
      sorular: [
        { no: '1', soru: 'Türkiye’nin uzayda aktif görev yapan kaç haberleşme ve kaç gözlem uydusu vardır?',
          cevap: '<strong>6 haberleşme</strong> (Türksat 3A, 4A, 4B, 5A, 5B, 6A) ve <strong>3 yer gözlem/keşif</strong> (Göktürk 2, Göktürk 1, İmece) olmak üzere toplam <strong>9 aktif uydu</strong> vardır.' },
        { no: '2', soru: 'İlk yerli ve millî haberleşme uydumuz hangisidir ve ne zaman fırlatılmıştır?',
          cevap: '<strong>Türksat 6A</strong>; 9 Temmuz 2024 tarihinde uzaya gönderilmiştir.' },
        { no: '3', soru: 'İmece uydusu hangi alanlarda görev yapmaktadır?',
          cevap: 'Dünya’nın her yerinden yüksek çözünürlüklü görüntü alarak hedef tespit ve teşhisi, doğal afet takibi ve tarımsal uygulamalar gibi alanlarda görev yapar.' },
      ],
    }],
  },
  {
    slug: 'sayfa-22-23', sayfalar: [22, 23], guncelleme: G,
    konu: 'Bilgi kutusu: Teleskop çeşitleri, ışık kirliliği ve gözlemevleri',
    giris: "Sayfa 22 ve 23'te görevini tamamlamış uydularımız, uzay teleskopları (Hubble, James Webb), yer tabanlı teleskoplar, ışık kirliliği ve ülkemizdeki gözlemevleri (TUG, DAG) anlatılıyor. Aşağıda özeti ve kendi pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Görevini tamamlayan haberleşme uydularımız Türksat 1B, 1C, 2A; gözlem uydularımız Bilsat ve Rasat’tır.',
      'Uzay teleskopları (Hubble 1990, James Webb 2021) atmosfer etkisinden kurtulduğu için daha net görüntü alır; yer tabanlı teleskoplar ise düşük maliyetli ve bakımı kolaydır.',
      'Gözlemevleri şehir ışıklarından uzak, yüksek rakımlı, açık havalı, deprem kuşaklarından ve TV/radyo yayınlarından uzak yerlere kurulur (Antalya TUG ve Erzurum DAG).',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Teleskoplar ve gözlemevlerini pekiştir', sayfa: 22,
      sorular: [
        { no: '1', soru: 'Uzay teleskopları yer tabanlı teleskoplara göre neden daha net görüntü elde eder?',
          cevap: 'Atmosfer tabakası uzaydan gelen bazı ışınları engeller; hava kirliliği ve atmosferdeki tanecikler ışığı saçarak görüntüyü bozar. Uzay teleskopları atmosferin dışında oldukları için bu engellerden etkilenmez.' },
        { no: '2', soru: 'James Webb Uzay Teleskobu rokete nasıl sığdırılmıştır?',
          cevap: 'Kâğıt katlama sanatı olan <strong>origami tekniği</strong> ile katlanarak rokete yerleştirilmiş, uzaya ulaşınca açılarak tenis kortu büyüklüğündeki gerçek boyutuna ulaşmıştır.' },
        { no: '3', soru: 'Türkiye’deki iki önemli gözlemevi hangileridir ve nerelerde kurulmuştur?',
          cevap: '<strong>TÜBİTAK Ulusal Gözlemevi (TUG)</strong> Antalya Bakırlıtepe’de, <strong>Doğu Anadolu Gözlemevi (DAG)</strong> ise Erzurum Karakaya Tepeleri’ndedir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-24', sayfalar: [24], guncelleme: G,
    konu: 'Kontrol Noktası: Teleskop karşılaştırması ve uzay araçlarının farkları',
    giris: "Sayfa 24'te uzay teleskobu ile yer tabanlı teleskobun özelliklerini tabloda karşılaştırıyor, uzay araçları arasındaki farklara örnekler yazıyor ve uzay teknolojilerinin günlük hayata yansımalarını tartışıyoruz.",
    etkinlikler: [
      {
        tur: 'Kontrol Noktası', baslik: 'Teleskop çeşitleri ve uzay teknolojilerinin farkları', sayfa: 24,
        sorular: [
          { no: '1', soru: 'Uzay teleskobu ve yer tabanlı teleskop tablosunu doldurunuz.',
            cevap: `<ul>
<li><strong>Uzay Teleskobu özellikleri:</strong> Dünya yörüngesinde (atmosfer dışında) yer alır. Atmosfer ışınları engellemediği için çok net ve detaylı görüntü alır. Kurulum ve bakım maliyeti yüksektir. <em>Örnekler:</em> Hubble Uzay Teleskobu, James Webb Uzay Teleskobu.</li>
<li><strong>Yer Tabanlı Teleskop özellikleri:</strong> Yeryüzündeki gözlemevlerinin (rasathane) içine kurulur. Atmosfer ve ışık kirliliğinden etkilenir. Maliyeti daha düşüktür; bakım ve yenilenmesi kolaydır. <em>Örnekler:</em> TÜBİTAK Ulusal Gözlemevi (TUG) teleskopları, Doğu Anadolu Gözlemevi (DAG) teleskobu.</li>
</ul>` },
          { no: '2', soru: 'Uzay araştırmaları için geliştirilen teknolojilerin farklılıklarına örnekler yazınız.', ornekCevap: true,
            cevap: `<ul>
<li>Uzay mekiği astronot taşır ve Dünya’ya geri dönebilirken yapay uydu insansızdır ve yörüngede kalır.</li>
<li>Uzay istasyonunda astronotlar yaşayıp deney yaparken uzay sondası insansızdır ve uzak gök cisimlerini inceler.</li>
<li>Uzay teleskobu gözlem için tasarlanmıştır; uzay roketi ise diğer araçları uzaya fırlatmak için kullanılır.</li>
<li>Yapay uydular Dünya yörüngesinde dolanırken uzay sondaları başka gezegenlere veya Ay’a gönderilebilir.</li>
</ul>` },
        ],
      },
      {
        tur: 'Teknoloji ile Uzay Araştırmaları', baslik: 'Günlük yaşamda uzay teknolojileri', sayfa: 24,
        sorular: [
          { no: '3', soru: 'Günlük yaşamda sıkça kullanılan hangi teknolojik araçların uzay araştırmaları sonucu ortaya çıktığını düşünüyorsunuz?', ornekCevap: true,
            cevap: 'Navigasyon (GPS), güneş panelleri, MR ve tomografi cihazları, dijital ateş ölçerler, çizilmez gözlük camları, hafızalı yataklar, alüminyum folyo, streç film, duman dedektörü, su arıtma filtreleri ve hazır toz gıdalar uzay çalışmalarından günlük hayata kazandırılmıştır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-25', sayfalar: [25], guncelleme: G,
    konu: 'Bilgi kutusu: Uzay teknolojilerinin günlük hayata katkıları',
    giris: "Sayfa 25'te uzay araştırmaları sırasında geliştirilen ürünlerin sağlık, ulaşım, iletişim, enerji, gıda ve endüstri alanlarındaki kullanımları veriliyor. Aşağıda özeti ve pekiştirme sorularımızı ekledik.",
    konuOzeti: [
      'Sağlık: MR, tomografi, ultrason, dijital termometre, hafızalı yatak, çizilmez gözlük camı, yapay kalp pompası, saydam diş teli.',
      'Ulaşım & İletişim: GPS navigasyon ve nesnelerin ağ üzerinden veri alışverişi.',
      'Enerji, Gıda & Endüstri: Güneş panelleri, dondurularak kurutulmuş pratik gıdalar, su filtreleri, termal battaniye, alüminyum folyo, streç film, ısıya dayanıklı kıyafet, duman dedektörü.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Günlük hayattaki uzay ürünlerini pekiştir', sayfa: 25,
      sorular: [
        { no: '1', soru: 'Sağlık alanında kullanılan üç uzay teknolojisi ürününe örnek veriniz.',
          cevap: 'MR (manyetik rezonans) cihazı, dijital termometre ve çizilmez gözlük camları (ayrıca saydam diş teli, yapay kalp pompası, hafızalı yatak).' },
        { no: '2', soru: 'Endüstri ve mutfakta yalıtım veya koruma amacıyla kullanılan uzay kökenli ürünler nelerdir?',
          cevap: 'Termal battaniyeler, alüminyum folyo, streç film, ısıya dayanıklı kıyafetler ve duman dedektörleri.' },
      ],
    }],
  },
  {
    slug: 'sayfa-26-28', sayfalar: [26, 27, 28], guncelleme: G,
    konu: 'Bilgi kutusu: TÜBİTAK UZAY, TUA, TEKNOFEST, ilk astronotlar ve Nüzhet Toydemir Gökdoğan',
    giris: "Sayfa 26, 27 ve 28'de ülkemizin uzay kurumları, astronomi kavramları, ilk insanlı uzay uçuşu (Yuri Gagarin), ilk Türk astronot Alper Gezeravcı ve Cumhuriyet'in ilk kadın astronomu Prof. Dr. Nüzhet Toydemir Gökdoğan tanıtılıyor. Aşağıda konu özetini ve pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'TÜBİTAK UZAY yerli uydu ve uçuş sistemleri geliştirir; TUA (2018) Türkiye’nin uzay ve havacılık politikalarını yürütür; TEKNOFEST (2018’den beri) millî teknoloji farkındalığı oluşturur.',
      'Astronomi gök cisimlerini inceleyen bilim dalı, astronom gök bilimci, astronot (kozmonot/taykonot) uzay görevine katılan kişidir.',
      'Yuri Gagarin 1961’de Vostok 1 ile uzaya çıkan ilk insan; Alper Gezeravcı 19 Ocak 2024’te Falcon 9 ile Uluslararası Uzay İstasyonu’na giden ilk Türk astronotudur (18 gün görev, 13 bilimsel deney).',
      'Nüzhet Toydemir Gökdoğan (1910-2003) Türkiye’nin ilk kadın astronomu ve ilk kadın dekanıdır; Türk Astronomi Derneği’nin kurucularındandır.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Kurumlar ve öncü isimleri pekiştir', sayfa: 26,
      sorular: [
        { no: '1', soru: 'Astronom ile astronot arasındaki fark nedir?',
          cevap: '<strong>Astronom</strong> gök cisimlerinin yapısını, hareketlerini ve uzaklıklarını bilimsel olarak inceleyen gök bilimcidir. <strong>Astronot</strong> ise insanlı uzay görevlerinde bizzat uzaya giderek görev yapan kişidir (Rusya’da kozmonot, Çin’de taykonot denir).' },
        { no: '2', soru: 'Alper Gezeravcı’nın görev armasındaki sekiz köşeli yıldız ve 16 yıldız neyi simgeler?',
          cevap: 'Sekiz köşeli Selçuklu yıldızı yer ve gök arasındaki bağlantıyı; bayrak etrafındaki 16 yıldız ise tarihteki 16 Türk devletini simgeler.' },
        { no: '3', soru: 'Nüzhet Toydemir Gökdoğan Türk astronomisine hangi katkıları sağlamıştır?',
          cevap: 'İstanbul Üniversitesi Astronomi Enstitüsüne ilk Türk doçent olarak atanmış, gözlemevi kurulmasına katkı sunmuş, ders kitapları ve çeviriler yayımlamış ve Türk Astronomi Derneği ile Türk Matematik Derneğinin kuruluşunda yer almıştır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-29', sayfalar: [29], guncelleme: G,
    konu: 'Uzay teknolojisi üzerine düşünceler ve Performans Görevi modeli',
    giris: "Sayfa 29'da uzay teknolojilerinin geleceğine dair dört açık uçlu soruyu cevaplıyor ve atık malzemelerle hazırlanacak uzay gözlem aracı modeli performans görevi için örnek bir tasarım planı veriyoruz.",
    etkinlikler: [
      {
        tur: 'Tartışma', baslik: 'Uzay teknolojileri ve biz', sayfa: 29,
        sorular: [
          { no: '1', soru: 'Uzay teknolojisi konusunda zamanla ne gibi gelişmeler olacağını düşünüyorsunuz?', ornekCevap: true,
            cevap: 'Tamamen yeniden kullanılabilir roketler yaygınlaşacak, uzay çöplerini toplayan otonom araçlar gelişecek, Ay’da ve Mars’ta uzun süreli araştırma üsleri kurulabilecek ve daha uzak yıldız sistemlerini inceleyen dev teleskoplar üretilecektir.' },
          { no: '2', soru: 'Uzay araçlarından hangisi daha çok ilginizi çekti?', ornekCevap: true,
            cevap: 'James Webb Uzay Teleskobu çok ilgimi çekti; çünkü origami gibi katlanarak uzaya fırlatılıp açılması ve çok uzak galaksilerin net fotoğraflarını çekmesi etkileyici.' },
          { no: '3', soru: 'Bir uzay aracının üretim aşamasında görevli olsaydınız hangisinde olmak isterdiniz?', ornekCevap: true,
            cevap: 'Uzay sondası ya da yer gözlem uydusu üretiminde görev almak isterdim; çünkü Dünya’daki afetleri ve çevreyi izleyebilen ya da başka gezegenlerden veri toplayan sistemler tasarlamak çok heyecan verici.' },
          { no: '4', soru: 'Uzay teknolojileri alanında çalışma yapmak isteseniz neler yapardınız?', ornekCevap: true,
            cevap: 'Uzay istasyonunda astronotların işini kolaylaştıran robotik kollar veya uyduların güneş panellerini daha verimli hâle getiren hafif malzemeler geliştirirdim.' },
        ],
      },
      {
        tur: 'Performans Görevi', baslik: 'Uzay Gözlem Araçları Modeli tasarım örneği', sayfa: 29,
        sorular: [
          { no: 'Model', soru: 'Atık malzemelerle hangi uzay gözlem aracı modeli tasarlanabilir?', ornekCevap: true,
            cevap: '<strong>Örnek model (Yapay Uydu):</strong> Gövde için boş silindirik kutu veya pet şişe, güneş panelleri için mavi kartonla kaplanmış iki dikdörtgen mukavva, çanak anten için alüminyum folyo kaplı küçük plastik kâse ve bağlantı çubukları için pipet veya ahşap çubuk kullanılabilir. Tasarım aşamasında önce parçaların boyutları çizilip orantılı şekilde birleştirilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-30', sayfalar: [30], guncelleme: G,
    konu: 'Uzay Kirliliği: Uzay çöpü ve yol açabileceği sorunlar',
    giris: "Sayfa 30'da Dünya çevresindeki uzay kirliliği görselini ve Uzay Gözetim Ağı (SSN) haberini yorumlayarak 130 milyondan fazla uzay çöpünün oluşturabileceği riskleri açıklıyoruz.",
    etkinlikler: [{
      tur: 'Uzay Kirliliği', baslik: 'Görsel ve haber değerlendirmesi', sayfa: 30,
      sorular: [
        { no: '1', soru: 'Uzay kirliliği görseli size neleri çağrıştırıyor?', ornekCevap: true,
          cevap: 'Dünya’nın etrafının insanların bıraktığı metal ve uydu parçalarıyla çevrelendiğini, yörüngenin giderek kalabalıklaştığını ve tıpkı dünyadaki çevre kirliliği gibi uzayın da kirletildiğini çağrıştırıyor.' },
        { no: '2', soru: 'Habere göre “uzay çöpü” parçaları uzay araçları ve insanlık için ne tür sorunlara yol açabilir?', ornekCevap: true,
          cevap: '<ul><li>Çok yüksek hızla hareket eden küçük parçalar bile aktif uydulara, uzay teleskoplarına ve Uluslararası Uzay İstasyonu’na çarparak ciddi hasar verebilir.</li><li>Haberleşme, internet, navigasyon ve hava tahmini uydularının zarar görmesi Dünya’daki günlük yaşamı aksatabilir.</li><li>Fırlatma sırasında roketlerin uzay çöpleriyle çarpışma riski artar ve uzay araştırmaları zorlaşır.</li><li>Büyük parçaların atmosfere kontrolsüz düşmesi yeryüzü için tehlike oluşturabilir.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-31-32', sayfalar: [31, 32], guncelleme: G,
    konu: 'Performans Görevi: Uzayda Neler Oluyor? (Altı Ayakkabı Tekniği)',
    giris: "Sayfa 31 ve 32'de uzay araştırmalarının yol açabileceği problemleri çözmek için verilen Altı Ayakkabı Uygulama Tekniği'ne uygun örnek bir rapor hazırlıyoruz.",
    konuOzeti: [
      'Uzay kirliliği; işlevini yitirmiş uydular, roket parçaları ve yakıt tanklarının Dünya yörüngesinde kontrolsüz dolanmasıdır.',
      'Altı Ayakkabı Tekniği farklı bakış açılarını temsil eder: Lacivert (resmî prosedür), Gri (araştırma/inceleme), Turuncu (acil tehlike önleme), Pembe (duyarlılık/koruma), Kahverengi (pratik çözüm), Mor (yetki ve yaptırım).',
    ],
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Altı Ayakkabı Tekniği ile uzay kirliliği raporu', sayfa: 32,
      sorular: [
        { no: 'Rapor', soru: 'Seçilen ayakkabı renklerine göre uzay kirliliği problemine nasıl çözüm önerileri getirilebilir?', ornekCevap: true,
          cevap: `<ul>
<li><strong>Lacivert Resmî Ayakkabı:</strong> Görev süresi biten her uydunun yörüngeden çıkarılmasını zorunlu kılan uluslararası kurallar uygulanmalıdır.</li>
<li><strong>Gri Spor Ayakkabısı:</strong> Radar ve teleskoplarla en küçük uzay çöpleri bile izlenmeli, çarpışma riskleri önceden hesaplanmalıdır.</li>
<li><strong>Turuncu Lastik Çizme:</strong> Uzay istasyonuna veya aktif uydulara yaklaşan büyük parçalar tespit edildiğinde acil yörünge manevraları yapılmalıdır.</li>
<li><strong>Pembe Ev Terliği:</strong> Gökyüzünün ve uzay ortamının gelecek nesiller için temiz korunması gerektiği bilinci yaygınlaştırılmalıdır.</li>
<li><strong>Kahverengi Yürüyüş Ayakkabısı:</strong> Tek kullanımlık roketler yerine geri dönebilen roketler kullanılmalı, ağ veya robotik kollarla uzay çöplerini toplayan pratik araçlar geliştirilmelidir.</li>
<li><strong>Mor Binici Çizmesi:</strong> Uluslararası uzay kurumları kurallara uymayan fırlatmalara ve yörüngede çöp bırakan kuruluşlara yaptırım uygulamalıdır.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-33', sayfalar: [33], guncelleme: G,
    konu: 'Neler Öğrendik? Uzay araçları eşleştirme ve uzay kirliliği önlemleri',
    giris: "Sayfa 33'te 1. bölüm sonu değerlendirmesini çözüyoruz. A bölümünde yedi açıklamayı altı uzay aracı görseliyle eşleştiriyor, B bölümünde uzay kirliliğine karşı üç önlem yazıyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · A', baslik: 'Uzay araçları görsellerini eşleştirme', sayfa: 33,
        sorular: [
          { no: 'Üst sol', soru: 'Güneş panelli modüllerden oluşan büyük yörünge aracı hangi ifadeyle eşleşir?',
            cevap: '<strong>1 (Uzay istasyonu)</strong> — Astronotların düşük yer çekimi olan ortamda araştırma ve bilimsel deneyler yaptığı uzay aracıdır.' },
          { no: 'Üst sağ', soru: 'Yan iticileri ve sivri burnu olan fırlatma aracı hangi ifadeyle eşleşir?',
            cevap: '<strong>5 (Uzay roketi)</strong> — Uzay araçlarının Dünya’dan uzaya taşınmasını sağlayan uzay aracıdır.' },
          { no: 'Orta sol', soru: 'Astronotları ve malzemeleri taşıyıp Dünya’ya dönebilen araç hangi ifadeyle eşleşir?',
            cevap: '<strong>2 (Uzay mekiği)</strong> — Tekrar kullanılabilir şekilde üretilerek Dünya’dan uzaya gönderilen, görevini tamamlayınca geri dönebilen uzay aracıdır.' },
          { no: 'Orta sağ', soru: 'Yörüngede gözlem yapan kanatlı teleskop görseli hangi ifadeyle eşleşir?',
            cevap: '<strong>7 (Uzay teleskobu)</strong> — Gök cisimlerini daha yakından inceleyebilmek için uzaya gönderilen, bu sayede Dünya’nın olumsuz koşullarından etkilenmeyen uzay aracıdır.' },
          { no: 'Alt sol', soru: 'Çanak antenli robotik keşif aracı görseli hangi ifadeyle eşleşir?',
            cevap: '<strong>3 (Uzay sondası)</strong> — Bir gök cismini incelemek üzere uzaya gönderilen ve uzaktan kontrol edilebilen robotik uzay aracıdır.' },
          { no: 'Alt sağ', soru: 'Dünya çevresinde sinyal yayan araç görseli hangi ifadeyle eşleşir?',
            cevap: '<strong>6 (Yapay uydu)</strong> — İletişim, gözlem, keşif vb. amaçlar için kullanılan, Dünya’nın çevresini belirli bir yörüngede dolanan uzay aracıdır.',
            aciklama: '4 numaralı ifade (yeryüzüne konumlandırılan yer tabanlı teleskop) için sayfada görsel yer almamaktadır.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Uzay kirliliğine karşı önlemler', sayfa: 33,
        sorular: [
          { no: 'B', soru: 'Uzay kirliliğinin yol açabileceği problemler için alınabilecek önlemlerden üç tanesini yazınız.', ornekCevap: true,
            cevap: `<ul>
<li>Görev süresi dolan yapay uyduların kontrollü şekilde atmosfere sokularak yakılması veya güvenli mezarlık yörüngesine taşınması.</li>
<li>Tek kullanımlık araçlar yerine yeniden kullanılabilen uzay roketleri ve uzay araçlarının tercih edilmesi.</li>
<li>Yörüngedeki uzay çöplerini ağ, mıknatıs veya robotik kollarla yakalayıp temizleyen özel araçların geliştirilmesi.</li>
</ul>` },
        ],
      },
    ],
  },
];
