import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 4. Tema: Dönüşüm (sayfa 202-217): yansıma dönüşümü, orta dikme ve açıortay inşası.
 * Şekillerin köşe koordinatları PDF vektörlerinden ızgara birimine çevrildi; görüntüler Yansima bileşeninde hesaplanır.
 * Gizli simetri soruları (s. 206, 217) köşe koordinatlarıyla yansıma/dönme uyumu hesaplanarak kontrol edildi.
 */
const G = '2026-12-05';

type N = [number, number];
/** a'dan b'ye, çapın (-uy, ux) yönündeki tarafında yarım daire köşeleri. */
function yarimDaire(a: N, b: N, adim = 14): N[] {
  const c: N = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const r = Math.hypot(a[0] - c[0], a[1] - c[1]);
  const u: N = [(a[0] - c[0]) / r, (a[1] - c[1]) / r];
  const v: N = [-u[1], u[0]];
  return Array.from({ length: adim + 1 }, (_, i) => {
    const t = (Math.PI * i) / adim;
    return [c[0] + r * (Math.cos(t) * u[0] + Math.sin(t) * v[0]), c[1] + r * (Math.cos(t) * u[1] + Math.sin(t) * v[1])] as N;
  });
}

const OZ_YANSIMA = 'Şeklin her köşesinden simetri doğrusuna dik bir doğru çizilir. Köşenin doğruya olan uzaklığı kadar doğrunun öbür tarafında ölçülerek görüntü köşesi işaretlenir. Görüntü köşeleri aynı sırayla birleştirilir. Mavi şekil verilen, turuncu (kesikli) şekil görüntüsüdür.';

