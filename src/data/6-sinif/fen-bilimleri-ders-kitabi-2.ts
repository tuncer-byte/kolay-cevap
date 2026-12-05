import type { CevapSayfasi, Kitap, Tema } from '../types';

const G = '2026-12-06';

const sayfalar: CevapSayfasi[] = [
  {
    slug: 'sayfa-14', sayfalar: [14], guncelleme: G,
    konu: '5. ünite ön değerlendirmesi',
    giris: 'Kütle, hacim ve maddenin hâlleriyle ilgili ön değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Kütle, hacim ve hâl değişimi', sayfa: 14,
      sorular: [
        { no: '1', soru: 'Terazi ve dereceli silindirle ölçülen özellikleri ve birimlerini yazınız.', cevap: 'Eşit kollu teraziyle taşın kütlesi ölçülür; birimleri gram (g) ve kilogramdır (kg). Dereceli silindirle suyun hacmi ölçülür; birimleri mililitre (mL), santimetreküp (cm³) veya litredir (L).' },
        { no: '2', soru: 'Maddenin hâlleriyle ilgili cümleleri tamamlayınız.', cevap: '<ol><li>Katı</li><li>Erime</li><li>Sıvı</li><li>Gaz</li><li>Donma</li></ol>' },
      ],
    }],
  },
  {
    slug: 'sayfa-15-25', sayfalar: [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], guncelleme: G,
    konu: 'Genleşme ve büzülme',
    giris: 'Isı alan maddelerin genleşmesi, ısı veren maddelerin büzülmesi ve günlük yaşam örnekleri.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Genleşme ve büzülme', sayfa: 20,
      sorular: [
        { no: '1', soru: 'Isı alışverişinde tanecikler arası mesafe ve hacim nasıl değişir?', cevap: 'Madde ısı aldığında tanecikler arası mesafe ve genellikle hacim artar (genleşme). Isı verdiğinde tanecikler arası mesafe ve hacim azalır (büzülme). Bu değişimler her zaman hâl değişimi oluşturmaz.' },
        { no: '2', soru: 'Pekiştirme İstasyonu 1’de hatalı işaretlenen olayları düzeltiniz.', cevap: '1. Sıcak çay bardağının çatlaması: genleşme; 2. Isınan kalorifer radyatörünün ses çıkarması: genleşme; 3. Soğukta balonun küçülmesi: büzülme; 4. Isınan deodorant kutusunun patlaması: genleşme; 5. Isıtılan sıcak hava balonunun şişmesi: genleşme; 6. Kışın metal köprünün kısalması: büzülme.' },
        { no: '3', soru: 'Küre-halka etkinliğini ve günlük yaşam örneklerini açıklayınız.', cevap: 'Isıtılan metal küre genleşerek halkadan geçemez; soğutulunca büzülür ve tekrar geçebilir. Benzer biçimde kavanoz kapağı sıcak suyla ısıtıldığında genleşip kolay açılır; elektrik telleri yazın uzar, kışın kısalır. Köprü ve raylarda boy değişimine izin veren boşluklar bırakılır.' },
        { no: '4', soru: 'Pekiştirme İstasyonu 3’teki doğru-yanlış ifadelerini değerlendiriniz.', cevap: '1-D, 2-Y, 3-Y, 4-Y, 5-D, 6-D, 7-Y, 8-D, 9-D, 10-Y, 11-D, 12-D. Doğru ifadeler 1, 5, 6, 8, 9, 11 ve 12; yanlış ifadeler 2-4, 7 ve 10’dur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-26-36', sayfalar: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36], guncelleme: G,
    konu: 'Maddenin hâl değişim noktaları',
    giris: 'Saf maddelerin erime, donma ve kaynama noktaları ile ısıtma-soğutma grafikleri.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Hâl değişim noktaları', sayfa: 32,
      sorular: [
        { no: '1', soru: 'Erime, donma ve kaynama noktalarıyla ilgili çıkarımları yazınız.', cevap: 'Bir saf maddenin erime ve donma noktaları aynıdır. Farklı saf maddeler farklı sıcaklıklarda erir ve kaynar. Saf maddeler için erime, donma ve kaynama noktaları ayırt edici özelliklerdir; hâl değişimi sürerken sıcaklık sabit kalır.' },
        { no: '2', soru: '25 °C’ta buz ve stearik asidin hâlini, donma sırasını belirtiniz.', cevap: '25 °C’ta buz (su) sıvı, erime noktası 70 °C olan stearik asit katıdır. 80 °C’ta sıvı olan eşit kütleli maddeler eşit koşullarda soğutulursa stearik asit 70 °C’ta, su 0 °C’ta donar; önce stearik asit donar.' },
        { no: '3', soru: 'Kaynama tablosu ve sıcaklık-zaman verilerini yorumlayınız.', cevap: 'Saf maddelerin kaynama noktaları birbirinden farklıdır ve ayırt edici özelliktir. Verilen tabloda K, 6. dakikada 78 °C’ta; L, 6. dakikada 56 °C’ta kaynamaya başlar. Kaynama sırasında sıcaklık sabittir. Bu nedenle doğru-yanlış sıralaması: a-Y, b-D, c-D, ç-Y, d-Y, e-D, f-Y, g-D.' },
        { no: '4', soru: 'Saf madde ve saf olmayan maddeyi tanecik modellerine göre ayırınız.', cevap: 'Tek çeşit tanecikten oluşan model saf maddeyi; birden fazla çeşit tanecikten oluşan model saf olmayan maddeyi gösterir. Pekiştirme İstasyonu 7’nin doğru-yanlış yolunda doğru çıkış 2. çıkıştır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-37-60', sayfalar: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60], guncelleme: G,
    konu: 'Yoğunluk',
    giris: 'Kütle ve hacim ölçümlerinden yoğunluk hesaplama, batma-yüzme ve buzun canlılar için önemi.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Yoğunluk hesaplama ve karşılaştırma', sayfa: 42,
      sorular: [
        { no: '1', soru: 'Yoğunluğu ve kütle-hacim ilişkisini açıklayınız.', cevap: 'Yoğunluk = kütle / hacim (d = m/V). Kütle gram, hacim cm³ alınırsa birim g/cm³ olur. Aynı saf maddeden miktar arttığında kütle ve hacim aynı oranda artar, yoğunluk değişmez.' },
        { no: '2', soru: 'Pekiştirme İstasyonu 8’deki ölçüm ve çıkış sorularını cevaplayınız.', cevap: '1. Sıvının kütlesi: 550 g − 150 g = 400 g. 2. Taşın hacmi: 450 − 250 = 200 cm³. 3. 1. ifade doğru olduğundan 2’ye, 2. ifade yanlış olduğundan 5’e, 5. ifade doğru olduğundan 6’ya, 6. ifade yanlış olduğundan 3. çıkışa ulaşılır.' },
        { no: '3', soru: 'Pekiştirme İstasyonu 9’daki yoğunluk eşleştirmelerini yapınız.', cevap: '400/400 = 1 g/cm³: su; 78/10 = 7,8 g/cm³: demir; 8/10 = 0,8 g/cm³: etil alkol; 1360/100 = 13,6 g/cm³: cıva.' },
        { no: '4', soru: 'Pekiştirme İstasyonu 10’daki yoğunlukları bulunuz.', cevap: 'K = 300/200 = 1,5 g/cm³; L = 300/100 = 3 g/cm³; M = 300/50 = 6 g/cm³. Bir bardak suyla bir sürahi suyun yoğunluğu aynıdır; kütle ve hacimleri farklıdır. X = 0,5, Y = 1, Z = 1,5 g/cm³ olduğundan Z > Y > X.' },
        { no: '5', soru: 'Pekiştirme İstasyonu 11’de cisimlerin sıvı içindeki konumlarını belirleyiniz.', cevap: 'Gümüş yüzük suya batar (10,5 > 1); stearik asit suda yüzer (0,9 < 1); demir cıvada yüzer (7,9 < 13,6); altın etil alkolde batar (19,3 > 0,8).' },
        { no: '6', soru: 'Pekiştirme İstasyonu 12’deki yoğunluk sıralamalarını yapınız.', cevap: '1. Eşit hacimlerde kütleler X=200 g, Y=400 g, Z=300 g olduğundan Y > Z > X. 2. Şekilde R yüzeyde, P su içinde askıda, T dipte olduğundan yoğunluk T > P > R; hacimler R > P > T ve yoğunlukları sırasıyla sudan küçük, eşit ve büyüktür. 3. Daha yoğun sıvı altta olduğundan I’de L>K, II’de N>M, III’te M>L; tüm sıvılar N > M > L > K şeklinde sıralanır.' },
        { no: '7', soru: 'Pekiştirme İstasyonu 13’te batma-yüzme ve sıvı tabakalarını cevaplayınız.', cevap: 'Yoğunluğu sudan büyük olan cam bilye, alüminyum gazoz açacağı ve demir iğne batar; tahta kaşık yüzer. Yoğunluklar K=1, L=0,9, M=0,8, N=0,7 g/cm³’tür. Karışmayan sıvılarda üstten alta sıralama N, M, L, K olur.' },
        { no: '8', soru: 'Suyun donarken hacminin ve yoğunluğunun değişimini, canlılar için önemini açıklayınız.', cevap: 'Su donarken hacmi artar, yoğunluğu azalır; bu nedenle buz suyun üzerinde yüzer. Göl ve denizlerde üstte oluşan buz tabakası alttaki suyun tamamen donmasını önler ve canlıların kışın yaşamını sürdürmesine yardımcı olur. Su boruları ve ağzına kadar dolu şişeler, donan suyun genleşmesiyle çatlayabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-61-63', sayfalar: [61, 62, 63], guncelleme: G,
    konu: '5. ünite sonu değerlendirmesi',
    giris: 'Maddenin ayırt edici özellikleri ünitesinin değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'Ünite Sonu İstasyonu', baslik: 'Maddenin ayırt edici özellikleri', sayfa: 61,
      sorular: [
        { no: 'A', soru: 'Boşlukları uygun kavramlarla tamamlayınız.', cevap: '<ol><li>Yoğunluk</li><li>Ayırt edici</li><li>Küçük</li><li>Kütle</li><li>Hacmi</li><li>Kaynama</li><li>Donma</li><li>Erime</li><li>Fazla</li><li>Termostat</li><li>Fazla</li><li>Saf</li></ol>' },
        { no: 'B', soru: 'Deniz, erime noktası ve genleşme sorularını cevaplayınız.', cevap: 'Deniz suyu çözünmüş tuzlar nedeniyle havuz suyundan daha yoğundur; yoğunluğu yüksek suda yüzmek daha kolaydır. 40 °C, 238 °C’lik erime noktasının altında olduğundan madde katıdır. Genleşme örnekleri: ısıtılan kavanoz kapağının genişlemesi, yazın ray ve tellerin uzaması, sıcak havanın balonu şişirmesi.' },
        { no: 'C', soru: 'Ünite sonu çoktan seçmeli sorularını cevaplayınız.', cevap: 'C-1: 1-C, 2-B. C-2: 1-D, 2-B.' },
      ],
    }],
  },
  {
    slug: 'sayfa-66-67', sayfalar: [66, 67], guncelleme: G,
    konu: '6. ünite ön değerlendirmesi',
    giris: 'Basit devre elemanları, iletkenlik ve ampul parlaklığıyla ilgili başlangıç soruları.',
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Elektrik devreleri', sayfa: 66,
      sorular: [
        { no: '1', soru: 'Basit elektrik devresinin çalışması için gereken elemanları yazınız.', cevap: 'Kapalı devre oluşturacak pil (enerji kaynağı), ampul, bağlantı kabloları ve devreyi açıp kapatan anahtar gerekir. Duy ve pil yatağı da devre elemanlarını yerleştirip bağlamayı sağlar.' },
        { no: '2', soru: 'Devrede plastik çubuklar kullanılırsa ampul yanar mı? Parlaklığı nasıl değişir?', cevap: 'Plastik yalıtkandır; devrenin açık kısmını iletmediği için ampul yanmaz. Pil sayısını artırmak ampulü daha parlak, ampul sayısını artırmak veya pil sayısını azaltmak ise daha sönük yapar.' },
      ],
    }],
  },
  {
    slug: 'sayfa-69-73', sayfalar: [69, 70, 71, 72, 73], guncelleme: G,
    konu: 'Maddelerin elektriği iletme durumları',
    giris: 'Katı ve sıvı maddelerin elektrik iletkenliği ile yalıtkanlığı.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'İletken ve yalıtkan maddeler', sayfa: 71,
      sorular: [
        { no: '1', soru: 'Deneydeki katı ve sıvı maddeleri iletkenliklerine göre sınıflandırınız.', cevap: 'İletken katılar: bakır tel ve vida. Yalıtkan katılar: cam, porselen, plastik ve tahta. Tuzlu su iletkendir; şekerli su yalıtkandır. Ampul yanarsa maddenin iletken olduğu anlaşılır.' },
        { no: '2', soru: 'Elektrik iletimi ve yalıtımına günlük yaşamdan örnek veriniz.', cevap: 'Bakır kablolar elektriği iletir; kabloların ve prizlerin plastik kaplamaları elektriği yalıtıp çarpılma riskini azaltır. Kauçuk, cam, porselen ve plastik yalıtkan örnekleridir.' },
        { no: '3', soru: 'Pekiştirme İstasyonu 1’deki dart sorusunu nasıl çözersiniz?', cevap: 'İletken katı örnekleri nikel tel, demir bilye ve bakır tencere; iletken sıvılar limonlu su, sirke ve tuzlu sudur. Yalıtkan katılar plastik kaşık ve gözlük camı; yalıtkan sıvılar şekerli su ve kolonyadır. Her öğrenci için bu gruptaki üç farklı harfin tahtadaki puanlarını (tekli, ikili/üçlü halka veya merkez puanı) toplayınız.' },
      ],
    }],
  },
  {
    slug: 'sayfa-74-89', sayfalar: [74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89], guncelleme: G,
    konu: 'Elektriksel direnç ve bağlı olduğu faktörler',
    giris: 'İletkenin uzunluğu, dik kesit alanı ve cinsi ile direncin ve ampul parlaklığının ilişkisi.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Direnç, ampul parlaklığı ve reosta', sayfa: 80,
      sorular: [
        { no: '1', soru: 'Direnci etkileyen değişkenleri ve ampul parlaklığıyla ilişkilerini açıklayınız.', cevap: 'İletken tel uzadıkça direnç artar ve ampul daha sönük yanar. Telin dik kesit alanı (kalınlığı) arttıkça direnç azalır ve ampul daha parlak yanar. İletkenin cinsi de direnci etkiler; aynı boyutlarda bakır telin direnci demir telinkinden küçüktür.' },
        { no: '2', soru: 'Pekiştirme İstasyonu 2-3’teki telleri nasıl seçersiniz?', cevap: 'Uzunluğun etkisini karşılaştırmak için cinsi ve kalınlığı aynı, uzunlukları farklı teller; kalınlığın etkisi için cinsi ve uzunluğu aynı, kalınlıkları farklı teller seçilir. İletken cinsinin etkisi için uzunlukları ve kalınlıkları aynı, cinsleri farklı teller seçilir. Bu nedenle 3. istasyondaki şiirden “uzun” ve “ince” sözcükleri sırasıyla uzunluk ve dik kesit alanını düşündürür.' },
        { no: '3', soru: 'Pekiştirme İstasyonu 5’te verilen iletkenleri karşılaştırınız.', cevap: '1. a) I’in direnci daha büyüktür (daha ince). b) III daha kısa olduğundan III kullanılan devrede ampul daha parlak yanar. c) Uzunluk etkisi için II ve III. ç) Dik kesit alanı etkisi için I ve II. d) Tel cinsi etkisi için III ve IV kullanılabilir. 2. Direnci artırmak için L yönünde, ampul parlaklığını artırmak için K yönünde hareket ettirilir.' },
        { no: '4', soru: 'Reostanın devredeki görevini ve sürgü hareketinin etkisini yazınız.', cevap: 'Reosta devredeki direnci ayarlar. Direnç artınca ampulün parlaklığı azalır; direnç azalınca parlaklık artar. Kitaptaki devre şemasında 1 yönü direnci artırıp ışığı azaltır, 2 yönü direnci azaltıp ışığı artırır. Pekiştirme İstasyonu 4’te K ve M aşamaları 1, L aşaması 2 yönündedir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-90-95', sayfalar: [90, 91, 92, 93, 94, 95], guncelleme: G,
    konu: '6. ünite sonu değerlendirmesi',
    giris: 'Elektriğin iletimi ve direnç ünitesi sonu cevapları.',
    etkinlikler: [{
      tur: 'Ünite Sonu İstasyonu', baslik: 'Elektriğin iletimi ve direnç', sayfa: 93,
      sorular: [
        { no: 'A', soru: 'Boşlukları uygun kavramlarla doldurunuz.', cevap: '<ol><li>Yalıtkan</li><li>İletken</li><li>Direnç</li><li>Cinsi</li><li>Parlak</li><li>Ohm</li><li>Reosta</li></ol>' },
        { no: 'B', soru: 'İletken maddeleri, deney değişkenlerini ve ayarlanabilir direnci belirtiniz.', cevap: '1. İletkenler: zımba teli ve metal makas; yalıtkanlar: balon, plastik ip, bant ve karton poster. 2. Bağımsız değişken telin dik kesit alanı, bağımlı değişken ampul parlaklığıdır. 3. Hasan reostayı getirecektir.' },
        { no: 'C', soru: 'Ünite sonu çoktan seçmeli sorularını cevaplayınız.', cevap: 'C-1: 1-C. C-2: 2-A, 3-C. Reostada direnç yükselirse parlaklık azalır; direnç düşerse parlaklık artar.' },
      ],
    }],
  },
  {
    slug: 'sayfa-98-106', sayfalar: [98, 99, 100, 101, 102, 103, 104, 105, 106], guncelleme: G,
    konu: 'Biyoçeşitlilik',
    giris: 'Tür, habitat, ekosistem ve biyoçeşitliliğin doğal yaşam için önemi.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Biyoçeşitlilik ve doğal yaşam', sayfa: 106,
      sorular: [
        { no: '1', soru: 'Tür, habitat, ekosistem ve biyoçeşitlilik kavramlarını açıklayınız.', cevap: 'Tür, benzer özellikli ve kendi aralarında çiftleşince verimli yavru oluşturabilen canlılar topluluğudur. Habitat canlının doğal yaşam alanı; ekosistem canlı ve cansız varlıkların etkileşim sistemi; biyoçeşitlilik ise bir bölgedeki canlı çeşitlerinin zenginliğidir.' },
        { no: '2', soru: 'Arıların azalmasının ekosistemde oluşturabileceği sonuçları açıklayınız.', cevap: 'Arıların azalması tozlaşmayı düşürür; meyve ağaçlarının ve diğer bitkilerin üremesi, ürün verimi ve bal üretimi azalabilir. Bir türdeki azalma, besin ilişkileri ve ekosistem dengesi yoluyla diğer canlıları da etkiler.' },
        { no: '3', soru: 'Pekiştirme İstasyonu 1’deki kavram eşleştirmelerini yapınız.', cevap: 'Biyoçeşitlilik: 5; ekosistem: 4; ters lale: 1; habitat: 6; çizgili sırtlan: 2.' },
        { no: '4', soru: 'Biyoçeşitliliğin doğal yaşama ve insanlara katkılarını yazınız.', cevap: 'Biyoçeşitlilik ekolojik dengeyi, besin ağlarını ve doğal yaşamın devamını destekler. İnsanlara gıda, ilaç, ham madde ve ekonomik kaynak sağlar; ormanlar gibi ekosistemler hava kalitesini iyileştirmeye ve sel/heyelan riskini azaltmaya katkıda bulunur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-107-113', sayfalar: [107, 108, 109, 110, 111, 112, 113], guncelleme: G,
    konu: 'Biyoçeşitliliği tehdit eden faktörler',
    giris: 'İnsan faaliyetlerinin ve çevresel değişimlerin türler ile habitatlar üzerindeki etkileri.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Biyoçeşitliliği koruma', sayfa: 113,
      sorular: [
        { no: '1', soru: 'Biyoçeşitliliği tehdit eden faktörleri ve çözüm yollarını yazınız.', cevap: 'Habitat tahribatı, orman yangınları, şehirleşme, çevre kirliliği, aşırı avlanma ve otlatma, anız yakma, tarım ilaçlarının aşırı kullanımı ve sürdürülemez tarım başlıca tehditlerdir. Doğal alanları korumak, kirliliği azaltmak, sürdürülebilir tarım ve balıkçılık uygulamak, ağaçlandırma yapmak ve tehdit altındaki türleri korumak çözüm yollarıdır.' },
        { no: '2', soru: 'Endemik ve nesli tükenmiş canlı kavramlarını örnekleyiniz.', cevap: 'Endemik tür yalnızca belirli bir bölgede doğal olarak yaşar; ters lale ve Van kedisi örnek verilebilir. Asya fili, çita ve Kafkas bizonu ülkemizde nesli tükenmiş canlılardandır; deniz kaplumbağası ve Akdeniz foku ise ülkemizde tehdit altındaki türlerdendir.' },
        { no: '3', soru: 'Pekiştirme İstasyonu 2’deki ifadeleri doğru-yanlış olarak değerlendiriniz.', cevap: 'Endemik canlılar belirli bir bölgede yaşar: D. Kanuni Sultan Süleyman çevre düzenlemesine yönelik kanun yayımlamıştır: D. İnsan faaliyetlerinin tümü biyoçeşitliliği olumsuz etkiler: Y. Mamutun dünyada nesli tükenmiştir: D. Hamsinin habitatı Karadeniz’dir: D. Kardelenin nesli tükenmiş değildir: Y. Doğal yaşam alanının adı habitat, ekosistem değil: Y. İzlenen yol 1. çıkışa ulaşır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-115-123', sayfalar: [115, 116, 117, 118, 119, 120, 121, 122, 123], guncelleme: G,
    konu: 'İnsan ve çevre etkileşimi',
    giris: 'Yakıt türleri, karbon monoksit güvenliği, çevre kirliliği ve çözüm önerileri.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Yakıtlar ve çevre sorunları', sayfa: 118,
      sorular: [
        { no: '1', soru: 'Yakıtları fiziksel hâllerine göre sınıflandırınız.', cevap: 'Katı yakıtlar: kömür, odun. Sıvı yakıtlar: benzin, mazot, gaz yağı, fuel-oil. Gaz yakıtlar: doğal gaz ve LPG.' },
        { no: '2', soru: 'Karbon monoksit zehirlenmelerine karşı alınacak önlemleri yazınız.', cevap: 'Baca ve ısıtma cihazlarının bakımını yaptırmak, ortamı havalandırmak, standartlara uygun yakıt ve cihaz kullanmak, bacayı temiz ve uygun yükseklikte tutmak, sobayı aşırı doldurmamak ve uyumadan önce yakıt eklememek gerekir. Şüpheli zehirlenmede ortam havalandırılmalı, dışarı çıkılmalı ve 112 aranmalıdır; doğal gaz acil hattı 187’dir.' },
        { no: '3', soru: 'Pekiştirme İstasyonu 3’teki ifadeleri doğru-yanlış olarak işaretleyiniz.', cevap: 'a-Y, b-D, c-D, ç-Y, d-D.' },
        { no: '4', soru: 'Çevre kirliliğinin türlerini, nedenlerini ve etkilerini özetleyiniz.', cevap: 'Su kirliliği evsel, sanayi ve tarımsal atıklardan; toprak kirliliği çöplerden, pillerden ve kimyasal kullanımından; hava kirliliği yakıt, araç ve fabrika gazlarından kaynaklanabilir. Orman yangınları, ormansızlaşma ve kirlilik canlıların habitatlarını daraltır, biyoçeşitliliği azaltır ve insan sağlığını olumsuz etkiler. Atıkları azaltma, geri dönüşüm, arıtma, temiz enerji ve ağaçlandırma temel önlemlerdir.' },
        { no: '5', soru: 'Pekiştirme İstasyonu 4’teki bulmaca kavramlarını yazınız.', cevap: '1. Karbon monoksit, 2. Dünya Çevre Günü, 3. Hava kirliliği, 4. Yakıt, 5. Çevre kirliliği, 6. Ormansızlaşma, 7. Gaz yağı.' },
      ],
    }],
  },
  {
    slug: 'sayfa-124-126', sayfalar: [124, 125, 126], guncelleme: G,
    konu: '7. ünite sonu değerlendirmesi',
    giris: 'Sürdürülebilir yaşam ve etkileşim ünitesinin değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'Ünite Sonu İstasyonu', baslik: 'Sürdürülebilir yaşam ve etkileşim', sayfa: 124,
      sorular: [
        { no: 'A', soru: 'Boşlukları uygun kavramlarla tamamlayınız.', cevap: '<ol><li>LPG</li><li>Toprak</li><li>Biyoçeşitliliği</li><li>Akdeniz foku</li><li>Hava</li><li>Asya fili</li><li>Ekonomi</li><li>Filtre</li><li>Çeşidinin</li><li>Piller</li><li>TSE</li><li>Tifo</li></ol>' },
        { no: 'B', soru: 'Biyoçeşitlilik, zehirlenme ve su kaynaklarıyla ilgili soruları cevaplayınız.', cevap: '1. Habitat kaybı, çevre kirliliği ve aşırı avlanma insan kaynaklı tehditlere örnektir. 2. Baca temizliği ve bakımı, havalandırma, standartlara uygun yakıt-cihaz kullanımı ve sobayı uyumadan önce söndürmek zehirlenme riskini azaltır. 3. Su kirliliği canlıların ölümüne ve hastalıklara; suyun bilinçsiz tüketimi ise temiz su kaynaklarının azalmasına yol açar.' },
        { no: 'C', soru: 'Metne dayalı çoktan seçmeli soruları cevaplayınız.', cevap: '1-D, 2-D, 3-A, 4-B, 5-D.' },
      ],
    }],
  },
];

const temaSayfalari = [
  sayfalar.slice(0, 5),
  sayfalar.slice(5, 9),
  sayfalar.slice(9),
];

export const fen6Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/49/fen-bilimleri-6sinif-ders-kitabi-2kitap',
  kapak: '/kapak/6-sinif-fen-bilimleri-ders-kitabi-2.webp',
  temalar: ['Maddenin Ayırt Edici Özellikleri', 'Elektriğin İletimi ve Direnç', 'Sürdürülebilir Yaşam ve Etkileşim']
    .map((ad, index): Tema => ({ no: index + 5, ad, sayfalar: temaSayfalari[index] })),
};
