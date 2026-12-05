import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap, 3. Ünite: Vücudumuzdaki Sistemler (sayfa 101-128).
 * 2. Bölüm: Dolaşım Sistemi ve 3. Bölüm: Solunum Sistemi.
 */
const G = '2026-12-05';

export const sayfalar101_128: CevapSayfasi[] = [
  {
    slug: 'sayfa-101', sayfalar: [101], guncelleme: G,
    konu: 'Dolaşım Sistemi: Futbol maçı sonrası kalp atışı',
    giris: "Sayfa 101'de futbol maçı yapan Barış ile onu izleyen Berat'ın kalp atış hızlarının neden farklı olduğunu ve kalp atışının hızlanmasıyla vücutta oluşan değişiklikleri açıklıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Kalp atışının hızlanması', sayfa: 101,
      sorular: [
        { no: '1', soru: 'Barış’ın kalbinin hızlı atmasının nedenleri neler olabilir?',
          cevap: 'Maçta koşarken kas hücrelerinin <strong>oksijen ve besin ihtiyacı arttığı</strong> için kalp vücuda daha hızlı kan pompalamak amacıyla daha hızlı atar.' },
        { no: '2', soru: 'Barış’ın kalp atışının hızlanmasıyla vücudunda meydana gelen değişiklikler neler olabilir?',
          cevap: 'Soluk alıp verme hızlanır, terleme başlar, vücut sıcaklığı artar, nabız yükselir ve yanaklar kızarabilir.' },
        { no: '3', soru: 'Benzer durumlar yaşadığınızda vücudunuzda ne gibi değişiklikler hissettiniz?', ornekCevap: true,
          cevap: 'Koştuğumda veya heyecanlandığımda kalbimin göğsümde hızlı çarptığını, nefesimin hızlandığını ve terlediğimi hissettim.' },
      ],
    }],
  },
  {
    slug: 'sayfa-102-103', sayfalar: [102, 103], guncelleme: G,
    konu: 'Etkinlik Noktası 5-6: Dolaşım sistemi yapı ve organları',
    giris: "Sayfa 102 ve 103'te kalp atış ritmi, nabız, kan damarları ve dolaşım sistemini oluşturan yapı ve organların niteliklerini ve görevlerini özetliyoruz.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-5', baslik: 'Kalp ritmi, nabız ve damarlar', sayfa: 102,
        sorular: [
          { no: 'Değerlendirme', soru: 'Dolaşım sistemini oluşturan yapı ve organların nitelikleri nelerdir?',
            cevap: 'Dolaşım sistemi <strong>kalp, kan ve kan damarlarından</strong> oluşur. Kalp kasılıp gevşeyerek kanı pompalar (bu basınç nabız olarak el bileğinden hissedilir). Damarlar tüm vücudu ağ gibi sarar ve kanın taşınmasını sağlar.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-6', baslik: 'Dolaşım sistemi organlarının görevleri', sayfa: 103,
        sorular: [
          { no: 'Değerlendirme', soru: 'Dolaşım sistemini oluşturan yapı ve organların görevlerini özetleyiniz.',
            cevap: `<ul>
<li><strong>Kalp:</strong> Kasılıp gevşeme hareketiyle kanı damarlara pompalar.</li>
<li><strong>Kan damarları:</strong> Atardamar (kalpten çıkarır), toplardamar (kalbe geri getirir) ve kılcal damar (hücrelerle madde alışverişi yapar).</li>
<li><strong>Kan:</strong> Hücrelere besin, oksijen, hormon taşır; atıkları toplar, vücut sıcaklığını düzenler, pıhtılaşma ve mikroplara karşı savunma sağlar.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-104-105', sayfalar: [104, 105], guncelleme: G,
    konu: 'Bilgi kutusu: Damarlar, büyük ve küçük kan dolaşımı, nabız',
    giris: "Sayfa 104 ve 105'te soru yok; atardamar, toplardamar, kılcal damar, büyük ve küçük kan dolaşımı ile nabız kavramları anlatılıyor. Aşağıda özeti ve kendi pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Atardamarlar kalpten çıkan kanı taşır (akciğer atardamarı hariç oksijen oranı zengin kan). Toplardamarlar kanı kalbe getirir (akciğer toplardamarı hariç oksijen oranı düşük kan). Kılcal damarlar hücrelerle madde alışverişini yapar.',
      'Küçük kan dolaşımı: Kalbin sağından çıkan oksijence fakir kan akciğerlerde temizlenip (oksijenlenip) kalbin soluna döner.',
      'Büyük kan dolaşımı: Kalbin solundan çıkan oksijence zengin kan tüm vücudu dolaşıp atıkları toplayarak kalbin sağına döner.',
      'Yetişkinlerde dinlenme nabzı dakikada genellikle 60-100 atım aralığındadır.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Dolaşımı pekiştir', sayfa: 104,
      sorular: [
        { no: '1', soru: 'Küçük kan dolaşımının amacı nedir?',
          cevap: 'Oksijen oranı azalmış, karbon dioksit oranı artmış kanı kalpten akciğerlere göndererek kanın <strong>oksijenle zenginleşmesini ve karbon dioksitten arınmasını</strong> sağlamaktır.' },
        { no: '2', soru: 'Hücrelerle kan arasındaki madde alışverişi hangi damarda gerçekleşir?',
          cevap: 'Atardamarlarla toplardamarları birbirine bağlayan ince yapılı <strong>kılcal damarlarda</strong> gerçekleşir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-106-107', sayfalar: [106, 107], guncelleme: G,
    konu: 'Bilgi kutusu: İbnü’n Nefîs, William Harvey ve kanın yapısı',
    giris: "Sayfa 106 ve 107'de küçük kan dolaşımını keşfeden İbnü'n Nefîs, William Harvey ve kanın yapısı (plazma, alyuvar, akyuvar, kan pulcukları) anlatılıyor. Aşağıda özeti ve pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'İbnü’n Nefîs (1213-1288) küçük kan dolaşımını keşfeden ilk bilim insanıdır; William Harvey (1628) kanın damarlarda dolaşımını açıklamıştır.',
      'Kan, sıvı kısım olan kan plazması ile üç kan hücresinden oluşur: alyuvar (kırmızı renk, O₂-CO₂ taşır), akyuvar (mikroplara karşı savunma), kan pulcukları (yaralanmada pıhtılaşma).',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Kan hücreleri ve bilim insanlarını pekiştir', sayfa: 107,
      sorular: [
        { no: '1', soru: 'Küçük kan dolaşımını ilk keşfeden ve çizimini yapan bilim insanı kimdir?',
          cevap: '<strong>İbnü’n Nefîs</strong>.' },
        { no: '2', soru: 'Alyuvar, akyuvar ve kan pulcuklarının görevleri nelerdir?',
          cevap: '<strong>Alyuvar:</strong> Oksijen ve karbon dioksit taşır. <strong>Akyuvar:</strong> Vücudu mikroplara karşı savunur. <strong>Kan pulcukları:</strong> Kanın pıhtılaşmasını sağlayarak kan kaybını önler.' },
      ],
    }],
  },
  {
    slug: 'sayfa-108', sayfalar: [108], guncelleme: G,
    konu: 'Etkinlik Noktası-7: Küçük ve büyük kan dolaşımı oyunu',
    giris: "Sayfa 108'de rol oynama tekniğiyle yapılan dolaşım oyunu etkinliğindeki kırmızı-mavi not kâğıtlarının anlamını ve küçük/büyük kan dolaşımı yolunu yazıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-7', baslik: 'Dolaşım yolu değerlendirmesi', sayfa: 108,
      sorular: [
        { no: '1', soru: 'Oyunda kullanılan kırmızı ve mavi not kâğıtları neleri temsil ediyor?',
          cevap: '<strong>Kırmızı not kâğıdı:</strong> Oksijen oranı yüksek (temiz) kanı · <strong>Mavi not kâğıdı:</strong> Oksijen oranı düşük, karbon dioksit oranı yüksek (kirli) kanı temsil eder.' },
        { no: '2', soru: 'Etkinlikte küçük ve büyük kan dolaşımının izlediği yol nasıldır?',
          cevap: `<ul>
<li><strong>Küçük kan dolaşımı:</strong> Kalp (sağ taraf, mavi kâğıt) → Akciğer atardamarı → Akciğerler (burada mavi kâğıt kırmızıyla değişir; kan oksijenlenir) → Akciğer toplardamarı → Kalp (sol taraf).</li>
<li><strong>Büyük kan dolaşımı:</strong> Kalp (sol taraf, kırmızı kâğıt) → Atardamar (aort) → Vücut organları / kılcal damarlar (burada kırmızı kâğıt maviyle değişir; oksijen hücrelere verilir, CO₂ alınır) → Toplardamar → Kalp (sağ taraf).</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-109', sayfalar: [109], guncelleme: G,
    konu: 'Kan Bağışının Toplum Açısından Önemi',
    giris: "Sayfa 109'da kan bağışında izlenen 4 adım anlatılıyor ve Duru'nun okulunda Türk Kızılay için yapılacak kan bağışı üzerine sorulan 5 tartışma sorusu cevaplanıyor.",
    konuOzeti: [
      '18-65 yaş arası, önemli sağlık problemi bulunmayan ve 50 kg üzerindeki her birey kan bağışçısı olabilir.',
      'Kan bağışında 4 adım: (1) Kayıt, (2) Doktor muayenesi, (3) Hijyenik kan alma, (4) İkram ve 10-15 dk istirahat.',
    ],
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Türk Kızılay ve kan bağışı soruları', sayfa: 109,
      sorular: [
        { no: '1', soru: '“Türk Kızılay” hakkında neler biliyorsunuz?', ornekCevap: true,
          cevap: 'Türk Kızılay; afetlerde, savaşlarda ve sağlık ihtiyaçlarında dil, din, ırk ayrımı gözetmeden insanlara yardım eden, ülkemizin ihtiyacı olan kanın gönüllü bağışçılardan karşılanıp hastanelere ulaştırılmasını sağlayan köklü bir insani yardım kuruluşudur.' },
        { no: '2', soru: 'Kan bağışı konusunda insanların dikkatini çekmede afişlerin nasıl bir etkisi olabilir?', ornekCevap: true,
          cevap: 'Görsel mesajlarla farkındalık oluşturur, 18-65 yaş ve 50 kg gibi temel şartları hatırlatır ve bir ünite kanın hayat kurtarabileceğini vurgulayarak insanları bağış yapmaya teşvik eder.' },
        { no: '3', soru: 'Afiş hazırlamak dışında başka neler yapılabilir?', ornekCevap: true,
          cevap: 'Okullarda ve mahallelerde bilgilendirme seminerleri, sosyal medya kampanyaları, kısa tanıtım videoları ve gönüllü kan bağışı günleri düzenlenebilir.' },
        { no: '4', soru: 'Kan bağışının toplumsal dayanışma üzerindeki etkisi nedir?', ornekCevap: true,
          cevap: 'Hiç tanımadığımız insanların hayatını kurtarmaya imkân tanıyarak toplumda yardımlaşma, merhamet ve birlik duygusunu güçlendirir.' },
        { no: '5', soru: 'Düzenli kan bağışında bulunmak ülkemizin sağlık sistemine nasıl katkıda bulunur?', ornekCevap: true,
          cevap: 'Hastanelerin ve acil servislerin kan stoklarının sürekli hazır kalmasını sağlar; ameliyatlarda, kazalarda ve kronik kan hastalıklarında tedavinin gecikmesini önler.' },
      ],
    }],
  },
  {
    slug: 'sayfa-110-112', sayfalar: [110, 111, 112], guncelleme: G,
    konu: 'Etkinlik Noktası-8 (Altı Şapka), Kan ve Organ Bağışı Performans Görevi',
    giris: "Sayfa 110, 111 ve 112'de altı şapkalı düşünme tekniğiyle kan bağışı değerlendirmesi, kan ve organ bağışı koşulları ile gönüllü bağışçılar afiş çalışması yer alıyor.",
    konuOzeti: [
      'Kan bağışı: 18-65 yaş ve 50 kg üstü sağlıklı bireyler yapabilir; kadınlar 4 ayda bir, erkekler 3 ayda bir kan verebilir.',
      'Organ bağışı: 18 yaşından büyük ve akli dengesi yerinde olan herkes organlarını bağışlayabilir. Organ naklinde öncelik kan/doku uyumu ve tıbbi aciliyettedir.',
    ],
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-8', baslik: 'Kan bağışı değerlendirme soruları', sayfa: 111,
        sorular: [
          { no: '1', soru: 'Kan bağışının toplumsal dayanışma açısından önemine ilişkin geçerli fikirler nelerdir?', ornekCevap: true,
            cevap: 'Kan, laboratuvarda üretilemeyen ve yalnızca insandan insana verilebilen hayati bir sıvıdır. Düzenli bağış toplumda yardımlaşmayı pekiştirir ve acil durumlarda kimsenin çaresiz kalmamasını sağlar.' },
          { no: '2', soru: 'Toplumsal dayanışma açısından kan bağışını artırmak için neler yapılmalıdır?', ornekCevap: true,
            cevap: 'Yanlış korkular bilimsel bilgilerle giderilmeli, kan bağışı noktalarına ulaşım kolaylaştırılmalı, okullarda ve iş yerlerinde düzenli kan bağışı kampanyaları yapılmalıdır.' },
        ],
      },
      {
        tur: 'Performans Görevi', baslik: 'Gönüllü Bağışçılar İş Başında afiş taslağı', sayfa: 112,
        sorular: [
          { no: 'Afiş', soru: 'Kan ve organ bağışı afişinde hangi slogan ve bilgilere yer verilebilir?', ornekCevap: true,
            cevap: '<strong>Slogan önerisi:</strong> "Bir Damla Kan, Bir Yeni Hayat! Bağışla, Yaşat."<br><strong>Bilgiler:</strong> 18-65 yaş, 50 kg üstü herkes kan bağışçısı olabilir; organ bağışı için 18 yaşını doldurmak yeterlidir. Bağışlanan kan ve organlar hiçbir ayrım gözetilmeden tıbbi uyuma göre hayat kurtarır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-113-115', sayfalar: [113, 114, 115], guncelleme: G,
    konu: 'Dolaşım Sisteminin Sağlığı (Etkinlik Noktası 9-10 ve Performans Görevi)',
    giris: "Sayfa 113, 114 ve 115'te çok yağlı ve tuzlu beslenen Mehmet'in yaşadığı damar rahatsızlığı üzerinden dolaşım sistemini koruma yollarını ve günlük yaşam alışkanlıklarımızı değerlendiriyoruz.",
    konuOzeti: [
      'Çocuklar günde 8-10 saat, yetişkinler 7-9 saat uyumalı; yeterli su içmeli; sebze, meyve, tam tahıl ve sağlıklı yağlar tüketip aşırı tuz/şekerden kaçınmalıdır.',
      'Düzenli spor kan dolaşımını hızlandırır, uzun süre ekran başında hareketsiz kalmak dolaşımı olumsuz etkiler.',
    ],
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-9', baslik: 'Mehmet’in dolaşım sağlığı', sayfa: 113,
        sorular: [
          { no: '1', soru: 'Mehmet dolaşım sistemi rahatsızlıkları yaşamamak için başka neler yapmalıdır?', ornekCevap: true,
            cevap: 'Düzenli uyumalı, stres ve sigara/alkol gibi zararlı alışkanlıklardan uzak durmalı, ekran başında uzun süre hareketsiz kalmayıp yürüyüş yapmalıdır.' },
          { no: '2', soru: 'Mehmet’in yaşadığı damar rahatsızlığı diğer organ ve sistemlerini nasıl etkiler?',
            cevap: 'Dolaşım sistemi tüm organlara oksijen ve besin taşır. Damarların daralması veya kan akışının bozulması beyin, kalp, böbrek ve kaslar gibi diğer organların yeterince beslenememesine yol açar.' },
          { no: '3', soru: 'Bu rahatsızlık sosyal hayatını nasıl etkilemiş olabilir?', ornekCevap: true,
            cevap: 'Baş ağrısı ve yorgunluk nedeniyle arkadaşlarıyla vakit geçirmekte, oyun oynamakta ve günlük işlerine odaklanmakta zorlanmış olabilir.' },
          { no: '4', soru: 'Dolaşım sistemi sağlığına dikkat edilmemesi durumunda ne tür sağlık sorunları yaşanabilir?',
            cevap: 'Yüksek tansiyon, damar tıkanıklığı, kalp ritim bozukluğu, kalp krizi ve inme gibi ciddi rahatsızlıklar yaşanabilir.' },
        ],
      },
      {
        tur: 'Performans & Etkinlik 10', baslik: 'Dolaşım sağlığı raporu ve yaşam değişiklikleri', sayfa: 115,
        sorular: [
          { no: 'Değerlendirme', soru: 'Dolaşım sistemi sağlığını korumak için hayatımızda ne gibi değişiklikler yapmalıyız?', ornekCevap: true,
            cevap: 'Günde 8-10 saat uyumalı, hazır ve aşırı tuzlu/yağlı gıdaları azaltmalı, her gün en az 1,5-2 litre su içmeli, ekran süresini sınırlayıp düzenli yürüyüş veya spor yapmalıyız.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-116', sayfalar: [116], guncelleme: G,
    konu: 'Neler Öğrendik? Dolaşım dallanmış ağacı (A) ve kan bağışı öyküsü (B)',
    giris: "Sayfa 116'da 2. bölüm sonu değerlendirmesi olan tanılayıcı dallanmış ağacı (A) ve Özgür ile annesinin Kızılay kan bağışı öyküsüyle ilgili soruyu (B) cevaplıyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · A', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 116,
        sorular: [
          { no: 'A', soru: 'İfadelerin doğru/yanlış yönlerini izleyerek hangi çıkışa ulaşılır?',
            cevap: '<strong>5. Çıkış</strong>',
            aciklama: '1. ifade: "Kalp, yalnızca oksijen oranı yüksek kanı pompalar." → <strong>Y</strong> (kalbin sağ tarafı oksijen oranı düşük kanı akciğerlere pompalar). 2. ifade: "Organ bağışı yapmak gönüllülük esasına dayanır." → <strong>D</strong>. 3. ifade: "Sigara ve alkol tüketimi kan damarlarına zarar verir." → <strong>D</strong>. Bu yol <strong>5. Çıkış</strong>’a çıkar.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Kan bağışının birey ve toplum açısından önemi', sayfa: 116,
        sorular: [
          { no: 'B', soru: 'Örnek olaydan yola çıkarak kan bağışının birey ve toplum açısından önemi hakkında neler söylenebilir?', ornekCevap: true,
            cevap: 'Kan bağışı hem bağışçıyı hem de toplumu yakından ilgilendiren hayati bir yardımlaşma örneğidir. Birey açısından başkasına umut olmanın verdiği mutluluğu ve sorumluluk bilincini geliştirir. Toplum açısından ise stokların azaldığı durumlarda hastaların tedavisini güvence altına alır ve toplumsal dayanışmayı büyütür.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-117', sayfalar: [117], guncelleme: G,
    konu: 'Solunum Sistemi: Defne’nin sahne heyecanı ve nefes kontrolü',
    giris: "Sayfa 117'de tiyatro sahnesine çıkarken heyecanlanan Defne'nin neden nefes almakta zorlandığını ve solunum hızlanınca vücutta oluşan değişiklikleri açıklıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Heyecan ve solunum hızlanması', sayfa: 117,
      sorular: [
        { no: '1', soru: 'Defne sahneye ilk çıktığında nefes alıp vermekte neden zorlanmış olabilir?',
          cevap: 'Sahne heyecanı nedeniyle kalp atışı ve solunumu hızlanmış, kısa ve yüzeysel nefes almaya başladığı için nefes kontrolünü kaybetmiştir.' },
        { no: '2', soru: 'Defne’nin solunumunun hızlanmasıyla vücudunda ne gibi değişiklikler olabilir?',
          cevap: 'Kalp atışı hızlanır, göğüs ve karın daha hızlı inip kalkar, baş dönmesi veya terleme hissedilebilir. Burundan yavaş ve derin nefes alıp tutarak verince kalp atışı ve solunum yeniden dengelenir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-118-120', sayfalar: [118, 119, 120], guncelleme: G,
    konu: 'Solunum Sistemi Organları, Analoji (Etkinlik 11-12) ve Maket',
    giris: "Sayfa 118, 119 ve 120'de doğru nefes alma yöntemi, solunum sistemi organlarının sırası, günlük hayat analojileri ve solunum maketi performans görevi yer alıyor.",
    konuOzeti: [
      'Doğru nefes almada göğüs kafesi yerine diyafram kullanılır: burundan nefes alırken karın şişirilir, 3-4 saniye tutulur ve yavaşça verilir.',
      'Solunum sistemi ağaçla benzetilebilir: gövde = soluk borusu, dallar = bronşlar, yapraklar = alveoller.',
    ],
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-11', baslik: 'Solunum sistemi yapı ve organları', sayfa: 118,
        sorular: [
          { no: '1', soru: 'Solunum sistemini oluşturan yapı ve organları sırasıyla yazınız.',
            cevap: '<strong>Burun → Yutak → Gırtlak → Soluk borusu → Akciğerler</strong> (bronşlar, bronşçuklar ve alveoller).' },
          { no: '2', soru: 'Bu yapı ve organların görevlerini özetleyiniz.',
            cevap: '<strong>Burun:</strong> Havayı ısıtır, nemlendirir ve temizler. <strong>Yutak:</strong> Havayı gırtlağa iletir. <strong>Gırtlak:</strong> Ses tellerini barındırır, havayı soluk borusuna geçirir. <strong>Soluk borusu:</strong> Kıkırdak halkalı yapısıyla havayı akciğerlere taşır. <strong>Akciğerler:</strong> İçindeki alveoller aracılığıyla kana oksijen verir, kandan karbon dioksiti alır.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-12 & Maket', baslik: 'Solunum sistemi analojileri ve maket önerisi', sayfa: 119,
        sorular: [
          { no: 'Analojiler', soru: 'Solunum sistemi yapı ve organları için hangi günlük hayat analojileri kurulabilir?', ornekCevap: true,
            cevap: `<ul>
<li><strong>Burun:</strong> Tozları tutan, havayı ısıtıp nemlendiren <em>klima filtresi</em>.</li>
<li><strong>Yutak:</strong> İki yolu (yemek ve hava yolunu) düzenleyen <em>kavşak</em>.</li>
<li><strong>Gırtlak:</strong> İçindeki teller titreştiğinde ses çıkaran <em>müzik kutusu</em>.</li>
<li><strong>Soluk borusu ve bronşlar:</strong> Havanın geçtiği <em>havalandırma borusu / ağaç gövdesi ve dalları</em>.</li>
<li><strong>Alveoller:</strong> Hava ile kanın gaz takası yaptığı <em>üzüm salkımları / ağaç yaprakları</em>.</li>
<li><strong>Maket önerisi (s.120):</strong> Pet şişe (göğüs boşluğu), Y şeklinde pipet (soluk borusu ve bronşlar), iki küçük balon (akciğerler) ve şişenin altına gerilen kesik büyük balon (diyafram).</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-121-122', sayfalar: [121, 122], guncelleme: G,
    konu: 'Bilgi kutusu: Solunum organları, alveoller, soluk alma ve verme',
    giris: "Sayfa 121 ve 122'de solunum organları, bronş-bronşçuk-alveol yapısı ile soluk alma-verme mekanizması anlatılıyor. Sayfa 122'deki etkin olan organ sırası sorusu ve pekiştirme alıştırmalarını aşağıda bulabilirsiniz.",
    konuOzeti: [
      'Soluk alma: Diyafram kası kasılır ve düzleşir, kaburga kasları kasılır, göğüs boşluğu genişler, akciğerlerin hacmi artar ve hava içeri dolar.',
      'Soluk verme: Diyafram kası gevşer ve kubbeleşir, kaburga kasları gevşer, göğüs boşluğu daralır, akciğerlerin hacmi azalır ve hava dışarı atılır.',
      'Alveoller etrafı kılcal damarlarla çevrili hava keseleridir; oksijenin kana, karbon dioksidin havaya geçtiği yerdir.',
    ],
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Soluk alıp verirken etkin olan yapı ve organlar', sayfa: 122,
      sorular: [
        { no: '1', soru: 'Soluk alıp verirken hangi yapı ve organlar sırasıyla etkindir?',
          cevap: '<strong>Soluk alırken:</strong> Diyafram ve kaburga kaslarının kasılmasıyla hava sırasıyla <strong>Burun → Yutak → Gırtlak → Soluk borusu → Bronşlar → Bronşçuklar → Alveoller</strong> yolunu izler.<br><strong>Soluk verirken:</strong> Kaslar gevşer ve hava ters sırayla <strong>Alveoller → Bronşçuklar → Bronşlar → Soluk borusu → Gırtlak → Yutak → Burun</strong> yoluyla dışarı çıkar.' },
        { no: '2', soru: 'Havadaki oksijenin kana, kandaki karbon dioksidin havaya geçtiği yapı hangisidir?',
          cevap: 'Akciğerlerdeki bronşçukların ucunda bulunan <strong>alveoller</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-123-125', sayfalar: [123, 124, 125], guncelleme: G,
    konu: 'Solunum Sisteminin Sağlığı (Etkinlik Noktası 13-14 ve Performans)',
    giris: "Sayfa 123, 124 ve 125'te hava kirliliği nedeniyle nefes darlığı yaşayan Elif'in durumu (Etkinlik 13) ve solunum sağlığını koruma yolları (Performans Görevi ve Etkinlik 14) değerlendiriliyor.",
    konuOzeti: [
      'Aşırı kilodan kaçınmak ve dengeli beslenmek diyafram hareketini kolaylaştırır.',
      'Temiz havada spor yapmak akciğerleri ve solunum kaslarını güçlendirir; kapalı alanlar düzenli havalandırılmalıdır.',
    ],
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-13', baslik: 'Elif ve hava kirliliği', sayfa: 123,
        sorular: [
          { no: '1', soru: 'Hava kirliliği Elif’in akciğerlerini nasıl etkilemiştir?',
            cevap: 'Egzoz gazları ve fabrika dumanlarındaki zararlı maddeler solunum yollarını ve akciğerlerdeki hava keseciklerini tahriş etmiş; oksijen alımını zorlaştırarak öksürük ve nefes darlığına neden olmuştur.' },
          { no: '2', soru: 'Elif ve ailesi başka bir yere taşınma dışında hangi çözüm yollarını deneyebilir?', ornekCevap: true,
            cevap: 'Evlerini trafiğin yoğun olmadığı saatlerde havalandırabilir, kapalı alanda hava temizleyici veya nemlendirici kullanabilir, hafta sonları orman/park gibi temiz havalı yerlerde vakit geçirebilir ve yoğun kirli günlerde maske takabilirler.' },
          { no: '3', soru: 'Hava kirliliğine karşı bireysel ve toplumsal olarak alınabilecek önlemler nelerdir?', ornekCevap: true,
            cevap: '<strong>Bireysel:</strong> Toplu taşıma veya bisiklet kullanmak, enerji tasarrufu yapmak. <strong>Toplumsal:</strong> Fabrika bacalarına filtre takılmasını denetlemek, yeşil alanları artırmak, yenilenebilir enerjiye geçmek ve elektrikli araçları yaygınlaştırmak.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-14', baslik: 'Solunum sağlığı için yaşam değişiklikleri', sayfa: 125,
        sorular: [
          { no: 'Değerlendirme', soru: 'Solunum sistemi sağlığını korumak için hayatımızda ne gibi değişiklikler yapmalıyız?', ornekCevap: true,
            cevap: 'Ağız yerine burundan nefes almaya özen göstermeli, odamızı her gün havalandırmalı, tozlu ortamlarda maske takmalı, sigara dumanından uzak durmalı ve düzenli açık hava yürüyüşü yapmalıyız.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-126-127', sayfalar: [126, 127], guncelleme: G,
    konu: 'Bağımlılığın İnsan Sağlığına Etkisi, Yeşilay ve Farkındalık Görevi',
    giris: "Sayfa 126 ve 127'de bağımlılığın fiziksel-sosyal etkileri, Yeşilay (Hilâl-i Ahdar), Yeşil Dedektör ve ALO 171 anlatılıyor. Tartışma sorularını ve farkındalık performans görevi önerisini aşağıda bulabilirsiniz.",
    konuOzeti: [
      'Yeşilay 5 Mart 1920’de Dr. Mazhar Osman Uzman ve arkadaşları tarafından Hilâl-i Ahdar adıyla kuruldu; 1-7 Mart Yeşilay Haftasıdır.',
      'Sağlık Bakanlığı uygulamaları: YEDAM (Yeşilay Danışmanlık Merkezi), Yeşil Dedektör (dumansız hava sahası ihbarı) ve ALO 171 Sigara Bırakma Danışma Hattı.',
    ],
    etkinlikler: [{
      tur: 'Bağımlılıkla Mücadele', baslik: 'Tartışma ve farkındalık çalışmaları', sayfa: 126,
      sorular: [
        { no: '1', soru: 'Bağımlı bireylerin yaşadığı fiziksel, ruhsal ve sosyal sorunlar nelerdir?',
          cevap: '<strong>Fiziksel:</strong> Solunum ve dolaşım sistemi hastalıkları, organ hasarı ve bağışıklık zayıflığı. <strong>Ruhsal:</strong> Kaygı, öfke, mutsuzluk ve odaklanma güçlüğü. <strong>Sosyal:</strong> Aile ve arkadaş ilişkilerinin bozulması, okul veya iş başarısının düşmesi.' },
        { no: '2', soru: 'Bağımlılığın etkilerini azaltmak ve farkındalık oluşturmak için neler yapılabilir?', ornekCevap: true,
          cevap: 'Okullarda Yeşilay kulüpleriyle broşür ve afişler hazırlanabilir, spor ve sanat etkinlikleriyle gençlerin sağlıklı uğraşlar edinmesi desteklenebilir, ALO 171 ve YEDAM gibi ücretsiz destek hatları tanıtılabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-128', sayfalar: [128], guncelleme: G,
    konu: 'Neler Öğrendik? Solunum dallanmış ağacı (A), D/Y (B) ve davranışlar (C)',
    giris: "Sayfa 128'de 3. bölüm sonu değerlendirmesini çözüyoruz: tanılayıcı dallanmış ağaç (A), 6 adet Doğru/Yanlış sorusu (B) ve solunum sağlığı için doğru davranışlar (C).",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · A', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 128,
        sorular: [
          { no: 'A', soru: 'İfadelerin doğru/yanlış yönlerini izleyerek hangi çıkışa ulaşılır?',
            cevap: '<strong>4. Çıkış</strong>',
            aciklama: '1. ifade: "Akciğerler sağ ve sol olmak üzere iki parçadan oluşur." → <strong>D</strong>. 2. ifade: "Tütün ürünleri sadece solunum sistemi sağlığına zarar verir." → <strong>Y</strong> (dolaşım başta olmak üzere diğer sistemlere de zarar verir). 3. ifade: "Kaburga kasları nefes alırken gevşer, nefes verirken kasılır." → <strong>Y</strong> (nefes alırken kasılır, nefes verirken gevşer). Bu yol <strong>4. Çıkış</strong>’a ulaşır.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Doğru / Yanlış ifadeleri', sayfa: 128,
        sorular: [
          { no: 'I', soru: 'Tütün ürünlerinden uzak durmalıyız.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'II', soru: 'Güzel kokan kimyasal maddeleri rahatlıkla koklayabiliriz.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Hoş kokulu olsalar bile kimyasal maddeler solunum yollarına zarar verebileceğinden doğrudan koklanmamalıdır.' },
          { no: 'III', soru: 'Ağızdan nefes alıp vermeliyiz.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Havayı ısıttığı, nemlendirdiği ve temizlediği için <strong>burundan</strong> nefes alıp vermeliyiz.' },
          { no: 'IV', soru: 'Açık ve temiz havada yürüyüş yaparak bol oksijen almalıyız.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'V', soru: 'Tozlu ortamlarda akciğerlerimizi korumak için maske kullanmalıyız.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'VI', soru: 'Uzun süre kaldığımız kapalı ortamları belirli aralıklarla havalandırmalıyız.', cevap: '<strong>D (Doğru)</strong>' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · C', baslik: 'Solunum sağlığı davranışları', sayfa: 128,
        sorular: [
          { no: 'C', soru: 'Solunum sisteminizin sağlığını olumsuz etkileyen davranışlarınızı belirleyerek doğrularını yazınız.', ornekCevap: true,
            cevap: `<ul>
<li><em>Yanlış:</em> Kapalı sınıfta/odada uzun süre cam açmadan oturmak → <em>Doğrusu:</em> Ortamı düzenli havalandırmak.</li>
<li><em>Yanlış:</em> Koşarken veya soğuk havada ağızdan nefes almak → <em>Doğrusu:</em> Burundan derin ve düzenli nefes almak.</li>
<li><em>Yanlış:</em> Hareketsiz kalmak → <em>Doğrusu:</em> Açık havada düzenli yürüyüş ve egzersiz yapmak.</li>
</ul>` },
        ],
      },
    ],
  },
];