export const sayfalar202_217: CevapSayfasi[] = [
  {
    slug: 'sayfa-202', sayfalar: [202], guncelleme: G,
    konu: 'Neler Biliyoruz? Şekillerin yatay ve dikey doğrulara göre simetrisi',
    giris: "Sayfa 202'de kareli ve noktalı kâğıt üzerindeki altı şeklin dikey veya yatay doğruya göre simetriğini çiziyoruz. Her şeklin görüntüsünü kendi çizimimizle gösterdik.",
    etkinlikler: [{
      tur: 'Neler Biliyoruz?', baslik: 'Simetri çizimi', sayfa: 202,
      sorular: [
        { no: 'a-e', soru: 'Şekillerin verilen yatay veya dikey doğrulara göre simetriklerini çiziniz.',
          cevap: 'Her köşe, simetri doğrusuna olan uzaklığı korunarak doğrunun öbür tarafına taşınır. Dikey doğruda yukarı-aşağı konum, yatay doğruda sağ-sol konum değişmez. Çizimler aşağıdadır.',
          aciklama: OZ_YANSIMA,
          yansima: [
            { baslik: 'a)', en: 16, boy: 10, izgara: 'nokta', dogru: [8, 0, 8, 10], sekiller: [[[5, 2], [1, 3], [3, 7], [5, 7]]] },
            { baslik: 'b)', en: 14, boy: 9, dogru: [7, 0, 7, 9], sekiller: [[[13, 3], [13, 5], [11, 7], [9, 5], [11, 5]]] },
            { baslik: 'c)', en: 14, boy: 14, dogru: [0, 7, 14, 7], sekiller: [[[7, 1], [9, 4], [7, 5], [5, 4]]] },
            { baslik: 'ç)', en: 17, boy: 16, izgara: 'nokta', dogru: [0, 8, 17, 8], sekiller: [[[5, 8], [11, 8], [13, 10], [11, 12], [5, 12]]] },
            { baslik: 'd)', en: 16, boy: 10, izgara: 'nokta', dogru: [8, 0, 8, 10], sekiller: [[[3, 3], [5, 5], [4, 7], [2, 7], [1, 5]]] },
            { baslik: 'e)', en: 14, boy: 9, dogru: [7, 0, 7, 9], sekiller: [[[12, 2], [13, 7], [10, 6]]] },
          ] },
      ],
    }],
  },
  {
    slug: 'sayfa-203', sayfalar: [203], guncelleme: G,
    konu: 'Başlayalım: Doğruya göre simetrik harf, sayı, doğa ve sanat görselleri',
    giris: "Sayfa 203'te harf, sayı ve desenlerden hangilerinin bir doğruya göre simetrik olduğunu buluyor; kelebek, kar tanesi gibi doğa ve sanat görsellerini eşlik, eşit uzaklık ve yön özelliklerine göre açıklıyor ve aynadaki görüntüyü yorumluyoruz.",
    etkinlikler: [{
      tur: 'Başlayalım', baslik: 'Simetriyi fark etme', sayfa: 203,
      sorular: [
        { no: '1a', soru: 'Doğruya göre simetrik olan görsellerin numaraları nelerdir?',
          cevap: '<strong>2, 3 ve 4.</strong>',
          aciklama: '2 (rakam 3) yatay bir doğruya göre simetriktir. 3 (iç içe çemberlerden oluşan desen) ve 4 (kesişen iki daireden oluşan şekil) hem yatay hem dikey doğruya göre simetriktir. 1 (S harfi) ve 5 (dönerek dizilmiş renkli yapraklar) herhangi bir doğruya göre katlandığında üst üste gelmez; bu şekiller yalnızca döndürmeye göre kendisiyle çakışır.' },
        { no: '1b', soru: 'Doğruya göre simetrik birer harf, sayı ve logo çiziniz.', ornekCevap: true,
          cevap: 'Harf: <strong>A, H, M, T, V</strong> (dikey doğruya göre) ya da <strong>B, C, D, E</strong> (yatay doğruya göre). Sayı: <strong>8, 0, 3</strong>. Logo: kalp, yıldız ya da bir zeytin dalı gibi ortadan bölündüğünde iki yarısı aynı olan bir şekil.' },
        { no: '2', soru: 'Doğa ve sanat görsellerinden hangileri doğruya göre simetriktir? Açıklayınız.',
          cevap: '<strong>Dört görselin dördü de</strong> doğruya göre simetriktir: kelebek (dikey doğru), geometrik mozaik (dikey, yatay ve köşegen doğrular), kar tanesi (6 farklı doğru) ve göldeki yansımasıyla ağaç (yatay doğru, su yüzeyi).',
          aciklama: 'Simetri doğrusunun iki yanındaki parçalar eştir (eşlik). Karşılıklı noktalar doğruya eşit uzaklıktadır (eşit uzaklık). Görüntü ters yöne bakar; sağ kanat sol kanadın ayna görüntüsüdür (yön).' },
        { no: '3', soru: 'Nesnenin ve aynadaki görüntüsünün aynaya uzaklıkları hakkında ne düşünüyorsunuz?',
          cevap: 'Nesne ve görüntüsü aynaya <strong>eşit uzaklıktadır</strong>. Görüntü nesneyle aynı büyüklüktedir ama yönü terstir. Ayna, nesne ile görüntüsü arasındaki simetri doğrusu gibidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-204-205', sayfalar: [204, 205], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 1-2: Nokta, doğru parçası ve çokgenlerin yansıması, simetri doğruları',
    giris: "Sayfa 204-205'te bir noktanın, doğru parçasının ve çokgenlerin verilen doğrulara göre yansımasını gönye ve cetvelle çiziyor, simetri doğrusunun karşılıklı noktaları dik ortaladığını keşfediyor ve hangi çokgenlerin simetri doğrusu olduğunu buluyoruz.",
    konuOzeti: [
      'Bir noktanın veya şeklin bir doğruya göre simetrisine yansıma dönüşümü altındaki görüntüsü denir.',
      'Simetri doğrusu, karşılıklı simetrik noktaları birleştiren doğru parçalarını dik ortalar.',
      'Bir şekil ile yansıma dönüşümü altındaki görüntüsü eştir.',
    ],
    etkinlikler: [
      {
        tur: 'Katıl-Uygula-Keşfet 1', baslik: 'Yansıma dönüşümü altındaki görüntüler', sayfa: 204,
        sorular: [
          { no: '1', soru: 'Nokta, doğru parçası ve çokgenlerin görüntülerini nasıl çizebilirsiniz?',
            cevap: 'Her köşeden (ya da noktadan) gönyeyle simetri doğrusuna dik çizilir. Köşenin doğruya uzaklığı cetvelle ölçülür ve aynı uzaklık doğrunun diğer tarafında işaretlenir. Bulunan görüntü noktaları aynı sırayla birleştirilir.' },
          { no: '2', soru: 'Görüntüleri gönye ve cetvelle çiziniz.',
            cevap: 'Görüntüler aşağıda gösterilmiştir. a\'da yalnızca M noktası, b\'de KL doğru parçası, c-e\'de çokgenler yansıtılmıştır.',
            aciklama: OZ_YANSIMA,
            yansima: [
              { baslik: 'a) M noktası', en: 9, boy: 8, izgara: 'nokta', dogru: [9, 0, 1, 8], sekiller: [[[8, 7]]], etiketler: [['M']] },
              { baslik: 'b) KL doğru parçası', en: 10, boy: 10, izgara: 'yok', dogru: [0, 5.25, 10, 5.25], sekiller: [[[2, 7.25], [7.75, 7.25]]], etiketler: [['K', 'L']] },
              { baslik: 'c)', en: 10, boy: 10, izgara: 'yok', dogru: [0, 5.25, 10, 5.25], sekiller: [[[2, 5.25], [6, 2], [7.75, 5.25]]] },
              { baslik: 'ç)', en: 10, boy: 10, izgara: 'yok', dogru: [5, 0, 5, 10], sekiller: [[[0.5, 3.25], [3, 4.75], [3, 8], [0.5, 8]]] },
              { baslik: 'd)', en: 10, boy: 10, dogru: [0, 10, 10, 0], sekiller: [[[6, 7], [8, 6], [9, 8], [8, 9], [6, 9]]] },
              { baslik: 'e)', en: 11, boy: 10, izgara: 'yok', dogru: [8, 0, 2, 9.75], sekiller: [[[0.5, 3.5], [5, 1.5], [2.5, 4.75]]] },
            ] },
          { no: '3', soru: 'Simetri aynası veya asetat kâğıdıyla çizimlerinizi kontrol ediniz.', ornekCevap: true,
            cevap: 'Ayna doğrunun üzerine konduğunda aynadaki görüntü çizdiğiniz şekille tam çakışmalıdır. En sık yapılan hatalar: köşeyi doğruya dik olmayan bir yönde taşımak, uzaklığı yanlış ölçmek ya da eğik doğrularda köşeyi yatay/dikey olarak taşımaktır.' },
          { no: '4', soru: 'Karşılıklı noktaları birleştiren doğru parçaları ile simetri doğrusu arasındaki ilişki nedir?',
            cevap: 'Karşılıklı noktaları birleştiren doğru parçalarının hepsi simetri doğrusuna <strong>diktir</strong> ve simetri doğrusu bu parçaları <strong>tam ortasından</strong> keser. Yani simetri doğrusu bu parçaları <strong>dik ortalar</strong>. Bu parçalar birbirine de paraleldir.' },
          { no: '5', soru: 'Şekiller ile görüntülerinin özelliklerini karşılaştırınız.',
            cevap: 'Şekil ve görüntüsü <strong>eştir</strong>: karşılık gelen kenar uzunlukları ve açı ölçüleri aynıdır; alanları ve çevreleri eşittir. Görüntünün <strong>yönü terstir</strong>; şekil doğrunun bir tarafındayken görüntü öbür tarafındadır. Doğru üzerindeki noktalar yerinde kalır.' },
        ],
      },
      {
        tur: 'Katıl-Uygula-Keşfet 2', baslik: 'Simetri doğruları nerede?', sayfa: 205,
        sorular: [
          { no: '1', soru: 'Hangi şekiller simetriktir, simetri doğruları nelerdir?',
            cevap: `<ul>
<li><b>İkizkenar üçgen:</b> 1 simetri doğrusu. Tepe köşesinden tabanın orta noktasına inen dikmedir.</li>
<li><b>Çeşitkenar üçgen:</b> simetri doğrusu yoktur.</li>
<li><b>Düzgün beşgen:</b> 5 simetri doğrusu. Her biri bir köşeden karşı kenarın orta noktasına gider.</li>
<li><b>Yarım daire:</b> 1 simetri doğrusu. Çapı merkezden dik kesen doğrudur.</li>
<li><b>Paralelkenar:</b> simetri doğrusu yoktur (komşu kenarları eşit olmadığı için).</li>
</ul>
Birden fazla simetri doğrusu olan şekil <strong>düzgün beşgendir</strong>.`,
            aciklama: 'Çizilen doğrular simetri doğrusudur, çünkü gönyeyle kontrol edildiğinde karşılıklı köşeleri birleştiren doğru parçalarını dik keser ve cetvelle ölçüldüğünde bu parçaları iki eş parçaya ayırır. Paralelkenarda ve çeşitkenar üçgende böyle bir doğru bulunamaz.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-206', sayfalar: [206], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 3: Gizlenmiş bir simetri doğrusu var mı?',
    giris: "Sayfa 206'da birbirine eş iki üçgen ve iki dörtgenin bir doğruya göre simetrik olup olmadığını, karşılıklı köşeleri birleştiren doğru parçalarının paralelliğine ve orta noktalarına bakarak inceliyoruz.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 3', baslik: 'Gizli simetri doğrusu', sayfa: 206,
      sorular: [
        { no: '1', soru: 'Eş şekiller bir doğruya göre simetrik midir?',
          cevap: '<strong>Üçgenler simetrik değildir; dörtgenler (kareler) simetriktir.</strong> İkinci üçgen birinciyi döndürerek elde edilmiştir; köşelerinin dolaşım yönü aynıdır. Yansımada ise yön ters döner. Kareler arasında ise bir simetri doğrusu bulunur.' },
        { no: '2', soru: 'Karşılıklı köşeleri birleştiren doğru parçalarını çizip inceleyiniz.',
          cevap: 'Üçgenlerde karşılıklı köşeleri birleştiren doğru parçaları <strong>birbirine paralel değildir</strong>; bu yüzden aralarında bir simetri doğrusu olamaz. Karelerde ise bu doğru parçaları <strong>paraleldir</strong> ve orta noktaları aynı doğru üzerindedir; bu doğru simetri doğrusudur.' },
        { no: '3', soru: 'Simetri doğrusunu gönye ve cetvelle nasıl çizersiniz?',
          cevap: 'Karşılıklı iki köşeyi birleştiren doğru parçasının orta noktasını cetvelle bulun. Gönyeyle bu noktadan doğru parçasına dik bir doğru çizin. Aynısını başka bir köşe çifti için yapın; iki dik doğru üst üste geliyorsa simetri doğrusu bulunmuştur. Simetri aynasını bu doğruya koyduğunuzda kareler çakışır.' },
        { no: '4', soru: 'Karşılıklı noktaları birleştiren doğru parçaları her zaman simetri doğrusuna dik midir ve doğru onları ortalar mı?',
          cevap: '<strong>Evet, her zaman.</strong> Yansımada her nokta, simetri doğrusuna dik olarak ve eşit uzaklıkta taşınır. Bu yüzden simetri doğrusu, karşılıklı noktaları birleştiren tüm doğru parçalarını dik ortalar. Bu parçalar paralel değilse şekiller bir doğruya göre simetrik olamaz.' },
      ],
    }],
  },
  {
    slug: 'sayfa-207', sayfalar: [207], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 1: Halı ve kilim desenlerinde yansıma',
    giris: "Sayfa 207'de Balıkesir'in Yağcı Bedir ve Hakkâri'nin Gülsarya kilimlerinin desenlerini yansıma dönüşümü açısından karşılaştırıyor ve kendi desenimizi tasarlıyoruz.",
    konuOzeti: ['Simetri mimaride, sanatta, doğada ve mühendislikte denge ve estetik için kullanılır.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 1', baslik: 'Kilim desenleri', sayfa: 207,
      sorular: [
        { no: 'a', soru: 'Halı ve kilim desenlerinin değişiklik göstermesinin sebebi ne olabilir?', ornekCevap: true,
          cevap: 'Her yörenin kültürü, inançları, gelenekleri, doğası ve yaşam biçimi farklıdır. Dokuyanlar motiflerle duygularını, dileklerini ve yörelerinin kimliğini anlatır. Kullanılan yün, boyalar ve dokuma teknikleri de bölgeden bölgeye değişir.' },
        { no: 'b', soru: 'Desenleri yansıma dönüşümü açısından karşılaştırınız ve bir desen oluşturunuz.', ornekCevap: true,
          cevap: 'İki kilimde de desenler hem dikey hem yatay doğruya göre simetriktir. Motiflerin sol yarısı sağ yarısının, üst yarısı alt yarısının ayna görüntüsüdür. Yağcı Bedir kiliminde koyu renkli, iç içe geçmiş geometrik madalyonlar; Gülsarya kiliminde ise birbirini tekrar eden baklava (eşkenar dörtgen) motifleri öne çıkar. Kendi deseninizi oluştururken kareli kâğıda bir dikey ve bir yatay doğru çizin. Bir çeyreğe motif yapıp bunu önce dikey, sonra yatay doğruya göre yansıtın.' },
      ],
    }],
  },
  {
    slug: 'sayfa-208', sayfalar: [208], guncelleme: G,
    konu: 'Uygulayalım 1: Üçgenleri bir kenarına göre yansıtınca oluşan dörtgenler',
    giris: "Sayfa 208'de altı üçgeni renkli kenarlarına göre yansıtıyor, oluşan dörtgenin (kare, eşkenar dörtgen, deltoid) kenar ve açı özelliklerini tabloya yazıyor ve başka bir kenara göre yansıtınca hangi çokgenlerin oluştuğunu buluyoruz.",
    etkinlikler: [{
      tur: 'Uygulayalım 1', baslik: 'Üçgenlerin yansıması', sayfa: 208,
      sorular: [
        { no: '1', soru: 'Üçgenlerin renkli kenarlarına göre görüntülerini çiziniz.',
          cevap: 'Renkli kenarın iki ucu yerinde kalır. Yalnızca karşısındaki köşe, renkli kenara dik olarak ve aynı uzaklıkta öbür tarafa taşınır: A → A\', E → E\', H → H\', J → J\', O → O\', P → P\'.' },
        { no: '2', soru: 'Oluşan dörtgenlerin kenar ve açı özelliklerini yazınız.',
          cevap: `<ul>
<li><b>Şekil 1 (BC\'ye göre):</b> <strong>deltoid</strong>. AB = A\'B, AC = A\'C; A ve A\' açıları eş ve 90°.</li>
<li><b>Şekil 2 (DF\'ye göre):</b> <strong>kare</strong>. Dört kenar eş (DE = EF = FE\' = E\'D); dört açı 90°.</li>
<li><b>Şekil 3 (GI\'ya göre):</b> <strong>deltoid</strong>. GH = GH\', IH = IH\'; H ve H\' açıları eş.</li>
<li><b>Şekil 4 (KL\'ye göre):</b> <strong>eşkenar dörtgen</strong>. JK = JL = J\'K = J\'L; karşılıklı açılar eş.</li>
<li><b>Şekil 5 (MN\'ye göre):</b> <strong>eşkenar dörtgen</strong>. Dört kenar eş; açılar 60°, 120°, 60°, 120°.</li>
<li><b>Şekil 6 (RS\'ye göre):</b> <strong>deltoid</strong>. PR = P\'R, PS = P\'S; P ve P\' açıları eş.</li>
</ul>`,
          aciklama: 'Yansıma uzunlukları ve açıları korur. Bu yüzden renkli kenara bitişik iki kenar görüntüdeki eşleriyle aynı uzunluktadır. İkizkenar üçgenler tabanlarına göre yansıtılınca dört kenar eşit olur (eşkenar dörtgen). İkizkenar dik üçgen hipotenüsüne göre yansıtılınca dik açılar korunur (kare).' },
        { no: '3', soru: 'Şekil 1 ve Şekil 2 başka bir kenara göre yansıtılırsa hangi çokgenler oluşur?',
          cevap: '<strong>İkizkenar üçgenler</strong> oluşur. Şekil 1, AB ya da AC dik kenarına göre yansıtılırsa A\'daki dik açı nedeniyle görüntü kenarı ile asıl kenar aynı doğru üzerine gelir: ör. AC\'ye göre yansıtınca B, A, B\' doğrusal olur ve CB = CB\' olan ikizkenar CBB\' üçgeni elde edilir. Şekil 2, DE ya da EF\'ye göre yansıtılırsa <strong>ikizkenar dik üçgen</strong> oluşur: ör. DE\'ye göre DF = DF\' olur ve D\'deki açı 45° + 45° = 90°\'dir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-209', sayfalar: [209], guncelleme: G,
    konu: 'Performans görevi: Ülke bayraklarındaki simetri doğruları',
    giris: "Sayfa 209'daki performans görevinde farklı ülkelerin bayraklarını araştırıp simetrik şekiller içerenleri seçiyor, simetri doğrularını belirliyor ve sunuyoruz. Grup çalışması olduğu için örnek bayraklar verdik.",
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Bayraklarda simetri', sayfa: 209,
      sorular: [
        { no: '1', soru: 'Simetrik şekiller içeren bayrakları ve simetri doğrularını belirleyip sununuz.', ornekCevap: true,
          cevap: `Sunuma alınabilecek örnekler:
<ul>
<li><b>Japonya:</b> ortadaki daire nedeniyle 2 simetri doğrusu (yatay ve dikey).</li>
<li><b>Kanada:</b> akçaağaç yaprağı ve şeritler nedeniyle 1 dikey simetri doğrusu.</li>
<li><b>İsviçre:</b> kare bayrak ve haç; 4 simetri doğrusu (yatay, dikey ve iki köşegen).</li>
<li><b>Kuzey Makedonya, Jamaika, İsrail:</b> yatay ve dikey simetri doğruları.</li>
<li><b>Türkiye:</b> bayrağın tamamı simetrik değildir, ancak yıldızın kendi içinde 5 simetri doğrusu vardır. Ay ve yıldız birlikte yatay bir doğruya göre simetriktir.</li>
</ul>
Simetri doğrularını bayrak görselinin üzerine cetvel ve gönyeyle çizin. Açıölçerle kontrol edin. Her bayrağın kısa tarihini sosyal bilgiler dersiyle ilişkilendirerek ekleyin.` },
      ],
    }],
  },
  {
    slug: 'sayfa-210', sayfalar: [210], guncelleme: G,
    konu: 'Neler Öğrendik? Çokgenlerin eğik ve dikey doğrulara göre yansıması',
    giris: "Sayfa 210'da üç şeklin eğik ve dikey doğrulara göre görüntüsünü çiziyor ve bir üçgenin görüntüsünü köşeler yerine kenarlar üzerindeki noktaları kullanarak bulan bir strateji uyguluyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Yansıma dönüşümü', sayfa: 210,
      sorular: [
        { no: '1', soru: 'Çokgenlerin verilen doğrulara göre görüntülerini çiziniz.',
          cevap: 'Görüntüler aşağıdadır. İlk şeklin bir kenarı simetri doğrusunun üzerindedir; bu kenar yerinde kalır, şekil doğrunun öbür tarafına “açılır”. Yarım dairede çapın uçları ve yayın tepe noktası yansıtılır, yay pergelle çizilir. Kum saati biçimindeki iki üçgen dikey doğrunun sağına taşınır.',
          aciklama: OZ_YANSIMA,
          yansima: [
            { baslik: '1. şekil', en: 10, boy: 8, izgara: 'yok', dogru: [0, 8, 10, 0], sekiller: [[[7.5, 2], [3.75, 1.5], [4.75, 3], [1.5, 5.75], [2, 6.4]]] },
            { baslik: '2. şekil', en: 10, boy: 7, izgara: 'yok', dogru: [3.75, 0, 6.75, 7], sekiller: [yarimDaire([5.78, 2.5], [8.64, 4.22])] },
            { baslik: '3. şekil', en: 10, boy: 7, izgara: 'yok', dogru: [5, 0, 5, 7], sekiller: [[[0.75, 1.25], [4, 1.25], [2.75, 3.35]], [[2.75, 3.35], [4, 5.5], [0.75, 5.5]]] },
          ] },
        { no: '2', soru: 'ABC üçgeninin görüntüsünü, köşeler yerine üçgen üzerindeki başka noktaları kullanan bir stratejiyle çiziniz.', ornekCevap: true,
          cevap: 'Strateji: Üçgenin her kenarı üzerinde, köşe olmayan <strong>ikişer nokta</strong> seçin (ör. AB üzerinde D ve E). Bu noktaların doğruya göre görüntülerini (D\', E\', …) gönye ve cetvelle bulun. Bir doğru parçasının görüntüsü de doğru parçası olduğundan, D\' ve E\'den geçen doğru A\'B\' kenarının üzerindedir. Üç kenar için çizilen bu üç doğrunun kesişim noktaları A\', B\' ve C\' köşeleridir. (Kenarların orta noktaları kullanılarak da aynı yol izlenebilir.)',
          yansima: [{ baslik: 'ABC ve görüntüsü', en: 10, boy: 7, izgara: 'yok', dogru: [6.75, 0, 3.75, 6.5], sekiller: [[[2.5, 0.5], [1.25, 3.5], [4.5, 2.25]]], etiketler: [['A', 'B', 'C']] }] },
      ],
    }],
  },
  {
    slug: 'sayfa-211-212', sayfalar: [211, 212], guncelleme: G,
    konu: 'Uygulayalım 2 ve Katıl-Uygula-Keşfet 4: Orta dikme inşası',
    giris: "Sayfa 211-212'de simetrik iki doğru parçasının ve bir açının simetri doğrusunu nasıl çizeceğimizi tartışıyor, ikizkenar üçgen ve eşkenar dörtgen inşasından yola çıkarak bir doğru parçasının simetri doğrusunu yalnızca pergel ve ölçüsüz cetvelle inşa ediyoruz.",
    konuOzeti: ['Bir doğru parçasını dik kesen ve iki eş parçaya ayıran doğruya orta dikme denir. Bir doğru parçasının simetri doğrusu aynı zamanda orta dikmesidir.'],
    etkinlikler: [
      {
        tur: 'Uygulayalım 2', baslik: 'Simetri doğrusunu oluşturma', sayfa: 211,
        sorular: [
          { no: '1', soru: 'Simetrik doğru parçalarının ve A açısının simetri doğrusunu cetvel, gönye ve pergelle nasıl oluşturursunuz?', ornekCevap: true,
            cevap: '<b>Doğru parçaları:</b> A ile A\'yı birleştirin. Cetvelle AA\' parçasının orta noktasını bulun ve gönyeyle bu noktadan AA\'ya dik çizin. BB\' için de aynısını yapın; iki dikme aynı doğru üzerindedir. <b>Açı:</b> Pergeli A köşesine koyup kolları kesen bir yay çizin. Kesişim noktalarını birleştiren parçanın orta dikmesini çizin; bu doğru açının köşesinden geçer ve açıyı iki eş parçaya ayırır. <b>Kriterler:</b> Simetri doğrusu karşılıklı noktaları birleştiren parçalara dik olmalı ve onları ortalamalıdır; karşılıklı noktalar doğruya eşit uzaklıkta olmalıdır.' },
        ],
      },
      {
        tur: 'Katıl-Uygula-Keşfet 4', baslik: 'Doğru parçasının simetri doğrusunu inşa etme', sayfa: 212,
        sorular: [
          { no: '1', soru: 'ABC üçgeni ile DEFG eşkenar dörtgeninin simetri doğrularını açıklayınız.',
            cevap: 'ABC ikizkenar üçgeninin (CA = CB) <strong>1</strong> simetri doğrusu vardır: C köşesinden AB tabanının orta noktasına giden doğru. DEFG eşkenar dörtgeninin <strong>2</strong> simetri doğrusu vardır: <strong>köşegenleri</strong> (DF ve EG). İnşada kullanılan çemberlerin kesişim noktaları bu doğruların üzerindedir.' },
          { no: '2', soru: 'Bir doğru parçasının simetri doğrusu yalnızca pergel ve ölçüsüz cetvelle nasıl inşa edilir?',
            cevap: `<ol>
<li>Pergeli AB uzunluğunun yarısından daha fazla açın.</li>
<li>Pergelin sivri ucunu A\'ya koyup bir çember (ya da AB\'nin üstünde ve altında yaylar) çizin.</li>
<li>Pergelin açıklığını bozmadan aynı çemberi B merkezli çizin.</li>
<li>İki çemberin kesiştiği iki noktayı ölçüsüz cetvelle birleştirin. Bu doğru AB\'nin simetri doğrusudur (orta dikmesidir).</li>
</ol>` },
          { no: '3a', soru: 'Çemberler kesişiyor mu, yarıçaplar eşit mi?',
            cevap: 'Çemberler <strong>iki noktada kesişir</strong> ve yarıçapları <strong>eşittir</strong>. Kesişim noktaları hem A\'ya hem B\'ye aynı uzaklıktadır. Yarıçap AB\'nin yarısından küçük olursa çemberler kesişmez.' },
          { no: '3b', soru: 'Yarıçap AB\'den farklı olabilir mi?',
            cevap: '<strong>Evet.</strong> İki çemberin yarıçapı birbirine eşit ve AB\'nin yarısından büyük olduğu sürece yarıçap istenen uzunlukta seçilebilir. Arkadaşlarınızın çemberleri farklı büyüklükte olsa da hepsi <strong>aynı simetri doğrusunu</strong> verir; yalnızca kesişim noktaları doğru üzerinde farklı yerlerdedir.' },
          { no: '3c', soru: 'Çizilen simetri doğrusu AB\'yi dik ortalar mı?',
            cevap: '<strong>Evet.</strong> Kesişim noktalarının ikisi de A ve B\'ye eşit uzaklıktadır. A, B ve iki kesişim noktası bir eşkenar dörtgen (ya da deltoid) oluşturur; bu dörtgenin köşegenleri birbirini dik keser. Bu yüzden çizilen doğru AB\'ye diktir ve AB\'yi iki eş parçaya ayırır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-213-214', sayfalar: [213, 214], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 5: Açıortay inşası',
    giris: "Sayfa 213-214'te bir açının kolları üzerinde köşeye eşit uzaklıkta iki nokta belirliyor, bu noktaları birleştiren parçanın orta dikmesini inşa ediyor ve bu doğrunun açının simetri doğrusu, yani açıortayı olduğunu gösteriyoruz.",
    konuOzeti: ['Bir açıyı iki eş açıya ayıran doğru, ışın veya doğru parçasına açıortay denir. Bir açının simetri doğrusu aynı zamanda açıortayıdır.'],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 5', baslik: 'Açının simetri doğrusu', sayfa: 213,
      sorular: [
        { no: '1', soru: 'Açının köşesine eşit uzaklıkta, kollar üzerinde iki noktayı nasıl belirlersiniz?',
          cevap: 'Pergelin sivri ucunu açının köşesine (A) koyup her iki kolu kesen bir yay çizerim. Yayın kolları kestiği noktalar köşeye eşit uzaklıktadır; çünkü ikisi de aynı çemberin üzerindedir.' },
        { no: '2', soru: 'K ve L noktalarını belirleyip sonraki adımı tartışınız.',
          cevap: 'A merkezli yayın kolları kestiği noktalar K ve L\'dir (AK = AL). Sonraki adım, <strong>KL doğru parçasının orta dikmesini</strong> inşa etmektir.' },
        { no: '3', soru: 'KL\'nin orta dikmesini inşa ediniz.',
          cevap: 'Pergeli KL\'nin yarısından fazla açın. K merkezli ve L merkezli eşit yarıçaplı iki yay çizin. Yayların kesiştiği noktayı A ile birleştirin.' },
        { no: '4', soru: 'Orta dikme ile A açısının simetri doğrusu arasındaki ilişki nedir?',
          cevap: '<strong>Aynı doğrudur.</strong> AK = AL olduğu için A noktası KL\'nin uçlarına eşit uzaklıktadır ve orta dikmenin üzerindedir. Bu orta dikme, K\'yi L\'ye eşler; böylece açının bir kolunu öbür koluna eşler. Yani açının simetri doğrusudur.' },
        { no: '5', soru: 'Çemberlerin yarıçapı KL\'den farklı olabilir mi?',
          cevap: '<strong>Evet.</strong> K ve L merkezli çemberlerin yarıçapları eşit ve KL\'nin yarısından büyük olmalıdır; bunun dışında istenen uzunlukta seçilebilir. Farklı yarıçaplar kullanan arkadaşlarınız da aynı açıortayı bulur.' },
        { no: '6', soru: 'Simetri doğrusunun oluşturduğu iki açı arasındaki ilişki nedir?',
          cevap: 'İki açı <strong>eştir</strong>; her biri A açısının yarısıdır. Yansıma açı ölçüsünü koruduğu için simetri doğrusunun bir yanındaki açı öbür yanındaki açıyla çakışır. Bu yüzden simetri doğrusu açıortaydır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-215', sayfalar: [215], guncelleme: G,
    konu: 'Neler Öğrendik? Yarım kalan açıortay ve orta dikme inşaları',
    giris: "Sayfa 215'te yansıma, açıortay ve orta dikme ile ilgili bilgilerin doğruluğunu değerlendiriyor, yarım bırakılmış bir açıortay inşası ile bir orta dikme inşasını pergel ve ölçüsüz cetvelle tamamlıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'İnşaları tamamlama', sayfa: 215,
      sorular: [
        { no: '1', soru: 'I, II ve III numaralı bilgilerden hangileri doğrudur?',
          cevap: '<strong>D) I, II ve III</strong>',
          aciklama: 'Yansıma uzunluk ve açıları koruduğu için şekil ile görüntüsü eştir. Açının simetri doğrusu açıyı iki eş açıya ayırır, yani açıortaydır. Doğru parçasının simetri doğrusu onu dik ortalar, yani orta dikmedir.' },
        { no: '2', soru: 'Yarım bırakılan açıortay inşasını tamamlayınız.',
          cevap: 'A merkezli çember kolları E ve F\'de kesmiş (AE = AF), E merkezli çember de çizilmiştir. <strong>Sonraki adım:</strong> Pergelin açıklığını bozmadan F merkezli aynı büyüklükte bir çember çizin. E ve F merkezli çemberler A\'da ve bir başka noktada (ör. P) kesişir. A\'dan P\'ye bir ışın çizin; AP ışını açının açıortayıdır.' },
        { no: '3', soru: 'Yarım bırakılan orta dikme inşasını tamamlayınız.',
          cevap: 'A merkezli, AB yarıçaplı çember çizilmiştir. <strong>Sonraki adım:</strong> Pergelin açıklığını bozmadan B merkezli aynı yarıçaplı bir çember çizin. İki çember iki noktada kesişir. Bu iki noktayı ölçüsüz cetvelle birleştiren doğru, AB\'nin orta dikmesidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-216-217', sayfalar: [216, 217], guncelleme: G,
    konu: '4. Tema Ölçme ve Değerlendirme: Açıortay, simetri doğruları, orta dikme hatası, gizli simetri',
    giris: "Sayfa 216-217'deki 4. tema değerlendirme sorularında açıortay inşa ediyor, deltoid, düzgün yedigen ve eşkenar üçgenin simetri doğrularını buluyor, hatalı orta dikme inşasındaki hatayı tespit ediyor ve eş şekillerin bir doğruya göre simetrik olup olmadığını inceliyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '4. Tema değerlendirme', sayfa: 216,
      sorular: [
        { no: '1', soru: 'Açıların açıortaylarını pergel ve ölçüsüz cetvelle inşa ediniz.',
          cevap: `Her açıda aynı adımlar uygulanır: köşe merkezli bir yay kolları iki noktada keser; bu iki nokta merkezli eşit yarıçaplı yayların kesişimi köşeyle birleştirilir.
<ul>
<li>a) BAC dik açısının açıortayı onu <strong>45° + 45°</strong> olarak böler.</li>
<li>b) EDF açısının açıortayı D\'den, E ve F\'ye eşit uzaklıktaki noktalardan geçen ışındır.</li>
<li>c) HGI doğru açısı (180°) için G merkezli yay doğruyu iki noktada keser. Bu noktaların orta dikmesi G\'den geçer ve doğruya <strong>diktir</strong>; açıyı 90° + 90° olarak böler.</li>
</ul>` },
        { no: '2', soru: 'Çokgenlerin simetri doğrularını çiziniz.',
          cevap: `<ul>
<li>a) JKLM deltoidi (KJ = KL, MJ = ML): <strong>1</strong> simetri doğrusu, <strong>KM köşegeni</strong>.</li>
<li>b) NOPRSTU düzgün yedigeni: <strong>7</strong> simetri doğrusu. Her biri bir köşeden karşı kenarın orta noktasına gider.</li>
<li>c) ZVY eşkenar üçgeni: <strong>3</strong> simetri doğrusu. Her biri bir köşeden karşı kenarın orta noktasına gider (aynı zamanda açıortay ve orta dikme).</li>
</ul>` },
        { no: '3', soru: 'CD\'nin orta dikme inşasındaki ilk hata hangi adımdadır?',
          cevap: 'İlk hata <strong>2. adımdadır</strong>: C ve D merkezli çemberler <strong>farklı yarıçaplarla</strong> çizilmiştir (C merkezli çember daha büyüktür). Bu yüzden T ve R noktaları C ve D\'ye eşit uzaklıkta değildir ve 3. adımda çizilen TR doğrusu CD\'nin orta noktasından geçmez. <strong>Doğrusu:</strong> Pergel CD\'nin yarısından fazla açılmalı ve bu açıklık bozulmadan önce C, sonra D merkezli <strong>eş çemberler</strong> çizilmelidir. Kesişim noktaları birleştirilince CD\'nin orta dikmesi elde edilir.' },
        { no: '4', soru: 'Eş şekiller gizli bir doğruya göre simetrik midir?',
          cevap: '<strong>Simetrik değildir.</strong> Karşılıklı köşeleri birleştiren doğru parçaları çizilip her birinin orta dikmesi pergel ve ölçüsüz cetvelle inşa edildiğinde bu orta dikmeler <strong>aynı doğru üzerine gelmez</strong>. Karşılıklı köşeleri birleştiren parçalar da birbirine paralel değildir. Şekiller ters yönlüdür (biri diğerinin ayna görüntüsüdür) ama aynı zamanda kaydırılmıştır; bu yüzden tek bir simetri doğrusu yoktur. Asetat kâğıdıyla da kontrol edildiğinde şekiller çakışmaz.' },
        { no: '5', soru: 'İki eş üçgen çizilen doğruya göre simetrik midir?',
          cevap: '<strong>Simetrik değildir.</strong> Üçgenin köşelerinden doğruya dikler çizildiğinde öbür taraftaki üçgenin köşelerine ulaşılmaz; karşılıklı köşelerin doğruya uzaklıkları da eşit değildir. İkinci üçgen birincinin döndürülmüş hâlidir: köşelerin dolaşım yönü aynıdır, oysa yansımada ters döner.' },
        { no: '6', soru: 'Daire diliminin simetri doğrusunu pergel ve ölçüsüz cetvelle inşa ediniz.',
          cevap: `Daire diliminin simetri doğrusu, merkez açısının <strong>açıortayıdır</strong>.
<ol>
<li>Pergeli dilimin merkezine (iki yarıçapın birleştiği köşe) koyup iki yarıçapı kesen bir yay çizin. Kesişim noktaları merkeze eşit uzaklıktadır.</li>
<li>Bu iki nokta merkezli, eşit yarıçaplı iki yay çizin ve kesişim noktasını bulun.</li>
<li>Merkezi bu kesişim noktasıyla ölçüsüz cetvelle birleştirip yayı kesecek şekilde uzatın.</li>
</ol>
Bu doğru merkez açıyı iki eş açıya böler ve yayı tam ortasından keser. Bu yüzden dilimin bir yarısını öbürüne eşler; dilimin simetri doğrusudur.` },
      ],
    }],
  },
];
