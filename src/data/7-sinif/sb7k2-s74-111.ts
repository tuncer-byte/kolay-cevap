import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Sosyal Bilgiler Ders Kitabı 2. Kitap, 5. Öğrenme Alanı: Hayatımızdaki Ekonomi (sayfa 74-111).
 */
const G = '2026-12-05';

export const sayfalar74_111: CevapSayfasi[] = [
  {
    slug: 'sayfa-74-76',
    sayfalar: [74, 75, 76],
    guncelleme: G,
    konu: 'Millî Kalkınma Hamleleri ve Türkiye İktisat Kongresi',
    giris: "Sayfa 74'teki görsellerden yola çıkarak ülkemizin kaynaklarına dayalı ekonomik faaliyetleri eşleştiriyor, sayfa 75–76'da Vecihi Hürkuş ve Misak-ı İktisadi kararları üzerindeki soruları yanıtlıyoruz.",
    konuOzeti: [
      'Bir ülkenin ekonomik bağımsızlığını koruması için ham maddesini ve yerli üretimini stratejik sektörlerde değerlendirmesi gerekir.',
      '17 Şubat–4 Mart 1923 tarihlerinde düzenlenen Türkiye İktisat Kongresi ve kabul edilen Misak-ı İktisadi kararları, genç Cumhuriyetin yerli üretim ve tasarruf politikalarının temelini oluşturmuştur.',
    ],
    etkinlikler: [
      {
        tur: 'Düşünelim',
        baslik: 'Kaynaklar ve ekonomik faaliyetler eşleştirmesi',
        sayfa: 74,
        sorular: [
          {
            no: '1',
            soru: 'Görselleri inceleyiniz ve ülkemizin kaynakları ile bu kaynaklara dayalı ekonomik faaliyetleri yazınız.',
            cevap: '<ul><li><strong>Sol üst (Örnek):</strong> Kaynağın adı: <strong>Toprak</strong> — Ekonomik faaliyetin adı: <strong>Tarım</strong></li><li><strong>Orta üst (Güneş panelleri):</strong> Kaynağın adı: <strong>Güneş</strong> — Ekonomik faaliyetin adı: <strong>Enerji üretimi (Yenilenebilir enerji)</strong></li><li><strong>Sağ üst (Tomruk ve orman):</strong> Kaynağın adı: <strong>Orman</strong> — Ekonomik faaliyetin adı: <strong>Ormancılık (Kereste ve kâğıt sanayisi)</strong></li><li><strong>Orta sol (Baraj ve türbin):</strong> Kaynağın adı: <strong>Su</strong> — Ekonomik faaliyetin adı: <strong>Enerji üretimi (Hidroelektrik)</strong></li><li><strong>Orta sağ (Dolum tesisi):</strong> Kaynağın adı: <strong>Tarım ürünleri ve sanayi tesisleri</strong> — Ekonomik faaliyetin adı: <strong>Sanayi (Gıda ve içecek sanayisi)</strong></li><li><strong>Alt orta (Yer altı galerisi):</strong> Kaynağın adı: <strong>Maden</strong> — Ekonomik faaliyetin adı: <strong>Madencilik</strong></li><li><strong>Sol alt (Kumsal ve deniz):</strong> Kaynağın adı: <strong>Deniz, kıyı ve iklim</strong> — Ekonomik faaliyetin adı: <strong>Turizm</strong></li><li><strong>Sağ alt (Büyükbaş hayvanlar):</strong> Kaynağın adı: <strong>Hayvanlar ve meralar</strong> — Ekonomik faaliyetin adı: <strong>Hayvancılık</strong></li></ul>',
          },
        ],
      },
      {
        tur: 'Keşfedelim',
        baslik: 'Vecihi Hürkuş ve sivil havacılık girişimleri',
        sayfa: 75,
        sorular: [
          {
            no: '1',
            soru: 'Vecihi Hürkuş’un ortaya koyduğu girişimlere benzer şekilde, Türkiye’nin gelişimine katkı sağlayan başka hangi kalkınma hamleleri vardır? İki örnek veriniz.',
            ornekCevap: true,
            cevap: '<ol><li><strong>Nuri Demirağ’ın Demiryolu ve Uçak Fabrikası Girişimleri:</strong> Ülkeyi demiryollarıyla örmüş, ilk yerli uçak fabrikasını ve Gök Okulu’nu kurmuştur.</li><li><strong>Mehmet Ali Kâğıtçı’nın İzmit Kâğıt Fabrikası (SEKA):</strong> Kâğıt ve selülozda dışa bağımlılığı azaltarak eğitim ve basın hayatının yerli kaynakla desteklenmesini sağlamıştır.</li></ol>',
          },
          {
            no: '2',
            soru: 'Verdiğiniz örneklerdeki hamlelerin neden önemli olduklarını ve ülkenin hangi ihtiyaçlarına çözüm ürettiklerini gerekçeleriyle yazınız.',
            ornekCevap: true,
            cevap: 'Demiryolu ve havacılık yatırımları şehirler arasındaki ulaşım süresini kısaltıp ticareti canlandırırken, kâğıt fabrikası ise savaş ve kriz dönemlerinde dahi gazete, kitap ve resmî belgelerin basımının aksamadan sürdürülmesini sağlamıştır.',
          },
          {
            no: '3',
            soru: 'Vecihi Hürkuş’un girişimleri Türkiye’de havacılık alanında bir kalkınma hamlesi olarak değerlendirildiğinde, bu çalışmaların toplum yaşamına (ekonomi, teknoloji, ulaşım, eğitim gibi alanlarda) ne gibi somut etkileri olmuştur?',
            cevap: 'Ulaşımda uzak bölgeler arasında hızlı haberleşme ve acil tıbbi müdahale imkânı doğmuş; teknik eğitim (tayyare mektebi) aracılığıyla yeni pilot ve mühendisler yetişmiş; teknoloji ve ekonomi alanında yerli üretim öz güveni kazanılmıştır.',
          },
        ],
      },
      {
        tur: 'Öğrenelim',
        baslik: 'Misak-ı İktisadi kararlarının 4. maddesi tablosu',
        sayfa: 76,
        sorular: [
          {
            no: '1',
            soru: 'Türkiye İktisat Kongresinde alınan Misak-ı İktisadi kararlarının 4. maddesini dikkate alarak ekonomik bağımsızlık, yerli üretim ve toplumsal sorumluluk kavramlarına yönelik tabloyu doldurunuz.',
            ornekCevap: true,
            cevap: '<ul><li><strong>Ekonomik bağımsızlık — Neden önemliydi?</strong> Siyasi bağımsızlığın kalıcı olması için ekonomide dışa bağımlılıktan kurtulmak şarttır. <strong>Günümüzdeki örneği:</strong> Yerli ve millî enerji arama gemileriyle denizlerimizde enerji aranması ve yerli savunma sistemlerinin üretilmesi.</li><li><strong>Yerli üretim — Neden önemliydi?</strong> Tüketilen ürünlerin yurt içinde üretilmesi döviz kaybını önler ve yeni iş sahaları açar. <strong>Günümüzdeki örneği:</strong> Türkiye’nin yerli elektrikli otomobili ve yerli beyaz eşya/tekstil sanayisi.</li><li><strong>Toplumsal sorumluluk — Neden önemliydi?</strong> İsraftan kaçınmak, zaman ve emeği verimli kullanmak tüm vatandaşların ortak çabasıyla kalkınmayı hızlandırır. <strong>Günümüzdeki örneği:</strong> Sıfır Atık projesine destek verilmesi, yerli ürünlerin tercih edilmesi ve enerji tasarrufu yapılması.</li></ul>',
          },
          {
            no: '2',
            soru: 'Sizce güçlü bir ülke için bu üç kavramdan hangisi daha önemlidir? Neden?',
            ornekCevap: true,
            cevap: 'Bu üç kavram birbirini tamamlar; ancak temelde <strong>yerli üretim</strong> ve <strong>toplumsal sorumluluk</strong> birleştiğinde gerçek <strong>ekonomik bağımsızlık</strong> ortaya çıkar. Bir ülkenin üretemeden ekonomik açıdan bağımsız kalması mümkün değildir.',
          },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-77-81',
    sayfalar: [77, 78, 79, 80, 81],
    guncelleme: G,
    konu: 'Cumhuriyetin İlk Yıllarındaki Öncü Girişimciler',
    giris: "Sayfa 77–81'de Şakir Zümre, Nuri Killigil, Mehmet Ali Kâğıtçı, Nuri Demirağ ve Zihni Derin'in ülkemize kazandırdığı yerli üretim hamlelerini inceliyoruz.",
    etkinlikler: [
      {
        tur: 'Öğrenelim',
        baslik: 'Cumhuriyet dönemi sanayi ve tarım öncüleri',
        sayfa: 77,
        sorular: [
          {
            no: '1',
            soru: '(Sayfa 77) Şakir Zümre’nin yaptığı bu millî hamlenin Türk ordusu için önemi nedir? Açıklayınız.',
            cevap: 'Türk Silahlı Kuvvetlerinin denizaltı su bombaları, mayın, el bombası ve aydınlatma fişekleri gibi kritik mühimmat ihtiyacını yerli imkânlarla karşılayarak ordumuzun dışa bağımlılığını azaltmış ve savunma gücünü artırmıştır.',
          },
          {
            no: '2',
            soru: '(Sayfa 78) Kaynak C’de yer alan “Tezgâhtan çıkardığı her tabanca onun gözünde mukaddes bir varlıktı.” ifadesi, Nuri Killigil’in vatanseverliği hakkında size neler hissettiriyor?',
            ornekCevap: true,
            cevap: 'Nuri Killigil’in üretim faaliyetlerini yalnızca ticari bir kazanç olarak görmediğini, ürettiği her parçayı vatan savunmasına ve ordunun güçlenmesine hizmet eden kutsal bir görev saydığını göstermektedir.',
          },
          {
            no: '3',
            soru: '(Sayfa 79) Savaş yıllarında kâğıt üretimi olmasaydı eğitim, gazete, dergi ve tarihî belgeler açısından ne gibi sorunlar yaşanabilirdi?',
            cevap: 'Ders kitapları, defterler, gazeteler ve resmî evraklar basılamaz; eğitim faaliyetleri aksar, halkın haber alma hakkı kısıtlanır ve devletin yazılı kayıtları dışa bağımlı hâle gelirdi.',
          },
          {
            no: '4',
            soru: '(Sayfa 80) Nuri Demirağ’ın demiryolu, sanayi ve havacılık alanlarında yaptığı çalışmaların Türkiye’nin kalkınma ve modernleşme sürecine katkıları nelerdir?',
            cevap: 'Ülkenin farklı bölgelerini demiryollarıyla birbirine bağlayarak ticareti kolaylaştırmış, Nu.D-36 uçağını ve Gök Okulu’nu kurarak havacılık teknolojisinde öncülük etmiş; kâğıt, çimento ve demir-çelik fabrikalarıyla sanayileşmenin önünü açmıştır.',
          },
        ],
      },
      {
        tur: 'Öğrenelim',
        baslik: 'Zihni Derin ve tarım ürünü seçimi',
        sayfa: 81,
        sorular: [
          {
            no: '1',
            soru: 'Bir ziraat mühendisi olduğunuzu hayal ediniz. Türkiye’nin iklim ve toprak özelliklerine uygun bir tarım ürünü seçerek ülke ekonomisine katkısını, ihracat potansiyelini ve insanların refahına etkisini açıklayınız.',
            ornekCevap: true,
            cevap: '<ul><li><strong>Seçilen Ürün:</strong> Zeytin ve fındık (örneğin Karadeniz’de fındık veya Ege-Marmara’da zeytin).</li><li><strong>Ülke ekonomisine katkısı:</strong> İşlenerek yağ, gıda ve kozmetik sanayisine ham madde sağlar, tarımda çalışan binlerce kişiye geçim kaynağı oluşturur.</li><li><strong>İhracat potansiyeli ve faydaları:</strong> Dünyada yüksek talep gördüğü için ülkeye düzenli döviz girdisi kazandırır ve dış ticaret dengemizi güçlendirir.</li><li><strong>Günlük yaşam ve refaha katkısı:</strong> Üretici ailelerin gelir düzeyini yükseltir, sağlıklı beslenmeyi destekler ve kırsal bölgelerde yaşam kalitesini artırır.</li></ul>',
          },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-82-87',
    sayfalar: [82, 83, 84, 85, 86, 87],
    guncelleme: G,
    konu: 'Kalkınma Hamlelerinin Seyri ve Günümüz Millî Teknoloji Projeleri',
    giris: "Sayfa 82–87'de Devrim otomobilini, millî kalkınma hızını etkileyen etkenleri, AR-GE ve yenilikçilik projelerini (KAAN, İHA/SİHA, MİLGEM, TCG Anadolu, TUA, Bilişim Vadisi, TURKOVAC, yerli elektrikli otomobil) ve tablo etkinliklerini ele alıyoruz.",
    etkinlikler: [
      {
        tur: 'Öğrenelim',
        baslik: 'Devrim otomobili ve kalkınmayı etkileyen etkenler',
        sayfa: 82,
        sorular: [
          {
            no: '1',
            soru: 'Cumhuriyetin ilk yıllarında başlatılan millî kalkınma hamlelerinin zamanla yavaşlamasında etkili olan siyasi ve ekonomik etkenler nelerdir? Söyleyiniz.',
            cevap: 'II. Dünya Savaşı yıllarındaki ham madde ve bütçe sıkıntıları, savaş sonrası ucuz ithal ürünlerin yerli üreticinin rekabet gücünü azaltması, özel sektör sermaye yetersizliği, hükûmet değişiklikleriyle planların yarım kalması, nitelikli teknik eleman eksikliği ve askerî müdahalelerin yol açtığı siyasi istikrarsızlıktır.',
          },
          {
            no: '2',
            soru: 'Devrim arabasının üretimi o yıllarda sürdürülseydi Türkiye’nin günümüzdeki yerli otomotiv teknolojisi ve sanayi gücü nasıl bir gelişim gösterirdi? Açıklayınız.',
            ornekCevap: true,
            cevap: 'Türkiye çok daha erken dönemde kendi otomotiv yan sanayisini, motor teknolojisini ve mühendislik birikimini oluşturabilir; bugün küresel ölçekte köklü otomobil markalarına ve yüksek ihracat gelirine sahip olabilirdi.',
          },
        ],
      },
      {
        tur: 'Öğrenelim',
        baslik: 'Çalışkanlık, AR-GE ve millî üretim tablosu',
        sayfa: 83,
        sorular: [
          {
            no: '1',
            soru: 'Aziz Sancar ve Thomas Edison’un sözlerinden yola çıkarak sizce başarıda zekâ mı yoksa çalışkanlık mı daha önemlidir? Kendi hayatınızdan veya gözlemlediğiniz örneklerden hareketle açıklayınız.',
            ornekCevap: true,
            cevap: 'Her iki bilim insanı da emeğin ve azmin belirleyici olduğunu vurgulamaktadır. Düzenli çalışmadan zekâ tek başına kalıcı bir başarı getirmez; örneğin bir sınavda veya projede planlı ve sabırlı çalışan öğrenciler her zaman daha sağlam sonuçlara ulaşır.',
          },
          {
            no: '2',
            soru: 'Millî üretimin önemini değerlendiren tabloyu doldurunuz.',
            cevap: '<ul><li><strong>Yerli elektrikli araç üretimi — Neden?</strong> Ulaşımda dışa bağımlılığı azaltmak, çevre dostu ve akıllı araç teknolojisinde söz sahibi olmak için. <strong>Sonuç:</strong> Ülkede mobilite ekosistemi kurulur, yeni istihdam sağlanır ve cari açık azalır.</li><li><strong>Yerli tekstil üretimi — Neden?</strong> Ülkemizin pamuk ve ham madde gücünü katma değerli ürünlere dönüştürmek için. <strong>Sonuç:</strong> Tüketiciler kaliteli ürünlere uygun fiyata ulaşır, ihracat ve ülke geliri artar.</li><li><strong>Yerli İHA ve savunma sistemleri — Neden?</strong> Kriz ve ambargo dönemlerinde başka ülkelere bağlı kalmadan güvenliğimizi sağlamak için. <strong>Sonuç:</strong> Operasyonel bağımsızlık kazanılır ve savunma ihracatıyla ekonomiye yüksek döviz girdisi sağlanır.</li></ul>',
          },
        ],
      },
      {
        tur: 'Öğrenelim',
        baslik: 'Günümüz teknoloji hamleleri ve Misak-ı İktisadi analizi',
        sayfa: 86,
        sorular: [
          {
            no: '1',
            soru: '(Sayfa 86) Millî kalkınma hamleleri bir ülkenin bölgesel ve küresel güç olmasına nasıl katkı sağlar? Tartışınız.',
            cevap: 'Savunma, uzay, enerji ve yazılımda kendi teknolojisini üreten ülkeler krizlere karşı dayanıklı hâle gelir; başka devletlere muhtaç olmadan bağımsız kararlar alabilir ve ihraç ettiği yüksek teknolojili ürünlerle uluslararası alanda saygınlık kazanır.',
          },
          {
            no: '2',
            soru: '(Sayfa 86) Araştırmacı ve sorgulayıcı bireyler olmak, bilim ve sanayi alanındaki gelişmeleri takip etmek bir ülkenin kalkınmasına nasıl katkı sağlar?',
            cevap: 'Bilimsel gelişmeleri izleyen ve merak eden gençler yeni projeler ve buluşlar ortaya koyar; böylece toplumda yenilikçilik (inovasyon) kültürü güçlenir ve kalkınma kalıcı hâle gelir.',
          },
          {
            no: '3',
            soru: '(Sayfa 87) Misak-ı İktisadi kararlarının 4. maddesindeki ifadeleri analiz ederek tabloyu doldurunuz.',
            cevap: '<ul><li><strong>“Kendi yetiştirir/üretir.” — Millî Kalkınma Hamlesi:</strong> Yerli sanayi kurulması, demiryolu yapımı, çay tarımının başlaması, kâğıt fabrikasının kurulması ve günümüz yerli teknoloji projeleri (KAAN, TUA, yerli otomobil vb.). <strong>Ortaya Çıkmasında Rol Oynayan Unsurlar:</strong> Ekonomik bağımsızlık ve yerli üretimi artırma hedefi. <strong>Gerekçesi:</strong> Dışa bağımlılığı azaltmak ve ülke ekonomisini güçlendirmek.</li><li><strong>“Vakitte, servette ve ithalatta israftan kaçar.” — Ortaya Çıkmasında Rol Oynayan Unsurlar:</strong> Tasarruf bilinci, kaynakların verimli kullanımı ve cari açığı önleme amacı. <strong>Gerekçesi:</strong> Eldeki sermayeyi ve zamanı boşa harcamadan millî yatırımlara yönlendirmek.</li><li><strong>“Çok çalışır/Gece gündüz çalışır.” — Ortaya Çıkmasında Rol Oynayan Unsurlar:</strong> Çalışkanlık, üretkenlik ve vatanseverlik değerleri. <strong>Gerekçesi:</strong> Millî üretimi kesintisiz sürdürerek ülkeyi çağdaş medeniyetler seviyesine çıkarmak.</li></ul>',
          },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-88-93',
    sayfalar: [88, 89, 90, 91, 92, 93],
    guncelleme: G,
    konu: 'Tarih Şeridinde Kalkınma Hamleleri ve TEKNOFEST',
    giris: "Sayfa 88–93 arasında 1923'ten günümüze kalkınma tarih şeridini analiz ediyor, ilerlemenin yavaşladığı dönemleri kanıtlarıyla inceliyor ve kendi millî hamle projemizi tasarlıyoruz.",
    etkinlikler: [
      {
        tur: 'Öğrenelim',
        baslik: 'Tarih şeridi ve yavaşlama dönemleri',
        sayfa: 90,
        sorular: [
          {
            no: '1',
            soru: 'Tarih şeridinden yararlanarak ilerlemenin yavaşladığı dönemleri, görüşlerinizi ve kanıtları tabloya yazınız.',
            cevap: '<ul><li><strong>1939–1945 (II. Dünya Savaşı):</strong> <em>Görüşlerim:</em> Savaş şartları ekonomik kaynakları ve üretimi zorlamıştır. <em>Kanıtlar:</em> Ham madde temininde güçlükler yaşanması ve mevcut yatırımların yavaşlaması.</li><li><strong>1960 ve 1980 (Askerî Müdahaleler):</strong> <em>Görüşlerim:</em> Siyasi istikrarsızlık ekonomik planların sürekliliğini bozmuştur. <em>Kanıtlar:</em> 1961’de üretilen Devrim otomobilinin seri üretime geçemeden yarım kalması ve yatırımların aksaması.</li><li><strong>2016 (15 Temmuz Darbe Girişimi):</strong> <em>Görüşlerim:</em> Ekonomide kısa süreli dalgalanmaya yol açmış, ardından savunma ve teknolojiye yönelim hızlanmıştır. <em>Kanıtlar:</em> Bu dönemden sonra Millî Teknoloji Hamlesi kavramının benimsenip hız kazanması.</li></ul>',
          },
          {
            no: '2',
            soru: 'Türkiye’nin kalkınma hamlelerinin toplumsal ve ekonomik yaşama etkileri hakkında neler söyleyebilirsiniz?',
            cevap: 'Barajlar, demiryolları, hızlı tren, şehir hastaneleri ve teknoloji yatırımları sayesinde iş olanakları artmış; ulaşım, sağlık ve dijital kamu hizmetlerine erişim kolaylaşmış; yerli üretim toplumda öz güven ve ortak hedef bilinci oluşturmuştur.',
          },
        ],
      },
      {
        tur: 'Değerlendirelim',
        baslik: 'Geleceğin millî hamle projesi ve metin',
        sayfa: 92,
        sorular: [
          {
            no: '1',
            soru: '(Sayfa 92) Şablonu millî kalkınma hamlelerini ve TEKNOFEST’i göz önünde bulundurarak doldurunuz.',
            ornekCevap: true,
            cevap: '<ul><li><strong>Millî kalkınma hamlelerinin ve TEKNOFEST’in toplumsal etkisi:</strong> Gençlerin bilime ve üretime ilgisi artar, toplumda millî öz güven ve ortak başarı duygusu güçlenir.</li><li><strong>Ekonomik etkisi:</strong> Yeni girişimler ve yerli ürünler ortaya çıkar, istihdam artar ve ithalata bağımlılık azalır.</li><li><strong>Yeni kalkınma hamlesi isteği — Alanım:</strong> Yenilenebilir enerji ve tarım teknolojileri. <strong>Projem:</strong> Güneş enerjisiyle çalışan, toprak nemini sensörlerle ölçüp otomatik damla sulama yapan akıllı tarım dronu ve sulama sistemi. <strong>Katkısı:</strong> Su ve enerji tasarrufu sağlayarak tarımsal verimi artırır.</li></ul>',
          },
          {
            no: '2',
            soru: '(Sayfa 93) Millî kalkınma bilinci, çalışkanlık, vatanseverlik, üretkenlik ve vefa değerlerine vurgu yapan kısa bir metin oluşturunuz.',
            ornekCevap: true,
            cevap: 'Cumhuriyetimizin ilk yıllarında Nuri Demirağ’dan Şakir Zümre’ye, Zihni Derin’den Mehmet Ali Kâğıtçı’ya uzanan öncü isimler vatanseverlik ve çalışkanlıklarıyla ülkemizin üretim temellerini atmıştır. Onların büyük emeklerine karşı duyduğumuz vefanın en güzel göstergesi, bugün aynı üretkenlik ve millî kalkınma bilinciyle bilim ve teknoloji projelerinde yer almaktır.',
          },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-94-103',
    sayfalar: [94, 95, 96, 97, 98, 99, 100, 101, 102, 103],
    guncelleme: G,
    konu: 'Ekonomik Gelişmişlik ve Üretim, Dağıtım, Tüketim Döngüsü',
    giris: "Sayfa 94–103 arasında mali, kültürel ve demografik unsurları; üretim-dağıtım-tüketim aşamalarını ve gelişmiş ile gelişmekte olan ülkelerin ekonomik döngülerini inceliyoruz.",
    etkinlikler: [
      {
        tur: 'Düşünelim & Keşfedelim',
        baslik: 'Üretim, dağıtım ve tüketim süreçleri',
        sayfa: 96,
        sorular: [
          {
            no: '1',
            soru: '(Sayfa 96) Yaşadığınız çevrede üretilen bir ürün seçiniz. Bu ürünün üretim, dağıtım ve tüketim aşamalarını görseldeki pamuk örneğine benzer şekilde açıklayınız.',
            ornekCevap: true,
            cevap: '<ol><li><strong>Üretim (Ham madde):</strong> Tarlalarda buğdayın ekilip biçerdöverlerle hasat edilmesi.</li><li><strong>Üretim (İşleme):</strong> Buğdayın un fabrikalarında öğütülerek una dönüştürülmesi ve fırınlarda ekmek hâline getirilmesi.</li><li><strong>Dağıtım:</strong> Pişirilen ekmeklerin kasalara yerleştirilip dağıtım araçlarıyla marketlere ve mahalle bakkallarına ulaştırılması.</li><li><strong>Tüketim:</strong> Vatandaşların market ve fırınlardan ekmeği satın alarak sofralarında tüketmesi.</li></ol>',
          },
          {
            no: '2',
            soru: '(Sayfa 96) Yaşadığınız çevrede yürütülen üretim, dağıtım ve tüketim süreçlerinin geliştirdiği ekonomik faaliyetlere örnekler veriniz.',
            ornekCevap: true,
            cevap: 'Tarım, un ve gıda sanayisi, ambalaj üretimi, nakliye-lojistik hizmetleri ve perakende mağazacılık gelişen başlıca ekonomik faaliyetlerdir.',
          },
        ],
      },
      {
        tur: 'Öğrenelim',
        baslik: 'Mali, kültürel ve demografik unsurlar ile ülke karşılaştırmaları',
        sayfa: 99,
        sorular: [
          {
            no: '1',
            soru: '(Sayfa 99) Bir ülkenin ekonomik gelişmişliği için mali güç, kültürel birikim ve demografik yapının birbirini nasıl tamamladığını örnek vererek açıklayınız.',
            cevap: 'Bir ülkede fabrikalar ve teknolojik altyapı kurmak için <strong>mali güç</strong> (sermaye), bu fabrikalarda çalışıp yenilik üretecek genç ve nitelikli çalışanlar için <strong>demografik yapı</strong>, çalışma disiplini ve eğitim değerleri için ise <strong>kültürel birikim</strong> gerekir. Örneğin nitelikli genç nüfus sermaye yatırımlarıyla desteklenirse yüksek katma değerli üretim gerçekleşir.',
          },
          {
            no: '2',
            soru: '(Sayfa 103) Gelişmiş ve gelişmekte olan ülkelerde üretim, dağıtım, tüketim döngülerini karşılaştırarak tabloyu doldurunuz.',
            cevap: '<ul><li><strong>Gelişmiş Ülkelerde — Üretim:</strong> Yüksek teknoloji ve otomasyon kullanılır; üretim kalitesi ve verimliliği yüksektir. <strong>Dağıtım:</strong> Hızlı tren, modern limanlar ve gelişmiş lojistik ağlarıyla ürünler kısa sürede taşınır. <strong>Tüketim:</strong> Gelir yüksek olduğu için temel ihtiyaçların yanında eğitim, kültür ve teknoloji hizmetlerine yönelik tüketim fazladır ve tüketim dengelidir.</li><li><strong>Gelişmekte Olan Ülkelerde — Üretim:</strong> Üretim kapasitesi büyümekle birlikte sermaye ve teknoloji altyapısı geliştirilmektedir. <strong>Dağıtım:</strong> Ulaşım ve depolama ağları zaman zaman yetersiz kalabildiğinden dağıtım daha yavaş işleyebilir. <strong>Tüketim:</strong> Tüketimde gıda, barınma ve ulaşım gibi temel ihtiyaçlar ön plandadır.</li></ul>',
          },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-104-107',
    sayfalar: [104, 105, 106, 107],
    guncelleme: G,
    konu: 'Tasarrufun Önemi ve Ekonomik Kavramlar Değerlendirmesi',
    giris: "Sayfa 104–107'de Tasarruf Kulübü örnek olayını, Tasarruf Haritasını, Rolümüz Ekonomi sorularını ve sayfa 107'deki Değerlendirelim eşleştirme etkinliğini tamamlıyoruz.",
    etkinlikler: [
      {
        tur: 'Öğrenelim',
        baslik: 'Tasarruf Kulübü ve Tasarruf Haritası',
        sayfa: 105,
        sorular: [
          {
            no: '1',
            soru: 'Yukarıda verilen örnek olaya başlık olarak ne yazarsınız? Neden?',
            ornekCevap: true,
            cevap: '<strong>Önerilen Başlık:</strong> “Damlaya Damlaya Kütüphane Olur” veya “Küçük Tasarruflar, Büyük Hayaller”. Çünkü öğrenciler harçlıklarından ayırdıkları küçük paraları biriktirerek okullarına büyük ve kalıcı bir kütüphane kazandırmışlardır.',
          },
          {
            no: '2',
            soru: 'Siz olsaydınız tasarruf edilen parayı hangi amaçla kullanmak isterdiniz? Düşüncelerinizi açıklayınız.',
            ornekCevap: true,
            cevap: 'Okulumuza küçük bir bilim ve robotik atölyesi malzemeleri almak veya yardıma ihtiyacı olan öğrencilerin kırtasiye giderlerini karşılamak için kullanırdım.',
          },
          {
            no: '3',
            soru: 'Aşağıda verilen “Tasarruf Haritası”nı doldurunuz.',
            ornekCevap: true,
            cevap: '<ul><li><strong>Bir haftalık tasarruf hedefi:</strong> Haftalık harçlığımın %20’sini kumbaraya atmak, evde su ve elektrik kullanımında israftan kaçınmak.</li><li><strong>Evde tasarruf edilebilecek 3 alan ve yapılabilecekler:</strong> (1) <em>Su:</em> Diş fırçalarken musluğu kapatmak. (2) <em>Elektrik:</em> Kullanılmayan oda ışıklarını söndürmek. (3) <em>Gıda/Ekonomi:</em> İhtiyaç dışı atıştırmalık almamak ve bayat ekmekleri değerlendirmek.</li><li><strong>Aile bütçesine katkısı:</strong> Faturaların ve gereksiz harcamaların azalmasını sağlayarak eğitim ve zorunlu ihtiyaçlar için birikim oluşturulmasına yardımcı olur.</li></ul>',
          },
        ],
      },
      {
        tur: 'Öğrenelim',
        baslik: 'Rolümüz Ekonomi tartışma soruları',
        sayfa: 106,
        sorular: [
          {
            no: '1',
            soru: 'Tüm parayı tüketirsek ne olur? Paranın bir kısmıyla tasarruf eder, yatırım yaparsak ne olur?',
            cevap: 'Tüm para tüketilirse yeni fabrikalar kurmak, iş alanları açmak ve acil durumlara hazırlanmak için kaynak kalmaz. Paranın bir kısmıyla tasarruf edip yatırım yaptığımızda ise üretim kapasitesi artar, yeni iş imkânları doğar ve ülke ekonomisi büyür.',
          },
        ],
      },
      {
        tur: 'Değerlendirelim',
        baslik: 'Ekonomik gelişmişlik unsurları ve süreç kavramları',
        sayfa: 107,
        sorular: [
          {
            no: '1',
            soru: 'Her bir ifadenin hangi konuya ait olduğunu belirleyerek ilgili kavram numarasını (1: Mali unsur, 2: Kültürel unsur, 3: Demografik unsur, 4: Üretim, 5: Dağıtım, 6: Tüketim) eşleştiriniz.',
            cevap: '<ol><li>Nüfus oranları ile göç alıp verme durumu → <strong>3 (Demografik unsur)</strong></li><li>Ham maddenin toplanması, işlenmesi, fabrikalarda üretilmesi → <strong>4 (Üretim)</strong></li><li>Kültürel değerler, geleneksel el sanatları veya yöresel ürünler → <strong>2 (Kültürel unsur)</strong> <em>(üretim boyutuyla 4 ile de ilişkili)</em></li><li>Ürünlerin kamyon, tren, gemi, uçakla pazar ve depoya taşınması → <strong>5 (Dağıtım)</strong></li><li>Devletin vergi gelirleri, kamu harcamaları ve bütçe yönetimi → <strong>1 (Mali unsur)</strong></li><li>Tüketicilerin aldıkları ürünler, kullanım alışkanlıkları ve tüketim miktarları → <strong>6 (Tüketim)</strong></li><li>Sinema, müzik, turizm gibi kültürel zenginliklerin ekonomik gelişmeye katkısı → <strong>2 (Kültürel unsur)</strong> <em>(mali katkısı yönüyle 1 ile de ilişkili)</em></li><li>Fabrikalarda üretilen ürünlerin tüketicilere ulaştırılması → <strong>5 (Dağıtım)</strong></li><li>Üretimden dağıtıma tüm ekonomik faaliyetler için bütçe, yatırım ve vergi düzenlemeleri → <strong>1 (Mali unsur)</strong></li><li>Doğal, beşerî ve sermaye kaynaklarıyla mal ve hizmet ortaya konulması → <strong>4 (Üretim)</strong></li></ol>',
          },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-108-111',
    sayfalar: [108, 109, 110, 111],
    guncelleme: G,
    konu: '5. Öğrenme Alanı — Kendimi Değerlendiriyorum',
    giris: "Sayfa 108–111'de 5. Öğrenme Alanı tanılayıcı dallanmış ağacını, sözcük bulmacasını, çoktan seçmeli testleri ve açık uçlu değerlendirme sorularını çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Kendimi Değerlendiriyorum',
        baslik: 'A. Tanılayıcı Dallanmış Ağaç',
        sayfa: 108,
        sorular: [
          {
            no: '1',
            soru: 'Tanılayıcı dallanmış ağaçtaki doğru çıkış hangisidir?',
            cevap: '<p><strong>Doğru çıkış: 4. ÇIKIŞ</strong></p><ul><li><strong>1. İfade:</strong> “Türkiye İktisat Kongresi’nde (17 Şubat 1923) belirlenen Misak-ı İktisadi kararları, millî kalkınma hamlelerinin temeli olmuştur.” → <strong>D (Doğru)</strong> (Sol kola geçilir).</li><li><strong>2. İfade:</strong> “Birinci Sanayi Planı (1933-1937), tamamen özel sektörün sermayesiyle finanse edilmek üzere hazırlanmıştır.” → <strong>Y (Yanlış)</strong> (Sağ alt kola geçilir).</li><li><strong>3. İfade:</strong> “Türkiye’nin ilk uçak fabrikası (1941), Zihni Derin tarafından kurulmuş önemli bir kalkınma çalışmasıdır.” → <strong>Y (Yanlış)</strong> → <strong>4. ÇIKIŞ</strong>.</li></ul>',
          },
          {
            no: '2',
            soru: 'Tanılayıcı dallanmış ağaçtaki yanlış ifadeleri bulunuz ve doğrularını yazınız.',
            cevap: '<ul><li><em>Yanlış:</em> “Birinci Sanayi Planı (1933-1937), tamamen özel sektörün sermayesiyle finanse edilmek üzere hazırlanmıştır.”<br><strong>Doğrusu:</strong> Birinci Beş Yıllık Sanayi Planı, devletçilik ilkesi doğrultusunda kamu sermayesi ve devlet öncülüğünde uygulanmıştır.</li><li><em>Yanlış:</em> “Türkiye’nin ilk uçak fabrikası (1941), Zihni Derin tarafından kurulmuş önemli bir kalkınma çalışmasıdır.”<br><strong>Doğrusu:</strong> Türkiye’nin ilk uçak fabrikası Nuri Demirağ tarafından kurulmuştur; Zihni Derin Doğu Karadeniz’de çay tarımının öncüsüdür.</li><li><em>Yanlış:</em> “Şakir Zümre’nin 1925’te kurduğu fabrika, kâğıt üretimine odaklanmıştır.”<br><strong>Doğrusu:</strong> Şakir Zümre’nin 1925’te kurduğu fabrika silah, cephane ve savunma sanayi üretimine odaklanmıştır (ilk modern kâğıt fabrikasını 1934’te İzmit’te Mehmet Ali Kâğıtçı kurmuştur).</li></ul>',
          },
        ],
      },
      {
        tur: 'Kendimi Değerlendiriyorum',
        baslik: 'B. Sözcük Bulmacası',
        sayfa: 109,
        sorular: [
          {
            no: '1',
            soru: 'Verilen 19 sözcüğü bulmaca üzerinde bulunuz.',
            cevap: '<ul><li><strong>VATANSEVERLİK:</strong> 1. satır, 8–20. sütunlar (soldan sağa)</li><li><strong>EKONOMİK GELİŞME:</strong> 15. satır 2. sütundan 1. satır 16. sütuna (sağ-yukarı çapraz)</li><li><strong>DEMOGRAFİ:</strong> 10. satır 1. sütundan 2. satır 9. sütuna (sağ-yukarı çapraz)</li><li><strong>TASARRUF:</strong> 10. satır 8. sütundan 3. satır 1. sütuna (sol-yukarı çapraz)</li><li><strong>KALKINMA HAMLELERİ:</strong> 3–19. satırlar, 12. sütun (yukarıdan aşağı)</li><li><strong>SÜRDÜRÜLEBİLİRLİK:</strong> 5. satır, 1–17. sütunlar (soldan sağa)</li><li><strong>EKONOMİ:</strong> 6. satır, 11–17. sütunlar (soldan sağa)</li><li><strong>MİLGEM:</strong> 6–11. satırlar, 16. sütun (yukarıdan aşağı)</li><li><strong>ARGE:</strong> 7. satır, 5–8. sütunlar (soldan sağa)</li><li><strong>ÜRETİM:</strong> 7. satır 11. sütundan 2. satır 6. sütuna (sol-yukarı çapraz)</li><li><strong>SANAYİLEŞME:</strong> 8. satır, 10–20. sütunlar (soldan sağa)</li><li><strong>TURKOVAC:</strong> 10–17. satırlar, 10. sütun (yukarıdan aşağı)</li><li><strong>TUA:</strong> 10. satır, 10–12. sütunlar (soldan sağa)</li><li><strong>İHA:</strong> 11. satır, 11–13. sütunlar (soldan sağa) veya 9–11. satırlar, 13. sütun (yukarıdan aşağı)</li><li><strong>DAĞITIM:</strong> 12. satır, 11–17. sütunlar (soldan sağa)</li><li><strong>TÜKETİM:</strong> 13–19. satırlar, 13. sütun (yukarıdan aşağı)</li><li><strong>TEKNOFEST:</strong> 15. satır, 11–19. sütunlar (soldan sağa)</li><li><strong>FABRİKALAŞMA:</strong> 18. satır, 9–20. sütunlar (soldan sağa)</li><li><strong>BİLİŞİM VADİSİ:</strong> 19. satır, 7–19. sütunlar (soldan sağa)</li></ul>',
          },
        ],
      },
      {
        tur: 'Kendimi Değerlendiriyorum',
        baslik: 'C. Çoktan Seçmeli Sorular',
        sayfa: 110,
        sorular: [
          {
            no: '1',
            soru: 'Türkiye’de yerli ve millî kalkınma hamlelerinin temel amacı aşağıdakilerden hangisiyle doğru şekilde açıklanabilir?',
            cevap: '<strong>C) Bir ülkenin kendi kaynakları, bilgisi ve üretim gücüyle bağımsız olmasını sağlamak</strong><br><em>Açıklama:</em> Metinde yerli üretimin artırılması ve dışa bağımlılığın azaltılması gerektiği vurgulanmaktadır.',
          },
          {
            no: '2',
            soru: 'Verilen göstergelere göre Y ve Z ülkelerinin gelişmişlik düzeyi ile ilgili aşağıdaki yargılardan hangisi doğrudur?',
            cevap: '<strong>B) Y ülkesi, ekonomik ve sosyal göstergelere göre gelişmiş bir ülkedir.</strong><br><em>Açıklama:</em> Y ülkesinin kişi başına geliri (40.000), okuryazarlık oranı (%98), ihracat geliri ve sanayi üretimi yüksektir.',
          },
          {
            no: '3',
            soru: 'Ülkelerin ekonomik gelişmişliği ile tasarruf davranışları arasındaki ilişkiyle ilgili aşağıdaki ifadelerden hangisi doğru olamaz?',
            cevap: '<strong>C) Tasarruf kültürel bir unsur olduğundan ekonomik gelişmişliği etkiler.</strong><br><em>Açıklama:</em> Verilen bilgiler sermaye, tasarruf ve yatırım arasındaki mali ilişkiyi açıklamaktadır; tasarruf metinde kültürel unsur olarak tanımlanmamıştır.',
          },
          {
            no: '4',
            soru: '(Sayfa 111) Misak-ı İktisadi’nin 4. maddesi dikkate alındığında Cumhuriyet’in ilk yıllarındaki kalkınma hamlelerinin temel dayanağı aşağıdakilerden hangisidir?',
            cevap: '<strong>D) Toplumsal dayanışma ve millî birlik ruhuyla hareket etmek.</strong><br><em>Açıklama:</em> “Hangi sınıftan olurlarsa olsunlar birbirlerine candan bağlıdırlar; el birliğiyle çalışırlar” ifadesi toplumsal dayanışmayı vurgular.',
          },
        ],
      },
      {
        tur: 'Kendimi Değerlendiriyorum',
        baslik: 'Ç. Açık Uçlu Sorular',
        sayfa: 111,
        sorular: [
          {
            no: '1',
            soru: 'Sizce Mustafa Kemal Atatürk neden ekonominin başarılı olmasını istemiştir?',
            cevap: 'Savaş meydanlarında kazanılan askerî ve siyasi zaferlerin kalıcı olabilmesi, ülkenin dışa bağımlı olmadan tam bağımsızlığını koruyabilmesi ve halkın refahının yükselmesi ekonomik başarıya bağlı olduğu için ekonomiye büyük önem vermiştir.',
          },
          {
            no: '2',
            soru: 'Türkiye İktisat Kongresi’nde alınan kararlar, sizce genç Cumhuriyet’in geleceğine nasıl yön vermiştir? Açıklayınız.',
            cevap: 'Yerli üretimi ve girişimciliği teşvik ederek fabrikaların kurulmasını, demiryolu ve sanayi yatırımlarının başlamasını, israftan kaçınılmasını ve millî bir ekonomi politikası oluşturulmasını sağlamıştır.',
          },
          {
            no: '3',
            soru: 'Metne göre tasarrufların artması bir ülkenin üretim ve yatırım süreçlerini nasıl etkiler? Yazınız.',
            cevap: 'Tasarrufların artması yatırımlar için daha fazla sermaye ve kaynak oluşmasını sağlar; yatırımların artması ise üretim kapasitesinin, ulaşım ve teknoloji altyapısının güçlenmesine katkıda bulunur.',
          },
          {
            no: '4',
            soru: 'Metindeki bilgilerden yola çıkarak tasarrufu artırmaya yönelik alınabilecek önlemler nelerdir? Bu önlemlerin ülkenin ekonomik gelişmişliğine nasıl katkıda bulunabileceğini açıklayınız.',
            ornekCevap: true,
            cevap: 'Bireylerin bütçe planlaması yapması, enerji-su israfını önlemesi, geri dönüşümü yaygınlaştırması ve devletin tasarrufu teşvik eden kampanya/programlar düzenlemesi alınabilecek başlıca önlemlerdir. Artan birikimler yatırıma ve üretime dönüşerek ekonomiyi güçlendirir ve yaşam standardını yükseltir.',
          },
        ],
      },
    ],
  },
];
