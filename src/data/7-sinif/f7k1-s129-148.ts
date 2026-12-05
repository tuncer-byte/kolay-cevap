import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap, 3. Ünite: Vücudumuzdaki Sistemler (sayfa 129-148).
 * 4. Bölüm: Boşaltım Sistemi, İz Bırakanlar ve Ünite Sonu Değerlendirme.
 */
const G = '2026-12-05';

export const sayfalar129_148: CevapSayfasi[] = [
  {
    slug: 'sayfa-129', sayfalar: [129], guncelleme: G,
    konu: 'Boşaltım Sistemi: Bora’nın futbol maçı sonrası terlemesi',
    giris: "Sayfa 129'da futbol maçında çok su içmesine rağmen hemen tuvalete gitme ihtiyacı duymayan Bora'nın vücudundaki su ve atıkların nasıl uzaklaştırıldığını açıklıyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Terleme ve boşaltım', sayfa: 129,
      sorular: [
        { no: '1', soru: 'Bora neden tuvalete gitme ihtiyacı duymamış olabilir?',
          cevap: 'Bora futbol oynarken çok terlediği için içtiği suyun ve tuzun önemli bir kısmını <strong>deri yoluyla ter olarak</strong> vücudundan atmıştır; ayrıca soluk vermeyle de su buharı kaybetmiştir. Bu nedenle böbreklerde daha az idrar birikmiştir.' },
        { no: '2', soru: 'Atık maddeler başka hangi yollarla Bora’nın vücudundan uzaklaştırılmış olabilir?',
          cevap: '<ul><li><strong>Deri:</strong> Terleme ile su ve tuz.</li><li><strong>Akciğerler:</strong> Soluk verme ile karbon dioksit ve su buharı.</li><li><strong>Kalın bağırsak:</strong> Sindirilemeyen besin posaları ve fazla su.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-130-131', sayfalar: [130, 131], guncelleme: G,
    konu: 'Boşaltım Sistemi Organları (Etkinlik Noktası-15)',
    giris: "Sayfa 130 ve 131'de boşaltım sistemini oluşturan böbrekler, üreter (idrar borusu), mesane (idrar kesesi) ve üretra (idrar kanalı) yapı ve organlarının görevlerini açıklıyoruz.",
    etkinlikler: [
      {
        tur: 'Boşaltım Sistemi', baslik: 'Ön bilgiler ve merak edilenler', sayfa: 130,
        sorular: [
          { no: '1', soru: 'Boşaltım sistemini oluşturan yapı ve organlara ilişkin neler biliyorsunuz?', ornekCevap: true,
            cevap: 'Kanı süzerek zararlı atıkları ve fazla suyu idrar şeklinde vücuttan uzaklaştıran sistemdir. Başlıca organ ve yapıları böbrekler, üreter, mesane ve üretradır.' },
          { no: '2', soru: 'Boşaltım sistemini oluşturan yapı ve organlar ile ilgili merak ettiğiniz sorular nelerdir?', ornekCevap: true,
            cevap: 'Böbreklerimiz bir günde kaç litre kanı süzer, neden iki tane böbreğimiz vardır ve tek böbrekle yaşamak mümkün müdür?' },
          { no: '3', soru: 'Boşaltım sistemini oluşturan yapı ve organların nitelikleri neler olabilir?',
            cevap: 'Böbrekler fasulye şeklinde iki organdır ve kanı süzer; üreter böbreklerle keseyi birleştiren iki ince borudur; mesane idrarın geçici olarak toplandığı kaslı kesedir; üretra ise idrarı dışarı atan kanaldır.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-15', baslik: 'Boşaltım sistemi değerlendirmesi', sayfa: 131,
        sorular: [
          { no: '1', soru: 'Boşaltım sistemini oluşturan yapı ve organlar nelerdir?',
            cevap: '<strong>Böbrekler, üreter (idrar borusu), mesane (idrar kesesi) ve üretra (idrar kanalı).</strong>' },
          { no: '2', soru: 'Bu yapı ve organların görevleri nelerdir?',
            cevap: `<ul>
<li><strong>Böbrekler:</strong> Kanı süzer; yararlı maddeleri geri kazandırır, fazla su, tuz ve üre gibi atıklardan idrar oluşturur.</li>
<li><strong>Üreter (idrar borusu):</strong> İdrarı böbreklerden mesaneye taşır.</li>
<li><strong>Mesane (idrar kesesi):</strong> İdrarı vücut dışına atılıncaya kadar depolar.</li>
<li><strong>Üretra (idrar kanalı):</strong> İdrarın vücuttan dışarı atılmasını sağlar.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-132-133', sayfalar: [132, 133], guncelleme: G,
    konu: 'Bilgi kutusu: Böbrekler, yardımcı organlar ve model performans görevi',
    giris: "Sayfa 132 ve 133'te boşaltım sisteminin temel organları, karaciğerin zararlı maddeleri daha az zararlı hâle getirmesi, yardımcı organlar (deri, akciğerler, kalın bağırsak) ve model performans görevi yer alıyor.",
    konuOzeti: [
      'Karaciğer, sindirim sonucu oluşan zararlı maddeleri (ör. amonyağı üreye) daha az zararlı maddelere dönüştürerek boşaltıma yardımcı olur.',
      'Boşaltıma yardımcı organlar: Deri (terlemeyle su ve tuz atar, vücut ısısını dengeler), Akciğerler (karbon dioksit ve su buharı atar), Kalın bağırsak (sindirilmeyen besin atıklarını ve fazla suyu atar).',
    ],
    etkinlikler: [{
      tur: 'Performans & Bilgi Kutusu', baslik: 'Yardımcı organlar ve model taslağı', sayfa: 133,
      sorular: [
        { no: '1', soru: 'Boşaltıma yardımcı diğer organlar hangileridir ve neleri uzaklaştırır?',
          cevap: '<strong>Deri:</strong> Terlemeyle su ve tuz. <strong>Akciğerler:</strong> Solunumla oluşan karbon dioksit ve su buharı. <strong>Kalın bağırsak:</strong> Sindirilmeyen besin posası ve fazla su. <strong>Karaciğer:</strong> Zararlı atıkları daha az zararlı hâle dönüştürür.' },
        { no: 'Model (s.133)', soru: 'Atık malzemelerle boşaltım sistemi modeli nasıl tasarlanabilir?', ornekCevap: true,
          cevap: 'Fon kartonu üzerine iki adet fasulye şekilli kahverengi karton veya süngerle <strong>böbrekler</strong>, iki adet ince şeffaf pipetle <strong>üreterler</strong>, küçük bir balonla <strong>mesane (idrar kesesi)</strong> ve ucuna takılan kısa bir pipetle <strong>üretra</strong> yapılarak kırmızı/mavi yün ipliklerle damar bağlantıları eklenebilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-134', sayfalar: [134], guncelleme: G,
    konu: 'Kontrol Noktası: Boşaltım organları görev tablosu',
    giris: "Sayfa 134'te verilen sekiz görevin hangi boşaltım veya yardımcı organlara ait olduğunu tablodaki sütunlara göre işaretliyoruz.",
    etkinlikler: [
      {
        tur: 'Kontrol Noktası', baslik: 'Yapı ve organların görevleri tablosu', sayfa: 134,
        sorular: [
          { no: '1', soru: 'Kanın süzülmesini sağlar.', cevap: '<strong>Böbrekler</strong>' },
          { no: '2', soru: 'Terleme yoluyla su ve tuzun vücuttan atılmasını sağlar.', cevap: '<strong>Deri</strong>' },
          { no: '3', soru: 'İdrarın mesaneye iletilmesini sağlar.', cevap: '<strong>İdrar Borusu (Üreter)</strong>' },
          { no: '4', soru: 'Atık maddeleri vücuttan uzaklaştırır.',
            cevap: '<strong>Kalın Bağırsak, Böbrekler, Deri, İdrar Kanalı, Akciğerler</strong> (bu yapı ve organların tamamı farklı türdeki atıkların vücuttan uzaklaştırılmasında görev alır; dışarı atım kanalı olarak kalın bağırsak, deri, idrar kanalı ve akciğerler öne çıkar).' },
          { no: '5', soru: 'İdrarın vücut dışına atılmasını sağlar.', cevap: '<strong>İdrar Kanalı (Üretra)</strong>' },
          { no: '6', soru: 'Karbon dioksidin ve su buharının vücuttan atılmasını sağlar.', cevap: '<strong>Akciğerler</strong>' },
          { no: '7', soru: 'İdrar burada toplanır.', cevap: '<strong>İdrar Torbası (Mesane)</strong>' },
          { no: '8', soru: 'Sindirilmeyen besinlerin vücuttan uzaklaştırılmasını sağlar.', cevap: '<strong>Kalın Bağırsak</strong>' },
        ],
      },
      {
        tur: 'Bağlantı Noktası', baslik: 'Boşaltım sırası', sayfa: 134,
        sorular: [
          { no: 'Sıra', soru: 'İdrarın oluşup vücuttan atılması sırasında hangi yapı ve organlar sırasıyla etkin olur?',
            cevap: 'Kan önce <strong>böbreklere</strong> gelip süzülür ve idrar oluşur; oluşan idrar <strong>üreterden (idrar borusu)</strong> geçerek <strong>mesanede (idrar kesesi)</strong> birikir, dolunca <strong>üretradan (idrar kanalı)</strong> dışarı atılır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-135-137', sayfalar: [135, 136, 137], guncelleme: G,
    konu: 'Boşaltım Sistemi Sağlığı (Etkinlik Noktası-16 ve Performans)',
    giris: "Sayfa 135, 136 ve 137'de bel-sırt ağrısı yaşayan Uygar Bey'in durumu üzerinden yeterli su içmenin, dengeli beslenmenin ve sporun boşaltım sağlığına etkilerini inceliyoruz.",
    konuOzeti: [
      'Aşırı tuzlu ve protein ağırlıklı beslenme ile gereğinden fazla ya da yetersiz su tüketimi böbrekleri yorar.',
      'Yeterli su içmek böbrek taşı ve idrar yolu enfeksiyonu riskini azaltır; kişisel hijyen enfeksiyonlardan korur.',
    ],
    etkinlikler: [{
      tur: 'Etkinlik Noktası-16', baslik: 'Uygar Bey ve boşaltım sağlığı', sayfa: 135,
      sorular: [
        { no: '1', soru: 'Boşaltım sistemi rahatsızlıklarını engellemek için Uygar Bey nasıl beslenmelidir?',
          cevap: 'Aşırı tuzlu, baharatlı ve gereğinden fazla protein içeren gıdaları azaltmalı; sebze-meyve dengeli öğünler tüketmeli ve gün boyunca yeterli miktarda su içmelidir.' },
        { no: '2', soru: 'Yetersiz su içmenin boşaltım sistemi üzerindeki etkileri nelerdir?',
          cevap: 'Böbreklerin kanı süzmesi zorlaşır; atık maddeler yoğunlaşarak <strong>böbrek taşı ve kum</strong> oluşumuna ve <strong>idrar yolu enfeksiyonlarına</strong> yol açabilir.' },
        { no: '3', soru: 'Boşaltım sistemindeki bir rahatsızlık diğer sistemleri nasıl etkiler?',
          cevap: 'Böbrekler kanı yeterince süzemezse kandaki zararlı atıklar ve fazla sıvı birikir; bu durum <strong>dolaşım sistemini</strong> (yüksek tansiyon, ödem), sinir sistemini ve tüm organların sağlıklı çalışmasını olumsuz etkiler.' },
        { no: '4', soru: 'Boşaltım sistemi rahatsızlıkları ile ilgili neleri merak ediyorsunuz?', ornekCevap: true,
          cevap: 'Böbrek taşlarının neden oluştuğunu, diyaliz cihazının böbreğin görevini nasıl üstlendiğini ve böbrek naklinin nasıl yapıldığını merak ediyorum.' },
      ],
    }],
  },
  {
    slug: 'sayfa-138', sayfalar: [138], guncelleme: G,
    konu: 'Etkinlik Noktası-17 ve Kontrol Noktası: Boşaltım sağlığı',
    giris: "Sayfa 138'de boşaltım sağlığını olumsuz etkileyen davranışların düzeltilmesini (Etkinlik 17) ve Kontrol Noktası Doğru/Yanlış ifadelerini cevaplıyoruz.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-17', baslik: 'Yaşam tarzı değişiklikleri', sayfa: 138,
        sorular: [
          { no: 'Değerlendirme', soru: 'Boşaltım sistemi sağlığını olumsuz etkileyen davranışlarınızı düzeltmek için neler yapmalısınız?', ornekCevap: true,
            cevap: 'Susama hissini beklemeden gün içine yayarak yeterli su içmeli, yemeklere fazladan tuz eklememeli, tuvalet ihtiyacını uzun süre ertelememeli, kişisel hijyene özen göstermeli ve soğukta bel-böbrek bölgesini sıcak tutmalıyız.' },
        ],
      },
      {
        tur: 'Kontrol Noktası', baslik: 'Doğru / Yanlış ifadeleri', sayfa: 138,
        sorular: [
          { no: 'a', soru: 'Böbrek sağlığınız için gereksiz ilaç kullanımından kaçınmalısınız.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'b', soru: 'Büyüme ve gelişiminiz için bol bol tuzlu gıdalar yemelisiniz.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Aşırı tuzlu gıdalar böbreklere ve damarlara zarar verdiği için tuz tüketimi sınırlandırılmalıdır.' },
          { no: 'c', soru: 'İdrar yolu rahatsızlıkları yaşamamak için kişisel hijyeninize dikkat etmelisiniz.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'ç', soru: 'Aşırı protein alımından uzak durmalısınız.',
            cevap: '<strong>D (Doğru).</strong>',
            aciklama: 'Kitabın 137. sayfasında belirtildiği gibi gereğinden fazla protein ağırlıklı beslenmek böbreklerin daha çok çalışmasına ve yorulmasına neden olur.' },
          { no: 'd', soru: 'Susamadığınız sürece su içmemelisiniz.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Susamayı beklemeden gün boyunca düzenli aralıklarla yeterli miktarda su içmelisiniz.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-139', sayfalar: [139], guncelleme: G,
    konu: 'Neler Öğrendik? Boşaltım dallanmış ağacı (A) ve böbrek nakli (B)',
    giris: "Sayfa 139'da 4. bölüm sonu değerlendirmesini çözüyoruz: tanılayıcı dallanmış ağaç (A) ve böbrek nakli olan Mehmet'in öyküsüyle ilgili sorular (B).",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · A', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 139,
        sorular: [
          { no: 'A', soru: 'İfadelerin doğru/yanlış yönlerini izleyerek hangi çıkışa ulaşılır?',
            cevap: '<strong>2. Çıkış</strong>',
            aciklama: '1. ifade: "Vücudun sağlıklı kalabilmesi için düzenli ve yeterli miktarda su içilmesi gerekir." → <strong>D</strong>. 2. ifade: "Deri, boşaltıma yardımcı bir organdır." → <strong>D</strong>. 3. ifade: "İdrar kesesi, kandaki atık maddeleri süzerek idrar oluşturur." → <strong>Y</strong> (kanı süzen organ böbreklerdir; idrar kesesi yalnızca idrarı depolar). Bu yol <strong>2. Çıkış</strong>’a çıkar.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Böbrek nakli ve organ bağışı', sayfa: 139,
        sorular: [
          { no: '1', soru: 'Sağlıklı bir böbreğe kavuşmak Mehmet’in yaşamında neleri değiştirmiş olabilir?',
            cevap: 'Haftada üç gün diyaliz makinesine bağlanma zorunluluğu, seyahat kısıtlaması ve su içme sınırlamaları sona ermiş; sağlığına kavuşarak günlük yaşamına, okul/iş hayatına ve sosyal etkinliklerine özgürce dönebilmiştir.' },
          { no: '2', soru: 'Kendinizi organ bağışı bekleyen bir hastanın yerine koysanız neler hissederdiniz?', ornekCevap: true,
            cevap: 'Her gün umutla gelecek haberi beklerken zorlanır; uygun bağış bulunduğunu öğrendiğimde ise hem bağışçıya ve ailesine derin bir minnet duyar hem de hayata yeniden başlamış gibi büyük bir sevinç hissederdim.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-140', sayfalar: [140], guncelleme: G,
    konu: 'Bilgi kutusu: İz Bırakanlar (Zehrâvî, İbni Sina, Sabuncuoğlu, Malpighi)',
    giris: "Sayfa 140'ta soru yok; tıp ve anatomi tarihine yön veren Zehrâvî, İbni Sina, Sabuncuoğlu Şerefeddin ve Marcello Malpighi'nin çalışmaları anlatılıyor. Aşağıda özeti ve pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Zehrâvî (936-1013): "Et-Tasrif" eserinde 200’den fazla cerrahi aleti çizdi, ameliyatlarda dikişle kapatma yöntemine öncülük etti.',
      'İbni Sina (980-1037): "El-Kânûn fi’t-tıb" yazarıdır; mikrop kavramını ortaya koydu, şeker hastalığının idrardan anlaşılabileceğini belirtti.',
      'Sabuncuoğlu Şerefeddin: Cerrahi müdahaleleri ilk kez minyatür tekniğiyle resimledi.',
      'Marcello Malpighi (1628-1694): Mikroskopla kılcal damarları ve alyuvarları gözlemleyerek bilim dünyasına kazandırdı.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tıp bilginlerini pekiştir', sayfa: 140,
      sorular: [
        { no: '1', soru: 'Kılcal damar ve alyuvarları mikroskopla inceleyip bilim dünyasına tanıtan kimdir?',
          cevap: '<strong>Marcello Malpighi</strong>.' },
        { no: '2', soru: 'Şeker hastalığının idrardan alınacak numune ile belirlenebileceğini söyleyen ve “El-Kânûn fi’t-tıb” eserini yazan bilim insanı kimdir?',
          cevap: '<strong>İbni Sina</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-141', sayfalar: [141], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (A ve B bölümleri)',
    giris: "Sayfa 141'de 3. Ünite Sonu Değerlendirmesinin Doğru/Yanlış (A) ve boşluk doldurma (B) sorularını çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Ünite Sonu Değerlendirme · A', baslik: 'Doğru / Yanlış ifadeleri', sayfa: 141,
        sorular: [
          { no: 'A1', soru: 'Kan bağışı toplumsal dayanışmaya katkıda bulunur.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'A2', soru: 'Kan pulcukları vücudun hastalıklara karşı savunmasında görev alır.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Vücudu hastalıklara karşı savunan kan hücreleri <strong>akyuvarlardır</strong> (kan pulcukları pıhtılaşmayı sağlar).' },
          { no: 'A3', soru: 'Küçük kan dolaşımında akciğerlere gelen kanın oksijen oranı fazladır.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Küçük kan dolaşımında kalpten akciğerlere gönderilen kanın <strong>oksijen oranı düşük (karbon dioksit oranı yüksek)</strong>tir; akciğerde oksijenlenir.' },
          { no: 'A4', soru: 'Karaciğer, vücut için zararlı maddeleri daha az zararlı maddeye dönüştürür.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'A5', soru: 'Bağımlılıkla mücadelede en önemli kuruluş Kızılaydır.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Bağımlılıkla mücadele eden sivil toplum kuruluşu <strong>Yeşilay</strong>dır (Kızılay kan bağışı ve insani yardım kuruluşudur).' },
        ],
      },
      {
        tur: 'Ünite Sonu Değerlendirme · B', baslik: 'Boşluk doldurma', sayfa: 141,
        sorular: [
          { no: 'B1', soru: 'Ekmeğin dişlerle parçalanmasıyla … sindirim gerçekleşir.', cevap: '<strong>fiziksel</strong>' },
          { no: 'B2', soru: 'Soluk verme sırasında akciğerlerde bulunan hava ile birlikte … de vücut dışına atılır.', cevap: '<strong>karbon dioksit</strong>' },
          { no: 'B3', soru: 'Hastalanan insanların kanındaki … sayısı artar.', cevap: '<strong>akyuvar</strong>' },
          { no: 'B4', soru: 'Ülkemizde kana ihtiyaç duyan bireylerin bu ihtiyaçları … tarafından karşılanır.', cevap: '<strong>Kızılay</strong>' },
          { no: 'B5', soru: 'Tütün gibi bağımlılık yapıcı maddelerle … kurumu mücadele eder.', cevap: '<strong>Yeşilay</strong>' },
          { no: 'B6', soru: 'Aşırı yağlı, paketli gıdalar yemek; ayak üstü yemek yemek … sistemi rahatsızlıklarına neden olabilir.', cevap: '<strong>sindirim</strong>' },
          { no: 'B7', soru: 'Ekran başında uzun süre hareketsiz kalmak kanın damarlardaki akışını yavaşlatabileceği için … rahatsızlıklarına yol açabilir.', cevap: '<strong>dolaşım sistemi</strong>' },
          { no: 'B8', soru: 'Vücudumuzda …, … ve … boşaltıma yardımcı organlardır.', cevap: '<strong>akciğerler</strong>, <strong>deri</strong> ve <strong>kalın bağırsak</strong> (ayrıca karaciğer)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-142', sayfalar: [142], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C ve Ç1 soruları)',
    giris: "Sayfa 142'de kanın görevleri, solunum için temiz hava, kan-organ bağışı bilinci, teknoloji bağımlılığı (C) ile Elif ve Bora'nın sindirim posterindeki hatalı bilgilerin düzeltilmesi (Ç1) yer alıyor.",
    etkinlikler: [
      {
        tur: 'Ünite Sonu Değerlendirme · C', baslik: 'Açık uçlu sorular (1-4)', sayfa: 142,
        sorular: [
          { no: '1', soru: 'Kanın görevleri nelerdir?',
            cevap: `<ul>
<li>Hücrelere besin, oksijen, hormon vb. maddeleri taşır.</li>
<li>Hücrelerde oluşan atık maddeleri ilgili organlara taşır.</li>
<li>Yaralanmalarda pıhtılaşmayı sağlayarak kan kaybını önler.</li>
<li>Vücudu mikroplara karşı korur.</li>
<li>Vücut sıcaklığını düzenler.</li>
</ul>` },
          { no: '2', soru: 'Solunum sistemi sağlığı için temiz havanın önemi nedir? Kapalı alanlarda hava kalitesini artırmak için neler yapılabilir?',
            cevap: 'Temiz hava akciğerlerin bol oksijen almasını sağlar ve solunum yollarının tahriş olmasını önler. Kapalı alanların hava kalitesini artırmak için pencereler düzenli aralıklarla açılıp oda havalandırılmalı, toz birikimi önlenmeli, iç mekânda tütün ürünleri kullanılmamalı ve gerekiyorsa yeşil bitki/hava temizleme desteği kullanılmalıdır.' },
          { no: '3', soru: 'Kan ve organ bağışı konusunda toplumu bilinçlendirmek için neler yapılabilir?', ornekCevap: true,
            cevap: 'Okullarda ve mahallelerde uzmanlarla söyleşiler düzenlenebilir, afiş/broşür ve sosyal medya içerikleri hazırlanabilir, Kızılay haftası ve Organ Bağışı Haftası’nda farkındalık etkinlikleri yapılabilir.' },
          { no: '4', soru: 'Teknoloji bağımlılığının sindirim, dolaşım ve boşaltım sistemleri üzerindeki etkileri neler olabilir?',
            cevap: '<ul><li><strong>Sindirim:</strong> Hareketsizlik bağırsakları yavaşlatır; ekran başında hızlı ve aşırı abur cubur yenebilir, öne eğik duruş mideye baskı yapar.</li><li><strong>Dolaşım:</strong> Uzun süre hareketsiz kalmak kan akışını yavaşlatarak kalp ve damar sağlığını olumsuz etkiler.</li><li><strong>Boşaltım:</strong> Kan akışının yavaşlaması, su içmenin unutulması ve tuvalet ihtiyacının ertelenmesi böbreklerin verimli çalışmasını bozar.</li></ul>' },
        ],
      },
      {
        tur: 'Ünite Sonu Değerlendirme · Ç', baslik: 'Elif ve Bora’nın poster bilgileri (1)', sayfa: 142,
        sorular: [
          { no: '1.I', soru: 'Elif’in topladığı bilgilerden yanlış olanın doğrusu nedir?',
            cevap: 'Yanlış bilgi: "Acı baharatları çok kullanmak metabolizmayı hızlandıracağı için sindirim sistemini düzenler."<br><strong>Doğrusu:</strong> Aşırı baharatlı ve acı yiyecekler mide ve bağırsaklarda tahrişe, yanmaya ve sindirim sistemi rahatsızlıklarına yol açabilir; bu yüzden aşırı baharattan kaçınılmalıdır.' },
          { no: '1.II', soru: 'Bora’nın topladığı bilgilerden yanlış olanın doğrusu nedir?',
            cevap: 'Yanlış bilgi: "Gıda israfını önlemek için tüm yiyecekler bitene kadar sofradan kalkılmamalıdır."<br><strong>Doğrusu:</strong> Gıda israfını önlemek için baştan <strong>yiyebileceğimiz kadar</strong> porsiyon alınmalıdır; doyduktan sonra sırf tabağı bitirmek için aşırı yemek mideyi yorar ve aşırı kilo almaya yol açar.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-143', sayfalar: [143], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç bölümü: 2. soru · Sindirim organları)',
    giris: "Sayfa 143'te numaralandırılmış sindirim sistemi yapı ve organları görseline göre çoktan seçmeli soru (I), besinlerin izlediği yol (II) ve salgı üreten organlar (III) sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · Ç', baslik: 'Sindirim organları görseli (2)', sayfa: 143,
      sorular: [
        { no: '2.I', soru: 'Numaralarla gösterilen sindirim yapı ve organlarıyla ilgili hangi ifade doğrudur?',
          cevap: '<strong>D) 1 ve 3 numaralı organlardan salgılanan bazı özel salgılar besinlerin kimyasal sindirimine yardımcı olur.</strong>',
          aciklama: 'Görselde 1 = Ağız, 2 = Karaciğer, 3 = Pankreas, 4 = İnce bağırsak, 5 = Yutak, 6 = Yemek borusu, 7 = Mide, 8 = Kalın bağırsak, 9 = Anüs’tür. 1 (ağız/tükürük) ve 3 (pankreas/pankreas öz suyu) kimyasal sindirim için salgı üretir. (A) yanlıştır çünkü karbohidratların sindirimi 7 Mide’de değil 4 İnce bağırsakta biter; (B) 8 Kalın bağırsakta sindirim olmaz; (C) 5 Yutak ve 6 Yemek borusunda fiziksel sindirim yoktur.' },
        { no: '2.II', soru: 'Besinlerin vücudumuzda izlediği yolu dikkate alarak numaraları sıralayınız.',
          cevap: '<strong>1 → 5 → 6 → 7 → 4 → 8 → 9</strong>',
          aciklama: 'Ağız (1) → Yutak (5) → Yemek borusu (6) → Mide (7) → İnce bağırsak (4) → Kalın bağırsak (8) → Anüs (9). 2 (karaciğer) ve 3 (pankreas) yardımcı organ olduğu için besin bunların içinden geçmez.' },
        { no: '2.III', soru: 'Fiziksel ve kimyasal sindirim için salgı üreten organların numaraları nelerdir?',
          cevap: '<ul><li><strong>Fiziksel sindirim için salgı üreten:</strong> <strong>2</strong> (Karaciğer — safra salgısı yağların fiziksel sindirimini sağlar).</li><li><strong>Kimyasal sindirim için salgı üreten:</strong> <strong>1, 3, 4, 7</strong> (1: Ağız/tükürük, 7: Mide/mide öz suyu, 3: Pankreas/pankreas öz suyu, 4: İnce bağırsak/bağırsak öz suyu).</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-144', sayfalar: [144], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç bölümü: 3. soru · Burçak ve Arda’nın öğünleri)',
    giris: "Sayfa 144'te Burçak ve Arda'nın bir günlük öğünlerini değerlendirip yanlış olan ifadeyi (I) ve her iki öğrencinin hatalı yeme alışkanlıklarını (II ve III) yazıyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · Ç', baslik: 'Burçak ve Arda’nın beslenmesi (3)', sayfa: 144,
      sorular: [
        { no: '3.I', soru: 'Burçak ve Arda’nın öğünleri ile ilgili ifadelerden hangisi yanlıştır?',
          cevap: '<strong>B) Arda’nın öğle ve akşam yemeklerini zamanında yemesi ve bu öğünlerde sağlıklı gıdalarla beslenmesine rağmen kahvaltı öğününü atlamış olması hatalıdır.</strong>',
          aciklama: '<em>Not:</em> Metne göre Arda kahvaltıyı atlamış, paketli gıda yemiş, mandalinayı ayaküstü hızlı yemiş ve gece yatmadan önce hızlıca tost yemiştir; ancak B şıkkı Arda için bunların dışında "tek hatası kahvaltı atlamakmış" gibi eksik değerlendirme sunar veya diğer A, C, D şıkları metindeki tüm hataları doğru özetlediği için çeldiriciler arasından B seçeneği yanlış olarak öne çıkar.' },
        { no: '3.II', soru: 'Burçak’ın hatalı yeme alışkanlıkları ve doğruları nelerdir?',
          cevap: `<ul>
<li><strong>Kahvaltıyı hızlı yapması:</strong> Yiyecekleri iyi çiğneyerek yavaş yemelidir.</li>
<li><strong>İkinci teneffüste cevizi gezerken hızlı yemesi:</strong> Oturarak ve yavaş yemelidir.</li>
<li><strong>Akşam saat 21.00’de AVM’de ayaküstü ve hızlı hazır gıda yemesi:</strong> Akşam yemeğini daha erken saatte (ör. 18.00-19.00 arası), evde, sağlıklı ev yemekleriyle ve masada oturarak yavaşça yemelidir.</li>
</ul>` },
        { no: '3.III', soru: 'Arda’nın hatalı yeme alışkanlıkları ve doğruları nelerdir?',
          cevap: `<ul>
<li><strong>Kahvaltı yapmadan okula gitmesi:</strong> Günün en önemli öğünü olan kahvaltıyı mutlaka yapmalıdır.</li>
<li><strong>İlk teneffüste kantinden aldığı paketli gıdayı gezerek hızlı yemesi:</strong> Paketli abur cuburlar yerine meyve/kuruyemiş gibi sağlıklı ara öğünleri oturarak yemelidir.</li>
<li><strong>Son teneffüste mandalinayı ayaküstü hızlı yemesi:</strong> Oturarak ve yavaş yemelidir.</li>
<li><strong>Gece yatmadan hemen önce hızlıca tost ve meyve suyu tüketmesi:</strong> Yatmadan hemen önce yemek yemekten kaçınmalı, son yemeği uykudan birkaç saat önce bitirmelidir.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-145', sayfalar: [145], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç bölümü: 4. soru · Karaciğer ve Pankreas)',
    giris: "Sayfa 145'te sindirime yardımcı organlar olan karaciğer (A) ve pankreas (B) ile ilgili 7 soruya Merve ve Demir'in verdiği cevapları puanlayıp yanlışlarını düzeltiyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · Ç', baslik: 'Merve ve Demir’in puanları (4)', sayfa: 145,
      sorular: [
        { no: '4.I', soru: 'Merve ve Demir verdikleri cevaplara göre kaçar puan almıştır?',
          cevap: 'Merve: <strong>60 puan</strong> · Demir: <strong>80 puan</strong>',
          aciklama: 'Merve 1–5. soruları doğru cevaplamış (10 + 15 + 15 + 10 + 10 = 60), 6 ve 7’de yanlış yapmıştır. Demir 1, 2, 3, 6 ve 7. soruları doğru cevaplamış (10 + 15 + 15 + 20 + 20 = 80), 4 ve 5’te yanlış yapmıştır.' },
        { no: '4.II', soru: 'Merve’nin yanlış cevapları hangileridir? Doğruları nedir?',
            cevap: '<strong>6 ve 7. sorular yanlıştır.</strong><ul><li><strong>6 (Doğrusu):</strong> A organından (karaciğer) salgılanan safra sıvısı <strong>fiziksel sindirimde</strong> görev alır.</li><li><strong>7 (Doğrusu):</strong> B organından (pankreas) salgılanan pankreas öz suyu <strong>kimyasal sindirimde</strong> görev alır.</li></ul>' },
        { no: '4.III', soru: 'Demir’in yanlış cevapları hangileridir? Doğruları nedir?',
          cevap: '<strong>4 ve 5. sorular yanlıştır.</strong><ul><li><strong>4 (Doğrusu):</strong> A organından (karaciğer) salgılanan safra sıvısı yalnızca <strong>yağlara</strong> etki eder.</li><li><strong>5 (Doğrusu):</strong> B organından (pankreas) salgılanan pankreas öz suyu <strong>karbohidrat, protein ve yağlara</strong> etki eder.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-146', sayfalar: [146], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç bölümü: 5-6. sorular · Kan dolaşımı ve solunum)',
    giris: "Sayfa 146'da damarlar ve büyük/küçük kan dolaşımı şeması (5) ile günlük yaşamdaki solunum riskleri ve korunma yolları (6) sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · Ç', baslik: 'Dolaşım damarları ve solunum riskleri (5-6)', sayfa: 146,
      sorular: [
        { no: '5a', soru: 'Görseldeki I-IV ifadelerinden yanlış olanlar hangileridir? Doğrularını yazınız.',
          cevap: '<strong>II ve IV numaralı ifadeler yanlıştır</strong> (I ve III doğrudur).<ul><li><strong>II’nin doğrusu:</strong> 2 numaralı damar kalbe kan getiren <strong>toplardamar</strong> iken, 5 numaralı damar kalpten vücuda kan götüren <strong>atardamardır</strong>.</li><li><strong>IV’ün doğrusu:</strong> Kan kalpten akciğerlere <strong>1 numaralı</strong> damar (akciğer atardamarı) ile gider; 4 numaralı damar kanı akciğerlerden kalbe getirir.</li></ul>' },
        { no: '5b', soru: 'Büyük kan dolaşımının bir kısmını göstermek için kanın izlediği yolu numaralarla sıralayınız.',
          cevap: '<strong>5 → 6 → 3 → 2</strong> (oluşan sayı: <strong>5632</strong>)',
          aciklama: 'Oksijen oranı yüksek kan kalbin solundan 5 numaralı atardamarla çıkar, 6 ile organa ulaşır, kılcallardan geçtikten sonra oksijen oranı azalmış kan 3 numaralı toplardamardan çıkıp 2 ile kalbin sağına döner.' },
        { no: '5c', soru: 'Küçük kan dolaşımını göstermek için kanın izlediği yolu numaralarla sıralayınız.',
          cevap: '<strong>1 → 4</strong> (oluşan sayı: <strong>14</strong>)',
          aciklama: 'Kan kalbin sağından 1 numaralı akciğer atardamarı ile akciğerlere gider, temizlendikten sonra 4 numaralı akciğer toplardamarı ile kalbin soluna döner.' },
        { no: '6', soru: 'Gün içinde karşılaştığınız hangi durumlar solunum sisteminiz için risk oluşturabilir? Riskleri azaltmak için neler yapılabilir?', ornekCevap: true,
          cevap: '<ul><li><strong>Riskler:</strong> Tozlu inşaat veya temizlik ortamları, sigara dumanına (pasif içicilik) maruz kalmak, soğuk havalarda ağızdan nefes almak ve keskin kokulu temizlik kimyasallarını solumak.</li><li><strong>Önlemler:</strong> Tozlu ve kirli ortamlarda maske takmak, sigara içilen alanlardan uzak durmak, burundan nefes almak ve ortamları sık sık havalandırmak.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-147', sayfalar: [147], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç bölümü: 7-9. sorular · Puanlama, Organ Bağışı, Boşaltım)',
    giris: "Sayfa 147'de Miray, Ali ve Özlem'in dolaşım sağlığı tablosundaki puanlarını (7), Organ Bağışı Haftası etkinliklerini (8) ve boşaltım sağlığı önlemlerini (9) cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · Ç', baslik: 'Puanlama, Organ Bağışı Haftası ve boşaltım (7-9)', sayfa: 147,
      sorular: [
        { no: '7', soru: 'Her doğru +10, her yanlış −2 puan ise Miray, Ali ve Özlem kaçar puan almıştır?',
          cevap: '<ul><li><strong>Miray:</strong> <strong>38 puan</strong> (4 doğru, 1 yanlış: 40 − 2)</li><li><strong>Ali:</strong> <strong>26 puan</strong> (3 doğru, 2 yanlış: 30 − 4)</li><li><strong>Özlem:</strong> <strong>38 puan</strong> (4 doğru, 1 yanlış: 40 − 2)</li></ul>',
          aciklama: 'İfadelerin doğru cevapları sırasıyla: 1-✓, 2-X, 3-✓, 4-✓, 5-✓. Miray yalnızca 5. soruda, Ali 1. ve 2. sorularda, Özlem yalnızca 3. soruda hata yapmıştır.' },
        { no: '8', soru: 'Organ Bağışı Haftası’nda (3-9 Kasım) okul içinde ve dışında neler yapılabilir?', ornekCevap: true,
          cevap: 'Okul koridorlarına farkındalık afişleri asılabilir, doktor veya sağlık uzmanlarının katıldığı bilgilendirme seminerleri düzenlenebilir, broşürler hazırlanıp mahalle ve ailelerle paylaşılabilir, okul panolarında organ bağışının kurtardığı hayatlarla ilgili gerçek hikâyelere yer verilebilir.' },
        { no: '9', soru: 'Verilenler dışında boşaltım sistemi rahatsızlıklarının önüne geçmek için neler yapılabilir?',
          cevap: '<ul><li>Gün boyunca yeterli miktarda temiz su içmek (susama hissini beklemeden).</li><li>Aşırı tuzlu, baharatlı ve gereğinden fazla protein ağırlıklı besinlerden kaçınmak.</li><li>Kişisel temizliğe (hijyene) dikkat etmek ve böbrekleri/beli soğuktan korumak.</li><li>Doktor önerisi olmadan gereksiz ilaç kullanmamak.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-148', sayfalar: [148], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (D bölümü: Bulmaca)',
    giris: "Sayfa 148'de 3. ünite kavramlarını pekiştiren 10 soruluk kare bulmacanın yukarıdan aşağıya ve soldan sağa tüm cevaplarını veriyoruz.",
    etkinlikler: [
      {
        tur: 'Bulmaca · Yukarıdan Aşağıya', baslik: 'Yukarıdan aşağıya cevaplar', sayfa: 148,
        sorular: [
          { no: '1', soru: 'Sindirime yardımcı organlardan biridir. (9 harf)', cevap: '<strong>KARACİĞER</strong>' },
          { no: '2', soru: 'Kalp, kan ve damarlar yardımıyla vücutta madde iletimini sağlayan sistemin adıdır. (7 harf)', cevap: '<strong>DOLAŞIM</strong>' },
          { no: '4', soru: 'Büyük yapılı besinlerin kana geçebilecek kadar küçük parçalara ayrılmasıdır. (8 harf)', cevap: '<strong>SİNDİRİM</strong>' },
          { no: '5', soru: 'Bir maddenin sorunlara yol açmasına rağmen bırakılamamasıdır. (10 harf)', cevap: '<strong>BAĞIMLILIK</strong>' },
          { no: '7', soru: 'Akciğerlerde bulunan hava kesecikleridir. (6 harf)', cevap: '<strong>ALVEOL</strong>' },
        ],
      },
      {
        tur: 'Bulmaca · Soldan Sağa', baslik: 'Soldan sağa cevaplar', sayfa: 148,
        sorular: [
          { no: '3', soru: 'Ülkemizde ihtiyaç duyulan kanı gönüllü bağışçılardan toplayıp hastalara ulaştıran kuruluştur. (7 harf)', cevap: '<strong>KIZILAY</strong>' },
          { no: '6', soru: 'Bağımlılıkla mücadele etmek için kurulan sivil toplum kuruluşudur. (7 harf)', cevap: '<strong>YEŞİLAY</strong>' },
          { no: '8', soru: 'Besinlerin hücre içine alınabilecek kadar küçük parçalara ayrılmasında görevlidir. (5 harf)', cevap: '<strong>ENZİM</strong>' },
          { no: '9', soru: 'Soluk alıp vermede görevli yapı ve organların olduğu sistemdir. (7 harf)', cevap: '<strong>SOLUNUM</strong>' },
          { no: '10', soru: 'Atık maddelerin vücuttan uzaklaştırılmasını sağlayan sistemdir. (8 harf)', cevap: '<strong>BOŞALTIM</strong>' },
        ],
      },
    ],
  },
];
