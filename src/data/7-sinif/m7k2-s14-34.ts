import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 2. Kitap, 5. Tema: Geometrik Şekiller (sayfa 14-34).
 * Üçgende açıortay, yükseklik, kenar orta dikme, kenarortay ve inşaları.
 */
const G = '2026-12-05';

export const sayfalar14_34: CevapSayfasi[] = [
  {
    slug: 'sayfa-14', sayfalar: [14], guncelleme: G,
    konu: 'Neler Biliyoruz? Açı ölçme, orta dikme, açıortay hatası ve yükseklik',
    giris: "Sayfa 14'te üçgenlerin açılarını açıölçerle ölçme, AB doğru parçasına pergel ve ölçüsüz cetvelle orta dikme inşa etme, hatalı açıortay inşa adımını bulma ve kenarlara ait yükseklikleri çizme etkinliklerini çözüyoruz.",
    etkinlikler: [{
      tur: 'Neler Biliyoruz?', baslik: 'Üçgende temel elemanlar ve inşa adımları', sayfa: 14,
      sorular: [
        { no: '1', soru: 'ABC ve DEF üçgenlerinin açılarını açıölçer kullanarak ölçünüz ve yazınız.',
          cevap: 'Her köşede açıölçerin merkezini köşeye, 0° çizgisini ise kenarlardan birinin üzerine hizalayarak üç iç açının toplamının <strong>180°</strong> olduğunu doğrulayın (ör. kitap baskısı üzerinde dar açılı ABC üçgeninde açılar yaklaşık <em>m(Â) ≈ 50°, m(B̂) ≈ 75°, m(Ĉ) ≈ 55°</em>; dar açılı DEF üçgeninde ise yaklaşık <em>m(D̂) ≈ 65°, m(Ê) ≈ 60°, m(F̂) ≈ 55°</em> civarındadır).',
          aciklama: 'Farklı baskı boyutlarında milimetrik kayma olmaması için açıölçerinizi doğrudan kitabınızın üzerindeki üçgenlere yerleştirip iç açılar toplamının 180° ettiğini kontrol ediniz.', ornekCevap: true },
        { no: '2', soru: 'AB doğru parçasına ait orta dikmeyi pergel ve ölçüsüz cetvel kullanarak inşa ediniz.',
          cevap: 'Pergeli AB uzunluğunun yarısından büyük bir açıklıkta açıp sivri ucunu önce A’ya, sonra aynı açıklığı bozmadan B’ye koyarak iki çember/yay çizin. Kesişen iki noktayı cetvelle birleştirdiğinizde AB doğru parçasını dik olarak iki eşit parçaya bölen orta dikmeyi elde edersiniz.' },
        { no: '3', soru: 'A açısına ait açıortay inşasında hata ilk hangi adımda yapılmıştır? Nedeniyle açıklayınız.',
          cevap: 'Hata ilk olarak <strong>3. Adım</strong>da yapılmıştır.',
          aciklama: '3. adımda B ve C merkezli iki çember çizilirken <strong>pergel açıklığının (yarıçapların) eşit alınması gerekir</strong>; ancak görselde B merkezli kırmızı çember ile C merkezli turuncu çemberin yarıçapları farklı çizilmiştir. Bu nedenle D noktası A açısının kollarına eşit uzaklıkta olmaz ve çizilen AD ışını açıortay olmaz. Doğrusu: B ve C merkezli çemberler aynı yarıçapla (|BC|’nin yarısından büyük, eşit açıklıkla) çizilmelidir.' },
        { no: '4', soru: 'Verilen üçgenlerin KL, ED ve GH kenarlarına ait yüksekliklerini gönye yardımıyla çiziniz.',
          cevap: `<ul>
<li><strong>KLM üçgeni (KL kenarı):</strong> M köşesinden KL kenarına (veya L açısı genişse KL uzantısına) gönyenin dik kenarıyla dikme indirilir.</li>
<li><strong>DEF dik üçgeni (ED kenarı):</strong> E açısı 90° dik açı olduğundan ED kenarına ait yükseklik doğrudan <strong>EF kenarıdır</strong>.</li>
<li><strong>GHI geniş açılı üçgeni (GH kenarı):</strong> H açısı geniş açı olduğu için I köşesinden GH kenarının H yönündeki uzantısına dikme çizilir; yükseklik üçgenin dış bölgesinde oluşur.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-15', sayfalar: [15], guncelleme: G,
    konu: 'Başlayalım: Üçgenin yardımcı elemanlarını keşfetme',
    giris: "Sayfa 15'te üçgenlerde kenar ve açı dışında çizilebilecek yardımcı elemanları (AD yükseklik, RT açıortay, KN kenarortay) ve ikizkenar üçgenlerde orta dikme ile yüksekliğin ilişkisini inceliyoruz.",
    etkinlikler: [{
      tur: 'Başlayalım', baslik: 'Yükseklik, açıortay, kenarortay ve orta dikme ilişkisi', sayfa: 15,
      sorular: [
        { no: '1', soru: 'Üçgenlerin kenar ve açı dışında çizilebilecek başka hangi elemanları olabilir?',
          cevap: 'Köşeden karşı kenara dik inen <strong>yükseklik</strong>, iç açıyı iki eş parçaya bölen <strong>açıortay</strong>, kenarı iki eş parçaya bölüp köşeyle birleşen <strong>kenarortay</strong> ve kenarı dik ortalayan <strong>kenar orta dikme</strong> çizilebilir.' },
        { no: '2', soru: 'AD, RT ve KN doğru parçalarının nasıl oluşturulduklarını ve özelliklerini açıklayınız.',
          cevap: `<ul>
<li><strong>AD doğru parçası:</strong> A köşesinden BC kenarına dik olarak çizilmiştir; yani BC kenarına ait <strong>yüksekliktir</strong>.</li>
<li><strong>RT doğru parçası:</strong> R açısını iki eş açıya (43° ve 43°) böler ve karşı PS kenarını keser; yani R açısının <strong>açıortayıdır</strong>.</li>
<li><strong>KN doğru parçası:</strong> LM kenarının tam orta noktası olan N (5 cm + 5 cm) ile karşı K köşesini birleştirir; yani LM kenarına ait <strong>kenarortaydır</strong>.</li>
</ul>` },
        { no: '3', soru: 'Eş CDE ve RPS ikizkenar üçgenlerinde DE ve RS kenarlarına ait orta dikmeler ile yükseklikler arasındaki ilişkiyi açıklayınız.',
          cevap: `<ul>
<li><strong>1. üçgen (CDE, |CD|=|CE|):</strong> Eşit olmayan <strong>DE</strong> kenarına ait kenar orta dikme hem C köşesinden geçer hem de DE kenarına dik olduğu için <strong>C köşesinden inen yükseklikle tamamen çakışır</strong> (aynı doğrudur).</li>
<li><strong>2. üçgen (RPS, |PR|=|RS|):</strong> Eşit kenarlardan biri olan <strong>RS</strong> kenarına ait kenar orta dikme RS’yi dik ortalar fakat P köşesinden <em>geçmez</em>; P köşesinden inen yükseklik ise RS’yi iki eşit parçaya bölmez. Yani eşit kenarlarda orta dikme ile yükseklik farklı doğrulardır (yalnızca birbirine paraleldir).</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-16', sayfalar: [16], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 1 (1): Kâğıt katlamayla açıortay',
    giris: "Sayfa 16'da EK 1'deki çeşitkenar üçgeni katlayarak A açısının açıortayını oluşturuyor ve bir üçgende kaç adet açıortay çizilebileceğini keşfediyoruz.",
    konuOzeti: [
      'Üçgenin bir iç açısını iki eş açıya bölen ve karşı kenarı kesen doğru parçasına açıortay denir.',
      'Her üçgende 3 iç açı olduğundan toplam 3 adet açıortay vardır.',
    ],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 1', baslik: '1. Etkinlik: Açıortay oluşturma', sayfa: 16,
      sorular: [
        { no: '1a', soru: 'AB ve AC kenarları üst üste gelecek şekilde katlandığında oluşan AD doğru parçası hangi elemandır?',
          cevap: 'AB ile AC kenarları çakıştığı için A açısı iki eş parçaya bölünür. Oluşan AD doğru parçası A açısına ait <strong>açıortaydır</strong> (çıkan iki açının ölçüleri açıölçerle ölçüldüğünde birbirine eşittir).' },
        { no: '1b', soru: 'ABC üçgeninde bu elemandan toplam kaç adet olabilir?',
          cevap: 'Üçgenin 3 iç açısı olduğu için toplam <strong>3 adet</strong> açıortay vardır. Diğer ikisi AB ile BC kenarlarını (B açısı için) ve AC ile BC kenarlarını (C açısı için) üst üste katlayarak elde edilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-17', sayfalar: [17], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 1 (2-3): Kâğıt katlamayla yükseklik ve kenar orta dikme',
    giris: "Sayfa 17'de kâğıt katlama yöntemiyle üçgenin yüksekliğini (AE) ve kenar orta dikmesini oluşturup özelliklerini inceliyoruz.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 1', baslik: '2. ve 3. Etkinlik: Yükseklik ve kenar orta dikme', sayfa: 17,
      sorular: [
        { no: '2a', soru: 'B köşesi BC kenarı üzerine gelecek şekilde A köşesi hizasından katlandığında oluşan AE doğru parçası nedir?',
          cevap: 'Kat izi A köşesinden geçer ve BC kenarına 90° dik açı oluşturur. Dolayısıyla AE doğru parçası BC kenarına ait <strong>yüksekliktir</strong>.' },
        { no: '2b', soru: 'Üçgende toplam kaç adet yükseklik vardır ve hepsi kâğıt katlamayla oluşturulabilir mi?',
          cevap: 'Üç kenara karşılık toplam <strong>3 adet</strong> yükseklik vardır. Dar açılı üçgenlerde üçü de katlamayla kolayca oluşur; ancak geniş açılı üçgenlerde geniş açıyı oluşturan kenarların yüksekliği üçgenin dış bölgesinde kaldığı için kenar uzantısı kâğıt üzerinde uzatılmadan katlanamaz (dik üçgende ise dik kenarlar zaten birbirinin yüksekliğidir).' },
        { no: '3a', soru: 'B ve C köşeleri üst üste gelecek şekilde katlandığında oluşan kat izi hangi elemandır?',
          cevap: 'B ile C çakıştığı için kat izi BC kenarını F noktasında iki eşit parçaya böler ve BC’ye dik olur. Bu doğru parçası BC kenarına ait <strong>kenar orta dikmedir</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-18', sayfalar: [18], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 1 (4): Kâğıt katlamayla kenarortay',
    giris: "Sayfa 18'de BC kenarının orta noktası F'yi karşı A köşesiyle birleştirerek üçgende kenarortay kavramını ve kenar orta dikmeden farkını açıklıyoruz.",
    konuOzeti: [
      'Kenar orta dikme kenarı dik ortalar; ancak çeşitkenar üçgende karşı köşeden geçmek zorunda değildir.',
      'Kenarortay ise kenarın orta noktasını mutlaka karşı köşeyle birleştirir.',
    ],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 1', baslik: '4. Etkinlik: Kenarortay oluşturma', sayfa: 18,
      sorular: [
        { no: '4a', soru: 'AF doğru parçasının özellikleri nelerdir ve kenar orta dikmeden farkı nedir?',
          cevap: 'AF doğru parçası, BC kenarının orta noktası olan F’yi (|BF| = |FC|) karşı köşe A ile birleştirir; çeşitkenar üçgende BC’ye dik olmak zorunda değildir. Kenar orta dikme de kenarın tam ortasından geçer ve diktir fakat karşı A köşesinden geçmez. Dolayısıyla AF doğru parçası BC kenarına ait <strong>kenarortaydır</strong>.' },
        { no: '4b', soru: 'ABC üçgeninde toplam kaç adet kenarortay vardır ve diğerleri nasıl oluşturulur?',
          cevap: 'Her kenarın orta noktası karşı köşeyle birleştirilebildiği için toplam <strong>3 adet</strong> kenarortay vardır. Diğer ikisi A ile C (AC’nin ortası için) ve A ile B (AB’nin ortası için) köşeleri çakıştırılarak orta noktalar bulunup karşı köşelerle birleştirilerek oluşturulur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-19', sayfalar: [19], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 2: Işını Aynaya Gönder (Yansıma ve Açı Hesabı)',
    giris: "Sayfa 19'da düz aynalarda gelme açısının yansıma açısına eşit olması kuralından ve üçgen iç açılarından yararlanarak lazer ışınının oluşturduğu x açısını hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 2', baslik: 'Düz ayna düzeneğinde x açısını bulma', sayfa: 19,
      sorular: [
        { no: '1', soru: '1. ve 2. düz aynalar arasındaki açı 75° ve A’dan gelen ışının 1. aynadaki gelme açısı 35° ise x kaç derecedir?',
          cevap: '<strong>x = 30°</strong>',
          aciklama: `<ul>
<li><strong>1. ayna (B noktası):</strong> Gelme açısı 35° ise yansıma açısı da 35°’dir. Işının ayna yüzeyiyle (BC kenarıyla) yaptığı açı <code>90° - 35° = 55°</code> olur. Gelen AB ve yansıyan BD ışınları arasındaki açı ise <code>35° + 35° = 70°</code>’dir.</li>
<li><strong>BCD üçgeni:</strong> <code>m(Ĉ) = 75°</code> ve <code>m(CBD) = 55°</code> olduğundan 2. aynaya geliş açısı (ayna yüzeyiyle) <code>m(CDB) = 180° - (75° + 55°) = 50°</code> bulunur.</li>
<li><strong>2. ayna (D noktası):</strong> Normalle yapılan gelme ve yansıma açıları <code>90° - 50° = 40°</code>’dir; dolayısıyla BD ve D’den çıkan ışın arasındaki açı <code>40° + 40° = 80°</code>’dir.</li>
<li><strong>Kesişim üçgeni:</strong> AB ve D’den çıkan ışının kesişim noktasında oluşan üçgende iç açılar 70°, 80° ve x’tir. Buradan <code>x = 180° - (70° + 80°) = 30°</code> bulunur.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-20-21', sayfalar: [20, 21], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 1: Çeşitkenar, ikizkenar ve eşkenar üçgenlerde yardımcı elemanlar',
    giris: "Sayfa 20 ve 21'de Mehtap ile Berk'in çeşitkenar, ikizkenar ve eşkenar üçgenlerde açıortay, yükseklik, kenarortay ve simetri doğrusu hakkındaki yorumlarını çizimlerimizle değerlendiriyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 1', baslik: 'a, b, c ve ç soruları (s. 20-21)', sayfa: 20,
      sorular: [
        { no: 'a', soru: 'Çeşitkenar bir üçgende bir köşeden çizilen açıortay karşı kenarı her zaman iki eşit parçaya böler mi?',
          cevap: '<strong>Hayır, bölmez.</strong> Çeşitkenar üçgenin hiçbir kenarı eşit olmadığı için hangi köşeden açıortay çizilirse çizilsin karşı kenarı iki eşit uzunlukta parçaya ayırmaz (açıortay ile kenarortay çakışmaz).' },
        { no: 'b', soru: 'Berk “İkizkenar üçgenin eşit olmayan kenarına ait simetri doğrusu yalnızca yüksekliktir” diyerek doğru söylemiş midir?',
          cevap: '<strong>Eksik / hatalıdır.</strong> İkizkenar üçgende eşit olmayan kenara ait <strong>yükseklik, kenarortay, kenar orta dikme ve karşı köşenin açıortayı tamamen aynı doğru parçası üzerindedir</strong>; dolayısıyla dördü birden üçgenin simetri doğrusudur.' },
        { no: 'c', soru: 'Berk “İkizkenar üçgenin eşit kenarlarına ait kenarortaylar diktir ve yükseklikle aynıdır” diyerek doğru söylemiş midir?',
          cevap: '<strong>Yanlıştır.</strong> Eşit uzunluktaki kenarlara ait kenarortaylar bu kenarlara dik değildir; bu nedenle yükseklikle çakışmazlar. Eşit uzunluktaki kenarlara ait yükseklik ile kenarortay yalnızca <strong>eşkenar üçgende</strong> (veya ikizkenarın eşit olmayan kenarında) aynı doğrudur.' },
        { no: 'ç', soru: 'Eşkenar üçgende tüm yardımcı elemanların aynı doğru parçası olması tesadüf müdür?',
          cevap: '<strong>Hayır, tesadüf değildir.</strong> Eşkenar üçgenin tüm kenarları ve açıları eş olduğu için hangi kenar seçilirse seçilsin kenar iki eşit parçaya katlandığında kenarlar çakışır; dolayısıyla bir kenara ait yükseklik, kenarortay, kenar orta dikme ve açıortay daima aynı doğru parçasıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-22-23', sayfalar: [22, 23], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 3: Açıortayların ve kenarortayların kesişim noktası',
    giris: "Sayfa 22 ve 23'te dar, dik ve geniş açılı üçgenlerde açıortayların ve kenarortayların (ağırlık merkezi) kesişim noktalarının her zaman üçgenin neresinde olduğunu inceliyoruz.",
    konuOzeti: [
      'Bir üçgende kenarortayların kesiştiği noktaya ağırlık merkezi denir.',
      'Üçgenin çeşidi (dar, dik, geniş; çeşitkenar, ikizkenar, eşkenar) ne olursa olsun açıortayların kesişim noktası da kenarortayların kesişim noktası (ağırlık merkezi) da daima üçgenin iç bölgesindedir.',
    ],
    etkinlikler: [
      {
        tur: 'Katıl-Uygula-Keşfet 3 · 1', baslik: 'Açıortayların kesişim noktası (s. 22-23)', sayfa: 22,
        sorular: [
          { no: '1a-b', soru: 'Dar, dik ve geniş açılı üçgenlerde açıortayların kesişim noktası hakkında ne söyleyebilirsiniz?',
            cevap: 'Üç açıortay daima <strong>tek bir noktada</strong> kesişir ve üçgen dar, dik veya geniş açılı olsa da bu kesişim noktası her zaman <strong>üçgenin iç bölgesindedir</strong> (kenarlara eşit uzaklıktadır).' },
        ],
      },
      {
        tur: 'Katıl-Uygula-Keşfet 3 · 2', baslik: 'Kenarortayların kesişim noktası (s. 23)', sayfa: 23,
        sorular: [
          { no: '2a-b', soru: 'Dar, dik ve geniş açılı üçgenlerde ve ikizkenar/eşkenar üçgenlerde kenarortayların kesişim noktası nerededir?',
            cevap: 'Kenarortayların kesişim noktası (<strong>ağırlık merkezi</strong>) üçgenin kenar uzunlukları veya açı çeşidi ne olursa olsun —dar, dik, geniş açılı ya da ikizkenar, eşkenar fark etmeksizin— daima <strong>üçgenin iç bölgesindedir</strong>; çünkü kenarların orta noktaları ile karşı köşeleri birleştiren tüm doğru parçaları üçgenin içinde kalır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-24', sayfalar: [24], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 4: Üçgende yüksekliklerin kesişimi',
    giris: "Sayfa 24'te dar, dik ve geniş açılı üçgenlerde yüksekliklerin kesişim noktalarının konumunu belirliyor ve bu bilginin üçgenin türünü bulmada kullanılıp kullanılamayacağını tartışıyoruz.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 4', baslik: 'Bihter, Efe ve Şebnem’in çizimleri', sayfa: 24,
      sorular: [
        { no: '1a-c', soru: 'Dar, dik ve geniş açılı üçgenlerde yüksekliklerin kesişim noktası nerededir?',
          cevap: `<ul>
<li><strong>a) Bihter’in çizimi (dar açılı üçgen):</strong> Yüksekliklerin kesişim noktası üçgenin <strong>iç bölgesindedir</strong>.</li>
<li><strong>b) Efe’nin çizimi (dik açılı üçgen):</strong> Yüksekliklerin kesişim noktası üçgenin <strong>dik açısının bulunduğu köşededir (L köşesinde)</strong>.</li>
<li><strong>c) Şebnem’in çizimi (geniş açılı üçgen):</strong> Yüksekliklerin uzantılarının kesişim noktası üçgenin <strong>dış bölgesindedir</strong>.</li>
</ul>` },
        { no: '2', soru: 'Açıortay, kenarortay ve yüksekliklerin kesiştiği bölgeler bilinirse üçgenin açılarına göre çeşidi belirlenebilir mi?',
          cevap: '<strong>Evet, belirlenebilir;</strong> fakat bunu belirleyen eleman açıortay veya kenarortay değil, yalnızca <strong>yüksekliklerin kesişim noktasıdır</strong>. Açıortaylar ve kenarortaylar her üçgende iç bölgede kesiştiğinden çeşit ayırt etmez; ancak yüksekliklerin kesişim noktası iç bölgedeyse dar açılı, köşedeyse dik açılı, dış bölgedeyse geniş açılı üçgendir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-25', sayfalar: [25], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 2: En Kısa Çitin Seçimi',
    giris: "Sayfa 25'te çeşitkenar ABC üçgeninde A köşesinden BC kenarına çizilen yükseklik, açıortay ve kenarortay uzunluklarını karşılaştırarak en kısa yolun neden yükseklik olduğunu buluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 2', baslik: 'Yardımcı elemanların uzunluk sıralaması', sayfa: 25,
      sorular: [
        { no: '1-2', soru: 'Hasan Bey çiti en kısa yoldan çekmek için hangi yardımcı elemanı seçmelidir?',
          cevap: 'A noktasından BC kenarına <strong>dik olacak şekilde (yükseklik)</strong> çit çekerse en kısa yoldan bahçeyi böler; çünkü bir noktanın bir doğruya olan en kısa uzaklığı o noktadan doğruya indirilen dikmedir.' },
        { no: '3', soru: 'Çeşitkenar üçgende aynı köşeden çizilen yükseklik, açıortay ve kenarortay uzunluklarını sıralayınız.',
          cevap: 'Çeşitkenar üçgende aynı köşeden çizilen yardımcı elemanlar arasında her zaman: <strong>yükseklik &lt; açıortay &lt; kenarortay</strong> sıralaması geçerlidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-26', sayfalar: [26], guncelleme: G,
    konu: 'Uygulayalım 1: Üçgen Motiflerle Desen Tasarımı',
    giris: "Sayfa 26'da mimari, moda, grafik ve Türk kilim sanatındaki üçgen örneklerinden yola çıkarak eşkenar veya ikizkenar üçgenlerle boşluksuz ve üst üste binmeyen bir desen tasarlıyoruz.",
    etkinlikler: [{
      tur: 'Uygulayalım 1', baslik: 'Boşluksuz üçgen mozaik tasarımı', sayfa: 26,
      sorular: [
        { no: '1', soru: 'İkizkenar veya eşkenar üçgenleri üst üste gelmeden ve boşluk kalmadan nasıl yerleştirebilirsiniz?',
          cevap: 'Eş eşkenar üçgenleri bir sıra düz, bir sıra ters (tabanları sırayla üste ve alta gelecek şekilde) yan yana dizerseniz aralarında hiç boşluk kalmadan tüm yüzeyi kaplayan altıgen/şerit mozaik motifler elde edersiniz (Türk kilim desenlerindeki koçboynuzu veya muska motifleri gibi iki renkli boyayabilirsiniz).', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-27', sayfalar: [27], guncelleme: G,
    konu: 'Neler Öğrendik? Üçgen Türleri Tablosu, Eşleştirme ve Katlama',
    giris: "Sayfa 27'de üçgen çeşitlerine göre özellik tablosunu (1), kavram eşleştirmesini (2) ve KLM üçgenindeki katlamalarda oluşan yardımcı elemanları (3) çözüyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Özellik tablosu, kavramlar ve katlama izleri', sayfa: 27,
      sorular: [
        { no: '1', soru: 'Tablodaki özellikleri sağlayan üçgen türlerini işaretleyiniz.',
          cevap: `<ul>
<li><strong>Tüm kenarlara ait kenarortaylar aynı zamanda açıortay ve yüksekliktir:</strong> ✓ Eşkenar Üçgen</li>
<li><strong>En az bir kenara ait kenarortay ile karşı açıortay aynı zamanda simetri doğrusudur:</strong> ✓ İkizkenar Üçgen, ✓ Eşkenar Üçgen</li>
<li><strong>Ağırlık merkezi üçgenin iç bölgesindedir:</strong> ✓ Çeşitkenar Üçgen, ✓ İkizkenar Üçgen, ✓ Eşkenar Üçgen</li>
<li><strong>En az bir kenara ait yükseklik aynı zamanda kenarortaydır:</strong> ✓ İkizkenar Üçgen, ✓ Eşkenar Üçgen</li>
<li><strong>Bir açıortay karşı kenarı her zaman iki eşit parçaya böler:</strong> <em>Hiçbiri işaretlenmez</em> (çeşitkenarda ve ikizkenarın eşit kenarlarında bölmez; "her zaman" tüm üçgenleri kastettiği için yanlıştır, yalnızca eşkenarda ve ikizkenarın tepe açısında böler).</li>
</ul>` },
        { no: '2', soru: 'Açıklamaları a-f kavramlarıyla eşleştiriniz.',
          cevap: '<strong>1. (d)</strong> Ağırlık merkezi · <strong>2. (ç)</strong> Kenar orta dikme · <strong>3. (e)</strong> Eşkenar üçgen · <strong>4. (c)</strong> Açıortay · <strong>5. (a)</strong> Yükseklik',
          aciklama: '<em>b) Kenarortay</em> ve <em>f) İkizkenar üçgen</em> kavramları fazladır.' },
        { no: '3', soru: 'a, b, c katlama işlemlerinde oluşan yardımcı elemanları yazınız.',
          cevap: '<strong>a) Yükseklik</strong> (L köşesi LM üzerine K hizasından katlandığı için dik iner) · <strong>b) Kenarortay</strong> (M ve L çakıştırılıp orta nokta bulunarak K köşesiyle birleştirilmiştir) · <strong>c) Açıortay</strong> (KL ile KM kenarları üst üste katlanarak K açısı iki eş parçaya bölünmüştür).' },
      ],
    }],
  },
  {
    slug: 'sayfa-28', sayfalar: [28], guncelleme: G,
    konu: 'Üçgende Kenarortay ve İnşası: Uygulayalım 2 ve Katıl-Uygula-Keşfet 5',
    giris: "Sayfa 28'de AB doğru parçasına ait orta dikme inşa adımlarını açıklıyor (Uygulayalım 2) ve çeşitkenar üçgende pergel-cetvelle kenarortayın BC kenarını kestiği noktayı nasıl bulacağımızı açıklıyoruz.",
    etkinlikler: [
      {
        tur: 'Uygulayalım 2', baslik: 'AB doğru parçasının orta dikme inşa adımları', sayfa: 28,
        sorular: [
          { no: '1-3. Adım', soru: 'Görsellerdeki 1., 2. ve 3. inşa adımlarını yazınız.',
            cevap: `<ul>
<li><strong>1. Adım:</strong> Pergel AB doğru parçasının yarısından biraz daha fazla açılır; sivri ucu önce A’ya, sonra aynı açıklıkla B’ye konarak iki çember/yay çizilir ve kesişim noktaları C ile D olarak isimlendirilir.</li>
<li><strong>2. Adım:</strong> Pergel açıklığı aynı bırakılmışken iki yayın üstte (C) ve altta (D) kesişimi belirginleştirilir.</li>
<li><strong>3. Adım:</strong> Ölçüsüz cetvel yardımıyla C ve D noktaları birleştirilerek AB doğru parçasının orta dikmesi çizilir.</li>
</ul>` },
        ],
      },
      {
        tur: 'Katıl-Uygula-Keşfet 5', baslik: 'Çeşitkenar üçgende kenarortay ayağını bulma', sayfa: 28,
        sorular: [
          { no: '1', soru: 'ABC çeşitkenar üçgeninde BC kenarortayının BC’yi kestiği nokta pergel ve ölçüsüz cetvelle nasıl bulunur?',
            cevap: 'BC doğru parçasına ait <strong>kenar orta dikme</strong> inşa edilir (B ve C merkezli, |BC|/2’den büyük eşit yarıçaplı iki yay çizilir; yayların iki kesişim noktası cetvelle hizalanarak BC’yi kestiği <strong>orta nokta D</strong> işaretlenir). Ardından D noktası karşı <strong>A köşesiyle</strong> cetvel yardımıyla birleştirilir (sayfa 29’daki 2-3. sorularda tamamlanır).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-29', sayfalar: [29], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 5 (2-3) & 6: İkizkenar ve Eşkenarda Kenarortay İnşası',
    giris: "Sayfa 29'da kenar orta dikme ile kenarortay inşası arasındaki ilişkiyi açıklıyor ve KLM ikizkenar ile PRS eşkenar üçgenlerinde alternatif inşa yöntemlerini inceliyoruz.",
    etkinlikler: [
      {
        tur: 'Katıl-Uygula-Keşfet 5', baslik: 'Orta dikme ve kenarortay inşası ilişkisi', sayfa: 29,
        sorular: [
          { no: '2-3', soru: 'Çeşitkenar üçgende kenar orta dikme ile kenarortay inşası arasında nasıl bir ilişki vardır?',
            cevap: 'Çeşitkenar üçgende kenarortay doğrudan pergel ile tek hamlede çizilemez; kenarortayı çizebilmek için önce kenarın <strong>tam orta noktası</strong> gereklidir. Bu orta nokta, kenar orta dikmenin kenarı kestiği noktadır. Orta dikme doğrusunun kendisi A köşesinden geçmez ama kenar üzerindeki kesişim noktası (M) bulunduğu anda A ile M birleştirilerek kenarortay inşa edilir.' },
        ],
      },
      {
        tur: 'Katıl-Uygula-Keşfet 6', baslik: 'İkizkenar ve eşkenar üçgenlerde kenarortay inşası', sayfa: 29,
        sorular: [
          { no: '1-2', soru: 'LM (ikizkenarda eşit olmayan kenar) ve PRS (eşkenar) kenarortaylarını çizerken açıortay inşa yöntemini kullanabilir miyiz?',
            cevap: '<strong>Evet, kullanabiliriz.</strong> KLM ikizkenar üçgeninde eşit olmayan LM kenarına ait kenarortay ile K açısının açıortayı çakışır; aynı şekilde PRS eşkenar üçgeninde tüm kenarortaylar ile açıortaylar ve yükseklikler (ve orta dikmeler) aynı doğrudur. Dolayısıyla açıortay inşa adımları da doğrudan kenarortayı verir. (Ancak KLM’nin eşit kenarları KL ve KM için açıortay yöntemi kenarortayı vermez; orta dikme ile orta nokta bulunmalıdır.)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-30', sayfalar: [30], guncelleme: G,
    konu: 'Neler Öğrendik? Kenarortay, Yükseklik-Açıortay ve Simetri Doğrusundan Üçgen Kurma',
    giris: "Sayfa 30'da verilen yardımcı elemanları (AL kenarortayı, KN yükseklik+açıortayı, k simetri doğrusu) kullanarak pergel, gönye ve ölçüsüz cetvelle ABC, KLM ve PRS üçgenlerini inşa adımlarını açıklıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Yardımcı elemanlardan üçgen oluşturma', sayfa: 30,
      sorular: [
        { no: '1', soru: 'AL doğru parçası kenarortay olacak şekilde ABC üçgenini nasıl oluşturursunuz?',
          cevap: 'L noktasından geçen herhangi bir doğru çizilir. Pergelin ucu L’ye konarak bu doğru üzerinde L’nin iki yanında eşit uzaklıkta iki nokta (|BL| = |LC| olacak biçimde B ve C) işaretlenir. Sonra A noktası B ve C ile birleştirilerek ABC üçgeni oluşturulur.' },
        { no: '2', soru: 'KN doğru parçası hem yükseklik hem açıortay olacak şekilde KLM üçgenini nasıl oluşturursunuz?',
          cevap: 'Hem yükseklik hem açıortay çakıştığı için KLM, tepe açısı K olan bir <strong>ikizkenar</strong> (veya eşkenar) üçgen olmalıdır. Gönye ile N noktasında KN’ye dik bir doğru çizilir. Pergel ucu N’ye konarak bu doğru üzerinde N’ye eşit uzaklıkta L ve M noktaları (|LN| = |NM|) işaretlenir; K, L ve M birleştirilir.' },
        { no: '3', soru: 'k doğrusu simetri doğrularından biri olacak şekilde PRS eşkenar üçgenini nasıl oluşturursunuz?',
          cevap: 'k doğrusu üzerinde bir P köşesi seçilir ve gönye ile k’ya dik bir taban doğrusu (örneğin bir T noktasında) çizilir. T noktasının iki yanından pergelle eşit uzaklıkta R ve S noktaları işaretlenir; ardından pergel |RS| kadar açılıp R (ve S) merkezli yayların k doğrusunu kestiği nokta P olarak belirlenir (|PR|=|PS|=|RS|).' },
      ],
    }],
  },
  {
    slug: 'sayfa-31', sayfalar: [31], guncelleme: G,
    konu: 'Performans Görevi: Kenarortay Kabul Ederek Farklı Üçgenler Oluşturma',
    giris: "Sayfa 31'de bir doğru parçasını kenarortay kabul edip farklı üçgenler çizmeye ve afiş/poster hazırlamaya yönelik performans görevinin adım adım rehberini bulabilirsiniz.",
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Örnek poster planı ve inşa aşamaları', sayfa: 31,
      sorular: [
        { no: '1', soru: 'Tek bir doğru parçasını kenarortay kabul ederek nasıl farklı üçgenler elde edebilirsiniz?',
          cevap: 'Seçilen doğru parçasının uç noktalarından biri üçgenin köşesi (ör. A), diğeri ise kenarın orta noktası (D) kabul edilir. D noktasından geçen farklı açılarda doğrular çizilip her doğrunun D’ye göre iki yanından eşit uzunlukta |BD| = |DC| noktaları işaretlenerek sonsuz sayıda farklı (çeşitkenar, ikizkenar, dar/geniş açılı) ABC üçgeni oluşturulabilir. Afişinizde her aşamayı cetvel-pergel çizimleri ve kısa açıklamalarla sunabilirsiniz.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-32', sayfalar: [32], guncelleme: G,
    konu: '5. Tema Ölçme ve Değerlendirme Soruları (1-2)',
    giris: "Sayfa 32'de ağırlık merkezi tanımı (1) ve üçgen yardımcı elemanlarına ait tanılayıcı dallanmış ağaç sorusunu (2) adım adım çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '1. ve 2. sorular', sayfa: 32,
      sorular: [
        { no: '1', soru: 'Elmas, Aliye ve Zafer’den hangilerinin ağırlık merkezi yorumu tüm üçgenler için doğrudur?',
          cevap: '<strong>B) Yalnız Aliye</strong>',
          aciklama: 'Bir üçgenin <strong>ağırlık merkezi</strong>, tüm <strong>kenarortaylarının</strong> kesiştiği noktadır. Kenar orta dikmelerin veya yüksekliklerin kesişim noktası değildir.' },
        { no: '2', soru: 'Tanılayıcı dallanmış ağaçtaki doğru çıkışı bulunuz.',
          cevap: '<strong>7. Çıkış</strong>',
          aciklama: `<ul>
<li><strong>1. kutu:</strong> “Eşkenar üçgende bir kenara ait kenarortay ve açıortay farklı doğrulardır.” → <strong>Y</strong> (eşkenar üçgende aynı doğrudur).</li>
<li><strong>2. kutu (alt dal):</strong> “Kenar orta dikmeler her üçgende mutlaka üçgenin iç bölgesinde kesişir.” → <strong>Y</strong> (geniş açılı üçgenlerde dış bölgede kesişir).</li>
<li><strong>3. kutu (en alt dal):</strong> “Ağırlık merkezi kenarortayların kesişim noktasıdır.” → <strong>D</strong> → <strong>7. Çıkış</strong>.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-33', sayfalar: [33], guncelleme: G,
    konu: '5. Tema Ölçme ve Değerlendirme Soruları (3-4)',
    giris: "Sayfa 33'te kâğıt katlama ile çevre hesabı (3) ve kenarortay ile kesilen üçgenlerin çevre eşitliği (4) sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '3. ve 4. sorular', sayfa: 33,
      sorular: [
        { no: '3', soru: 'CDE üçgeni katlandığında verilen I, II, III ve IV ifadelerinden hangileri doğrudur?',
          cevap: '<strong>C) I, III, IV</strong>',
          aciklama: `<ul>
<li>Katlamada DE kenarı CE kenarı üzerine geldiği için <code>|D'E| = |DE| = 20 cm</code> olur. Böylece <code>|CE| = |CD'| + |D'E| = 9 + 20 = 29 cm</code>’dir.</li>
<li><strong>I.</strong> Ç(CDE) = <code>30 + 20 + 29 = 79 cm</code> (<strong>Doğru</strong>).</li>
<li><strong>II.</strong> FE kat izi E açısının açıortayıdır; |DE| ≠ |CE| olduğundan FE, CD kenarına dik (yükseklik) değildir (<strong>Yanlış</strong>).</li>
<li><strong>III.</strong> <code>|CF| = 16 cm</code>, <code>|CD'| = 9 cm</code> ve katlamadan <code>|FD'| = |FD| = 30 - 16 = 14 cm</code> olduğundan Ç(CFD') = <code>16 + 9 + 14 = 39 cm</code> (<strong>Doğru</strong>).</li>
<li><strong>IV.</strong> FE kat çizgisi açıortay olduğundan <code>m(DEF) = m(CEF)</code> (<strong>Doğru</strong>).</li>
</ul>` },
        { no: '4', soru: 'Ç(PRS)=70 cm, |PR|=19 cm, |VR|=7 cm, |RS|=27 cm ve SV kenarortay ise |SV| kaç cm’dir?',
          cevap: '<strong>22 cm</strong>',
          aciklama: `<ul>
<li><code>|PS| = 70 - (19 + 27) = 24 cm</code> ve <code>|PV| = 19 - 7 = 12 cm</code> bulunur.</li>
<li>SV doğru parçası TR kenarına ait kenarortay olduğundan <code>|TV| = |VR| = 7 cm</code> olur; dolayısıyla <code>|PT| = 12 - 7 = 5 cm</code>’dir.</li>
<li><code>Ç(PTS) = Ç(TVS)</code> ⇒ <code>|PT| + |TS| + |PS| = |TV| + |VS| + |TS|</code> ⇒ iki taraftaki |TS| sadeleşir: <code>5 + 24 = 7 + |SV|</code> ⇒ <code>29 = 7 + |SV|</code> ⇒ <code>|SV| = 22 cm</code>.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-34', sayfalar: [34], guncelleme: G,
    konu: '5. Tema Ölçme ve Değerlendirme Soruları (5-7)',
    giris: "Sayfa 34'te dik açılı üçgende kenarortay inşası (5), eşkenar üçgen şeklindeki parkta heykelin kenarlara uzaklıkları toplamı (6) ve Anıl'ın ağırlık merkezi ifadesindeki hatayı (7) çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '5., 6. ve 7. sorular', sayfa: 34,
      sorular: [
        { no: '5a-b', soru: 'İnşa edilen kenarortayın orta noktadan geçtiğini nasıl doğrularsınız ve ikizkenar olsaydı hangi elemanlarla çakışırdı?',
          cevap: `<ul>
<li><strong>a)</strong> Kenarortay ayağı, kenar orta dikme yöntemiyle bulunduğundan veya cetvelle kenarın iki parçasının uzunluğu ölçüldüğünde eşit olduğu görülerek tam orta noktadan geçtiği doğrulanır.</li>
<li><strong>b)</strong> Eşit olmayan kenara ait kenarortay; o kenara ait <strong>yükseklik, kenar orta dikme ve karşı köşenin açıortayı</strong> (aynı zamanda simetri doğrusu) ile çakışır.</li>
</ul>` },
        { no: '6', soru: 'Eşkenar üçgen biçimindeki parkın içindeki noktanın kenarlara olan dik uzaklıkları toplamı üçgenin hangi yardımcı elemanının uzunluğuna eşittir?',
          cevap: 'Eşkenar üçgenin herhangi bir <strong>yüksekliğinin</strong> (dolayısıyla eşkenar üçgende aynı zamanda <strong>açıortay</strong> ve <strong>kenarortayın</strong>) uzunluğuna eşittir.',
          aciklama: 'Eşkenar üçgenin bir kenarı <em>a</em>, yüksekliği <em>h</em> olsun. İçteki noktayı 3 köşeyle birleştirirsek büyük üçgen 3 küçük üçgene ayrılır; bunların alanları toplamı <code>a·d₁/2 + a·d₂/2 + a·d₃/2 = a·(d₁+d₂+d₃)/2</code> olur. Bu toplam büyük üçgenin alanı olan <code>a·h/2</code>’ye eşit olduğundan <code>d₁ + d₂ + d₃ = h</code> çıkar (şekildeki üç dikme eşit olduğundan her biri <code>h/3</code> kadardır; cetvel ile üç dikme uzunluğu ölçülüp toplanarak yüksekliğe eşit olduğu doğrulanabilir).' },
        { no: '7', soru: 'Anıl’ın “Üçgenin tüm kenarortayları aynı noktada kesişir ama bu nokta her zaman üçgenin iç bölgesinde değildir” ifadesinde hata var mıdır?',
          cevap: '<strong>Evet, hata vardır.</strong>',
          aciklama: 'Bir üçgenin kenarortaylarının kesişim noktası (<strong>ağırlık merkezi</strong>) üçgen dar, dik veya geniş açılı olsa bile <strong>daima üçgenin iç bölgesindedir</strong>. Dış bölgede de kesişebilen eleman <em>kenarortaylar</em> değil, geniş açılı üçgenlerdeki <em>yüksekliklerin uzantıları</em> veya <em>kenar orta dikmeler</em>dir.' },
      ],
    }],
  },
];
