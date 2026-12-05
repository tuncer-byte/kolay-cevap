import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap, 1. Ünite: Uzay Çağı (sayfa 34-55).
 * 2. Bölüm: Uzayda Neler Var?, İz Bırakanlar ve Ünite Sonu Değerlendirme.
 */
const G = '2026-12-05';

export const sayfalar34_55: CevapSayfasi[] = [
  {
    slug: 'sayfa-34', sayfalar: [34], guncelleme: G,
    konu: 'Uzayda Neler Var? Güneş’in yaşam süreci',
    giris: "Sayfa 34'te gökyüzündeki yıldızları gözlemleyen Mehmet'in hikâyesinden yola çıkarak Güneş'in bir yıldız olarak yaşamının bitip bitmeyeceğini ve yaşam süreciyle ilgili soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Güneş’in yaşam süreci', sayfa: 34,
      sorular: [
        { no: '1', soru: 'Güneş’in yaşamının bitip bitmeyeceği hakkında ne düşünüyorsunuz?',
          cevap: '<strong>Evet, Güneş’in de yaşamı bir gün sona erecektir.</strong> Güneş orta büyüklükte (küçük kütleli) bir yıldızdır ve her yıldız gibi onun da bir ömrü vardır.',
          aciklama: 'Küçük kütleli yıldızlar yakıtlarını tükettikçe kırmızı deve, ardından gezegenimsi bulutsuya dönüşür ve geride beyaz cüce bırakarak yaşamlarını tamamlar. Ancak bu süreç milyarlarca yıl sürer.' },
        { no: '2', soru: 'Güneş’in yaşam süreciyle ilgili merak ettiğiniz sorular nelerdir?', ornekCevap: true,
          cevap: 'Güneş şu an yaşamının hangi evresindedir, daha kaç milyar yıl parlamaya devam edecektir ve kırmızı dev aşamasına geçtiğinde Dünya’ya etkisi ne olacaktır?' },
      ],
    }],
  },
  {
    slug: 'sayfa-35', sayfalar: [35], guncelleme: G,
    konu: 'Keşif Noktası: Yıldızların oluşumunu araştıralım',
    giris: "Sayfa 35'teki Keşif Noktası etkinliğinde bulutsu, önyıldız, kırmızı dev, süpernova, nötron yıldızı, kara delik ve beyaz cüce kavramları üzerine yapılan araştırmayı ve değerlendirme sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Keşif Noktası', baslik: 'Yıldızların oluşumu ve yaşam süreci', sayfa: 35,
      sorular: [
        { no: 'Araştırma', soru: 'Araştırmada yararlanılan araçlar, kaynakça ve ulaşılan temel bilgiler nelerdir?', ornekCevap: true,
          cevap: '<ul><li><strong>Yararlanılan araçlar ve kaynakça:</strong> Ders kitabı, TÜBİTAK Bilim Genç (bilimgenc.tubitak.gov.tr) ve üniversitelerin astronomi bölümlerine ait güvenilir eğitim sayfaları.</li><li><strong>Ulaşılan bilgiler:</strong> Yıldızlar gaz ve tozdan oluşan bulutsularda doğar. Kütle çekimiyle sıkışan bulutsu önyıldızı oluşturur. Başlangıç kütlesi küçük olan yıldızlar kırmızı dev → gezegenimsi bulutsu → beyaz cüce; büyük kütleli yıldızlar ise kırmızı süperdev → süpernova patlaması → nötron yıldızı veya kara delik aşamalarından geçer.</li></ul>' },
        { no: '1', soru: 'Sizce yıldızlar nasıl oluşmuştur?',
          cevap: 'Yıldızlar, uzayda bulunan büyük gaz (çoğunlukla hidrojen) ve toz bulutları olan <strong>bulutsuların (nebula)</strong> kütle çekimi etkisiyle kendi içine çöküp sıkışması ve merkezlerindeki sıcaklığın artarak çekirdek tepkimelerinin başlamasıyla oluşmuştur.' },
        { no: '2', soru: 'Araştırdığınız kavramlardan ilginizi en çok çeken hangileridir?', ornekCevap: true,
          cevap: 'Süpernova patlaması ve kara delik kavramları en çok ilgimi çekti; çünkü çok büyük yıldızların dev bir patlamayla sona ermesi ve ışığı bile çekebilecek kadar güçlü kütle çekimine sahip kara deliklere dönüşebilmesi çok şaşırtıcı.' },
      ],
    }],
  },
  {
    slug: 'sayfa-36', sayfalar: [36], guncelleme: G,
    konu: 'Etkinlik Noktası-1: Yıldızların yaşam sürecindeki kavramlar',
    giris: "Sayfa 36'da küçük ve büyük kütleli yıldızların doğumundan sonuna kadar geçirdiği evreleri ve aralarındaki ilişkileri açıklıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-1', baslik: 'Yıldızların yaşam süreci değerlendirmesi', sayfa: 36,
      sorular: [
        { no: '1', soru: 'Yıldızların yaşam sürecindeki kavramların arasındaki ilişkileri açıklayınız.',
          cevap: 'Tüm yıldızlar <strong>bulutsu</strong> içinde sıkışan <strong>önyıldız</strong> aşamasıyla oluşmaya başlar. Ardından yıldızın kütlesine göre iki farklı yol izlenir: küçük kütleli yıldızlar kırmızı dev ve gezegenimsi bulutsu aşamalarından sonra beyaz cüce olur; büyük kütleli yıldızlar ise kırmızı süperdev hâline gelip süpernova patlaması geçirir ve nötron yıldızı ya da kara deliğe dönüşür.' },
        { no: '2', soru: 'Hangi tür yıldızların yaşamları beyaz cüce olarak sona ermektedir?',
          cevap: '<strong>Küçük kütleli yıldızların</strong> (başlangıç kütlesi Güneş’in yaklaşık 8 katından az olan yıldızların) yaşamları beyaz cüce olarak sona erer.' },
        { no: '3', soru: 'Yaşam sürecinin bir döneminde kırmızı süperdeve dönüşen yıldızın yaşamı nasıl sona erer?',
          cevap: 'Kırmızı süperdev aşamasından sonra şiddetli bir <strong>süpernova patlaması</strong> gerçekleşir; bu patlamanın ardından yıldızdan geriye <strong>nötron yıldızı</strong> veya <strong>kara delik</strong> kalır.' },
        { no: '4', soru: 'Küçük ve büyük kütleli yıldızların yaşam süreçlerini açıklayınız.',
          cevap: `<ul>
<li><strong>Küçük kütleli yıldız:</strong> Bulutsu → Önyıldız → Küçük kütleli yıldız → Kırmızı dev → Gezegenimsi bulutsu → Beyaz cüce.</li>
<li><strong>Büyük kütleli yıldız:</strong> Bulutsu → Önyıldız → Büyük kütleli yıldız → Kırmızı süperdev → Süpernova → Nötron yıldızı veya Kara delik.</li>
</ul>`,
          aciklama: 'Yıldızın başlangıç kütlesi ne kadar büyükse yakıtını o kadar hızlı tüketir ve yaşam süresi o kadar kısa olur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-37', sayfalar: [37], guncelleme: G,
    konu: 'Performans Görevi: Yıldızların Yaşam Süreci Posterim ve yaş tahmini',
    giris: "Sayfa 37'de yıldızların yaşının nasıl tahmin edildiğine dair bilgi özeti veriliyor ve yıldızların yaşam süreci posteri performans görevi için örnek içerik planı sunuluyor.",
    konuOzeti: [
      'Yıldızların yaşı üç yöntemle tahmin edilir: (1) Parlaklık ve sıcaklık grafiği (gençler üstte, yaşlılar altta), (2) Dönme hızı (gençler hızlı, yaşlılar yavaş döner), (3) İç titreşimlerden kaynaklanan parlaklık değişimleri.',
    ],
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Yıldızların Yaşam Süreci Posterim taslağı', sayfa: 37,
      sorular: [
        { no: 'Poster', soru: 'Yıldızların yaşam süreci posterinde hangi bilgiler ve sıralama yer almalıdır?', ornekCevap: true,
          cevap: 'Posterin sol tarafına merkez başlangıç noktası olarak <strong>Bulutsu (Nebula)</strong> yerleştirilir. Buradan iki kola ayrılır: üst kolda <em>Küçük Kütleli Yıldız → Kırmızı Dev → Gezegenimsi Bulutsu → Beyaz Cüce</em>, alt kolda <em>Büyük Kütleli Yıldız → Kırmızı Süperdev → Süpernova → Nötron Yıldızı / Kara Delik</em> akış şeması çizilir. Her kutucuğun altına o evrenin kısa tanımı ve uygun görseli eklenir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-38-39', sayfalar: [38, 39], guncelleme: G,
    konu: 'Bilgi kutusu: Yıldız kayması ve yıldızların büyüklükleri',
    giris: "Sayfa 38 ve 39'da soru yok; yıldız kayması olayının gerçek nedeni ve Güneş'in Sirius, Pollux, Arcturus, Aldebaran, Rigel, Antares ve Betelgeuse gibi yıldızlarla büyüklük karşılaştırması anlatılıyor. Aşağıda özeti ve kendi pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Yıldız kayması gerçekte bir yıldızın hareketi değildir; uzaydan Dünya atmosferine giren gök cisimlerinin sürtünmeyle yanarak ışık izi bırakmasıdır.',
      'Güneş başka yıldızlarla karşılaştırıldığında küçük sayılabilecek bir yıldızdır; diğer yıldızlar Dünya’ya çok daha uzak oldukları için Güneş’ten küçükmüş gibi görünür.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Yıldız kayması ve yıldız büyüklüklerini pekiştir', sayfa: 38,
      sorular: [
        { no: '1', soru: 'Yıldız kaymasının gerçek yıldızlarla bir ilgisi var mıdır?',
          cevap: '<strong>Hayır.</strong> Yıldız kayması, uzaydan gelen meteor gibi cisimlerin Dünya atmosferine girip sürtünme nedeniyle yanması olayıdır; trilyonlarca kilometre uzaktaki yıldızlarla ilgisi yoktur.' },
        { no: '2', soru: 'Güneş diğer yıldızlardan daha küçük olmasına rağmen neden gökyüzünde çok daha büyük görünür?',
          cevap: 'Güneş Dünya’ya diğer yıldızlara göre çok daha yakındır. Uzaktaki dev yıldızlar (Sirius, Rigel, Betelgeuse vb.) mesafe çok büyük olduğu için nokta şeklinde algılanır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-40', sayfalar: [40], guncelleme: G,
    konu: 'Yıldızların renkleri ve ışık yılı ölçüsü',
    giris: "Sayfa 40'ta yıldızların yüzey sıcaklığına göre renkleri (mavi-beyaz, sarı, turuncu-kırmızı) anlatılıyor ve yeni doğan bir gezegen haberindeki ışık yılı kavramı soruluyor.",
    konuOzeti: [
      'En sıcak yıldızlar mavi/beyaz (genç veya büyük kütleli), orta sıcaklıktakiler sarı (Güneş sarı-turuncu), daha soğuk olanlar turuncu/kırmızı renkte görünür.',
      'Işık yılı, ışığın boşlukta 1 yılda aldığı uzaklıktır (yaklaşık 9,46 trilyon km). Zaman değil, astronomik uzunluk/mesafe birimidir.',
      'Güneş sistemine en yakın yıldız olan Proxima Centauri yaklaşık 4,24 ışık yılı (yaklaşık 40 trilyon km) uzaktadır.',
    ],
    etkinlikler: [{
      tur: 'Haber', baslik: 'Işık yılı nedir?', sayfa: 40,
      sorular: [
        { no: '1', soru: 'Haberdeki “ışık yılı” ifadesi hangi büyüklükleri ölçmek için kullanılan bir ölçü birimidir?',
          cevap: '<strong>Uzaklık (uzunluk/mesafe)</strong> büyüklüğünü ölçmek için kullanılan bir birimdir; gök cisimleri arasındaki çok büyük mesafeleri ifade etmekte kullanılır.',
          aciklama: 'Adında "yıl" kelimesi geçse de ışık yılı bir zaman birimi değildir; ışığın bir yılda katettiği yaklaşık 9.460.000.000.000 km’lik uzaklıktır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-41-42', sayfalar: [41, 42], guncelleme: G,
    konu: 'Bilgi kutusu: Bulutsular ve yıldızların yaşam döngüsü',
    giris: "Sayfa 41 ve 42'de soru yok; Atbaşı, Tarantula ve Orion bulutsuları ile yıldızların kütlesine bağlı yaşam şemaları anlatılıyor. Aşağıda özeti ve kendi pekiştirme sorularımızı ekledik.",
    konuOzeti: [
      'Bulutsular (nebula) hidrojen gazı ve tozdan oluşan yıldız doğum bölgeleridir: Atbaşı (Avcı takımyıldızında), Tarantula (bilinen en parlak ve en büyük kütleli yıldızlara ev sahipliği yapan), Orion (çıplak gözle bile görülebilecek kadar parlak).',
      'Yıldızın yaşam süresini ve nasıl öleceğini başlangıç kütlesi belirler: kütle büyüdükçe ömür kısalır.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Bulutsular ve yaşam döngüsünü pekiştir', sayfa: 41,
      sorular: [
        { no: '1', soru: 'Büyük kütleli yıldızlar küçük kütleli yıldızlara göre daha mı uzun yoksa daha mı kısa yaşar?',
          cevap: '<strong>Daha kısa yaşar.</strong> Kütleleri büyüdükçe merkezlerindeki enerjiyi çok daha hızlı tüketirler.' },
        { no: '2', soru: 'Atbaşı ve Orion bulutsuları hangi takımyıldızda yer alır?',
          cevap: 'İkisi de <strong>Avcı Takımyıldızı</strong>’nda bulunur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-43-44', sayfalar: [43, 44], guncelleme: G,
    konu: 'Bilgi kutusu: Takımyıldızlar, yıldız kümeleri ve Kutup Yıldızı',
    giris: "Sayfa 43 ve 44'te soru yok; takımyıldızlar, yıldız kümeleri ile farkları ve Büyükayı takımyıldızı yardımıyla kuzeyi gösteren Kutup Yıldızı'nın (Polaris) bulunması anlatılıyor. Özeti ve kendi pekiştirme sorularımızı aşağıda bulabilirsiniz.",
    konuOzeti: [
      'Gökyüzüne bakıldığında bir arada duruyor gibi görünüp çeşitli şekiller oluşturan yıldız gruplarına takımyıldız denir; Büyükayı, Küçükayı, Avcı, Kraliçe bunlara örnektir.',
      'Birbirine kütle çekimi ile gerçekten bağlı olan yıldız gruplarına ise yıldız kümesi denir (takımyıldızdan farklıdır).',
      'Kuzey yarım kürede Kutup Yıldızı (Polaris) her zaman kuzeyi gösterir; Büyükayı’nın cezve ucundaki iki yıldız arası mesafenin 5 katı ilerisinde bulunur.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Takımyıldızları pekiştir', sayfa: 43,
      sorular: [
        { no: '1', soru: 'Yıldız kümesi ile takımyıldız arasındaki fark nedir?',
          cevap: '<strong>Yıldız kümesi</strong> birbirine gerçekten kütle çekimiyle bağlı yıldızlardan oluşur. <strong>Takımyıldız</strong> ise Dünya’dan bakıldığında gökyüzünde bir aradaymış gibi görünen, gözlemi kolaylaştırmak için şekillere benzetilmiş yıldız gruplarıdır.' },
        { no: '2', soru: 'Gece vakti Büyükayı takımyıldızını kullanarak Kutup Yıldızı ve kuzey yönü nasıl bulunur?',
          cevap: 'Cezveye benzeyen Büyükayı’nın uç kısmındaki iki yıldız arasındaki uzaklığın yaklaşık 5 katı kadar aynı doğrultuda ilerlenince parlayan yıldız Kutup Yıldızı’dır; o yön kuzeydir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-45', sayfalar: [45], guncelleme: G,
    konu: 'Takımyıldız örnekleri ve yıldız, galaksi, evren ilişkisi',
    giris: "Sayfa 45'te en çok bilinen takımyıldızlar tanıtılıyor ve sayfanın sonunda yıldız, galaksi ve evren kavramları arasındaki kapsama ilişkisi soruluyor.",
    etkinlikler: [{
      tur: 'Tartışma', baslik: 'Yıldız, galaksi ve evren ilişkisi', sayfa: 45,
      sorular: [
        { no: '1', soru: 'Yıldız, galaksi ve evren kavramları nelerdir? Aralarında nasıl bir ilişki vardır?',
          cevap: '<ul><li><strong>Yıldız:</strong> Isı ve ışık yayan, kütle çekimiyle bir arada duran sıcak gaz küreleridir (ör. Güneş).</li><li><strong>Galaksi (gök ada):</strong> Milyonlarca veya milyarlarca yıldız, gezegen, bulutsu ve gök taşından oluşan dev sistemdir (ör. Samanyolu).</li><li><strong>Evren:</strong> Tüm galaksileri, yıldızları, gezegenleri ve aralarındaki boşluğu içine alan en büyük bütündür.</li></ul><strong>İlişki:</strong> Evren galaksileri kapsar; galaksiler de yıldızları ve yıldız sistemlerini içinde barındırır (Yıldız &lt; Galaksi &lt; Evren).',
          aciklama: 'Kavramlar küçükten büyüğe doğru sıralandığında yıldız → sistem → galaksi → evren şeklinde birbirini kapsayan bir yapı oluşturur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-46', sayfalar: [46], guncelleme: G,
    konu: 'Etkinlik Noktası-2: Yıldız, galaksi ve evren kavramları',
    giris: "Sayfa 46'daki Etkinlik Noktası-2 istasyon çalışmasının ardından sorulan değerlendirme sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-2', baslik: 'Yıldız, galaksi ve evren değerlendirmesi', sayfa: 46,
      sorular: [
        { no: '1', soru: 'Yıldız, galaksi ve evren kavramları arasındaki ilişkileri açıklayınız.',
          cevap: 'Evren, tüm gök cisimlerini ve galaksileri içine alan en kapsamlı bütündür. Galaksiler evrenin içinde yer alan, milyarlarca yıldız, bulutsu ve gezegen sisteminden oluşan devasa yapılardır. Yıldızlar ise galaksilerin yapı taşlarından biridir.' },
        { no: '2', soru: 'En çok hangi istasyonda çalışırken zorlandınız? Neden?', ornekCevap: true,
          cevap: 'Şiir yazma istasyonunda biraz daha fazla düşündüm; çünkü bilimsel kavramları (bulutsu, galaksi, evren gibi) ölçülü ve uyumlu dizelere dönüştürmek metin veya afiş hazırlamaya göre daha zorlayıcıydı.' },
      ],
    }],
  },
  {
    slug: 'sayfa-47', sayfalar: [47], guncelleme: G,
    konu: 'Kontrol Noktası: Kavram haritası ve evrenin bütünlüğü',
    giris: "Sayfa 47'de evren, galaksi, sistem ve yıldız arasındaki kavram haritasını kuruyor, Dünya'nın evrendeki konumunu ev adresiyle benzeştiriyor ve evrenin bütünlüğünü yorumluyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Evren, galaksi, sistem ve yıldız ilişkisi', sayfa: 47,
      sorular: [
        { no: '1', soru: 'Evren, galaksi, sistem ve yıldız kavramları arasında nasıl bir kavram haritası oluşturulur?',
          cevap: 'En temel (en kapsayıcı) kavram olan <strong>Evren</strong> en üste yazılır ve oklar şu ilişkilerle bağlanır: <em>Evren</em> → (içinde barındırır) → <strong>Galaksi</strong> → (içinde yer alır) → <strong>Sistem (ör. Güneş Sistemi)</strong> → (merkezinde bulunur) → <strong>Yıldız (ör. Güneş)</strong>.' },
        { no: '2', soru: 'Dünya’nın evrendeki konumu ile evinizin Türkiye’deki konumu arasında nasıl bir benzeşim kurabilirsiniz?',
          cevap: 'Evimiz mahallemizde, mahallemiz ilçede, ilçemiz ilde, ilimiz de Türkiye’de yer alır. Benzer şekilde <strong>Dünya</strong> Güneş Sistemi’nde, Güneş Sistemi <strong>Samanyolu Galaksisi</strong>’nin Avcı kolunda, Samanyolu da <strong>Evren</strong>’de yer alır. Küçükten büyüğe iç içe geçen bir adres düzeni vardır.',
          ornekCevap: true },
        { no: '3', soru: 'Evrenin bütünlüğü hakkında neler söyleyebilirsiniz?', ornekCevap: true,
          cevap: 'Evrendeki tüm yapılar bir düzen ve kütle çekimi ilişkisi içinde birbirine bağlıdır. Yıldızlardan galaksilere kadar hiçbir gök cismi tek başına kopuk değildir; hepsi aynı büyük bütünün parçalarıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-48', sayfalar: [48], guncelleme: G,
    konu: 'Galaksiler ve Kontrol Noktası: İç içe yapılar',
    giris: "Sayfa 48'de Samanyolu ve Andromeda galaksileri anlatılıyor; sayfanın altındaki Kontrol Noktası etkinliğinde büyükten küçüğe açılan dört görselin hangi kavramları gösterdiğini yazıyoruz.",
    konuOzeti: [
      'Galaksileri ilk keşfeden bilim insanı Edwin Hubble’dır.',
      'Güneş sistemi, sarmal yapıdaki Samanyolu galaksisinin Avcı (Orion) kolundadır. Samanyolu’na en yakın galaksi olan Andromeda da sarmaldır ve çapı Samanyolu’nun yaklaşık iki katıdır.',
    ],
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Görsellerdeki kavramları yazma', sayfa: 48,
      sorular: [
        { no: '1-4', soru: 'Soldan sağa doğru verilen dört görseldeki kavramların adları nelerdir?',
          cevap: '<ul><li>1. görsel (en soldaki geniş alan): <strong>Evren</strong></li><li>2. görsel (sarmal yıldız topluluğu): <strong>Galaksi (Samanyolu Galaksisi)</strong></li><li>3. görsel (Güneş ve etrafındaki gezegenler): <strong>Güneş Sistemi (Sistem)</strong></li><li>4. görsel (en sağdaki mavi gezegen): <strong>Dünya</strong></li></ul>',
          aciklama: 'Görseller büyükten küçüğe doğru Evren → Galaksi → Sistem → Dünya kapsama sırasını göstermektedir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-49', sayfalar: [49], guncelleme: G,
    konu: 'Neler Öğrendik? 2. bölüm kavramları ve yıldız yaşam şeması',
    giris: "Sayfa 49'da 2. bölüm sonu değerlendirmesi olan kavram eşleştirme (A), boşluk doldurma (B) ve yıldız yaşam süreci şemasını (C) çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · A', baslik: 'Kavramlarla ifadeleri eşleştirme', sayfa: 49,
        sorular: [
          { no: 'A1', soru: 'Yıldızların bir araya gelerek oluşturdukları yıldız kümeleridir.', cevap: '<strong>4 (Takımyıldız)</strong>' },
          { no: 'A2', soru: 'Yıldızların oluşum bölgeleridir.', cevap: '<strong>3 (Bulutsu)</strong>' },
          { no: 'A3', soru: 'Büyük kütleli yıldızların yaşamlarına son veren patlamadır.', cevap: '<strong>6 (Süpernova)</strong>' },
          { no: 'A4', soru: 'Tüm gök cisimlerini içine alan boşluktur.', cevap: '<strong>1 (Evren)</strong>' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Boşluk doldurma', sayfa: 49,
        sorular: [
          { no: 'B1', soru: 'Işık yılı bir … ölçüsü birimidir.', cevap: '<strong>uzunluk</strong>' },
          { no: 'B2', soru: 'Küçük kütleli yıldız yaşam sürecini … ile sonlandırır.', cevap: '<strong>beyaz cüce</strong>' },
          { no: 'B3', soru: 'Genç ya da büyük kütleli yıldızlar genellikle … renktedir.', cevap: '<strong>mavi</strong>' },
          { no: 'B4', soru: 'Büyük kütleli yıldız yaşam sürecinde süpernovadan önce … hâlini alır.', cevap: '<strong>kırmızı süperdev</strong>' },
          { no: 'B5', soru: 'İçerisinde Dünya ve diğer tüm gök cisimlerinin bulunduğu yapıya … denir.', cevap: '<strong>evren</strong>' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · C', baslik: 'Yıldızların yaşam süreci şeması', sayfa: 49,
        sorular: [
          { no: 'Üst yol', soru: 'Bulutsu ile başlayan üst sıradaki dört kutucuk sırasıyla nasıl doldurulur?',
            cevap: '<strong>Küçük kütleli yıldız</strong> → <strong>Kırmızı dev</strong> → <strong>Gezegenimsi bulutsu</strong> → <strong>Beyaz cüce</strong>' },
          { no: 'Alt yol', soru: 'Bulutsu ile başlayan alt sıradaki kutucuklar nasıl doldurulur?',
            cevap: '<strong>Büyük kütleli yıldız</strong> → <strong>Kırmızı süperdev</strong> → <strong>Süpernova</strong> → (iki sondan biri) <strong>Nötron yıldızı</strong> ve <strong>Kara delik</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-50', sayfalar: [50], guncelleme: G,
    konu: 'Bilgi kutusu: İz Bırakanlar (Bilim insanları)',
    giris: "Sayfa 50'de soru yok; Albert Einstein, Ord. Prof. Dr. Ali Yar, Edwin Hubble ve Robert Hutchings Goddard'ın astronomi ve uzay bilimine katkıları anlatılıyor. Aşağıda özeti ve kendi pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Albert Einstein (1879-1955): Genel Görelilik Kuramını ortaya koydu, fotoelektrik etkiyle Nobel Fizik Ödülü aldı.',
      'Ord. Prof. Dr. Ali Yar (1885-1965): Ülkemizin ilk uçak mühendisidir; Atatürk’ün isteğiyle liseler için "Kozmografya" ders kitabını yazmıştır.',
      'Edwin Hubble (1889-1953): Samanyolu dışında başka galaksilerin varlığını ve Andromeda’yı keşfetti.',
      'Robert Hutchings Goddard: 1926’da tarihteki ilk sıvı yakıtlı roketi üretti ve test etti.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'İz Bırakanlar’ı pekiştir', sayfa: 50,
      sorular: [
        { no: '1', soru: 'Samanyolu galaksisinin ötesinde başka galaksiler olduğunu keşfeden bilim insanı kimdir?',
          cevap: '<strong>Edwin Hubble</strong> (1920’lerde başka galaksileri, 1923’te Andromeda’yı keşfetmiştir).' },
        { no: '2', soru: 'Atatürk’ün isteğiyle liseler için "Kozmografya" ders kitabını kaleme alan Türk bilim insanı kimdir?',
          cevap: '<strong>Ord. Prof. Dr. Ali Yar</strong>.' },
        { no: '3', soru: 'Tarihteki ilk sıvı yakıtlı roketi üretip test eden kimdir?',
          cevap: '<strong>Robert Hutchings Goddard</strong> (1926 yılında).' },
      ],
    }],
  },
  {
    slug: 'sayfa-51', sayfalar: [51], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (A ve B bölümleri)',
    giris: "Sayfa 51'de 1. Ünite Sonu Değerlendirmesinin Doğru/Yanlış (A) ve boşluk doldurma (B) sorularını çözüyor, yanlış ifadelerin doğrularını yazıyoruz.",
    etkinlikler: [
      {
        tur: 'Ünite Sonu Değerlendirme · A', baslik: 'Doğru / Yanlış ifadeleri', sayfa: 51,
        sorular: [
          { no: 'A1', soru: 'Dünya’nın çevresinde dolanan artık hiçbir işlevi olmayan insan yapımı cisimlerin tümüne uzay teknolojileri denir.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Dünya çevresinde dolanan işlevsiz insan yapımı cisimlerin tümüne <strong>uzay kirliliği (uzay çöpü)</strong> denir.' },
          { no: 'A2', soru: 'Türkiye’de tasarlanıp üretilen ilk gözlem uydusu Türksat 6A’dır.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Türksat 6A Türkiye’nin ilk yerli ve millî <strong>haberleşme</strong> uydusudur (yerli gözlem uydularımız Göktürk 2, İmece, Rasat’tır).' },
          { no: 'A3', soru: 'Yıldızların kütleleri ne kadar büyükse yaşamı o kadar kısa olur.',
            cevap: '<strong>D (Doğru).</strong>',
            aciklama: 'Büyük kütleli yıldızlar çekirdeklerindeki yakıtı çok hızlı tükettiği için ömürleri küçük kütleli yıldızlara göre daha kısadır.' },
          { no: 'A4', soru: 'Atbaşı, Orion ve Tarantula bilinen bulutsulardan bazılarıdır.',
            cevap: '<strong>D (Doğru).</strong>' },
          { no: 'A5', soru: 'Küçük kütleli yıldızların hayatları süpernova patlaması ile son bulur.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Küçük kütleli yıldızların yaşamları kırmızı dev ve gezegenimsi bulutsu aşamalarından sonra <strong>beyaz cüce</strong> olarak son bulur (süpernova patlaması büyük kütleli yıldızlarda görülür).' },
        ],
      },
      {
        tur: 'Ünite Sonu Değerlendirme · B', baslik: 'Boşluk doldurma', sayfa: 51,
        sorular: [
          { no: 'B1', soru: 'Astronot ve araç gereçlerin gidip gelmesini sağlayan ve yeniden kullanılabilen araç …', cevap: '<strong>uzay mekiği</strong>' },
          { no: 'B2', soru: 'Mars yörüngesinde dolanarak bilgi toplamanızı sağlayan araç …', cevap: '<strong>uzay sondası</strong>' },
          { no: 'B3', soru: 'Haberleşme için kullanılan Türksat 3A, 4A, 4B, 5A ve 5B gibi …', cevap: '<strong>yapay uydular</strong>' },
          { no: 'B4', soru: 'Gözlemevi kurulacak yerlerde … olmaması gerekir.', cevap: '<strong>ışık kirliliği</strong>' },
          { no: 'B5', soru: 'Uzay araçlarının enerji ihtiyacını karşılayan ve günümüzde yaygın kullanılan …', cevap: '<strong>güneş panelleri</strong>' },
          { no: 'B6', soru: 'Gök cisimlerinin yapısını ve hareketlerini inceleyen bilim dalı …', cevap: '<strong>astronomi</strong>' },
          { no: 'B7', soru: 'Uzay roketinin patlayan parçalarının yol açtığı durum …', cevap: '<strong>uzay kirliliği</strong>' },
          { no: 'B8', soru: 'Mavi renkli yıldızlar en … yıldızlardır.', cevap: '<strong>sıcak</strong>' },
          { no: 'B9', soru: 'Hidrojen gazı ve tozdan oluşup yıldızların doğmasını sağlayan yapı …', cevap: '<strong>bulutsu</strong>' },
          { no: 'B10', soru: 'Dünya, yıldızlar, gezegenler ve galaksileri içine alan boşluk …', cevap: '<strong>evren</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-52', sayfalar: [52], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C ve Ç bölümleri)',
    giris: "Sayfa 52'de 1'den 6'ya kadar numaralanmış uzay araçlarını özelliklerine göre sınıflandırıyor (C) ve Doğru-Yanlış dallanmış ağacında doğru çıkışa ulaşıyoruz (Ç).",
    etkinlikler: [
      {
        tur: 'Ünite Sonu Değerlendirme · C', baslik: 'Uzay araçlarını numaralarla eşleştirme', sayfa: 52,
        sorular: [
          { no: 'a', soru: 'Astronotlu uzay araçları hangileridir?', cevap: '<strong>1, 2</strong> (Uzay istasyonu, Uzay mekiği)' },
          { no: 'b', soru: 'İnsansız uzay araçları hangileridir?', cevap: '<strong>3, 4, 5, 6</strong> (Uzay teleskobu, Uzay roketi, Yapay uydu, Uzay sondası)' },
          { no: 'c', soru: 'Güneş panellerinin kullanıldığı uzay araçları hangileridir?', cevap: '<strong>1, 3, 5, 6</strong> (Uzay istasyonu, Uzay teleskobu, Yapay uydu, Uzay sondası)' },
          { no: 'ç', soru: 'Tekrar kullanılabilme özelliği olan uzay araçları hangileridir?', cevap: '<strong>2, 4</strong> (Uzay mekiği ve yeni nesil uzay roketi)' },
          { no: 'd', soru: 'Gök cisimlerini incelemek için kullanılan araçlar hangileridir?', cevap: '<strong>3, 5, 6</strong> (Uzay teleskobu, gözlem amaçlı yapay uydu, uzay sondası)' },
          { no: 'e', soru: 'Dünya’nın yörüngesinde dolanan uzay araçları hangileridir?', cevap: '<strong>1, 3, 5</strong> (Uzay istasyonu, Uzay teleskobu, Yapay uydu)' },
          { no: 'f', soru: 'İletişim, gözlem, keşif vb. amaçlar için kullanılan araçlar hangileridir?', cevap: '<strong>1, 3, 5, 6</strong> (Uzay istasyonu, Uzay teleskobu, Yapay uydu, Uzay sondası)' },
          { no: 'g', soru: 'Uzay kirliliğine sebep olabilecek araçlar hangileridir?', cevap: '<strong>1, 2, 3, 4, 5, 6</strong> (görevini tamamlamış veya parçalanmış tüm insan yapımı uzay araçları ve roket parçaları kirliliğe yol açabilir; en yaygın nedenler işlevini yitirmiş 4, 5, 6 ve 3’tür).' },
        ],
      },
      {
        tur: 'Ünite Sonu Değerlendirme · Ç', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 52,
        sorular: [
          { no: 'Ç', soru: 'İfadelerin doğru (D) veya yanlış (Y) olduğuna göre ilerleyince hangi çıkışa ulaşılır?',
            cevap: '<strong>4. Çıkış</strong>',
            aciklama: '1. ifade: "Uzay teleskobu, yer tabanlı teleskoplara göre çok daha net ve detaylı görüntüler elde eder." → <strong>D</strong>. 2. ifade: "Astronotlar uzaydaki çalışmalarını uzay sondalarında gerçekleştirir." → <strong>Y</strong> (uzay istasyonunda gerçekleştirir). 3. ifade: "Rasat gözlem uydusu hâlâ kullanılmaktadır." → <strong>Y</strong> (görev ömrünü tamamlamıştır). Bu yol <strong>4. Çıkış</strong>’a çıkar.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-53', sayfalar: [53], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (D bölümü: 1-6. sorular)',
    giris: "Sayfa 53'te yıldız renkleri, Dünya'nın evrendeki konumu, takımyıldızlar, haberleşme uydularımız, uzay kirliliği ve kelebek-yıldız yaşam döngüsü benzeşimi sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · D', baslik: 'Açık uçlu ve çoktan seçmeli sorular (1-6)', sayfa: 53,
      sorular: [
        { no: '1', soru: 'Yıldızların sıcaklıklarını yüksekten düşüğe doğru renklerine göre yazınız.',
          cevap: '<strong>Mavi → Beyaz → Sarı → Turuncu → Kırmızı</strong>',
          aciklama: 'En sıcak yıldızlar mavi ve beyaz renkte, orta sıcaklıktakiler sarı, en soğuk yıldızlar ise turuncu ve kırmızı renktedir.' },
        { no: '2', soru: 'Ev adresi tarifindeki il, ilçe, mahalle ve sokak isimleri ile Dünya’nın evrendeki konumu arasındaki ilişki nasıldır?', ornekCevap: true,
          cevap: 'Sokak mahallenin, mahalle ilçenin, ilçe ilin, il de ülkenin içindedir. Tıpkı bunun gibi <strong>Dünya</strong> Güneş Sistemi’nin içinde, Güneş Sistemi <strong>Samanyolu Galaksisi</strong>’nin içinde, Samanyolu Galaksisi de <strong>Evren</strong>’in içindedir. İkisinde de küçükten büyüğe iç içe kapsama ilişkisi vardır.' },
        { no: '3', soru: 'Takımyıldızlardan hangi alanlarda faydalanıldığını listeleyiniz.',
          cevap: '<ul><li>Eski çağlardan beri yön bulmada (ör. Büyükayı ile Kutup Yıldızı’nı bularak kuzeyi belirleme)</li><li>Gökyüzündeki yıldızların ve gök cisimlerinin yerini kolayca tespit edip gökyüzü gözlemlerini kolaylaştırmada</li><li>Mevsim değişimlerini ve zamanı takip etmede (tarım ve denizcilikte)</li></ul>' },
        { no: '4', soru: 'Haberleşme için kullanılan ülkemize ait uyduların isimlerini yazınız.',
          cevap: '<strong>Aktif görevdekiler:</strong> Türksat 3A, Türksat 4A, Türksat 4B, Türksat 5A, Türksat 5B, Türksat 6A.<br><em>(Görev süresini tamamlamış olanlar: Türksat 1B, Türksat 1C, Türksat 2A.)</em>' },
        { no: '5', soru: 'Uzay kirliliğinin neden olabileceği sorunlar ve çözüm önerileri nelerdir?', ornekCevap: true,
          cevap: '<ul><li><strong>Sorunlar:</strong> Aktif uydularla, teleskoplarla ve uzay istasyonuyla çarpışma tehlikesi; haberleşme, navigasyon ve hava tahmini hizmetlerinin aksaması; yeni roket fırlatmalarının zorlaşması.</li><li><strong>Çözüm önerileri:</strong> Ömrü biten uyduların kontrollü olarak yörüngeden çıkarılması, yeniden kullanılabilir roketlerin yaygınlaştırılması, uzay çöplerini toplayan ağ/robotik araçların geliştirilmesi.</li></ul>' },
        { no: '6.I', soru: 'Kelebeğin Yumurta-Larva-Pupa-Yetişkin evreleri ile yıldız yaşam süreci arasındaki hangi benzerlik ilişkisi doğrudur?',
          cevap: '<strong>A</strong> (Yumurta: Bulutsu · Larva: Büyük kütleli yıldız · Pupa: Süpernova · Yetişkin: Kara delik)',
          aciklama: 'Yaşam döngüsünün başlangıçtan sona doğru sırası yalnızca A seçeneğinde doğru verilmiştir. B’de nötron yıldızı başa konmuş, C’de beyaz cüce ile bulutsu yer değiştirmiş, D’de ise kara delik beyaz cüceden önce yazılmıştır.' },
        { no: '6.II', soru: 'Yetişkin kelebek (4) beyaz cüceyi temsil ediyorsa larva (2) yıldız yaşam sürecinde hangi aşamayı temsil edebilir?',
          cevap: '<strong>Küçük kütleli yıldız</strong> (veya kırmızı dev) aşamasını temsil edebilir.',
          aciklama: 'Beyaz cüce, küçük kütleli yıldızların son aşamasıdır (Bulutsu → Küçük kütleli yıldız → Kırmızı dev → Gezegenimsi bulutsu → Beyaz cüce). Bu nedenle gelişimin erken/orta aşaması olan larva küçük kütleli yıldıza karşılık gelir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-54', sayfalar: [54], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (D bölümü: 7-8. sorular)',
    giris: "Sayfa 54'te Türkiye'nin uydularını özellikleriyle eşleştiriyor (7) ve uzay araçlarının benzerlik-farklılık tablosunu tamamlıyoruz (8).",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · D', baslik: 'Uydularımız ve uzay araçları tablosu (7-8)', sayfa: 54,
      sorular: [
        { no: '7', soru: 'Verilen uydu özelliklerini 1-6 numaralı uydularla eşleştiriniz.',
          cevap: `<ul>
<li>Aktif olarak kullanılan yer gözlem uydumuzdur: <strong>4 (İmece) ve 5 (Göktürk 1)</strong></li>
<li>Deneysel amaçlı geliştirilen ilk uzaktan algılama uydumuzdur: <strong>2 (Bilsat)</strong></li>
<li>TÜBİTAK UZAY tarafından yerli ve millî olarak geliştirilen yüksek çözünürlüklü yer gözlem uydumuzdur: <strong>1 (Rasat) ve 4 (İmece)</strong></li>
<li>İlk yerli ve millî haberleşme uydumuzdur: <strong>6 (Türksat 6A)</strong></li>
</ul>`,
          aciklama: 'Türksat 4B aktif haberleşme uydumuz olduğu için yer gözlem veya ilk yerli uydu kutularında kullanılmaz.' },
        { no: '8', soru: 'Uzay araçlarının benzerlik ve farklılıklarını tabloda tamamlayınız.', ornekCevap: true,
          cevap: `<ul>
<li><strong>Uzay sondası – Uzay teleskobu:</strong> <em>Benzerlik:</em> İnsansızdırlar ve güneş paneli kullanırlar. <em>Farklılık:</em> Uzay sondası uzak gök cisimlerine gider; uzay teleskobu Dünya yörüngesinde gözlem yapar.</li>
<li><strong>Yapay uydu – Uzay istasyonu:</strong> <em>Benzerlik:</em> Dünya yörüngesinde dolanırlar ve güneş enerjisi kullanırlar. <em>Farklılık:</em> Uzay istasyonunda astronotlar yaşar; yapay uydu insansızdır.</li>
<li><strong>Uzay mekiği – Uzay roketi:</strong> <em>Benzerlik:</em> Uzaya araç/yük taşımakta kullanılırlar. <em>Farklılık:</em> Uzay mekiği astronot taşır ve uçak gibi inip tekrar kullanılır; geleneksel roketler tek kullanımlıktır.</li>
<li><strong>Uzay teleskobu – Uzay istasyonu:</strong> <em>Benzerlik:</em> Dünya yörüngesindedirler ve yeniden kullanılamazlar. <em>Farklılık:</em> Uzay teleskobu yalnızca gözlem yapar (insansızdır); istasyonda astronotlar yaşayıp deney yapar.</li>
<li><strong>Ek satır 1 (Yapay uydu – Uzay sondası):</strong> <em>Benzerlik:</em> Dünya’dan kontrol edilirler. <em>Farklılık:</em> Yapay uydu Dünya çevresinde, uzay sondası başka gök cisimlerine doğru hareket eder.</li>
<li><strong>Ek satır 2 (Uzay sondası – Uzay roketi):</strong> <em>Benzerlik:</em> İnsansızdırlar ve tekrar kullanılamazlar. <em>Farklılık:</em> Uzay sondası güneş panelli ve keşif amaçlıdır; roket taşıma amaçlıdır ve güneş paneli yoktur.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-55', sayfalar: [55], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (E bölümü: Bulmaca)',
    giris: "Sayfa 55'te 1. ünite kavramlarını pekiştiren 10 soruluk kare bulmacanın yukarıdan aşağıya ve soldan sağa tüm cevaplarını veriyoruz.",
    etkinlikler: [
      {
        tur: 'Bulmaca · Yukarıdan Aşağıya', baslik: 'Yukarıdan aşağıya cevaplar', sayfa: 55,
        sorular: [
          { no: '1', soru: 'Küçük kütleli yıldızlardan geriye kalan demir ve karbon yığınıdır. (9 harf)', cevap: '<strong>BEYAZ CÜCE</strong>' },
          { no: '3', soru: 'Uzay araçlarını yeryüzünden yörüngeye veya daha uzak bölgelere taşımak için kullanılan araçlardır. (10 harf)', cevap: '<strong>UZAY ROKETİ</strong>' },
          { no: '4', soru: 'Işığın boşlukta 1 yılda aldığı yaklaşık mesafedir. (8 harf)', cevap: '<strong>IŞIK YILI</strong>' },
          { no: '6', soru: 'Açık bir havada gece gökyüzüne bakıldığında bir aradaymış gibi görünen yıldız gruplarıdır. (11 harf)', cevap: '<strong>TAKIMYILDIZ</strong>' },
          { no: '8', soru: 'Dünya dışında kalan tüm gök cisimlerini içine alan boşluktur. (4 harf)', cevap: '<strong>UZAY</strong>' },
        ],
      },
      {
        tur: 'Bulmaca · Soldan Sağa', baslik: 'Soldan sağa cevaplar', sayfa: 55,
        sorular: [
          { no: '2', soru: 'Yıldız oluşum bölgeleridir. (7 harf)', cevap: '<strong>BULUTSU</strong>' },
          { no: '5', soru: 'Uzay istasyonunda düşük yer çekimli ortamda araştırmalar ve bilimsel deneyler yapar. (8 harf)', cevap: '<strong>ASTRONOT</strong>' },
          { no: '7', soru: 'Kutup Yıldızı’nın yer aldığı takımyıldızdır. (8 harf)', cevap: '<strong>KÜÇÜKAYI</strong>' },
          { no: '9', soru: 'Astronomların uzay ile ilgili araştırma yaptıkları yerlerdir. (9 harf)', cevap: '<strong>GÖZLEMEVİ</strong> (veya aynı harf sayısındaki <strong>RASATHANE</strong>)' },
          { no: '10', soru: 'Bir gezegeni veya gök cismini incelemek için gönderilen uzay aracıdır. (11 harf)', cevap: '<strong>UZAY SONDASI</strong>' },
        ],
      },
    ],
  },
];
