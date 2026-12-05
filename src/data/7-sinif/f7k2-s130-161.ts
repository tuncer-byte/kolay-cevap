import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 2. Kitap, 7. Ünite: Sürdürülebilir Yaşam ve Enerji (sayfa 130-161).
 */
const G = '2026-12-05';

export const sayfalar130_161: CevapSayfasi[] = [
  {
    slug: 'sayfa-130-131', sayfalar: [130, 131], guncelleme: G,
    konu: '7. Ünite Ön Değerlendirme: Canlıların Sınıflandırılması ve Tasarruf',
    giris: "Sayfa 130 ve 131'de canlı gruplarını sınıflandırıyor, beslenme ilişkileri ve kaynak tasarrufuna dair ön değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Canlıların sınıflandırılması ve doğal kaynak tasarrufu', sayfa: 130,
      sorular: [
        { no: '1', soru: 'Canlıların sınıflandırıldığı tablodaki boş yerleri örnek ve özelliklerle doldurunuz.',
          cevap: '<table><thead><tr><th>Canlı Grubu</th><th>Canlı Örneği</th><th>Özellikleri</th></tr></thead><tbody><tr><td><strong>Bitkiler</strong></td><td>Papatya, çam ağacı</td><td>Kendi besinlerini Güneş ışığı yardımıyla üretirler (üreticidirler), hareketleri sınırlıdır.</td></tr><tr><td><strong>Mantarlar</strong></td><td>Şapkalı mantar, maya mantarı</td><td>Kendi besinini üretemez, bitki değildir; nemli ortamlarda yaşar, atıkları ayrıştırabilir.</td></tr><tr><td><strong>Hayvanlar</strong></td><td>Serçe, kedi, balık</td><td>Kendi besinlerini üretemez (tüketicidir), aktif hareket edebilir, doğurarak veya yumurtayla çoğalır.</td></tr><tr><td><strong>Mikroskopla görülebilen canlılar</strong></td><td>Bakteri, amip, öglena</td><td>Gözle görülemeyecek kadar küçüktür; yararlı (örneğin yoğurt mayalama, ayrıştırma) ve zararlı türleri vardır.</td></tr></tbody></table>' },
        { no: '2 (s.131)', soru: '“Yediğin yumurta hangi canlıdan elde edilir? O canlı ne ile beslenir?” sorularına Ecem’in cevabı ne olmalıdır?',
          cevap: 'Yumurta <strong>tavuktan</strong> elde edilir. Tavuklar mısır, arpa, buğday gibi bitkisel tahılların yanı sıra küçük böcek ve solucanlarla da beslenen (hem etçil hem otçul / hepçil) canlılardır.' },
        { no: '3-a', soru: 'Günlük hayatta kullandığınız doğal kaynaklara örnek veriniz.',
          cevap: 'Su, toprak, ormanlar (ağaçlar), Güneş ışığı, rüzgâr, madenler ve petrol gibi enerji kaynakları.' },
        { no: '3-b', soru: 'Tasarruf nedir? Açıklayınız.',
          cevap: 'Tasarruf; kaynakları ihtiyaç ölçüsünde, israf etmeden, verimli ve bilinçli bir biçimde kullanmaktır.' },
        { no: '3-c', soru: 'Günlük hayatta kullandığınız kaynakların hangilerinden tasarruf ettiğinizi düşünüyorsunuz?',
          cevap: 'Su, elektrik, doğal gaz, kâğıt ve gıda kaynaklarından tasarruf ediyorum.' },
        { no: '3-ç', soru: 'Kullandığınız kaynaklardan nasıl tasarruf ettiğinizi açıklayınız.',
          cevap: 'Diş fırçalarken ve ellerimi yıkarken musluğu kapatıyorum, gereksiz yanan lambaları söndürüyorum, yiyecekleri tabağıma yiyebileceğim kadar alıyorum ve defter/kâğıtların iki yüzünü de kullanıyorum.' },
      ],
    }],
  },
  {
    slug: 'sayfa-132', sayfalar: [132], guncelleme: G,
    konu: 'Bağlantı Noktası: Besin Zinciri ve Enerji Akışı',
    giris: "Sayfa 132'de Kerem'in doğa günlüğünden hareketle beslenme ilişkilerini ve üretici enerjisinin kaynağını açıklıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Kerem’in günlüğü soruları', sayfa: 132,
      sorular: [
        { no: '1', soru: 'Canlıların beslenme ilişkisine örnek olarak başka hangi durumlar gözlenebilir?',
          cevap: 'Örneğin <strong>yonca → tavşan → tilki</strong> veya <strong>alg → küçük balık → büyük balık → martı</strong> gibi zincirler gözlenebilir. Bir canlı bitkiyle beslenirken başka bir canlının avı olabilir.' },
        { no: '2', soru: 'Yaprak, besinini oluşturmak için enerjisini nereden alıyor olabilir?',
          cevap: 'Yaprak (bitki), kendi besinini üretebilmek için gerekli enerjiyi <strong>Güneş ışığından</strong> alır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-133', sayfalar: [133], guncelleme: G,
    konu: 'Etkinlik Noktası-1: Besin Zincirindeki İlişkiler',
    giris: "Sayfa 133'teki beyin fırtınası ve değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-1', baslik: 'Değerlendirme soruları', sayfa: 133,
      sorular: [
        { no: 'Giriş', soru: 'Canlıların beslenme ilişkileri hakkında ne düşünüyorsunuz?',
          cevap: 'Doğadaki tüm canlılar enerji ihtiyaçlarını karşılamak için birbirine bağlı bir denge içindedir. Bir canlının beslenmesi diğer canlının varlığına bağlıdır.' },
        { no: '1', soru: 'Tartışmalarınız sonucunda besin zinciriyle ilgili hangi ortak fikirlere ulaştınız?',
          cevap: 'Besin zincirinin ilk basamağında Güneş enerjisiyle kendi besinini üreten <strong>üretici</strong> canlıların yer aldığı, üreticilerden <strong>tüketicilere</strong> doğru enerji aktarıldığı ve <strong>ayrıştırıcıların</strong> her basamaktaki atıkları doğaya kazandırdığı ortak fikrine ulaştık.' },
        { no: '2', soru: 'Canlılar arasında beslenme açısından nasıl bir hiyerarşik ilişki vardır?',
          cevap: 'İlişki <strong>üreticiler → birincil tüketiciler (otçullar) → ikincil/üçüncül tüketiciler (etçiller/hepçiller)</strong> şeklinde basamak basamak ilerler; ayrıştırıcılar ise bu tüm basamaklarla ilişkilidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-135', sayfalar: [135], guncelleme: G,
    konu: 'Etkinlik Noktası-2: Beslenme Gruplarını Sınıflandırma',
    giris: "Sayfa 135'teki beslenme grupları tablosunu örnek canlılarla dolduruyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-2', baslik: 'Canlıların beslenme grubu tablosu', sayfa: 135,
      sorular: [
        { no: 'Tablo', soru: 'Örnek bir besin zincirindeki canlıları tablodaki uygun beslenme gruplarına yerleştiriniz.',
          cevap: '<table><thead><tr><th>Canlının Adı</th><th>Üretici</th><th>Birincil Tüketici</th><th>İkincil Tüketici</th><th>Ayrıştırıcı</th></tr></thead><tbody><tr><td><strong>Ot / Buğday</strong></td><td>✓</td><td>—</td><td>—</td><td>—</td></tr><tr><td><strong>Çekirge / Tavşan</strong></td><td>—</td><td>✓</td><td>—</td><td>—</td></tr><tr><td><strong>Kurbağa / Tilki</strong></td><td>—</td><td>—</td><td>✓</td><td>—</td></tr><tr><td><strong>Bakteri / Şapkalı Mantar</strong></td><td>—</td><td>—</td><td>—</td><td>✓</td></tr></tbody></table>' },
      ],
    }],
  },
  {
    slug: 'sayfa-136-137', sayfalar: [136, 137], guncelleme: G,
    konu: 'Etkinlik Noktası-3 ve Besin Ağı',
    giris: "Sayfa 136 ve 137'de besin zinciri ve besin ağı ile ilgili değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-3', baslik: 'Değerlendirme soruları', sayfa: 136,
        sorular: [
          { no: '1', soru: 'Oluşturduğunuz besin zincirindeki nedensel ilişkileri belirleyiniz.',
            cevap: 'Zincirdeki bir canlının sayısı artar veya azalırsa, ondan beslenen canlı ile onun beslendiği canlının sayısı da doğrudan etkilenir. Üretici olmazsa diğer tüketiciler yaşayamaz.' },
          { no: '2', soru: 'Aynı beslenme grubuna dâhil canlılar besin zinciri oluşturabilir mi? Açıklayınız.',
            cevap: '<strong>Hayır, oluşturamaz.</strong> Örneğin sadece üreticilerden (ot, ağaç, yosun) oluşan bir grupta canlılar birbirini yemediği için aralarında besin zinciri kurulamaz; besin zinciri için üretici, tüketici ve ayrıştırıcıların bir arada bulunması gerekir.' },
        ],
      },
      {
        tur: 'Değerlendirme (s. 137)', baslik: 'Besin ağı inceleme soruları', sayfa: 137,
        sorular: [
          { no: '1', soru: 'Birden çok besin zinciri oluştururken ortak canlılar belirlediğinizde neye dikkat ettiniz?',
            cevap: 'Seçilen ortak canlının gerçekten birden fazla besin kaynağını tüketebilen veya birden çok avcıya besin olabilen bir tür olmasına dikkat ettik. (Örneğin görseldeki <strong>fare</strong> hem tilki hem baykuş hem de şahin için ortak avdır.)' },
          { no: '2', soru: 'Görsel 7.1.3’teki besin ağından ortak canlının bulunduğu bir besin zinciri seçip üretici, tüketici ve ayrıştırıcıları belirtiniz.',
            cevap: 'Örnek zincirler: <em>Ot → Fare → Baykuş</em> ve <em>Ot → Fare → Tilki</em>.<br>• <strong>Üretici:</strong> Ot<br>• <strong>Birincil tüketici:</strong> Fare<br>• <strong>İkincil tüketiciler:</strong> Baykuş, Tilki<br>• <strong>Ayrıştırıcılar:</strong> Doğadaki bazı bakteri ve mantarlar (her basamakta yer alır).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-138', sayfalar: [138], guncelleme: G,
    konu: 'Kontrol Noktası: Çukurova Deltası Besin Zinciri ve Besin Ağı',
    giris: "Sayfa 138'de Çukurova Deltası ekosistemindeki canlılarla farklı besin zincirleri ve besin ağı oluşturuyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Çukurova Deltası ekosistemi soruları', sayfa: 138,
      sorular: [
        { no: '1', soru: 'Verilen canlıları kullanarak iki farklı besin zinciri oluşturunuz.',
          cevap: '1. <strong>Su yosunu → Sucul böcek larvası → Sazan → Turna balığı → Leylek</strong><br>2. <strong>Su bitkisi → Sucul böcek larvası → Yusufçuk → Sazan → Şahin</strong>' },
        { no: '2', soru: 'Bu canlılar arasında bir besin ağı oluşturunuz.',
          cevap: 'Üreticiler olan <strong>su yosunu</strong> ve <strong>su bitkisi</strong>; <strong>sucul böcek larvası</strong> tarafından tüketilir. Larvayı <strong>yusufçuk</strong> ve <strong>sazan</strong> yer; sazanın yusufçukla da beslenmesi mümkündür. Sazanı ise <strong>turna balığı</strong>, <strong>leylek</strong> ve <strong>şahin</strong> avlar; leylek ve şahin turna balığını da avlayarak çok dallı bir <strong>besin ağı</strong> oluşturur.' },
        { no: '3', soru: 'Oluşturduğunuz besin zincirlerinde ortak kullandığınız canlıların üretici mi yoksa tüketici mi olduklarını ve tüketici basamaklarını belirtiniz.',
          cevap: 'Ortak kullanılan <strong>sucul böcek larvası</strong> üreticilerle beslendiği için <strong>birincil tüketici</strong>dir. <strong>Sazan</strong> ise larvayı yediğinde <strong>ikincil tüketici</strong>, yusufçuğu yediğinde <strong>üçüncül tüketici</strong> konumunda yer alır. <strong>Su yosunu</strong> ve <strong>su bitkisi</strong> kullanıldığında ise <strong>üretici</strong> basamağındadırlar.' },
      ],
    }],
  },
  {
    slug: 'sayfa-139', sayfalar: [139], guncelleme: G,
    konu: 'Etkinlik Noktası-4: Ekoloji Piramidi ve Denge',
    giris: "Sayfa 139'da çekirge sayısının azalması durumunda besin zincirindeki değişimleri ve değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-4', baslik: 'Uygulama 8. adım ve değerlendirme soruları', sayfa: 139,
      sorular: [
        { no: 'Adım 8', soru: 'İlaçlama nedeniyle çekirge sayısı azaldığında (↓) diğer canlılar nasıl etkilenir?',
          cevap: '• <strong>Çimen: ↑</strong> (Çekirge azaldığı için yenme oranı düşer, çimen sayısı <strong>artar</strong>.)<br>• <strong>Çekirge: ↓</strong> (Azalır)<br>• <strong>Kirpi: ↓</strong> (Besini olan çekirge azaldığı için kirpi sayısı <strong>azalır</strong>.)<br>• <strong>Tilki: ↓</strong> (Kirpi azaldığı için tilki sayısı da <strong>azalır</strong>.)' },
        { no: '1', soru: 'Doğadaki canlıların beslenmesinde nasıl bir denge vardır?',
          cevap: 'Canlıların nüfusları birbirine bağlıdır; bir basamaktaki artış ya da azalış üst ve alt basamakları da değiştirerek ekosistemde doğal bir denge sağlar.' },
        { no: '2', soru: 'Ekoloji piramidinde yer alan canlıların oluşturduğu bütünlük hakkındaki düşüncelerinizi yazınız.',
          cevap: 'Ekoloji piramidi, üreticilerden son tüketicilere ve ayrıştırıcılara kadar tüm canlıların bir bütünün parçası olduğunu; enerji ve madde döngüsünün birlikte yürüdüğünü gösterir.' },
        { no: '3', soru: 'Nesillerin devamının doğanın dengesi için önemini canlıları, doğal alanları ve kaynakları koruma açısından değerlendiriniz.',
          cevap: 'Bir türün yok olması besin ağındaki pek çok canlıyı etkiler. Doğal yaşam alanlarını ve kaynakları korumak, canlı nesillerinin ve biyolojik çeşitliliğin devamı için zorunludur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-140', sayfalar: [140], guncelleme: G,
    konu: 'Etkinlik Noktası-5: Ekoloji Piramidi Oluşturma',
    giris: "Sayfa 140'taki ekoloji piramidi etkinliğinin değerlendirme sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-5', baslik: 'Değerlendirme soruları', sayfa: 140,
      sorular: [
        { no: '1', soru: 'Oluşturduğunuz ekoloji piramidindeki üretici, tüketici ve ayrıştırıcı canlıları yazınız.',
          cevap: '• <strong>Üretici (en alt basamak):</strong> Ot / Buğday<br>• <strong>Birincil tüketici:</strong> Çekirge / Fare<br>• <strong>İkincil tüketici:</strong> Yılan / Kurbağa<br>• <strong>Üçüncül tüketici (en üst basamak):</strong> Kartal / Şahin<br>• <strong>Ayrıştırıcılar (tüm basamakların yan yüzeyinde):</strong> Mantarlar ve bazı bakteriler.' },
        { no: '2', soru: 'Tahtada oluşturduğunuz ekoloji piramidinde canlı sayılarının uygun olması için nasıl bir değişiklik yapmanız gerekir?',
          cevap: 'Piramidin en geniş alt basamağına birey sayısı en çok olan <strong>üretici</strong> canlılardan çok sayıda konulmalı, yukarı doğru çıkıldıkça birey sayısı kademeli olarak azaltılmalıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-142', sayfalar: [142], guncelleme: G,
    konu: 'Bilgi Bankası: Biyolojik Birikim Soruları',
    giris: "Sayfa 142'de ekoloji piramidi ve biyolojik birikimle ilgili merak sorularına örnekler yazıyoruz.",
    etkinlikler: [{
      tur: 'Bilgi Bankası', baslik: 'Ekoloji piramidiyle ilgili merak soruları', sayfa: 142,
      sorular: [
        { no: 'Sorular', soru: 'Ekoloji piramidinde yer alan kavramlarla ilgili merak ettiğiniz iki soru yazınız.',
          cevap: '1. <em>“Ekoloji piramidinde bir üst basamağa geçerken enerjinin yaklaşık yüzde kaçı aktarılır?”</em><br>2. <em>“Zehirli maddelerin üst basamaklardaki yırtıcı kuşlarda daha fazla birikmesini önlemek için tarımda ne gibi tedbirler alınabilir?”</em>' },
      ],
    }],
  },
  {
    slug: 'sayfa-143', sayfalar: [143], guncelleme: G,
    konu: 'Neler Öğrendik? (Kavram Haritası ve Ekoloji Piramidi)',
    giris: "Sayfa 143'teki kavram haritasını ve ekoloji piramidi özellik sepetlerini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? A', baslik: 'Kavram haritasını tamamlama', sayfa: 143,
        sorular: [
          { no: 'Kavram Haritası', soru: 'Kavram haritasındaki boş kutulara gelmesi gereken ifadeleri yazınız.',
            cevap: '• Merkez kutu (<em>Besin Zinciri → şeklinde gösterilir</em>): <strong>Ekoloji Piramidi</strong><br>• Sol alt kutu (<em>yukarılara doğru çıkıldıkça artar</em>): <strong>Biyolojik Birikim</strong><br>• Sağ sütun (“bulunur” okları): <strong>Tüketiciler</strong> (verilmiş), <strong>Üreticiler</strong> (<em>Yeşil Yapraklı Bitkiler örnektir</em>), <strong>Ayrıştırıcılar</strong><br>• En üstteki üç kutu (<em>Tüketiciler → olabilir</em>): <strong>Birincil Tüketiciler (Otçul)</strong>, <strong>İkincil Tüketiciler (Etçil)</strong>, <strong>Üçüncül Tüketiciler (Hepçil)</strong><br>• En alt kutu (<em>Besin Zinciri’ne göre daha karmaşıktır</em>): <strong>Besin Ağı</strong>' },
        ],
      },
      {
        tur: 'Neler Öğrendik? B', baslik: 'Ekoloji piramidi özellikleri sepetleri', sayfa: 143,
        sorular: [
          { no: 'Sepetler', soru: 'Verilen 1–5 numaralı özelliklerin ok yönünde (yukarı çıktıkça) artan ve azalanlarını uygun sepete yerleştiriniz.',
            cevap: '• <strong>Artar sepeti:</strong> <strong>2</strong> (Biyolojik birikim), <strong>5</strong> (Birey vücut büyüklüğü)<br>• <strong>Azalır sepeti:</strong> <strong>1</strong> (Birey sayısı), <strong>3</strong> (Aktarılan enerji miktarı), <strong>4</strong> (Canlının toplam kütlesi)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-144', sayfalar: [144], guncelleme: G,
    konu: 'Bağlantı Noktası: Sürdürülebilir Yaşam ve Su Tasarrufu',
    giris: "Sayfa 144'teki “Su Varken Tasarruf Edilir” afişiyle ilgili soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Su tasarrufu afişi soruları', sayfa: 144,
      sorular: [
        { no: '1', soru: 'Afişte yer alan “Su varken tasarruf edilir.” sözü sizin için ne ifade ediyor?',
          cevap: 'Su kaynakları tamamen tükendikten veya kuraklık başladıktan sonra tasarruf etmenin mümkün olmadığını; tatlı su kaynaklarımız henüz tükenmemişken önlem alıp suyu dikkatli kullanmamız gerektiğini ifade ediyor.' },
        { no: '2', soru: 'Bu afişte su israfının önlenmesine vurgu yapan nasıl bir görselin bulunmasını isterdiniz?',
          cevap: 'Bozuk bir musluktan damlayan suları toplayıp bitkileri sulayan veya diş fırçalarken musluğu kapatan bir çocuk görseliyle israfın önlenmesine doğrudan vurgu yapılabilirdi.' },
      ],
    }],
  },
  {
    slug: 'sayfa-145', sayfalar: [145], guncelleme: G,
    konu: 'Etkinlik Noktası-6: Su Kaynaklarını Sınıflandırma',
    giris: "Sayfa 145'te su kaynaklarının sınıflandırılması etkinliğinin değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-6', baslik: 'Değerlendirme soruları', sayfa: 145,
      sorular: [
        { no: '1', soru: 'Yaptığınız sınıflandırmayı arkadaşlarınızın sınıflandırmalarıyla karşılaştırdığınızda hangi benzer ve farklı yönleri belirlediniz?',
          cevap: 'Her iki grupta da deniz ve okyanusları “tuzlu su”, göl ve nehirleri “tatlı su” olarak gruplamamız benzerdi; ancak bazı gruplar baraj göllerini “yapay su kaynakları” başlığıyla ayırırken biz yer altı ve yüzey suları şeklinde gruplandırmıştık.' },
        { no: '2', soru: 'Aldığınız dönütlerden sonra sınıflandırmanızda ne gibi değişiklikler yaptınız?',
          cevap: 'Aldığımız dönütler doğrultusunda buzulları da tatlı su kaynakları grubuna ekledik ve kaynakları doğal–yapay olma durumuna göre alt başlıklara ayırdık.' },
      ],
    }],
  },
  {
    slug: 'sayfa-146', sayfalar: [146], guncelleme: G,
    konu: 'Dünya Genelinde Su Kaynakları',
    giris: "Sayfa 146'daki grafikten hareketle tatlı su kaynaklarının kullanımındaki problemleri değerlendiriyoruz.",
    etkinlikler: [{
      tur: 'Tartışma', baslik: 'Tatlı su kaynaklarının kullanımındaki sorunlar', sayfa: 146,
      sorular: [
        { no: '1', soru: 'Tatlı su kaynaklarımız gün geçtikçe azalmaktadır. Su kaynaklarını kullanma konusunda hangi problemlerin olduğunu düşünüyorsunuz?',
          cevap: 'Dünya’daki suyun sadece <strong>%2,5’i tatlı su</strong>dur ve bunun da yaklaşık <strong>%69’u buzullarda</strong> olduğu için erişilebilir su miktarı çok azdır. Buna rağmen tarımda salma sulama yapılması, evsel ve sanayi atıklarının suları kirletmesi, aşırı ve bilinçsiz tüketim ile küresel iklim değişikliği tatlı su kaynaklarının hızla azalmasına yol açmaktadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-148', sayfalar: [148], guncelleme: G,
    konu: 'Su Arıtma Tesisi ve Atık Su',
    giris: "Sayfa 148'de su arıtma tesisi gezisi alanlarını ve atık su ile ilgili soruları cevaplıyoruz.",
    etkinlikler: [
      {
        tur: 'Su Arıtma Tesisi', baslik: 'Suyun kaynağı ve gezi soruları', sayfa: 148,
        sorular: [
          { no: 'Kaynak', soru: 'Evlerimize ulaşan suyun kaynağı hakkında merak ettiğiniz soruları yazınız.',
            cevap: '<em>“Şehrimizdeki içme suyu hangi baraj veya yer altı kaynağından sağlanıyor?”</em>, <em>“Suyun mikroplardan arındırılması hangi aşamalardan geçiyor?”</em>' },
          { no: 'Gezi Notu', soru: 'Cevabını merak ettiğiniz sorular ve aldığınız cevaplar bölümüne neler yazılabilir?',
            cevap: '<strong>Soru:</strong> Arıtma tesisinde fiziksel filtreleme dışında hangi işlemler yapılır?<br><strong>Cevap:</strong> Sular önce kaba ızgaralardan ve çöktürme havuzlarından geçirilerek katı parçacıklardan arındırılır, ardından biyolojik ve kimyasal arıtma işlemlerinden geçirilip dezenfekte edilerek kullanıma sunulur.' },
        ],
      },
      {
        tur: 'Atık Su', baslik: 'Atık suların oluşumu ve değerlendirilmesi', sayfa: 148,
        sorular: [
          { no: '1', soru: 'Hangi faaliyetler sonucunda atık su oluşabilir?',
            cevap: 'Evlerde bulaşık, çamaşır yıkama ve banyo temizliği (evsel atık su), fabrikalardaki üretim ve soğutma süreçleri (endüstriyel atık su) ile tarımda sulama ve ilaçlama (tarımsal atık su) sonucunda atık su oluşur.' },
          { no: '2', soru: 'Atık sular nereye gider?',
            cevap: 'Atık sular kanalizasyon ve altyapı hatlarıyla <strong>atık su arıtma tesislerine</strong>, arıtım olmayan yerlerde ise nehir, göl ve denizlere ulaşır.' },
          { no: '3', soru: 'Atık sular nasıl değerlendirilir?',
            cevap: 'Arıtma tesislerinde zararlı maddelerden temizlendikten sonra doğaya yeniden kazandırılır, park-bahçe ve tarım sulamasında veya sanayide soğutma suyu olarak yeniden kullanılabilir; ayrıca arıtma çamurundan biyogaz ve elektrik üretilebilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-149', sayfalar: [149], guncelleme: G,
    konu: 'Su Ayak İzi Kavramı',
    giris: "Sayfa 149'daki su ayak izi sorularını günlük su kullanımımızla ilişkilendirerek yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Su Ayak İzi', baslik: 'Su kullanım alanları ve su ayak izi ilişkisi', sayfa: 149,
      sorular: [
        { no: '1', soru: 'Günlük hayatınızda suyu hangi alanlarda kullanırsınız?',
          cevap: 'İçme, yemek pişirme, banyo, el-yüz yıkama ve ev temizliği gibi alanlarda doğrudan; kıyafet, gıda ve eşyaların üretimi nedeniyle de dolaylı olarak su kullanırız.' },
        { no: '2', soru: '“Su ayak izi” kavramı ne olabilir?',
          cevap: 'Su ayak izi; bir bireyin, ürünün veya toplumun doğrudan ve dolaylı olarak tükettiği ile kirlettiği toplam tatlı su miktarını gösteren ölçüttür.' },
        { no: '3', soru: 'Kullandığınız su miktarının su ayak iziniz ile nasıl bir ilişkisi vardır? Açıklayınız.',
          cevap: 'Hem doğrudan tükettiğimiz su hem de satın aldığımız ürünlerin üretimi için harcanan su arttıkça <strong>su ayak izimiz büyür</strong>. Tasarruf yaptığımızda ve gereksiz tüketimden kaçındığımızda su ayak izimiz küçülür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-151', sayfalar: [151], guncelleme: G,
    konu: 'Keşif Noktası: Su Ayak İzimi Hesaplıyorum',
    giris: "Sayfa 151'de bireysel su ayak izi araştırması, değerlendirme soruları ve tartışma adımlarını tamamlıyoruz.",
    etkinlikler: [{
      tur: 'Keşif Noktası', baslik: 'Araştırma tablosu ve değerlendirme', sayfa: 151,
      sorular: [
        { no: 'Araştırma', soru: 'Yararlandığınız araçlar, ulaştığınız bilgiler ve kaynakça bölümüne neler yazılabilir?',
          cevap: '<strong>Araçlar:</strong> Ders kitabı, resmî çevre bakanlığı ve su ayak izi hesaplama araçları (.gov / .edu).<br><strong>Ulaştığınız Bilgiler:</strong> Bireysel su ayak izi yalnızca içme ve banyo suyundan değil; et ve süt ürünleri, giyim eşyaları ve kâğıt tüketiminden de büyük ölçüde etkilenir.<br><strong>Kaynakça:</strong> Tarım ve Orman Bakanlığı Su Yönetimi Genel Müdürlüğü ve MEB ders kitabı.' },
        { no: '1', soru: 'Su ayak izinizi arkadaşlarınızın su ayak izi ile karşılaştırınız. Aradaki farklılıkların nedenlerini açıklayınız.',
          cevap: 'Arkadaşlarımla aramızdaki farklar; duşta kalma süresi, sebze-meyve ve hayvansal gıda tüketim oranları, yeni kıyafet alma sıklığı ve ulaşım tercihlerimizden kaynaklanmaktadır.' },
        { no: '2', soru: 'Su ayak izinizi en çok artırdığını düşündüğünüz kaynak kullanımlarınız nelerdir?',
          cevap: 'Gereğinden fazla yeni tekstil ürünü ve kâğıt tüketmek, musluğu açık bırakmak ve yüksek su ayak izine sahip gıdaları israf etmek.' },
        { no: '3', soru: 'Su ayak izinizi azaltmak için neler yapabilirsiniz? Örneklerle açıklayınız.',
          cevap: 'Duş süresini kısaltabiliriz, gıdaları israf etmeyiz, kıyafetlerimizi uzun ömürlü kullanırız ve kâğıt-plastik geri dönüşümüne özen gösteririz.' },
        { no: 'Adımlar', soru: 'Su ayak izini hesaplarken güçlük çektiğiniz noktalar ve hissettikleriniz nelerdir?',
          cevap: 'Bir tişörtün veya yiyeceğin üretim aşamasındaki dolaylı su miktarını tahmin etmek başlangıçta zordu; bir gün boyunca dolaylı olarak binlerce litre su tükettiğimizi görmek beni şaşırttı ve daha tasarruflu olmaya yöneltti.' },
      ],
    }],
  },
  {
    slug: 'sayfa-152', sayfalar: [152], guncelleme: G,
    konu: 'Etkinlik Noktası-7: Tasarruf Önlemleri ve Çözümler',
    giris: "Sayfa 152'deki 6 bölümlük tasarruf planı ve değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-7', baslik: 'Değerlendirme soruları', sayfa: 152,
      sorular: [
        { no: '1', soru: 'Sınıf arkadaşlarınızın çalışmalarını da dikkate alarak belirlediğiniz tasarruf önlemlerinden üç tanesini yazınız.',
          cevap: '1. Evde musluklara su tasarruflu perlatör takmak ve sebze yıkama sularını saksı sulamada kullanmak.<br>2. Kâğıt ve tekstil ürünlerini ihtiyaç dışında satın almamak.<br>3. Kızartma sonrası oluşan atık yağları lavaboya dökmeyip atık yağ toplama kutularına teslim etmek.' },
        { no: '2', soru: 'Tasarruf önlemlerini hayata geçirdiğinizde birey, aile ve ülke olarak nasıl bir birikime sahip olabileceğinizi örnekler vererek açıklayınız.',
          cevap: 'Bireysel olarak su ayak izimiz küçülür ve sorumluluk bilincimiz artar. Aile olarak su ve elektrik faturalarımız düşer, bütçeye katkı sağlanır. Ülke genelinde ise su kaynakları ve enerji tesisleri üzerindeki yük azalır, doğal çevre korunur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-153', sayfalar: [153], guncelleme: G,
    konu: 'Performans Görevi: Su Kaynaklarının Kullanımını Sorgulayalım',
    giris: "Sayfa 153'teki performans görevi için örnek araştırma planı ve çözüm modelini sunuyoruz.",
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Örnek araştırma ve çözüm planı', sayfa: 153,
      sorular: [
        { no: 'Plan', soru: 'Su kaynaklarının verimli kullanılmasına yönelik araştırma planı alanına neler yazılabilir?',
          cevap: '<strong>Problem Durumu:</strong> Evlerde ve okullarda temiz suyun gereksiz akıtılması ve atık yağların suları kirletmesi.<br><strong>Araştırma Planı:</strong><br>1. Okul ve evdeki musluk debilerinin ve günlük tüketim alışkanlıklarının 1 hafta gözlemlenmesi.<br>2. Güvenilir kaynaklardan tasarruf aparatları ve gri su geri kazanımı hakkında veri toplanması.<br>3. Musluklara uyarı etiketleri ve tasarruf başlıkları takılması modelinin denenmesi.<br>4. Elde edilen su tüketimi düşüşünün raporlanarak sınıfta paylaşılması.' },
      ],
    }],
  },
  {
    slug: 'sayfa-154', sayfalar: [154], guncelleme: G,
    konu: 'Kontrol Noktası: Su Tasarrufu Mini Sergisi',
    giris: "Sayfa 154'teki mini sergi alanı için slogan, kısa şiir ve afiş fikri örneği hazırlıyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Şiir ve afiş önerisi', sayfa: 154,
      sorular: [
        { no: 'Sergi', soru: 'Su kaynaklarının tasarruflu kullanılması için mini sergi alanına nasıl bir çalışma hazırlanabilir?',
          cevap: '<strong>Slogan:</strong> <em>“Her Damla Bir Gelecek, Suyu Koru Hayat Sürsün!”</em><br><strong>Dörtlük:</strong><br>Dünya mavi görünür ama,<br>Tatlı suyu çok azdır unutma.<br>Damla damla birikir yaşam,<br>Bilinçli kullan, geleceği koruma altına al.<br><strong>Görsel Önerisi:</strong> Bir elin içinde duran dünya damlasının yanında geri dönüştürülen yağ şişesi ve kapalı bir musluk çizimi yer alabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-155', sayfalar: [155], guncelleme: G,
    konu: 'Neler Öğrendik? (Su Dağılımı, Atık Su ve Su Ayak İzi)',
    giris: "Sayfa 155'teki pasta grafiği, atık su soruları ve Fatih'in tüketim alışkanlıkları etkinliklerini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? A', baslik: 'Dünya’daki su kaynakları pasta grafiği ve sorusu', sayfa: 155,
        sorular: [
          { no: 'I', soru: 'Dünya’daki tatlı (%2,5) ve tuzlu (%97,5) su miktarını daire grafiğinde nasıl göstermelisiniz?',
            cevap: 'Dairenin neredeyse tamamını (<strong>%97,5</strong>’ini, yani yaklaşık 351 derecelik dilimi) <strong>koyu mavi (tuzlu su)</strong>, çok ince bir dilimi (<strong>%2,5</strong>’ini, yani yaklaşık 9 derecelik dilimi) ise <strong>açık mavi (tatlı su)</strong> olarak boyamalısınız.' },
          { no: 'II', soru: 'Canlıların kullanabileceği su kaynaklarını yazarak neden su tasarrufu yapılması gerektiğini açıklayınız.',
            cevap: 'Canlıların kullanabileceği başlıca tatlı su kaynakları <strong>göller, nehirler (akarsular)</strong> ve <strong>yer altı sularıdır</strong>. Tatlı suların büyük bölümü buzullarda bulunduğu için erişilebilir su oranı çok düşüktür; bu nedenle tüm canlıların yaşamını sürdürebilmesi için su tasarrufu şarttır.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? B', baslik: 'Atık sularla ilgili sorular', sayfa: 155,
        sorular: [
          { no: 'I', soru: 'Evlerde atık su oluşmasının başlıca nedenleri nelerdir?',
            cevap: 'Bulaşık ve çamaşır yıkama, banyo ve tuvalet kullanımı, ev temizliği ve lavaboya dökülen sıvı/yağ atıklarıdır.' },
          { no: 'II', soru: 'Atık suların doğrudan çevreye bırakılmak yerine arıtılarak çevreye bırakılması neden önemlidir?',
            cevap: 'Arıtılmadan bırakılan sular nehir, göl ve yer altı sularını kirleterek canlı yaşamını ve biyolojik çeşitliliği tehdit eder; arıtılan sular ise çevreye zarar vermeden su döngüsüne katılır.' },
          { no: 'III', soru: 'Tarımda kullanılan ilaç ve gübrelerin sulara karışmasının çevreye etkileri neler olabilir?',
            cevap: 'Zararlı kimyasallar su canlılarının zehirlenmesine, besin zinciri yoluyla biyolojik birikimin artmasına ve su kaynaklarının içilemez/kullanılamaz hâle gelmesine yol açar.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? C-1', baslik: 'Fatih’in kot pantolon tüketim alışkanlıkları', sayfa: 155,
        sorular: [
          { no: '1', soru: 'Fatih’in su ayak izini azaltmak için uygulaması gereken tüketim alışkanlıklarını işaretleyiniz.',
            cevap: 'İşaretlenecek kutular:<br>• [ ] İhtiyacı olmadığı hâlde yeni bir kot pantolon almak <em>(İşaretlenmez — su ayak izini artırır)</em><br>• <strong>[✓] Söküğü olan kot pantolonunu terziye götürmek</strong><br>• <strong>[✓] Pantolonlarını dikkatli kullanarak uzun süre giymek</strong><br>• <strong>[✓] Küçülen kot pantolonunu başkasının giymesi için bağışlamak</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-156', sayfalar: [156], guncelleme: G,
    konu: 'Neler Öğrendik? (Tarık ile Tuna Tablosu ve Mavi Su Ayak İzi)',
    giris: "Sayfa 156'daki su ayak izi karşılaştırma tablosu ve mavi su ayak izi sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik? C (2 ve 3)', baslik: 'Su ayak izi tablosu ve mavi su ayak izi', sayfa: 156,
      sorular: [
        { no: '2', soru: 'Tablodaki bilgilere göre Tarık ve Tuna’nın su ayak izleri ile ilgili ne söylenebilir?',
          cevap: 'Tablodaki tüm kalemlerde (kişisel temizlik suyu: 3700 L > 3000 L, hayvansal besin: 2,5 kg > 1,5 kg, bitkisel besin: 30 kg > 20 kg, kâğıt peçete: 150 > 100 ve okula otomobil ile ulaşım) Tuna daha fazla kaynak tükettiği için <strong>Tuna’nın su ayak izi Tarık’ın su ayak izinden daha büyüktür</strong>.' },
        { no: '3-I', soru: 'Aşağıdakilerden hangisi mavi su ayak izini doğrudan artıran bir etken olarak değerlendirilebilir?',
          cevap: '<strong>D) Kuyudan su çekilerek bahçede sulama yapılması</strong> — Kuyudan çekilen yer altı tatlı suyunun sulama amacıyla kullanılması doğrudan <strong>mavi su ayak izi</strong> kapsamındaki tatlı su tüketimini artırır.' },
        { no: '3-II', soru: 'Tarımda uygulanacak hangi sulama yöntemleri ile mavi su ayak izi azaltılabilir?',
          cevap: 'Vahşi (salma) sulama yerine <strong>damla sulama</strong> ve <strong>yağmurlama sulama</strong> gibi su kaybını en aza indiren modern sulama yöntemleri kullanılmalı, ayrıca yağmur suyu hasadı ile depolanan sulardan yararlanılmalıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-158', sayfalar: [158], guncelleme: G,
    konu: '7. Ünite Sonu Değerlendirme (A ve B Bölümleri)',
    giris: "Sayfa 158'deki Doğru/Yanlış ve boşluk doldurma sorularını çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Ünite Sonu Değerlendirme A', baslik: 'Doğru / Yanlış soruları', sayfa: 158,
        sorular: [
          { no: '1', soru: '( ) Besin zinciri, madde ve enerjinin organizmadan organizmaya besin biçiminde aktarılmasıyla oluşan dizidir.', cevap: '<strong>D</strong>' },
          { no: '2', soru: '( ) Besin zincirindeki sıralama ayrıştırıcılardan üreticilere doğrudur.',
            cevap: '<strong>Y</strong> — Besin zincirindeki sıralama <strong>üreticilerden tüketicilere</strong> doğrudur; ayrıştırıcılar ise her basamakta yer alır.' },
          { no: '3', soru: '( ) Ekoloji piramidinde biyolojik birikim yukarıdan aşağıya doğru artar.',
            cevap: '<strong>Y</strong> — Ekoloji piramidinde biyolojik birikim <strong>aşağıdan yukarıya</strong> doğru artar.' },
          { no: '4', soru: '( ) Atık su evsel, tarımsal, endüstriyel vb. alanlarda oluşan kirlenmiş sulardır.', cevap: '<strong>D</strong>' },
          { no: '5', soru: '( ) Tatlı suların tamamı tüm canlıların kullanımı için uygundur.',
            cevap: '<strong>Y</strong> — Tatlı suların büyük kısmı buzullarda donmuş hâlde bulunduğundan tamamı kullanıma uygun değildir.' },
          { no: '6', soru: '( ) Su ayak izi yalnızca bireylere ait olabileceği gibi bir ürüne, bölgeye veya ülkeye de ait olabilir.', cevap: '<strong>D</strong>' },
        ],
      },
      {
        tur: 'Ünite Sonu Değerlendirme B', baslik: 'Boşluk doldurma soruları', sayfa: 158,
        sorular: [
          { no: '1', soru: 'Besin zincirinin her basamağında ………. yer alır.', cevap: '<strong>ayrıştırıcı</strong>' },
          { no: '2', soru: 'Besin zincirini oluşturan canlılar arasındaki beslenmenin yönünü belirtmek için ………. şekli kullanılır.', cevap: '<strong>ok</strong>' },
          { no: '3', soru: 'Bir akıllı telefonun ………. yaklaşık 12.760 litre olup bu değer üretimde kullanılan görünmez suyu ortaya koyar.', cevap: '<strong>su ayak izi</strong>' },
          { no: '4', soru: 'Bir ekosistemde üreticilerden tüketicilere doğru enerji aktarımını göstermek için ………. kullanılır.', cevap: '<strong>ekoloji piramidi</strong>' },
          { no: '5', soru: 'Atık suyu temizleyip yeniden kullanılabilir hâle getiren yapılara ve tesislere ………. denir.', cevap: '<strong>su arıtma tesisi</strong>' },
          { no: '6', soru: 'Ekoloji piramidinin en geniş basamağında ………. yer alır.', cevap: '<strong>üretici</strong>' },
          { no: '7', soru: 'Besin zincirinin son basamağında bir ………. bulunur.', cevap: '<strong>tüketici</strong>' },
          { no: '8', soru: 'Üretici canlılar ………. sayesinde kendi besinlerini oluşturur.', cevap: '<strong>ışık</strong>' },
          { no: '9', soru: 'Farklı kaynaklardan kirlenmiş veya özellikleri değişmiş tüm sulara ………. denir.', cevap: '<strong>atık su</strong>' },
          { no: '10', soru: 'Kullanılabilir suyun çoğu nehir, göl gibi ………. su kaynaklarından sağlanır.', cevap: '<strong>yer üstü</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-159', sayfalar: [159], guncelleme: G,
    konu: '7. Ünite Sonu Değerlendirme: C Bölümü (1. Soru)',
    giris: "Sayfa 159'da Nihat'ın bahçede gözlemlediği çiçek, kelebek, kurbağa ve mantar ekosistemine ait 6 soruyu çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme C (1. Soru)', baslik: 'Çiçek – kelebek – kurbağa – mantar ekosistemi', sayfa: 159,
      sorular: [
        { no: 'I', soru: 'Verilen duruma göre aşağıdakilerden hangisi doğrudur?',
          cevap: '<strong>C) Çiçek, üretici olarak kendi besinlerini üretir.</strong>' },
        { no: 'II', soru: 'Çiçek, mantar, kelebek ve kurbağanın bir arada olduğu ekosistemde oluşabilecek besin zincirini oklarla gösteriniz.',
          cevap: '<strong>Çiçek → Kelebek → Kurbağa</strong> (ve her üç canlıdan <strong>Mantar</strong>a doğru ayrıştırma okları yönlendirilir).' },
        { no: 'III', soru: 'Ekoloji piramidini üretici, tüketici ve ayrıştırıcı canlıları belirterek çiziniz.',
          cevap: '• En alt basamak (<strong>Üretici</strong>): Çiçek<br>• Orta basamak (<strong>Birincil Tüketici</strong>): Kelebek<br>• En üst basamak (<strong>İkincil Tüketici</strong>): Kurbağa<br>• Yan yüzey (<strong>Ayrıştırıcı</strong>): Mantar' },
        { no: 'IV', soru: 'Ekoloji piramidinde yukarıdan aşağıya doğru inildikçe canlıların birey sayısı ve biyolojik birikiminde neler gözlenir?',
          cevap: 'Yukarıdan aşağıya (kurbağadan çiçeğe) doğru inildikçe canlıların <strong>birey sayısı artar</strong>, yapılarındaki <strong>biyolojik birikim (zehirli madde miktarı) ise azalır</strong>.' },
        { no: 'V', soru: 'Çiçeklere zarar verilmesi durumunda diğer canlıların sayısında nasıl bir değişiklik olur?',
          cevap: '• <strong>Kelebek:</strong> Azalır (besini azaldığı için)<br>• <strong>Kurbağa:</strong> Azalır (kelebek azaldığı için)<br>• <strong>Mantar:</strong> Başlangıçta çürüyen atıklar arttığı için artabilir, uzun vadede besin zinciri bozulduğu için azalır (kısa vadede <strong>artar</strong>).' },
        { no: 'VI', soru: 'Yalnızca kelebekle beslenen bir örümcek türü eklendiğinde oluşabilecek yeni besin ağını gösteriniz.',
          cevap: 'Çiçek → Kelebek noktasından iki ok çıkar: biri <strong>Kelebek → Kurbağa</strong>, diğeri <strong>Kelebek → Örümcek</strong> olur. Mantar ise tüm basamaklardaki canlılarla ilişkili kalır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-160', sayfalar: [160], guncelleme: G,
    konu: '7. Ünite Sonu Değerlendirme: C Bölümü (2 ve 3. Sorular)',
    giris: "Sayfa 160'taki su arıtma tesisi metni ve tişörtün su ayak izi sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme C (2 ve 3)', baslik: 'Atık yağ, arıtma ve ürün su ayak izi', sayfa: 160,
      sorular: [
        { no: '2-I', soru: 'Derya, annesini kullanılmış yağı lavaboya dökmemesi için uyarırken (a) cümlesinde ona neler söylemiş olabilir?',
          cevap: '<em>“Anne, kullanılmış kızartma yağlarını lavaboya dökersen atık suların temizlenmesi çok zorlaşır ve sularımız kirlenir; bu yağı biriktirip atık yağ toplama merkezine bırakalım.”</em>' },
        { no: '2-II', soru: '(b) ile gösterilen noktalı yere atık sularda bulunan maddelerin yeniden değerlendirilmesine örnek olarak neler yazılabilir?',
          cevap: '<strong>Biyogaz veya elektrik enerjisi üretimi, tarım için gübre/besin maddesi geri kazanımı</strong> ve arıtılan suların park-bahçe sulamasında kullanılması yazılabilir.' },
        { no: '2-III', soru: '(c) ile gösterilen noktalı yere sanayide oluşan atık suların arıtılmadan doğaya bırakılmasının yol açacağı sorunlar neler olabilir?',
          cevap: '<strong>Nehirlerin ve göllerin kirlenmesi, su canlılarının ölümü, biyolojik çeşitliliğin azalması ve temiz içme suyu kaynaklarının zarar görmesi</strong> gibi sorunlar yazılabilir.' },
        { no: '3-I', soru: 'Hülya ve annesinin konuşmasına göre aşağıdakilerden hangisine ulaşılamaz?',
          cevap: '<strong>D) Tişörtün su ayak izinin en büyük kısmı taşıma esnasında oluşur.</strong> (Metinde su tüketiminin tüm aşamalarda olduğu söylenmiş ancak en büyük kısmın taşımada oluştuğu belirtilmemiştir.)' },
        { no: '3-II', soru: 'Üretilen bir ürünün atık su oluşumu ile nasıl bir ilişkisi vardır? Açıklayınız.',
          cevap: 'Bir ürünün ham maddesini yetiştirme ve çıkarma, fabrikada işleme ve boyama, ambalajlama ve taşıma süreçlerinin tamamında temiz su kullanılır ve bu süreçlerin sonunda kirlenmiş <strong>atık sular</strong> ortaya çıkar. Dolayısıyla her gereksiz tüketim daha fazla atık su üretilmesi anlamına gelir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-161', sayfalar: [161], guncelleme: G,
    konu: '7. Ünite Sonu Değerlendirme: Ç Bölümü (Bulmaca)',
    giris: "Sayfa 161'deki 7. ünite bulmacasını yatay ve dikey yönergelerine göre çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Bulmaca — Yukarıdan Aşağıya', baslik: 'Dikey sorular (1, 5, 6)', sayfa: 161,
        sorular: [
          { no: '1', soru: 'Bir ekosistemin organizma sayısını, enerji ilişkilerini ve toplam canlı kütlesini ifade etmek için tasarlanmış bir gösterimdir.', cevap: '<strong>EKOLOJİ PİRAMİDİ</strong>' },
          { no: '5', soru: 'Evsel, endüstriyel, tarımsal ve diğer kullanımlar sonucunda kirlenmiş veya özellikleri kısmen ya da tamamen değişmiş sulardır.', cevap: '<strong>ATIK SU</strong>' },
          { no: '6', soru: 'Birden çok besin zincirinin bir arada olduğu yapıdır.', cevap: '<strong>BESİN AĞI</strong>' },
        ],
      },
      {
        tur: 'Bulmaca — Soldan Sağa', baslik: 'Yatay sorular (2, 3, 4)', sayfa: 161,
        sorular: [
          { no: '2', soru: 'Beslenme yoluyla aktarılan zehirli maddelerin besin zincirinin son basamaklarındaki canlılara doğru artmasıdır.', cevap: '<strong>BİYOLOJİK BİRİKİM</strong>' },
          { no: '3', soru: 'Madde ve enerjinin organizmadan organizmaya besin biçiminde aktarılmasıyla oluşan dizidir.', cevap: '<strong>BESİN ZİNCİRİ</strong>' },
          { no: '4', soru: 'Mal üretiminde ve iş yapımında tüketilen doğrudan ve dolaylı su miktarlarını bütüncül bir şekilde ele alan, gerçek su tüketimini gösteren bir ölçüttür.', cevap: '<strong>SU AYAK İZİ</strong>' },
        ],
      },
    ],
  },
];
