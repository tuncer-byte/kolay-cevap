import type { CevapSayfasi, Kitap, Tema } from '../types';

const G = '2026-12-06';

const sayfalar: CevapSayfasi[] = [
  {
    slug: 'sayfa-16-19', sayfalar: [16, 17, 18, 19], guncelleme: G,
    konu: 'Güneş, Dünya ve Ay’ın özellikleri ve hareketleri',
    giris: 'Ünite ön değerlendirmesi için temel gök cisimleri ve hareketleri.',
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Gök cisimleri ve hareketleri', sayfa: 16,
      sorular: [
        { no: '1', soru: 'Güneş, Dünya ve Ay’ın özelliklerini ve hareketlerini yazınız.', ornekCevap: true, cevap: 'Güneş bir yıldızdır ve sistemin en büyük cismidir. Dünya kendi ekseni çevresinde yaklaşık 24 saatte döner, Güneş çevresinde yaklaşık 365 gün 6 saatte dolanır. Ay kendi ekseninde döner ve Dünya çevresinde yaklaşık 27 gün 8 saatte dolanır; bu süreler eşit olduğundan Dünya’dan hep aynı yüzü görülür.' },
        { no: '2', soru: 'Ön değerlendirme eşleştirmesini yapınız.', cevap: '<ol><li>c — Güneş</li><li>b — Ay</li><li>e — 365 gün 6 saat</li><li>b — Ay</li><li>c — Güneş</li><li>f — 27 gün 8 saat</li><li>d — 24 saat</li><li>f — 27 gün 8 saat</li></ol>' },
      ],
    }],
  },
  {
    slug: 'sayfa-21-28', sayfalar: [21, 22, 23, 24, 25, 26, 27, 28], guncelleme: G,
    konu: 'Güneş sistemi, gezegenler ve gök taşları',
    giris: 'Gezegenleri yapılarına ve özelliklerine göre sınıflandırma.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Gezegenleri sınıflandıralım', sayfa: 22,
      sorular: [
        { no: '1', soru: 'Gezegenleri temel özelliklerine göre gruplandırınız.', cevap: 'Karasal gezegenler: Merkür, Venüs, Dünya ve Mars. Gazsal gezegenler: Jüpiter, Satürn, Uranüs ve Neptün. Güneş’e yakınlıklarına göre iç ve dış gezegenler olarak da gruplandırılabilirler.' },
        { no: '2', soru: 'Gezegen niteliklerini eşleştiriniz.', cevap: '<ol><li>Satürn</li><li>Merkür</li><li>Mars</li><li>Uranüs</li><li>Jüpiter</li><li>Dünya</li><li>Neptün</li></ol>' },
        { no: '3', soru: 'Asteroit, gök taşı, meteor ve meteorit kavramlarını açıklayınız.', cevap: 'Asteroitler Güneş çevresinde dolanan kayaç cisimlerdir. Atmosfere giren gök taşı meteor, yeryüzüne ulaşan parçası meteorit olarak adlandırılır.' },
        { no: '4', soru: 'Tablodaki gezegen özelliklerini tamamlayınız.', cevap: 'Karasal: Merkür, Venüs, Dünya, Mars. Gazsal: Jüpiter, Satürn, Uranüs, Neptün. Güneş’e en yakın Merkür, en uzak Neptün’dür. Uydusu bulunan gezegenler Dünya, Mars, Jüpiter, Satürn, Uranüs ve Neptün’dür; halkasız gezegenler Merkür, Venüs, Dünya ve Mars’tır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-29-37', sayfalar: [29, 30, 31, 32, 33, 34, 35, 36, 37], guncelleme: G,
    konu: 'Güneş ve Ay tutulmaları',
    giris: 'Tutulmaların oluşumunu, gözlem koşullarını ve modellerini açıklıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Tutulma modelleri', sayfa: 30,
      sorular: [
        { no: '1', soru: 'Güneş ve Ay tutulmalarında gök cisimlerinin sıralamasını ve koşullarını yazınız.', cevap: 'Güneş tutulması: Güneş–Ay–Dünya; yeni ayda ve gündüz gözlenir. Ay tutulması: Güneş–Dünya–Ay; dolunayda ve gece gözlenir. Ay tutulmasında Dünya’nın, Güneş tutulmasında Ay’ın gölgesi etkili olur.' },
        { no: '2', soru: 'Tutulmalarla ilgili eşleştirmeyi yapınız.', cevap: '<ol><li>Güneş tutulması</li><li>Güneş tutulması</li><li>Ay tutulması</li><li>Güneş tutulması</li><li>Güneş tutulması</li><li>Ay tutulması</li></ol>' },
        { no: '3', soru: 'Tutulma modeli etkinliklerini tamamlayınız.', ornekCevap: true, cevap: 'Güneş tutulması modelinde küçük Ay, Güneş ile Dünya arasına; Ay tutulması modelinde Dünya, Güneş ile Ay arasına yerleştirilir. Modeller ölçek ve uzaklıkları gerçeği tam yansıtmaz.' },
      ],
    }],
  },
  {
    slug: 'sayfa-39-41', sayfalar: [39, 40, 41], guncelleme: G,
    konu: '1. ünite sonu değerlendirmesi',
    giris: 'Güneş sistemi ve tutulmalar ünitesi değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'Ünite Sonu İstasyonu', baslik: 'Güneş sistemi ve tutulmalar', sayfa: 39,
      sorular: [
        { no: 'A', soru: 'Boşlukları uygun kavramlarla tamamlayınız.', cevap: '<ol><li>gezegen</li><li>karasal</li><li>uydusu</li><li>Neptün</li><li>asteroit kuşağı</li><li>yakın</li><li>Jüpiter</li><li>Merkür</li><li>meteorit</li><li>meteor</li><li>gölgesi</li><li>Ay’ın</li></ol>' },
        { no: 'B', soru: 'Gezegenleri hacimlerine göre sıralayıp verilen soruları cevaplayınız.', cevap: 'Jüpiter > Satürn > Uranüs > Neptün > Dünya > Venüs > Mars > Merkür. Dünya’dan daha uzakta Mars, Jüpiter, Satürn, Uranüs ve Neptün bulunur. Uydusu olanlar Dünya, Mars, Jüpiter, Satürn, Uranüs ve Neptün’dür. Uydusu ve halkası olmayanlardan Güneş’e daha uzak olan Venüs’tür. Güneş tutulmasında Ay araya girerken Ay tutulmasında Dünya araya girer.' },
        { no: 'C', soru: 'Gezegen ve tutulma modelleriyle ilgili çoktan seçmeli soruları cevaplayınız.', cevap: '1-B, 2-D, 3-A, 4-C. Güneş tutulması modelinde sıralama Güneş–Ay–Dünya olmalıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-44-48', sayfalar: [44, 45, 46, 47, 48], guncelleme: G,
    konu: 'Kuvvetin etkileri ve özellikleri',
    giris: 'Kuvvetin cisimler üzerindeki etkileri ve kuvvetin yön, doğrultu, büyüklük özellikleri.',
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Kuvvetin etkileri', sayfa: 44,
      sorular: [
        { no: '1', soru: 'Kuvvetin etkilerini örneklerle yazınız.', cevap: 'Kuvvet duran cismi hareket ettirebilir, hareketli cismi durdurabilir veya hızını/yönünü değiştirebilir; cismin şeklini değiştirebilir. Kuvvet dinamometre ile ölçülür, birimi Newton’dır (N).' },
        { no: '2', soru: 'Kuvvetin özelliklerini açıklayınız.', cevap: 'Kuvvetin uygulama noktası, doğrultusu, yönü ve büyüklüğü vardır. Yön, doğrultunun iki tarafından biridir; örneğin doğu-batı doğrultusunda doğu yönü.' },
      ],
    }],
  },
  {
    slug: 'sayfa-49-55', sayfalar: [49, 50, 51, 52, 53, 54, 55], guncelleme: G,
    konu: 'Bileşke kuvvet',
    giris: 'Aynı doğrultudaki kuvvetleri toplayıp bileşke kuvveti buluyoruz.',
    etkinlikler: [{
      tur: 'Pekiştirme İstasyonları', baslik: 'Bileşke kuvveti bulalım', sayfa: 49,
      sorular: [
        { no: '1', soru: 'Aynı doğrultudaki kuvvetlerin bileşkesini bulunuz.', cevap: 'Aynı yöndeki kuvvetler toplanır ve bileşke bu yöndedir. Zıt yönlü kuvvetler çıkarılır; bileşke büyük kuvvetin yönündedir. Büyüklükler eşitse bileşke sıfır olur.' },
        { no: '2', soru: 'Verilen şekillerde bileşke kuvveti yazıp çiziniz.', cevap: 'Her şekil için doğu-batı veya kuzey-güney yönündeki kuvvetleri ayrı ayrı karşılaştırın: aynı yönde olanları toplayın, zıt yönlü olanların küçük büyüklüğünü büyükten çıkarın. Sonucun oku büyük kuvvetin yönünü gösterir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-56-63', sayfalar: [56, 57, 58, 59, 60, 61, 62, 63], guncelleme: G,
    konu: 'Dengelenmiş ve dengelenmemiş kuvvetler',
    giris: 'Net kuvvet sıfır olduğunda denge ve dengeleyici kuvvet.',
    etkinlikler: [{
      tur: 'Pekiştirme İstasyonları', baslik: 'Kuvvet dengesi', sayfa: 56,
      sorular: [
        { no: '1', soru: 'Dengelenmiş kuvvet ve dengeleyici kuvveti açıklayınız.', cevap: 'Bileşke kuvvet sıfırsa kuvvetler dengelenmiştir; cisim durabilir veya sabit süratli doğrusal hareketini sürdürebilir. Dengeleyici kuvvet, bileşke kuvvetle eşit büyüklükte ve zıt yöndedir.' },
        { no: '2', soru: 'Pekiştirme sorularını cevaplayınız.', cevap: '10 N batı ve 6 N doğu kuvvetlerinde bileşke 4 N batıdır; dengeleyici kuvvet 4 N doğudur. Dengelenmiş örnekler: sabit süratli bisiklet, masada duran kitap ve duvardaki tablo.' },
      ],
    }],
  },
  {
    slug: 'sayfa-65-70', sayfalar: [65, 66, 67, 68, 69, 70], guncelleme: G,
    konu: 'Alınan yol, yer değiştirme, sürat ve hız',
    giris: 'Hareketi yol, yer değiştirme ve zaman kavramlarıyla karşılaştırıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Sürat ve hız', sayfa: 65,
      sorular: [
        { no: '1', soru: 'Alınan yol ve yer değiştirme arasındaki farkı açıklayınız.', cevap: 'Alınan yol gidilen toplam mesafedir ve yönsüzdür. Yer değiştirme başlangıç ve bitiş noktaları arasındaki yönlü en kısa uzaklıktır. Başlangıca dönülürse yer değiştirme sıfır olur.' },
        { no: '2', soru: 'Sürat ve hız arasındaki farkı yazınız.', cevap: 'Sürat = alınan yol / zaman; yön içermez. Hız = yer değiştirme / zaman; yönlüdür. İkisinin de birimleri m/s veya km/h olabilir. K aracı: 80 km/h; L aracı: 50 km/h. M aracı: 72 km/h, N aracı: 80 km/h.' },
      ],
    }],
  },
  {
    slug: 'sayfa-71-79', sayfalar: [71, 72, 73, 74, 75, 76, 77, 78, 79], guncelleme: G,
    konu: '2. ünite sonu değerlendirmesi',
    giris: 'Kuvvet, sürat ve hız ünitesinin pekiştirme cevapları.',
    etkinlikler: [{
      tur: 'Ünite Sonu İstasyonu', baslik: 'Kuvvetin etkisinde hareket', sayfa: 71,
      sorular: [
        { no: '1', soru: 'Koşucuların yol, yer değiştirme, sürat ve hızlarını bulunuz.', cevap: 'Her koşucu 200 m yol alır ve 200 m yer değiştirir. Süratleri sırasıyla 2 m/s ve 4 m/s; hızları hareket yönlerine göre 2 m/s ve 4 m/s’dir.' },
        { no: '2', soru: 'Ünite sonu sorularını cevaplayınız.', cevap: 'A: doğrultusu, kuzey, toplanarak, sıfır, aynı, sürat, fazla, az, yönlü. B1: 8 N. B2: en küçük 2 N, en büyük 12 N. B3: alınan yol 300 m, yer değiştirme 100 m.' },
      ],
    }],
  },
  {
    slug: 'sayfa-80-88', sayfalar: [80, 81, 82, 83, 84, 85, 86, 87, 88], guncelleme: G,
    konu: 'Eşeyli ve eşeysiz üreme',
    giris: 'Üreme çeşitleri ve eşeysiz üreme örnekleri.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Üreme çeşitleri', sayfa: 83,
      sorular: [
        { no: '1', soru: 'Eşeyli ve eşeysiz üremeyi karşılaştırınız.', cevap: 'Her iki üreme de neslin devamını ve yeni birey oluşmasını sağlar. Eşeyli üremede dişi ve erkek üreme hücreleri birleşir; kalıtsal çeşitlilik görülür. Eşeysiz üremede tek ata canlı vardır, üreme hücresi gerekmez ve yavrular genellikle ata canlıyla aynı kalıtsal yapıya sahiptir.' },
        { no: '2', soru: 'Canlıları eşeysiz üreme çeşidiyle eşleştiriniz.', cevap: 'Hidra: tomurcuklanma; öglena/amip: bölünme; gül/patates: vejetatif üreme; denizyıldızı/planarya: rejenerasyon.' },
      ],
    }],
  },
  {
    slug: 'sayfa-89-96', sayfalar: [89, 90, 91, 92, 93, 94, 95, 96], guncelleme: G,
    konu: 'Bitkilerde üreme ve tohumun çimlenmesi',
    giris: 'Çiçekli bitki yapıları, tozlaşma, döllenme ve çimlenme.',
    etkinlikler: [{
      tur: 'Etkinlik İstasyonları', baslik: 'Bitkilerin yaşam döngüsü', sayfa: 89,
      sorular: [
        { no: '1', soru: 'Bitkileri temel yapılarına göre sınıflandırınız.', cevap: 'Çiçekli bitkiler: lale, menekşe, gül ve lavanta. Çiçeksiz bitkiler: eğrelti otu ve atkuyruğu.' },
        { no: '2', soru: 'Çimlenmeye etki eden faktörleri yazıp deney değişkenlerini belirleyiniz.', cevap: 'Çimlenme için su, oksijen ve uygun sıcaklık gerekir; ışık ve karbondioksit gerekli değildir. Test edilen faktör bağımsız değişken, çimlenme durumu bağımlı değişken; tohum türü ve diğer sabit tutulan koşullar kontrol değişkenidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-97-104', sayfalar: [97, 98, 99, 100, 101, 102, 103, 104], guncelleme: G,
    konu: 'Hayvanlarda üreme, büyüme ve gelişme',
    giris: 'Hayvanların üreme biçimleri, yaşam döngüsü ve başkalaşım.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Hayvanların yaşam döngüsü', sayfa: 97,
      sorular: [
        { no: '1', soru: 'Hayvanların üreme biçimlerini sınıflandırınız.', cevap: 'Denizyıldızı rejenerasyonla eşeysiz; tavuk eşeyli ürer. Kaya kartalı yumurtayla ürer ve yavru bakımı yapar; kayalık/ormanlık yüksek dağlarda yaşar. Kurbağa başkalaşım geçirir. Köpek ve keçi doğurarak, kurbağa ve güvercin yumurtayla çoğalır; hepsi eşeyli ürer.' },
        { no: '2', soru: 'Kelebeğin yaşam döngüsünü sıralayınız.', cevap: 'Yumurta → larva (tırtıl) → pupa (koza) → ergin kelebek.' },
      ],
    }],
  },
  {
    slug: 'sayfa-105-109', sayfalar: [105, 106, 107, 108, 109], guncelleme: G,
    konu: 'İnsanda üreme ve gelişim',
    giris: 'İnsan üreme yapı ve organları, döllenme ve gelişim aşamaları.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'İnsanda üreme', sayfa: 105,
      sorular: [
        { no: '1', soru: 'Üreme yapı ve organlarının görevlerini yazınız.', cevap: 'Dişide yumurtalık yumurta üretir; yumurta kanalı yumurtayı taşır ve döllenme burada gerçekleşir; döl yatağında bebek gelişir; vajina dış ortamla bağlantıyı sağlar. Erkekte testis sperm üretir; sperm kanalı spermi taşır; salgı bezleri spermin hareketini kolaylaştıran sıvı üretir; penis sperm ve idrarın dışarı atılmasını sağlar.' },
        { no: '2', soru: 'İnsanlarda gelişim sırasını belirtiniz.', cevap: 'Sperm ve yumurta birleşir (döllenme) → zigot → embriyo → fetüs → bebek.' },
        { no: '3', soru: 'Doğru-yanlış yolunu ve kavram haritasını tamamlayınız.', cevap: 'Sperm ve yumurta eşey hücresidir (D); döllenme zigotu oluşturur (D); fetüs zigota dönüşmez (Y); yumurtalık yumurta üretir (D); penis erkek üreme organıdır (D); âdet döngüsü tüm insanlarda görülmez (Y). Üreme çeşitleri: eşeyli/eşeysiz; bitkide çimlenme; hayvanlarda başkalaşım.' },
      ],
    }],
  },
  {
    slug: 'sayfa-110-115', sayfalar: [110, 111, 112, 113, 114, 115], guncelleme: G,
    konu: 'Sinir sisteminin görevleri',
    giris: 'Merkezî ve çevresel sinir sisteminin yapısı ve görevleri.',
    etkinlikler: [{
      tur: 'Pekiştirme İstasyonu', baslik: 'Sinir sistemi', sayfa: 111,
      sorular: [
        { no: '1', soru: 'Sinir sistemi bölümlerini ve temel görevlerini yazınız.', cevap: 'Merkezî sinir sistemi beyin ve omurilikten oluşur; çevresel sinir sistemi vücuda yayılan sinir ağıdır. Beyin öğrenme, hafıza ve istemli hareketleri; beyincik denge ve hareket eşgüdümünü; omurilik soğanı yaşamsal faaliyetleri; omurilik refleksleri ve beyin-vücut bağlantısını yönetir.' },
        { no: '2', soru: 'Refleksi tanımlayıp örnek veriniz.', cevap: 'Refleks, uyaranlara karşı verilen ani ve istemsiz tepkidir. Diz kapağı ve bebekte emme doğuştan; bisiklet sürmek ve limon görünce ağız sulanması sonradan kazanılan örneklerdir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-116-120', sayfalar: [116, 117, 118, 119, 120], guncelleme: G,
    konu: 'İç salgı bezleri ve hormonlar',
    giris: 'Hormonların vücudun denetim ve düzenlenmesindeki rolü.',
    etkinlikler: [{
      tur: 'Pekiştirme İstasyonu', baslik: 'İç salgı bezleri', sayfa: 118,
      sorular: [
        { no: '1', soru: 'Bezleri, hormonları ve görevlerini eşleştiriniz.', cevap: 'Hipofiz: büyüme hormonu, büyümeyi ve diğer bezleri düzenler. Tiroit: tiroksin, metabolizma ile büyüme-gelişmeye etki eder. Böbrek üstü: adrenalin, stres anında kalp atışı ve solunumu hızlandırır. Pankreas: insülin kan şekerini düşürür, glukagon yükseltir. Eşeysel bezler: östrojen ve testosteron.' },
        { no: '2', soru: 'Hormon nedir?', cevap: 'İç salgı bezlerinin ürettiği ve kan yoluyla taşınarak vücudun işleyişini düzenleyen kimyasal salgıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-121-129', sayfalar: [121, 122, 123, 124, 125, 126, 127, 128, 129], guncelleme: G,
    konu: 'Ergenlik ve denetleyici sistemlerin sağlığı',
    giris: 'Ergenlikteki değişimler ve sağlıklı yaşam önerileri.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Ergenlik ve sistem sağlığı', sayfa: 121,
      sorular: [
        { no: '1', soru: 'Ergenlikte görülebilen ortak ve cinsiyete özgü değişimleri yazınız.', ornekCevap: true, cevap: 'Ortak: boy uzaması, kütle artışı, terleme ve duygusal değişimler. Kızlarda âdet döngüsü ve kalça genişlemesi; erkeklerde ses kalınlaşması, sakal-bıyık çıkması ve omuzların genişlemesi görülebilir. Değişimler kişiden kişiye farklı zamanda gerçekleşir.' },
        { no: '2', soru: 'Denetleyici ve düzenleyici sistemlerin sağlığını korumak için neler yapılmalıdır?', cevap: 'Dengeli beslenmek, düzenli uyumak ve egzersiz yapmak; zararlı alışkanlıklardan kaçınmak; bilinçsiz ilaç kullanmamak; spor sırasında koruyucu ekipman takmak gerekir.' },
        { no: '3', soru: 'Metindeki olaylarda görev alan yapı ve hormonları belirtiniz.', cevap: 'Uçmayı öğrenme ve kuşları fark edince uçağı yönlendirme: beyin. Heyecan: böbrek üstü bezi–adrenalin. Boy uzaması: hipofiz–büyüme hormonu. Ses kalınlaşması: testis–testosteron. Kaan ergenlik dönemindedir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-131-133', sayfalar: [131, 132, 133], guncelleme: G,
    konu: '3. ünite sonu değerlendirmesi',
    giris: 'Canlılarda sistemler ünitesi sonu cevapları.',
    etkinlikler: [{
      tur: 'Ünite Sonu İstasyonu', baslik: 'Canlılarda sistemler', sayfa: 131,
      sorular: [
        { no: 'A', soru: 'Boşlukları uygun kavramlarla doldurunuz.', cevap: '<ol><li>eşeysiz</li><li>başkalaşım</li><li>çimlenme</li><li>tozlaşma</li><li>süt</li><li>erkek</li><li>çevresel</li><li>pankreas</li><li>hormonlar</li><li>bedensel</li><li>ortak</li><li>dengeli</li></ol>' },
        { no: 'B', soru: 'Kısa cevaplı ünite sonu sorularını cevaplayınız.', cevap: 'Eşeysiz üreme tek ata canlıdan, üreme hücreleri olmadan yeni birey oluşmasıdır; çeşitleri bölünme, tomurcuklanma, vejetatif ve rejenerasyondur. Dişi organlar yumurtalık, yumurta kanalı, döl yatağı ve vajinadır. Gelişim sırası zigot, embriyo, fetüstür.' },
        { no: 'C-1', soru: 'Tohum çimlenmesi deneylerinde değişkenleri değerlendirin.', cevap: 'Işık: 1 ve 2; sıcaklık: 1 ve 3; su: 1 ve 4 düzenekleri. 3 ve 4 ışık gerekliliğini test etmek için uygun değildir. Sıcaklık deneyinde 1 ve 3 kullanılır (B). Bağımsız değişken su olan deney 1 ve 4’tür (C).' },
      ],
    }],
  },
  {
    slug: 'sayfa-134-144', sayfalar: [134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144], guncelleme: G,
    konu: 'Işığın yansıması ve yansıma türleri',
    giris: 'Düzgün ve dağınık yansımayı, yüzey özellikleriyle ilişkilendiriyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Yansıma türleri', sayfa: 138,
      sorular: [
        { no: '1', soru: 'Yansıma ve yansıma türlerini açıklayınız.', cevap: 'Işık ışınlarının yüzeye çarpıp geldiği ortama dönmesine yansıma denir. Pürüzsüz yüzeylerde düzgün yansıma ve net görüntü; pürüzlü yüzeylerde dağınık yansıma ve net olmayan görüntü oluşur. Ay kendi ışığını üretmez; Güneş ışığını yansıttığı için görülür.' },
        { no: '2', soru: 'Yüzeyleri yansıma türlerine göre sınıflandırınız.', cevap: 'Dağınık: çim, buruşturulmuş folyo, dalgalı su, halı. Düzgün: ayna, düzgün folyo, durgun su. Net görüntü düzgün yansıma yapan yüzeylerde oluşur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-145-153', sayfalar: [145, 146, 147, 148, 149, 150, 151, 152, 153], guncelleme: G,
    konu: 'Yansıma kanunları ve ışın çizimleri',
    giris: 'Yüzey normali, gelme açısı ve yansıma açısının ilişkisi.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Işınlarda yansıma', sayfa: 148,
      sorular: [
        { no: '1', soru: 'Yansıma kavramlarını tanımlayıp yansıma kanunlarını yazınız.', cevap: 'Gelen ışın yüzeye ulaşan, yansıyan ışın yüzeyden geri dönen ışındır. Yüzeye dik çizilen hayalî doğru normaldir. Gelen ışın-normal arasındaki açı gelme, yansıyan ışın-normal arasındaki açı yansıma açısıdır. Gelme açısı yansıma açısına eşittir; ışın, normal ve yansıyan ışın aynı düzlemdedir.' },
        { no: '2', soru: 'Açıları verilen ışınlarda eksik açıları bulunuz.', cevap: 'Her durumda gelme açısı yansıma açısına eşittir. Aynaya dik gelen ışın kendi üzerinden döner.' },
      ],
    }],
  },
  {
    slug: 'sayfa-154-163', sayfalar: [154, 155, 156, 157, 158, 159, 160, 161, 162, 163], guncelleme: G,
    konu: 'Düz, çukur ve tümsek aynalar',
    giris: 'Ayna çeşitlerinin görüntü özellikleri ve kullanım alanları.',
    etkinlikler: [{
      tur: 'Pekiştirme İstasyonları', baslik: 'Ayna çeşitleri', sayfa: 160,
      sorular: [
        { no: '1', soru: 'Ayna çeşitlerini ve görüntülerini açıklayınız.', cevap: 'Düz ayna aynı boyda, düz ve simetrik görüntü verir. Tümsek ayna görüntüyü daima düz ve küçük göstererek geniş alanı yansıtır. Çukur aynada görüntü cismin konumuna göre büyük/küçük ve düz/ters olabilir.' },
        { no: '2', soru: 'Günlük hayattaki ayna örneklerini yazınız.', cevap: 'Düz ayna: ev aynası. Tümsek ayna: araç yan aynası, güvenlik ve viraj aynaları. Çukur ayna: makyaj ve dişçi aynası, güneş fırını.' },
      ],
    }],
  },
  {
    slug: 'sayfa-165-168', sayfalar: [165, 166, 167, 168], guncelleme: G,
    konu: 'Işığın soğurulması ve ısınma',
    giris: 'Koyu ve açık renkli cisimlerin ışığı soğurma özellikleri.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Işığın soğurulması', sayfa: 165,
      sorular: [
        { no: '1', soru: 'Renk ve sıcaklık arasındaki ilişkiyi açıklayınız.', cevap: 'Koyu renkli yüzeyler ışığın çoğunu soğurur ve daha çok ısınır; açık renkli yüzeyler ışığın çoğunu yansıtır ve daha az ısınır. Bu nedenle güneşte siyah termometre en fazla, beyaz en az sıcaklık artışını gösterir; örnek tabloda renkler sırasıyla beyaz, kırmızı ve siyah olur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-169-177', sayfalar: [169, 170, 171, 172, 173, 174, 175, 176, 177], guncelleme: G,
    konu: 'Beyaz ışık, renkler ve güneş enerjisi',
    giris: 'Beyaz ışığın renkleri, cisimlerin renkli görünmesi ve güneş enerjisi.',
    etkinlikler: [{
      tur: 'Etkinlik ve Pekiştirme İstasyonları', baslik: 'Işık ve renkler', sayfa: 169,
      sorular: [
        { no: '1', soru: 'Beyaz ışık ve renkli cisimlerin görünmesini açıklayınız.', cevap: 'Beyaz ışık kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mor renklerden oluşur. Cisimler yansıttıkları ışığın renginde görünür; diğer renkleri soğururlar. Beyaz tüm renkleri yansıtır, siyah çoğunu soğurur.' },
        { no: '2', soru: 'Renkli cisimlerin farklı renk ışıklar altındaki görünümünü yazınız.', cevap: 'Kırmızı cisim kırmızı ışıkta kırmızı, yeşil veya mavide siyah görünür; yeşil cisim yeşil ışıkta, mavi cisim mavi ışıkta kendi renginde görünür. Siyah cisim ışığı soğurur, beyaz cisim üzerine gelen ışığın renginde görünür. Beyaz ışıkta cisimler kendi renklerinde görünür.' },
        { no: '3', soru: 'Güneş enerjisinin kullanım alanlarına örnek veriniz.', cevap: 'Elektrik üretimi, su ısıtma, aydınlatma, sulama, sera, araç şarjı, hesap makinesi ve su arıtma.' },
      ],
    }],
  },
  {
    slug: 'sayfa-179-181', sayfalar: [179, 180, 181], guncelleme: G,
    konu: '4. ünite sonu değerlendirmesi',
    giris: 'Işığın yansıması, aynalar, renkler ve soğurulma ünitesi sonu cevapları.',
    etkinlikler: [{
      tur: 'Ünite Sonu İstasyonu', baslik: 'Işığın yansıması ve renkler', sayfa: 179,
      sorular: [
        { no: 'A', soru: 'Boşlukları tamamlayınız.', cevap: '<ol><li>dağınık</li><li>düzgün</li><li>gelme</li><li>yansıyan</li><li>normali</li><li>simetrik</li><li>tümsek</li><li>dişçi</li><li>sıcaklık</li><li>siyah</li><li>kırmızı</li><li>güneş paneli</li></ol>' },
        { no: 'B', soru: 'Ünite sonu sorularını cevaplayınız.', cevap: '1. Çukur ayna. 2. Kalem, kırmızı-yeşil-mavi ışıkların hepsini soğurduğu için siyah görünür. 3. Cisim bütün renkleri yansıtıyorsa beyaz ışıkta beyaz görünür.' },
        { no: 'C', soru: 'Işık ve renk istasyonlarının çoktan seçmeli sorularını cevaplayınız.', cevap: '1-C, 2-A, 3-C, 4-B. Mavi şapka kırmızı, mavi ve yeşil ışıkta sırasıyla siyah, mavi ve siyah görünür. 50° gelme açısı 50° yansıma açısıyla çizilir.' },
      ],
    }],
  },
];

const temaSayfalari = [
  [sayfalar[0], sayfalar[1], sayfalar[2], sayfalar[3]],
  [sayfalar[4], sayfalar[5], sayfalar[6], sayfalar[7], sayfalar[8]],
  [sayfalar[9], sayfalar[10], sayfalar[11], sayfalar[12], sayfalar[13], sayfalar[14], sayfalar[15], sayfalar[16]],
  [sayfalar[17], sayfalar[18], sayfalar[19], sayfalar[20], sayfalar[21], sayfalar[22]],
];

export const fen6Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/48/fen-bilimleri-6sinif-ders-kitabi-1kitap',
  kapak: '/kapak/6-sinif-fen-bilimleri-ders-kitabi-1.webp',
  temalar: ['Güneş Sistemi ve Tutulmalar', 'Kuvvetin Etkisinde Hareket', 'Canlılarda Sistemler', 'Işığın Yansıması ve Renkler']
    .map((ad, index): Tema => ({ no: index + 1, ad, sayfalar: temaSayfalari[index] })),
};
