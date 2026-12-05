import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 2. Kitap, 4. Ünite: Işığın Kırılması ve Mercekler (sayfa 14-41).
 */
const G = '2026-12-05';

export const sayfalar14_41: CevapSayfasi[] = [
  {
    slug: 'sayfa-14', sayfalar: [14], guncelleme: G,
    konu: 'Ön Değerlendirme: Işığın yayılması, madde sınıflandırması ve yansıma',
    giris: "4. üniteye giriş sayfası olan 14. sayfada ışığın doğrusal yayılması, maddelerin ışığı geçirme durumu, güneş enerjisi ve yansıma açısı çizimlerini tamamlıyoruz.",
    konuOzeti: [
      'Işık, bir kaynaktan çıkarak her yönde doğrusal (düz çizgiler hâlinde) yayılır.',
      'Maddeler ışığı geçirme durumlarına göre saydam, yarı saydam ve saydam olmayan (opak) olmak üzere üçe ayrılır.',
      'Yansıma kanununa göre gelme açısı her zaman yansıma açısına eşittir; yüzeye dik (90°) gelen ışın kendi üzerinden geri yansır.',
    ],
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Işığın kırılması ve merceklere hazırlık', sayfa: 14,
      sorular: [
        { no: '1', soru: 'Işık nasıl yayılır? Bir ışık kaynağı çizerek ışık ışınlarının izlediği yolu gösteriniz.', ornekCevap: true,
          cevap: 'Işık bir kaynaktan çıkarak <strong>her yöne ve doğrusal olarak</strong> yayılır. Çizimde ortada bir güneş veya ampul çizilip çevresine her yöne oklarla uzanan düz ışık ışınları gösterilir.' },
        { no: '2', soru: 'Çevrenizdeki maddeleri ışığı geçirme durumlarına göre sınıflandırınız.', ornekCevap: true,
          cevap: '<ul><li><strong>Saydam maddeler (ışığı tamamen geçirir):</strong> Pencere camı, hava, temiz su, şeffaf poşet.</li><li><strong>Yarı saydam maddeler (ışığı kısmen geçirir):</strong> Buzlu cam, yağlı kâğıt, tül perde, sis.</li><li><strong>Saydam olmayan / Opak maddeler (ışığı geçirmez):</strong> Tahta, taş, metal kapı, karton, duvar.</li></ul>' },
        { no: '3', soru: 'Güneş enerjisinin kullanım alanlarına günlük yaşamdan örnekler veriniz.', ornekCevap: true,
          cevap: 'Evlerde su ısıtma sistemleri (güneş kollektörleri), güneş panelleri ile elektrik üretimi, sokak aydınlatma lambaları, güneş enerjili hesap makineleri, tarımda ürün kurutma ve seraların ısıtılması.' },
        { no: '4', soru: 'I, II, III ve IV numaralı örneklerde gelen veya yansıyan ışınlardan eksik olanları tamamlayınız.',
          cevap: '<ul><li><strong>I:</strong> Gelen ışın normalle <strong>35°</strong> açı yaptığından, yansıyan ışın normalin sağından yüzeye dokunduğu noktadan yukarı doğru <strong>35°</strong> açıyla çizilir.</li><li><strong>II:</strong> Gelen ışın normal (N) üzerinden yüzeye dik (gelme açısı <strong>0°</strong>) geldiği için kendi üzerinden <strong>yukarı doğru</strong> geri yansır.</li><li><strong>III:</strong> Dik aynaya normalin üstünden <strong>50°</strong> gelme açısıyla gelen ışın, normalin altından sağa aşağı doğru <strong>50°</strong> yansıma açısıyla yansır.</li><li><strong>IV:</strong> Üstteki yatay aynaya sağ alttan <strong>60°</strong> gelme açısıyla gelen ışın, normalin solundan sola aşağı doğru <strong>60°</strong> yansıma açısıyla yansır.</li></ul>',
          aciklama: 'Her çizimde önce ışının yüzeye değdiği noktadaki kesikli normal (N) doğrusu referans alınır ve gelme açısı = yansıma açısı kuralı uygulanır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-15', sayfalar: [15], guncelleme: G,
    konu: '1. Bölüm: Işığın Kırılması — Balıklıgöl ve çay bardağı örneği',
    giris: "Sayfa 15'teki Bağlantı Noktası etkinliğinde, su içindeki cisimlerin neden olduğundan daha yakında ya da kırılmış gibi göründüğünü sorguluyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Işığın kırılması üzerine sorular', sayfa: 15,
      sorular: [
        { no: '1', soru: 'Sizce suyun içinden bakıldığında havadaki cisimler gerçekte bulundukları konumdan farklı görünür mü?', ornekCevap: true,
          cevap: '<strong>Evet</strong>, farklı görünür. Havadan gelen ışık ışınları suya geçerken kırıldığı için suyun içindeki bir kişi havadaki cisimleri gerçekte oldukları yerden <strong>daha uzakta</strong> görür.' },
        { no: '2', soru: 'İçinde çay olan bardaktaki kaşığın olduğundan farklı görünmesinin sebebi ne olabilir?', ornekCevap: true,
          cevap: 'Kaşığın çayın içinde kalan kısmından gözümüze gelen ışık ışınlarının, çaydan havaya ve cama geçerken <strong>doğrultu değiştirmesi (kırılması)</strong> nedeniyle kaşık kırılmış veya bükülmüş gibi görünür.' },
        { no: '3', soru: 'Günlük hayatta karşılaştığınız buna benzer durumlara örnekler veriniz.', ornekCevap: true,
          cevap: 'Havuzun tabanının olduğundan sığ görünmesi, akvaryumdaki balıkların daha büyük ve yakında görünmesi, su dolu bardaktaki pipetin kırık görünmesi ve yağmur sonrası gökkuşağı oluşması.' },
      ],
    }],
  },
  {
    slug: 'sayfa-16-17', sayfalar: [16, 17], guncelleme: G,
    konu: 'Etkinlik Noktası-1 ve 2: Kalemin görünümü ve lazer ışığının kırılması',
    giris: "Sayfa 16 ve 17'de su dolu bardaktaki kalem gözlemi ile lazer ışığının havadan suya ve sudan havaya geçişindeki kırılma özelliklerini değerlendiriyoruz.",
    konuOzeti: [
      'Işık yoğunluğu farklı saydam ortamlara dik açı dışında bir açıyla geçtiğinde hızı ve doğrultusu değişir.',
      'Az yoğun ortamdan (hava) çok yoğun ortama (su) geçen ışık normale yaklaşır; çok yoğun ortamdan az yoğun ortama geçen ışık normalden uzaklaşır.',
    ],
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-1', baslik: 'Su içindeki kalemin gözlemlenmesi', sayfa: 16,
        sorular: [
          { no: '1', soru: 'Bardağa farklı açılardan baktığınızda kalemin görüntüsünde ne gibi değişiklikler gözlemlediniz? Bu durumun nedeni ne olabilir?', ornekCevap: true,
            cevap: 'Bardağa yanlardan baktığımızda kalem su yüzeyinde <strong>kırılmış veya kopmuş gibi</strong>, ayrıca suyun içinde kalan kısmı biraz <strong>daha kalın</strong> göründü. Tam tepeden dik baktığımızda ise kırılma görülmedi. Bunun nedeni ışığın sudan havaya geçerken yoğunluk farkından dolayı yön değiştirmesidir.' },
          { no: '2', soru: 'Gözlem sonuçlarınızdan yola çıkarak ışık ışınlarının kırılmasına yönelik niteliklerin neler olduğunu yazınız.', ornekCevap: true,
            cevap: 'Işık ışınları yoğunluğu farklı saydam ortamlardan geçerken doğrultu değiştirir; ortama dik bakıldığında kırılma gözlenmezken eğik açıyla bakıldığında kırılma belirginleşir.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-2', baslik: 'Havadan suya ve sudan havaya lazer ışını', sayfa: 17,
        sorular: [
          { no: '1', soru: 'Birinci aşamada (havadan suya) kullanılan lazer ışığının farklı saydam ortamlarda izlediği yolu gerekçesiyle açıklayınız.',
            cevap: 'Havadan suya dik dışında bir açıyla gönderilen lazer ışığı suya girdiğinde <strong>yüzeyin normaline yaklaşarak</strong> kırılır. Çünkü suyun yoğunluğu havanın yoğunluğundan büyüktür ve ışığın hızı suda azalır.' },
          { no: '2', soru: 'İkinci aşamada (sudan havaya) kullanılan lazer ışığının farklı saydam ortamlarda izlediği yolu gerekçesiyle açıklayınız.',
            cevap: 'Sudan havaya gönderilen lazer ışığı havaya geçtiğinde <strong>yüzeyin normalinden uzaklaşarak</strong> kırılır. Çünkü hava sudan daha az yoğun bir ortamdır ve ışığın hızı havada artar.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-19', sayfalar: [19], guncelleme: G,
    konu: 'Kırılma Kanunları ve Kontrol Noktası: Balığın görünen konumu',
    giris: "Sayfa 19'daki Kontrol Noktası etkinliğinde, sudaki balığa havadan bakan gözlemcinin görselini kırılma kanunlarına göre yorumluyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Sudaki K balığını L noktasında görme', sayfa: 19,
      sorular: [
        { no: '1', soru: 'Görsele göre verilen I, II, III ve IV numaralı ifadelerden doğru olanların numaralarını yazınız.',
          cevap: '<strong>I ve IV</strong>',
          aciklama: '<ul><li><strong>I (Doğru):</strong> Balıktan gelen ışık çok yoğun sudan az yoğun havaya geçerken kırılmıştır.</li><li><strong>II (Yanlış):</strong> Sudan havaya geçen ışın normale yaklaşmaz, normalden uzaklaşır (40° → 50°).</li><li><strong>III (Yanlış):</strong> Öğrenci K noktasındaki balığı L noktasında, yani gerçek konumundan <strong>daha yakında</strong> görmektedir.</li><li><strong>IV (Doğru):</strong> Görselde gelme açısı 40°, kırılma açısı 50° olduğundan gelme açısı kırılma açısından küçüktür.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-20-21', sayfalar: [20, 21], guncelleme: G,
    konu: 'Beyaz ışığın renklerine ayrılması ve Mîrim Çelebi',
    giris: "Sayfa 20'de gökkuşağı ve sabun köpüğünde oluşan renkleri inceliyor, sayfa 21'de Osmanlı optik bilgini Mîrim Çelebi'nin katkılarını özetliyoruz.",
    etkinlikler: [
      {
        tur: 'Tartışma ve Yazma', baslik: 'Gökkuşağı, sabun köpüğü ve günlük yaşam örnekleri', sayfa: 20,
        sorular: [
          { no: '1', soru: 'Gökkuşağı ve sabun köpüğündeki renkler nasıl oluşur? Günlük hayatta ışığın kırılmasıyla ilgili karşılaştığınız olaylara örnekler veriniz.', ornekCevap: true,
            cevap: 'Güneş ışığı (beyaz ışık) tüm renklerin birleşiminden oluşur. Yağmur sonrası havadaki su damlacıklarına giren güneş ışığı iki kez kırılarak <strong>kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mor</strong> renklere ayrılır; böylece gökkuşağı oluşur. Sabun köpüğündeki ince zar da ışığı kırarak benzer renk tayfını gösterir. Günlük hayatta ışığın kırılmasına örnekler: Çaydaki kaşığın kırık görünmesi, havuz dibinin yakın görünmesi, prizmada ışığın renklere ayrılması, gözlük ve büyüteçlerin görüntüyü netleştirmesi.' },
        ],
      },
      {
        tur: 'Tarihe Not Düşenler', baslik: 'Mîrim Çelebi ve optik çalışmaları', sayfa: 21,
        sorular: [
          { no: '1', soru: 'Mîrim Çelebi’nin yaptığı çalışmalar ışığın kırılmasının günlük hayatta kullanım alanlarını nasıl etkilemiş olabilir?', ornekCevap: true,
            cevap: 'Mîrim Çelebi görme olayı, ışığın kırılması, renkler ve gökkuşağının optik özelliklerini inceleyerek Osmanlı bilim dünyasında optik biliminin gelişmesine katkı sağlamıştır. Bu bilimsel temeller zamanla gözlük, dürbün, büyüteç ve teleskop gibi günlük yaşamı ve gök gözlemlerini kolaylaştıran araçların anlaşılmasını ve geliştirilmesini desteklemiştir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-22', sayfalar: [22], guncelleme: G,
    konu: 'Neler Öğrendik?: Işığın kırılması tanılayıcı ağaç ve ortam sorusu',
    giris: "Sayfa 22'deki 'Neler Öğrendik?' bölümünün A ve B etkinliklerinde ışığın kırılması kavramlarını pekiştiriyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik?', baslik: 'A — Doğru / Yanlış tanılayıcı dallanmış ağaç', sayfa: 22,
        sorular: [
          { no: 'A', soru: 'İfadelerin doğru (D) veya yanlış (Y) olduğuna karar vererek doğru çıkışa ulaşınız.',
            cevap: '<strong>3. Çıkış</strong>',
            aciklama: '<ol><li>"Işığın kırılması, ışık ışınlarının farklı yoğunluklardaki saydam bir ortamdan başka bir saydam ortama geçerken doğrultu ve hız değiştirerek ilerlemesidir." → <strong>D</strong></li><li>"Gelme açısı, gelen ışının yüzey ile arasındaki açıdır." → <strong>Y</strong> (Gelme açısı, gelen ışının <em>yüzeyin normali</em> ile yaptığı açıdır.)</li><li>"Gelen ışın, normal ve kırılan ışın aynı düzlemdedir." → <strong>D</strong> → <strong>3. Çıkış</strong></li></ol>' },
        ],
      },
      {
        tur: 'Neler Öğrendik?', baslik: 'B — A ve B ortamlarında kırılma kavramları', sayfa: 22,
        sorular: [
          { no: 'B', soru: 'Görseli inceleyerek çok yoğun ortam, az yoğun ortam, açılar ve ışınları yazınız.',
            cevap: '<ul><li><strong>Çok yoğun saydam ortam:</strong> B Ortamı</li><li><strong>Az yoğun saydam ortam:</strong> A Ortamı</li><li><strong>Gelme açısı:</strong> a</li><li><strong>Kırılma açısı:</strong> c</li><li><strong>Gelen ışın:</strong> K</li><li><strong>Kırılan ışın:</strong> L</li></ul>',
            aciklama: 'K ışını A ortamından B ortamına geçerken normale yaklaşarak kırıldığı (c < a) için B ortamı daha yoğundur. Açılar her zaman yüzeyin normali (N) ile yapılır; b ve ç açıları yüzeyle yapıldığı için gelme/kırılma açısı değildir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-23-24', sayfalar: [23, 24], guncelleme: G,
    konu: '2. Bölüm: Mercekler — Fotoğraf makinesi ve mercek etkisi',
    giris: "Sayfa 23 ve 24'te uzaktaki nesneleri yakınlaştıran araçları ve su damlasının büyüteç gibi davranmasını mercek kavramıyla ilişkilendiriyoruz.",
    etkinlikler: [
      {
        tur: 'Bağlantı Noktası', baslik: 'Mercekler bölümüne giriş', sayfa: 23,
        sorular: [
          { no: '1', soru: 'Fotoğraf makinesinin hangi özelliği lavantaların daha yakın ve net görünmesini sağlamış olabilir?', ornekCevap: true,
            cevap: 'Fotoğraf makinesinin objektifinin içinde bulunan <strong>mercekler</strong> ışığı kırarak görüntüyü büyütür ve sensör üzerine net bir şekilde odaklar.' },
          { no: '2', soru: 'Başka hangi araçlarla uzaktaki nesneler gözlemlenebilir?', ornekCevap: true,
            cevap: 'Dürbün, teleskop, cep telefonu kamerası ve video kameralar ile uzaktaki nesneler yakınlaştırılarak gözlemlenebilir.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-3', baslik: 'Günlük hayatta mercek etkisi gösteren örnekler', sayfa: 24,
        sorular: [
          { no: '1', soru: 'Üzerine su damlayan kâğıttaki yazının ve yapraktaki damarların nasıl göründüğünü tartışarak ulaştığınız fikirleri yazınız.', ornekCevap: true,
            cevap: 'Kâğıdın ve yaprağın üzerindeki su damlalarının üst yüzeyi dışa doğru bombelidir (ortası kenarlarından kalındır). Bu sayede damla <strong>ince kenarlı mercek</strong> gibi davranarak gelen ışığı kırar ve altındaki harfleri ile yaprak damarlarını <strong>olduğundan daha büyük</strong> gösterir. Benzer şekilde büyüteç, su dolu cam küre ve cam şişe dipleri de mercek etkisi gösterebilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-25-26', sayfalar: [25, 26], guncelleme: G,
    konu: 'Etkinlik Noktası-4 ve 5: İnce ve kalın kenarlı merceklerin özellikleri',
    giris: "Sayfa 25 ve 26'daki deneysel etkinliklerde ince ve kalın kenarlı merceklerin biçim ve ışığı kırma farklılıklarını özetliyoruz.",
    konuOzeti: [
      'İnce kenarlı (yakınsak) merceğin ortası kenarlarına göre kalındır ve ışığı bir noktada toplar.',
      'Kalın kenarlı (ıraksak) merceğin kenarları ortasına göre kalındır ve ışığı dağıtır.',
    ],
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-4', baslik: 'Mercek çeşitlerinin gözlemlenmesi', sayfa: 25,
        sorular: [
          { no: '1', soru: 'Merceklerin benzer özelliklerini yazınız.',
            cevap: 'Her iki mercek türü de cam veya sert plastik gibi <strong>saydam maddelerden</strong> yapılır, en az bir yüzeyi küreseldir ve üzerlerine gelen ışık ışınlarını <strong>kırar</strong>.' },
          { no: '2', soru: 'Merceklerin farklı özelliklerini yazınız.',
            cevap: 'İnce kenarlı merceklerin ortası kalın kenarları incedir, ışığı bir noktada toplar ve yakın nesneleri büyütür. Kalın kenarlı merceklerin ise ortası ince kenarları kalındır, ışığı dağıtır ve cisimleri küçültür.' },
          { no: '3', soru: 'Gözlemleriniz sonucunda ince ve kalın kenarlı merceklerin niteliklerini tanımlayınız.',
            cevap: '<ul><li><strong>İnce kenarlı (yakınsak) mercek:</strong> Kenarları ortasına göre ince olan, paralel ışınları kırarak odak noktasında toplayan ve cisimleri büyük gösterebilen mercektir.</li><li><strong>Kalın kenarlı (ıraksak) mercek:</strong> Kenarları ortasına göre kalın olan, paralel ışınları dağıtarak kıran ve cisimleri olduğundan küçük gösteren mercektir.</li></ul>' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-5', baslik: 'Işığın farklı merceklerden geçerken kırılması', sayfa: 26,
        sorular: [
          { no: '1', soru: 'İnce ve kalın kenarlı mercekleri ışığı kırma özelliklerine göre karşılaştırınız ve farklılıkların nedenini açıklayınız.',
            cevap: 'El feneri ve taraktan çıkan paralel ışık ışınları <strong>ince kenarlı mercekten</strong> geçince birbirine yaklaşarak tek bir noktada (odak) toplanır; <strong>kalın kenarlı mercekten</strong> geçince ise birbirinden uzaklaşarak dağılır. Bu farkın nedeni merceklerin yüzey eğriliklerinin (kalınlık dağılımlarının) ters yönde olmasıdır.' },
          { no: '2', soru: 'Gözlemleriniz sonucunda merceklerin kenar özelliklerini yazınız.',
            cevap: 'İnce kenarlı merceklerin kenarları ince, orta kısmı şişkin (kalın); kalın kenarlı merceklerin ise kenarları kalın, orta kısmı çukur (ince) yapıdadır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-29', sayfalar: [29], guncelleme: G,
    konu: 'Kontrol Noktası ve Merceklerin Kullanım Alanları',
    giris: "Sayfa 29'da mercek diyagramları üzerindeki numaralı kısımları adlandırıyor, ardından merceklerin günlük hayattaki kullanım alanlarına yönelik soruları yanıtlıyoruz.",
    etkinlikler: [
      {
        tur: 'Kontrol Noktası', baslik: 'Mercek şemasında numaralı kavramlar', sayfa: 29,
        sorular: [
          { no: 'a', soru: 'İnce kenarlı mercek hangi numara ile gösterilmiştir?', cevap: '<strong>3</strong>' },
          { no: 'b', soru: 'Kalın kenarlı mercek hangi numara ile gösterilmiştir?', cevap: '<strong>11</strong>' },
          { no: 'c', soru: 'Asal eksen hangi numaralarla gösterilmiştir?', cevap: '<strong>2 ve 8</strong>' },
          { no: 'ç', soru: 'Gelen ışın hangi numaralarla gösterilmiştir?', cevap: '<strong>1 ve 7</strong>' },
          { no: 'd', soru: 'Kırılan ışın hangi numaralarla gösterilmiştir?', cevap: '<strong>6 ve 12</strong>' },
          { no: 'e', soru: 'Odak noktası hangi numaralarla gösterilmiştir?', cevap: '<strong>5 ve 9</strong>' },
          { no: 'f', soru: 'Odak uzaklığı hangi numaralarla gösterilmiştir?', cevap: '<strong>4 ve 10</strong>' },
        ],
      },
      {
        tur: 'Bağlantı Noktası', baslik: 'Merceklerin günlük hayatta kullanım alanları', sayfa: 29,
        sorular: [
          { no: '1', soru: 'Mikroskop, gözlük ve günlük hayatta mercek kullanılan diğer araçlar hakkında tartışma sorularını cevaplayınız.', ornekCevap: true,
            cevap: '<ul><li>Mikroskoptaki <strong>ince kenarlı mercekler</strong> ışığı kırıp toplayarak çok küçük cisimlerin görüntüsünü defalarca büyütür.</li><li>Yakını veya uzağı net göremeyen kişiler, göz merceğinin kıramadığı ışığı doğru noktaya odaklamak için gözlük kullanır.</li><li>Gözlükte yakını göremeyenler (hipermetrop) için <strong>ince kenarlı</strong>, uzağı göremeyenler (miyop) için <strong>kalın kenarlı</strong> mercek kullanılır.</li><li><strong>Mercek kullanılan başlıca araçlar:</strong> Gözlük, büyüteç, mikroskop, teleskop, dürbün, fotoğraf makinesi, kamera, projeksiyon cihazı ve el feneri.</li></ul>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-30-31', sayfalar: [30, 31], guncelleme: G,
    konu: 'Etkinlik Noktası-6 ve Performans Görevi: Mercekleri sınıflandırma',
    giris: "Sayfa 30 ve 31'de araçlarda bulunan merceklerin kullanım alanlarına göre gruplandırılmasını ve performans görevi değerlendirmesini tamamlıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-6', baslik: 'Merceklerin kullanım alanları ve değerlendirme', sayfa: 31,
      sorular: [
        { no: '1', soru: 'Etkinlikte gruplandırma yaparken merceklerin hangi özelliklerini dikkate aldınız? Açıklayınız.', ornekCevap: true,
          cevap: 'Merceklerin ışığı <strong>toplama veya dağıtma</strong> özelliklerini, cisimleri <strong>büyütme veya küçültme</strong> durumlarını ve görüntü netleştirme amaçlarını dikkate aldık. Okuma gözlüğü, büyüteç, mikroskop, el feneri, fotoğraf makinesi ve telefon kamerası günlük hayatta görüntüyü büyütme, odaklama veya aydınlatmayı yönlendirme amacıyla sınıflandırıldı; uzak gözlüğü ise ışığı dağıtıp uzağı netleştirme özelliğiyle ayrıldı.' },
        { no: '2', soru: 'Etkinlikte kullandığınız araçlar dışında mercek kullanılan araçlara günlük yaşamdan örnekler veriniz.', ornekCevap: true,
          cevap: 'Teleskop, dürbün, projeksiyon cihazı, denizaltı periskopu, dış kapı dürbünü ve araba farları.' },
        { no: '3', soru: 'Performans Görevi (Günlük Yaşamda Mercekler) sunumu için kısa özet nedir?', ornekCevap: true,
          cevap: 'Mercekler tıp (gözlük, endoskop), astronomi (teleskop), biyoloji (mikroskop), güvenlik (kapı dürbünü) ve görüntüleme (kamera, projeksiyon) alanlarında kullanılır. İnce kenarlı mercekler büyüteç ve okuma gözlüğünde; kalın kenarlı mercekler ise miyop gözlüğünde ve geniş görüş sağlayan kapı dürbünlerinde yer alır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-33', sayfalar: [33], guncelleme: G,
    konu: 'Neler Öğrendik?: Mercekler tanılayıcı ağaç ve araç eşleştirme',
    giris: "Sayfa 33'teki 'Neler Öğrendik?' bölümünde merceklerin özelliklerini tanılayıcı dallanmış ağaçta ve günlük araçlar üzerinde kontrol ediyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik?', baslik: 'A — Mercekler tanılayıcı dallanmış ağaç', sayfa: 33,
        sorular: [
          { no: 'A', soru: 'İfadelerin doğru (D) veya yanlış (Y) olduğuna karar vererek doğru çıkışa ulaşınız.',
            cevap: '<strong>2. Çıkış</strong>',
            aciklama: '<ol><li>"Optik merkez üzerine gelen ışınlar merceklerden kırılmadan geçer." → <strong>D</strong></li><li>"Kalın kenarlı merceklerin ortası kenarlarına göre incedir." → <strong>D</strong></li><li>"İnce kenarlı merceklerin ışık ışınlarını dağıtıcı özelliği vardır." → <strong>Y</strong> (İnce kenarlı mercekler ışığı <em>toplayıcı</em> özelliğe sahiptir.) → <strong>2. Çıkış</strong></li></ol>' },
        ],
      },
      {
        tur: 'Neler Öğrendik?', baslik: 'B — Mercek kullanılan araçları eşleştirme', sayfa: 33,
        sorular: [
          { no: 'a', soru: 'Yapısında ince kenarlı mercek bulunan araçlar hangileridir?',
            cevap: '<strong>1, 2, 3, 4, 5, 6</strong> (Okuma gözlüğü, mikroskop, fotoğraf makinesi, büyüteç, el feneri, projeksiyon cihazı)' },
          { no: 'b', soru: 'Yapısında kalın kenarlı mercek bulunan araçlar hangileridir?',
            cevap: '<strong>3</strong> (Fotoğraf makinesi objektif sisteminde görüntü düzeltmesi için ince kenarlı merceklerle birlikte kalın kenarlı mercek de yer alabilir.)' },
          { no: 'c', soru: 'Yapısındaki mercekler sayesinde kaydedilecek görüntünün mesafesini değiştiren araç hangisidir?',
            cevap: '<strong>3</strong> (Fotoğraf makinesi)' },
          { no: 'ç', soru: 'Yapısındaki mercek sayesinde görüntüleri büyüten araçlar hangileridir?',
            cevap: '<strong>1, 2, 4, 6</strong> (Okuma gözlüğü, mikroskop, büyüteç ve görüntüyü büyüterek perdeye yansıtan projeksiyon cihazı)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-35', sayfalar: [35], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (A-B): Doğru/Yanlış ve boşluk doldurma',
    giris: "4. Ünite Sonu Değerlendirme sayfası olan 35. sayfada A bölümü Doğru/Yanlış ifadelerini ve B bölümü kavram tamamlama sorularını çözüyoruz.",
    etkinlikler: [
      {
        tur: 'A Bölümü', baslik: 'Doğru / Yanlış ve yanlışların doğrusu', sayfa: 35,
        sorular: [
          { no: '1', soru: '( ) Işık ışınları az yoğun saydam ortamdan çok yoğun saydam ortama geçerken normale yaklaşarak kırılır.', cevap: '<strong>D</strong>' },
          { no: '2', soru: '( ) Saydam bir ortamdan başka bir saydam ortama dik olarak gönderilen ışık ışını kırılmadan geçer.', cevap: '<strong>D</strong>' },
          { no: '3', soru: '( ) Çok yoğun saydam ortamdan az yoğun saydam ortama bakıldığında cisimler bulundukları konumdan daha yakında görünebilir.', cevap: '<strong>Y</strong> — Doğrusu: Çok yoğun ortamdan az yoğun ortama bakıldığında cisimler bulundukları konumdan <strong>daha uzakta</strong> görünür.' },
          { no: '4', soru: '( ) Kalın kenarlı mercekte kırılan ışık ışınlarının uzantıları asal eksende kesişir.', cevap: '<strong>D</strong>' },
          { no: '5', soru: '( ) Gökkuşağının oluşmasının nedeni ışık ışınlarının su damlasından yansımasıdır.', cevap: '<strong>Y</strong> — Doğrusu: Gökkuşağının oluşmasının nedeni güneş ışığının su damlalarında <strong>kırılarak renklere ayrılmasıdır</strong>.' },
        ],
      },
      {
        tur: 'B Bölümü', baslik: 'Verilen kavramlarla cümleleri tamamlama', sayfa: 35,
        sorular: [
          { no: '1', soru: 'Işık ışınlarının havadan suya geçerken doğrultu ve hız değiştirerek ilerlemesi ........... olarak adlandırılır.', cevap: '<strong>ışığın kırılması</strong>' },
          { no: '2', soru: 'Işık ışınlarının yüzeye temas ettiği yerden dik olarak çizildiği varsayılan kesikli çizgiye ........... denir.', cevap: '<strong>yüzeyin normali</strong>' },
          { no: '3', soru: 'Kırılan ışın ile yüzeyin normali arasındaki açıya ........... denir.', cevap: '<strong>kırılma açısı</strong>' },
          { no: '4', soru: 'En az bir yüzeyi küresel olan, camdan veya sert plastikten yapılan saydam cisimler ........... olarak adlandırılır.', cevap: '<strong>mercek</strong>' },
          { no: '5', soru: 'Merceğin tam ortasından geçtiği varsayılan doğruya ........... adı verilir.', cevap: '<strong>asal eksen</strong>' },
          { no: '6', soru: 'Asal eksene paralel gönderilen ışınların mercekte kırıldıktan sonraki doğrultularının asal ekseni kestiği noktaya ........... denir.', cevap: '<strong>odak noktası</strong>' },
          { no: '7', soru: 'Ortası kenarlarından kalın olan mercekler ........... mercek olarak tanımlanır.', cevap: '<strong>ince kenarlı</strong>' },
          { no: '8', soru: 'Odak noktasının optik merkeze olan uzaklığına ........... denir.', cevap: '<strong>odak uzaklığı</strong>' },
          { no: '9', soru: 'Geniş bir alanı görmek için ........... mercekler kullanılmalıdır.', cevap: '<strong>kalın kenarlı</strong>' },
          { no: '10', soru: 'Işık ışınları az yoğun saydam ortamdan çok yoğun saydam ortama geçerken normale ........... kırılır.', cevap: '<strong>yaklaşarak</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-36', sayfalar: [36], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C-Ç1): Açık uçlu sorular ve madenî para deneyi',
    giris: "Sayfa 36'da ışığın kırılması ve merceklere dair açık uçlu soruları ve su dolu kap içindeki madenî para deneyini cevaplıyoruz.",
    etkinlikler: [
      {
        tur: 'C Bölümü', baslik: 'Açık uçlu sorular', sayfa: 36,
        sorular: [
          { no: '1', soru: 'Işığın kırılmasında "gelme ve kırılma açısı" kavramlarını tanımlayınız.',
            cevap: '<strong>Gelme açısı:</strong> Gelen ışın ile yüzeyin normali arasındaki açıdır.<br /><strong>Kırılma açısı:</strong> Kırılan ışın ile yüzeyin normali arasındaki açıdır.' },
          { no: '2', soru: 'Mercek çeşitlerine göre odak noktasını tanımlayınız.',
            cevap: '<strong>İnce kenarlı mercekte:</strong> Asal eksene paralel gönderilen ışınların kırıldıktan sonra toplandığı noktadır.<br /><strong>Kalın kenarlı mercekte:</strong> Asal eksene paralel gönderilen ışınların kırıldıktan sonraki uzantılarının asal eksen üzerinde kesiştiği noktadır.' },
          { no: '3', soru: 'Mercek özelliği göstererek orman yangınlarına sebep olabilecek atıklar nelerdir? Hangi tür mercek özelliği gösterirler?',
            cevap: 'Ormanlık alanlara bırakılan <strong>cam şişe parçaları, kırık cam bardak tabanları, içi su dolu pet şişeler ve su birikmiş şeffaf poşetler</strong> orman yangınlarına yol açabilir. Bu atıklar ışığı bir noktada topladıkları için <strong>ince kenarlı (yakınsak) mercek</strong> özelliği gösterir.' },
          { no: '4', soru: 'Merceklerin günlük hayatta hangi alanlarda kullanıldığını yazınız.', ornekCevap: true,
            cevap: 'Sağlık ve görme düzeltmede (gözlük, kontakt lens), bilimsel araştırmalarda (mikroskop, teleskop), fotoğrafçılık ve iletişimde (fotoğraf makinesi, telefon kamerası), günlük işlerde (büyüteç, el feneri, projeksiyon) ve güvenlikte (kapı dürbünü).' },
        ],
      },
      {
        tur: 'Ç Bölümü (1. Soru)', baslik: 'Su dolu kapta madenî para deneyi', sayfa: 36,
        sorular: [
          { no: '1a', soru: 'I, II, III ve IV numaralı yargıların karşısına "Ulaşılabilir" ya da "Ulaşılamaz" yazınız.',
            cevap: '<ul><li><strong>I. Işık ışınları doğrusal yolla yayılır:</strong> Ulaşılabilir (Şekil 1’de kabın kenarına takıldığı için para görülmemektedir.)</li><li><strong>II. Işığın hızı farklı ortamlarda değişkenlik gösterir:</strong> Ulaşılamaz (Bu etkinlik hız ölçümü hakkında doğrudan bilgi vermez.)</li><li><strong>III. Farklı saydam ortama geçtiğinde ışık ışınlarının doğrultusu değişir:</strong> Ulaşılabilir (Su eklenince ışın kırılarak göze ulaşmıştır.)</li><li><strong>IV. Az yoğun ortamdan çok yoğun ortama bakan gözlemci, cisimleri daha yakında görür:</strong> Ulaşılabilir (Şekil 2’de madenî para gerçek konumundan yukarıda/yakında görülmektedir.)</li></ul>' },
          { no: '1b', soru: 'Madenî paradan gözlemciye yansıyan ışık ışınlarını kırılma kanunlarına göre nasıl çizmelisiniz?',
            cevap: 'Madenî paranın gerçek konumundan çıkan ışık ışını suya eğik şekilde su yüzeyine doğru çizilir. Işın sudan havaya çıkarken <strong>normalden uzaklaşarak</strong> kırılır ve gözlemcinin gözüne ulaşır. Gözlemcinin gördüğü hayalî paranın konumu ise havadaki kırılan ışının geriye doğru (su içine) alınan noktalı uzantısı üzerindedir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-37', sayfalar: [37], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç2-Ç4): Ortam yoğunlukları, prizma ve ışık hızı',
    giris: "Sayfa 37'de ışığın K, L ve M ortamlarındaki kırılma doğrultularını, beyaz ışığın prizmada renklere ayrılmasını ve hız grafiğini yorumluyoruz.",
    etkinlikler: [{
      tur: 'Ç Bölümü (2-4. Sorular)', baslik: 'Ortam yoğunluğu, mercek-prizma ve kırılma çizimleri', sayfa: 37,
      sorular: [
        { no: '2', soru: 'K, L ve M ortamlarının yoğunluklarını büyükten küçüğe doğru sıralayınız.',
          cevap: '<strong>M &gt; L &gt; K</strong>',
          aciklama: 'Işın K’den L’ye geçerken normale yaklaşmış (L &gt; K), L’den M’ye geçerken yine normale yaklaşmıştır (M &gt; L). Bu yüzden yoğunluk sıralaması M &gt; L &gt; K şeklindedir.' },
        { no: '3', soru: 'Şekilde 1’den 10’a kadar numaralandırılmış yerlere karşılık gelen ifadeleri yazınız.',
          cevap: '<ol><li><strong>Asal eksen</strong></li><li><strong>Gelen (beyaz) ışık ışını</strong></li><li><strong>İnce kenarlı (yakınsak) mercek</strong></li><li><strong>Işık (cam) prizması</strong></li><li><strong>Turuncu</strong></li><li><strong>Sarı</strong></li><li><strong>Yeşil</strong></li><li><strong>Mavi</strong></li><li><strong>Lacivert</strong></li><li><strong>Mor</strong></li></ol>',
          aciklama: 'Prizmadan çıkan beyaz ışık en az kırılan Kırmızıdan en çok kırılan Mora doğru (Kırmızı, Turuncu, Sarı, Yeşil, Mavi, Lacivert, Mor) sıralanır.' },
        { no: '4', soru: 'Işık hızı K > L grafiğine göre I, II ve III numaralı şekillerde ışığın izlediği yolu çiziniz.',
          cevap: '<ul><li><strong>I (K → L):</strong> K’de ışık daha hızlı olduğu için K az yoğun, L çok yoğun ortamdır. K’den L’ye eğik gelen ışın <strong>normale yaklaşarak</strong> kırılır.</li><li><strong>II (L → K):</strong> Çok yoğun L ortamından az yoğun K ortamına eğik gelen ışın <strong>normalden uzaklaşarak</strong> kırılır.</li><li><strong>III (K → L dik):</strong> Yüzeye 90° dik geldiği için ışın <strong>kırılmadan</strong> aynı doğrultuda dik geçer.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-38', sayfalar: [38], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç5-Ç7): Havuz problemi, yoğunluk tablosu ve mercek çizimi',
    giris: "Sayfa 38'de havuz dibindeki kutunun görünür derinliği, P-R-S ortamları yoğunluk tablosu ve kutu içindeki mercek türlerini çözüyoruz.",
    etkinlikler: [{
      tur: 'Ç Bölümü (5-7. Sorular)', baslik: 'Görünür derinlik, tablo yorumlama ve mercekler', sayfa: 38,
      sorular: [
        { no: '5a', soru: 'Alper’in havuzun dibindeki kutuyu alamamasının nedenini açıklayınız.',
          cevap: 'Kutudan yansıyan ışık ışınları sudan havaya geçerken normalden uzaklaşarak kırıldığı için Alper, kutuyu <strong>olduğundan daha yakında (yüzeye yakın)</strong> görür. Çubuğu gördüğü hayalî konuma uzattığından gerçek kutuya temas edemez.' },
        { no: '5b', soru: 'Alper’in kutuyu almak için neler yapması gerektiğini yazınız.', ornekCevap: true,
          cevap: 'Çengelli çubuğu su içinde gördüğü konumun <strong>biraz daha derinine (aşağısına)</strong> yönlendirmeli veya havuz kenarından suya mümkün olduğunca dik açıyla bakarak kutuyu yakalamalıdır.' },
        { no: '6a', soru: 'Tablodaki gelme ve kırılma açılarına göre P, R ve S ortamlarının yoğunluklarını büyükten küçüğe sıralayınız.',
          cevap: '<strong>P &gt; S &gt; R</strong>',
          aciklama: '<ul><li>P → R geçişinde açı büyümüş (40° → 50°, normalden uzaklaşmış): <strong>P &gt; R</strong></li><li>R → S geçişinde açı küçülmüş (70° → 40°, normale yaklaşmış): <strong>S &gt; R</strong></li><li>S → P geçişinde açı küçülmüş (60° → 30°, normale yaklaşmış): <strong>P &gt; S</strong></li></ul>' },
        { no: '6b', soru: 'Işık ışınlarının P, R ve S ortamlarındaki hızını büyükten küçüğe sıralayınız.',
          cevap: '<strong>R &gt; S &gt; P</strong>',
          aciklama: 'Ortam yoğunluğu arttıkça ışığın hızı azaldığından hız sıralaması yoğunluk sıralamasının tam tersidir.' },
        { no: '7', soru: 'Kutuların içine hangi mercekler çizilmelidir? Asal eksen ve odak noktaları nasıl gösterilir?',
          cevap: '<ul><li><strong>Sol kutu:</strong> Paralel gelen ışınları dağıtarak kırdığı için içine uçları içe dönük çift okla <strong>kalın kenarlı mercek</strong> çizilir. Ortadan yatay <strong>asal eksen</strong> geçirilir; kırılan ışınların geriye doğru uzantılarının asal ekseni kestiği sol nokta <strong>odak noktası (F)</strong> olur.</li><li><strong>Sağ kutu:</strong> Paralel gelen ışınları bir noktada topladığı için içine dışa dönük çift okla <strong>ince kenarlı mercek</strong> çizilir. Ortadan yatay <strong>asal eksen</strong> geçirilir; kırılan ışınların sağda kesiştiği nokta <strong>odak noktası (F)</strong> olur.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-39', sayfalar: [39], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç8-Ç9): Teleskop mercekleri',
    giris: "Sayfa 39'da teleskop düzeneklerindeki objektif merceği, göz merceği ve mercek seçim hatasıyla ilgili soruları yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Ç Bölümü (8-9. Sorular)', baslik: 'Teleskopta kullanılan mercek türleri', sayfa: 39,
      sorular: [
        { no: '8a', soru: 'Objektif merceğinin çeşidi nedir?', cevap: '<strong>İnce kenarlı (yakınsak) mercek</strong>' },
        { no: '8b', soru: 'Göz merceğinin çeşidi nedir?', cevap: '<strong>İnce kenarlı (yakınsak) mercek</strong>',
          aciklama: 'Objektif paralel ışınları K noktasında toplar; göz merceği de K noktasından dağılarak gelen ışınları tekrar paralel hâle getirdiği için toplayıcı (ince kenarlı) mercektir.' },
        { no: '8c', soru: 'Görselde K ile gösterilen nokta mercekle ilgili hangi kavramı ifade etmektedir?', cevap: '<strong>Odak noktası (F)</strong>' },
        { no: '9-I', soru: 'Feray ve Murat’ın incelediği merceklerin türünü yazınız.',
          cevap: '<ul><li><strong>Feray’ın incelediği mercek:</strong> İnce kenarlı (yakınsak) mercek</li><li><strong>Murat’ın incelediği mercek:</strong> Kalın kenarlı (ıraksak) mercek</li></ul>' },
        { no: '9-II', soru: 'Feray ve Murat’ın teleskopla net bir gözlem yapamamalarının nedenini yazınız.',
          cevap: 'Teleskopta hem objektif hem de göz merceği olarak <strong>ince kenarlı mercek</strong> kullanılması gerekir. Murat’ın getirdiği ve küçük boruya taktığı <strong>kalın kenarlı mercek</strong> ışığı dağıttığı için odaklama yapılamamış ve net görüntü oluşmamıştır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-40', sayfalar: [40], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç10-Ç11): Gözlük mercekleri ve ışın çizimi',
    giris: "Sayfa 40'ta Erkan ve Mert'in gözlük camlarındaki M₁ ve M₂ merceklerinin türünü belirleyip birim kareli düzlemdeki ışın yolunu çiziyoruz.",
    etkinlikler: [{
      tur: 'Ç Bölümü (10-11. Sorular)', baslik: 'Gözlük mercekleri ve saatçi gözlüğü', sayfa: 40,
      sorular: [
        { no: '10-I', soru: 'Erkan’ın M₁ ve Mert’in M₂ merceğiyle ilgili doğru olan ifadelerin kutularını işaretleyiniz.',
          cevap: '<strong>b ve c işaretlenir.</strong>',
          aciklama: 'Erkan yakındaki yazıları büyüten gözlük kullandığı için <strong>M₁ ince kenarlı mercektir</strong>; Mert uzağı net göremediği için <strong>M₂ kalın kenarlı mercektir</strong>.<br /><ul><li><strong>a (Yanlış):</strong> İnce kenarlı M₁ merceğinde paralel ışınların uzantıları değil, kendileri odak noktasında kesişir.</li><li><strong>b (Doğru ✓):</strong> M₂ kalın kenarlı mercek ışığı dağıtır.</li><li><strong>c (Doğru ✓):</strong> M₁ ince kenarlı mercek ışığı topladığı için orman yangınlarına neden olabilir.</li><li><strong>ç (Yanlış):</strong> Dürbünde ince kenarlı mercekler kullanılır, M₂ ise kalın kenarlıdır.</li></ul>' },
        { no: '10-II', soru: 'Odak uzaklıkları 2 birim olan M₁ ve M₂ merceklerine gönderilen ışığın izlediği yolu nasıl çizersiniz?',
          cevap: '<ol><li><strong>1. mercek (M₁ - ince kenarlı):</strong> Asal eksenin 1 birim üstünden paralel gelen ışın, mercekten <strong>2 birim sağdaki odak noktasından geçecek şekilde</strong> eğik aşağı iner ve 2 birim daha ilerleyip ortadaki M₁ merceğine asal eksenin <strong>1 birim altından</strong> çarpar.</li><li><strong>2. mercek (M₁ - ince kenarlı):</strong> İki M₁ merceğinin tam ortası ikinci M₁ merceğinin de odak noktası (2 birim uzaklık) olduğu için, bu noktadan gelen ışın kırıldıktan sonra <strong>asal eksene paralel (1 birim alttan)</strong> ilerler.</li><li><strong>3. mercek (M₂ - kalın kenarlı):</strong> Asal eksene paralel (1 birim alttan) M₂ merceğine gelen ışın, geriye doğru uzantısı M₂’nin <strong>2 birim solundaki odak noktasından</strong> geçecek şekilde aşağı doğru uzaklaşarak (dağılarak) kırılır.</li></ol>' },
        { no: '11-I', soru: 'Saat tamircisi gözlüğü için verilen ifadeleri doğru (D) veya yanlış (Y) olarak doldurunuz.',
          cevap: '<ul><li><strong>a.</strong> D (Cisimleri büyüttüğü için ince kenarlıdır.)</li><li><strong>b.</strong> D</li><li><strong>c.</strong> Y (Işığı dağıtıcı değil, toplayıcıdır.)</li><li><strong>ç.</strong> D</li></ul>' },
        { no: '11-II', soru: 'Gözlüğün tasarımını geliştirmek için neler yapabileceğinizi yazınız.', ornekCevap: true,
          cevap: 'Karanlık ortamlarda çalışmayı kolaylaştırmak için mercek yanına küçük bir LED ışık eklenebilir, başı sıkmaması için ayarlanabilir yumuşak bant takılabilir ve farklı büyütme oranları için değiştirilebilir yedek mercekler eklenebilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-41', sayfalar: [41], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (D): 4. Ünite bulmacası',
    giris: "4. ünitenin son sayfası olan 41. sayfadaki Işığın Kırılması ve Mercekler bulmacasının tüm cevaplarını aşağıda listeliyoruz.",
    etkinlikler: [{
      tur: 'D Bölümü', baslik: '4. Ünite bulmacası', sayfa: 41,
      sorular: [
        { no: '1', soru: 'Yukarıdan aşağıya: Işık ışınlarını toplayıcı özelliği olan mercek türüdür.', cevap: '<strong>İNCE KENARLI MERCEK</strong>' },
        { no: '2', soru: 'Yukarıdan aşağıya: Gelen ışın ile yüzeyin normali arasındaki açıdır.', cevap: '<strong>GELME AÇISI</strong>' },
        { no: '3', soru: 'Yukarıdan aşağıya: Saydam ortamdan diğer saydam ortama geçerken doğrultu değiştiren ışındır.', cevap: '<strong>KIRILAN IŞIN</strong>' },
        { no: '4', soru: 'Yukarıdan aşağıya: Işık ışınlarının saydam bir ortamdan diğerine geçerken doğrultu değiştirerek ilerlemesidir.', cevap: '<strong>IŞIĞIN KIRILMASI</strong>' },
        { no: '5', soru: 'Yukarıdan aşağıya: Kırılan ışın ile yüzeyin normali arasındaki açıdır.', cevap: '<strong>KIRILMA AÇISI</strong>' },
        { no: '6', soru: 'Soldan sağa: Asal eksene paralel gönderilen ışınların mercek türüne göre toplandığı veya uzantılarının kesiştiği noktadır.', cevap: '<strong>ODAK NOKTASI</strong>' },
        { no: '7', soru: 'Soldan sağa: Saydam ortamdan farklı bir saydam ortama ulaşan ışık ışınıdır.', cevap: '<strong>GELEN IŞIN</strong>' },
        { no: '8', soru: 'Soldan sağa: Cisimleri olduklarından daha küçük gösteren mercek türüdür.', cevap: '<strong>KALIN KENARLI MERCEK</strong>' },
      ],
    }],
  },
];
