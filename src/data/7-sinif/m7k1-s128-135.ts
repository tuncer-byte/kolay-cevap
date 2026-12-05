import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 2. Tema: Dikdörtgenler prizmasının açınımı ve yüzey alanı,
 * hacmi eş nesnelerle yorumlama (sayfa 128-135). Açınım ölçüleri PDF vektörlerinden okunmuştur.
 */
const G = '2026-12-05';

export const sayfalar128_135: CevapSayfasi[] = [
  {
    slug: 'sayfa-128', sayfalar: [128], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 1: Açınım oyunu ve puanlar',
    giris: "Sayfa 128'deki oyunda beş öğrencinin çizdiği dikdörtgenler prizması açınımlarından hangilerinin kapandığını, tahminlerinin doğru olup olmadığını inceliyor ve her öğrencinin puanını hesaplıyoruz.",
    konuOzeti: ['Dikdörtgenler prizmasının 6 yüzü vardır; açınımı 6 dikdörtgenden oluşur ve birden fazla açınımı çizilebilir.', 'Açınım kapatıldığında aynı renkteki eş yüzler karşılıklı gelir.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 1', baslik: 'Açınım oyunu', sayfa: 128,
      sorular: [
        { no: '1', soru: 'Kurallara göre her öğrencinin puanını ve oyunu kazananları bulunuz.',
          cevap: `<ul>
<li>Beste: <strong>0 puan</strong></li>
<li>Atakan: 5 + 3 = <strong>8 puan</strong></li>
<li>Ceyda: <strong>0 puan</strong></li>
<li>Kaan: <strong>2 puan</strong></li>
<li>Helin: 5 + 3 = <strong>8 puan</strong></li>
</ul>Oyunu <strong>Atakan ile Helin</strong> 8'er puanla birlikte kazanır.`,
          aciklama: `Önce hangi açınımların kapandığına bakılır:
<ul>
<li><b>1. açınım kapanmaz:</b> İki kapak da yan şeridin aynı tarafında (üstte), karşılıklı iki büyük yüze bağlı; ikisi de üst yüz olur, alt yüz eksik kalır.</li>
<li><b>2. açınım kapanır:</b> Şerit 2-1-2-1 birim genişliğinde; bir kapak 1. yüzün altında, diğeri 3. yüzün üstünde.</li>
<li><b>3. açınım kapanmaz:</b> İki büyük yüz (2 birimlik) yan yana duruyor; prizmada bu iki yüz karşılıklıdır, ortak kenarları olamaz.</li>
<li><b>4. açınım kapanmaz:</b> Yüzlerden biri yanlış ölçüde; 1 × 3'lük yüzden üç tane, 2 × 1'lik yüzden bir tane var.</li>
<li><b>5. açınım kapanır:</b> Şerit 1-2-1-2; kapaklar karşılıklı yüzlerin biri üstte biri altta.</li>
</ul>
Tahminler: Atakan'ın mavi kenarları (2. açınım) ve Helin'in kırmızı kenarları (2. açınım) katlanınca çakışır, ikisi de 3 puan alır. Kaan'ın sarı yüzleri (5. açınım) arada bir yüz olduğu için karşılıklıdır, 2 puan alır. Beste'nin ve Ceyda'nın tahmin ettiği 4. ve 3. açınımlar kapanmadığı için bu tahminler puan getirmez.` },
      ],
    }],
  },
  {
    slug: 'sayfa-129', sayfalar: [129], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 2: Hediye kutusunu kaplamak (yüzey alanı)',
    giris: "Sayfa 129'da ayrıtları 20 cm, 25 cm ve 30 cm olan hediye kutusunu kaplamak için gereken en az kâğıt miktarını buluyor ve dikdörtgenler prizmasının yüzey alanı formülüne ulaşıyoruz.",
    konuOzeti: ['Dikdörtgenler prizmasının yüzey alanı, bütün yüzlerinin alanlarının toplamıdır.', 'Ayrıtları a, b, c olan prizmada: Yüzey alanı = 2 · (a · b + a · c + b · c).'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 2', baslik: 'Hediye paketi', sayfa: 129,
      sorular: [
        { no: '1', soru: 'Kutuyu kaplamak için gereken en az kâğıt miktarı nasıl belirlenir?',
          cevap: 'Kutunun bütün yüzlerinin alanları bulunup toplanır. En az kâğıt, kutunun açınımının alanı kadardır: <strong>3700 cm²</strong>.',
          aciklama: '20 · 25 = 500, 20 · 30 = 600, 25 · 30 = 750 cm². Her yüzden iki tane var: 2 · (500 + 600 + 750) = 2 · 1850 = 3700 cm². Katlama payı ve kesim artığı hesaba katılmaz.' },
        { no: '2', soru: 'Gereken en az kâğıt miktarı ile yüzlerin alanları arasında nasıl bir ilişki vardır?',
          cevap: 'Gereken en az kâğıt miktarı, kutunun <strong>altı yüzünün alanları toplamına</strong>, yani yüzey alanına eşittir.' },
        { no: '3', soru: 'Yüzey alanını hesaplamak için hangi yüzlerin alanlarını bilmek gerekir? Nasıl hesaplanır?',
          cevap: 'Karşılıklı yüzler eş olduğundan <strong>birbirine komşu üç yüzün</strong> alanını bilmek yeterlidir. Bu üç alan toplanıp 2 ile çarpılır: A = 2 · (a · b + a · c + b · c).' },
      ],
    }],
  },
  {
    slug: 'sayfa-130', sayfalar: [130], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 3: Kare prizma, küp ve dikdörtgenler prizması',
    giris: "Sayfa 130'da üç öğrencinin getirdiği kutular üzerinden karenin özel bir dikdörtgen olduğunu hatırlıyor ve kare prizma ile küpün de birer dikdörtgenler prizması olduğunu tartışıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 3', baslik: 'Hangi kutu dikdörtgenler prizmasıdır?', sayfa: 130,
      sorular: [
        { no: '1', soru: 'Şermin, iki yüzü kare olan şurup kutusunu getirmemekle doğru mu yapmıştır?',
          cevap: '<strong>Hayır.</strong> Kare de bir dikdörtgendir; iki yüzü kare olan kutu da bütün yüzleri dikdörtgen olan bir dikdörtgenler prizmasıdır (kare prizma).' },
        { no: '2', soru: 'Ege ve Mesut\'un düşünceleri doğru mudur?',
          cevap: '<strong>İkisi de doğrudur.</strong> Ege\'nin getirdiği kare prizma ve Mesut\'un getirdiği küp, yüzleri dikdörtgen (kare) olduğu için dikdörtgenler prizmasına örnektir.' },
        { no: '3', soru: 'Kare prizma, küp ve dikdörtgenler prizması arasında nasıl bir ilişki vardır?',
          cevap: 'Her küp bir kare prizmadır, her kare prizma da bir dikdörtgenler prizmasıdır. Kare prizmada karşılıklı iki yüz kare, küpte ise altı yüzün hepsi karedir.',
          aciklama: 'Yüzey alanları da buna göre kısalır: kare prizmada 2 · a² + 4 · a · b, küpte 6 · a².' },
      ],
    }],
  },
  {
    slug: 'sayfa-131', sayfalar: [131], guncelleme: G,
    konu: 'Uygulayalım 1: Prizma açınımları ve yüzey alanı',
    giris: "Sayfa 131'de üç prizmanın açınımını çiziyor ve yüzey alanlarını cm² olarak hesaplıyoruz. Kare prizma ve küpün yüzey alanı bağıntılarını da kullanıyoruz.",
    konuOzeti: ['Kare prizmanın yüzey alanı = 2 · a² + 4 · a · b (a: taban ayrıtı, b: yükseklik).', 'Küpün yüzey alanı = 6 · a².'],
    etkinlikler: [{
      tur: 'Uygulayalım 1', baslik: 'Açınım ve yüzey alanı', sayfa: 131,
      sorular: [
        { no: 'a', soru: '20 cm, 30 cm ve 10 cm ayrıtlı prizmanın açınımını çizip yüzey alanını bulunuz.',
          cevap: '<strong>2200 cm²</strong>',
          aciklama: '2 · (20 · 30 + 20 · 10 + 30 · 10) = 2 · (600 + 200 + 300) = 2 · 1100 = 2200 cm². Çizimde 1 kare 10 cm\'dir.',
          kareler: [{ baslik: '20 × 30 × 10 cm (1 kare = 10 cm)', satirlar: ['++........', '++........', '++........', '##+++##+++', '++........', '++........', '++........'] }] },
        { no: 'b', soru: 'Tabanı 12 cm × 12 cm, yüksekliği 15 cm olan kare prizmanın açınımını çizip yüzey alanını bulunuz.',
          cevap: '<strong>1008 cm²</strong>',
          aciklama: '2 · 12² + 4 · 12 · 15 = 288 + 720 = 1008 cm². Çizimde 1 kare 3 cm\'dir.',
          kareler: [{ baslik: '12 × 12 × 15 cm (1 kare = 3 cm)', satirlar: ['++++............', '++++............', '++++............', '++++............', '####++++####++++', '####++++####++++', '####++++####++++', '####++++####++++', '####++++####++++', '++++............', '++++............', '++++............', '++++............'] }] },
        { no: 'c', soru: 'Ayrıtı 10 cm olan küpün açınımını çizip yüzey alanını bulunuz.',
          cevap: '<strong>600 cm²</strong>',
          aciklama: '6 · 10² = 6 · 100 = 600 cm². Çizimde 1 kare 5 cm\'dir.',
          kareler: [{ baslik: '10 cm küp (1 kare = 5 cm)', satirlar: ['++......', '++......', '##++##++', '##++##++', '++......', '++......'] }] },
      ],
    }],
  },
  {
    slug: 'sayfa-132', sayfalar: [132], guncelleme: G,
    konu: 'Neler Öğrendik? Doğru ve hatalı açınımlar, yüzey alanı (D/Y)',
    giris: "Sayfa 132'de sekiz açınımdan hangilerinin doğru olduğunu belirleyip hatalıları düzeltiyor, açınımı verilen üç prizmanın yüzey alanını buluyor ve yüzey alanıyla ilgili beş ifadeyi doğru-yanlış olarak değerlendiriyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Açınımlar ve yüzey alanı', sayfa: 132,
      sorular: [
        { no: '1', soru: 'Açınımlardan doğru olanları işaretleyiniz, hatalı olanları düzeltiniz.',
          cevap: `<b>Doğru açınımlar (✓):</b>
<ul>
<li>Üst sıra 1. (küçük küp): küp açınımı</li>
<li>Üst sıra 3.: dikdörtgenler prizması açınımı</li>
<li>Üst sıra 4. (dikey şerit, yanlarda iki kare): kare prizma açınımı</li>
<li>Alt sıra 1.: kare prizma açınımı</li>
<li>Alt sıra 2. (küçük küp): küp açınımı</li>
</ul>
<b>Hatalı açınımlar:</b>
<ul>
<li>Üst sıra 2.: İki kapak da şeridin altında, komşu iki yüze bağlı; ikisi de alt yüz olur. Sağdaki dar kapak şeridin üstüne taşınmalıdır.</li>
<li>Alt sıra 3.: Açınımda 7 kare var, küpün 6 yüzü vardır. Yatay sıranın en soldaki karesi çıkarılmalıdır.</li>
<li>Alt sıra 4.: İki kapak da şeridin üstünde, karşılıklı iki yüze bağlı. Sağdaki kapak şeridin altına taşınmalıdır.</li>
</ul>`,
          aciklama: 'Doğru bir prizma açınımında karşılıklı (eş) yüzler yan yana gelmez ve alt-üst kapaklar şeridin farklı taraflarına bağlanır. Turuncu kareler düzeltilmiş yüzlerin yeni yerini gösterir.',
          kareler: [
            { baslik: 'Üst sıra 2. (düzeltilmiş)', satirlar: ['......++....', '......++....', '......++....', '......++....', '##++++##++++', '##++++##++++', '..####......', '..####......'] },
            { baslik: 'Alt sıra 3. (düzeltilmiş)', satirlar: ['.#.', '###', '.#.', '.#.'] },
            { baslik: 'Alt sıra 4. (düzeltilmiş)', satirlar: ['..###.....', '..###.....', '##+++##+++', '##+++##+++', '##+++##+++', '##+++##+++', '.......###', '.......###'] },
          ] },
        { no: '2a', soru: 'Taban ayrıtları 3 cm, yüksekliği 10 cm olan prizmanın yüzey alanını bulunuz.',
          cevap: '<strong>138 cm²</strong>',
          aciklama: 'İki kare yüz: 2 · (3 · 3) = 18 cm². Dört yan yüz: 4 · (3 · 10) = 120 cm². Toplam 18 + 120 = 138 cm².' },
        { no: '2b', soru: 'Ayrıtları 10 cm, 5 cm ve 10 cm olan prizmanın yüzey alanını bulunuz.',
          cevap: '<strong>400 cm²</strong>',
          aciklama: '10 × 10\'luk iki yüz: 200 cm². 5 × 10\'luk iki yüz: 100 cm². 10 × 5\'lik iki yüz: 100 cm². Toplam 200 + 100 + 100 = 400 cm².' },
        { no: '2c', soru: 'Ayrıtı 4 cm olan küpün yüzey alanını bulunuz.',
          cevap: '<strong>96 cm²</strong>', aciklama: 'Her yüz 4 · 4 = 16 cm²; 6 yüz: 6 · 16 = 96 cm².' },
        { no: '3a', soru: 'Açınımının çevresi 42 cm olan küpün yüzey alanı 54 cm²\'dir.', cevap: '<strong>D</strong>',
          aciklama: 'Her küp açınımının çevresi 14 ayrıt uzunluğundadır. 42 ÷ 14 = 3 cm; 6 · 3² = 54 cm².' },
        { no: '3b', soru: 'Üç yüzünün alanı 20, 30 ve 40 cm² olan prizmanın yüzey alanı 90 cm²\'dir.', cevap: '<strong>Y</strong>',
          aciklama: 'Her yüzün bir eşi vardır: 2 · (20 + 30 + 40) = 180 cm².' },
        { no: '3c', soru: 'Taban çevresi 48 cm, yüksekliği 20 cm olan kare prizmanın yüzey alanı 1200 cm²\'dir.', cevap: '<strong>Y</strong>',
          aciklama: 'Taban ayrıtı 48 ÷ 4 = 12 cm. 2 · 12² + 4 · 12 · 20 = 288 + 960 = 1248 cm².' },
        { no: '3ç', soru: 'Ayrıtlarının toplamı 60 cm olan küpün yüzey alanı 150 cm²\'dir.', cevap: '<strong>D</strong>',
          aciklama: 'Küpün 12 ayrıtı vardır: 60 ÷ 12 = 5 cm. 6 · 5² = 150 cm².' },
        { no: '3d', soru: 'Ayrıtları tam sayı olan prizmanın yüzey alanı her zaman çift sayıdır.', cevap: '<strong>D</strong>',
          aciklama: 'Yüzey alanı 2 · (a · b + a · c + b · c) biçimindedir; parantez içi tam sayı olduğundan sonuç 2\'nin katıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-133', sayfalar: [133], guncelleme: G,
    konu: 'Neler Öğrendik? Tahta bloklardan sandık, kesilen blokların yüzey alanı',
    giris: "Sayfa 133'te marangozun tahta bloklarından hangileriyle bir sandık yapılabileceğini bulup sandığın yüzey alanını hesaplıyor, ardından ortadan kesilen kare prizmanın kaplama malzemesini karşılaştırıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Marangoz atölyesi', sayfa: 133,
      sorular: [
        { no: '4', soru: 'Numaralı tahta bloklarla yapılabilecek dikdörtgenler prizması biçimindeki sandığın yüzey alanı kaç cm²\'dir?',
          cevap: '<strong>1332 cm²</strong>',
          aciklama: 'Kareli kâğıtta 1 kare 3 cm. Blokların ölçüleri (kare): 1 → 4 × 5, 2 → 6 × 4, 3 → 8 × 6, 4 → 5 × 6, 5 → 6 × 7, 6 → 6 × 5, 7 → 5 × 4, 8 → 4 × 6. Prizmanın karşılıklı yüzleri eş olmalı: 1 ile 7 (4 × 5), 2 ile 8 (4 × 6), 4 ile 6 (5 × 6). Bunlar ayrıtları 4, 5, 6 kare yani 12 cm, 15 cm, 18 cm olan bir sandık oluşturur; 3 ve 5 numaralı bloklar kullanılmaz. Yüzey alanı: 2 · (12 · 15 + 12 · 18 + 15 · 18) = 2 · (180 + 216 + 270) = 2 · 666 = 1332 cm².' },
        { no: '5a', soru: 'Kare prizma blok ile kesilerek elde edilen iki küp bloğu kaplamak için en az ne kadar malzeme gerekir?',
          cevap: '<strong>28 512 cm²</strong> (kare prizma 12 960 cm² + iki küp 15 552 cm²)',
          aciklama: 'Kare prizma (36 × 36 × 72): 2 · 36² + 4 · 36 · 72 = 2592 + 10 368 = 12 960 cm². Kesilince ayrıtı 36 cm olan iki küp oluşur: bir küp 6 · 36² = 7776 cm², iki küp 15 552 cm². Toplam 12 960 + 15 552 = 28 512 cm².' },
        { no: '5b', soru: 'İki küp için gereken malzeme, kare prizma için gerekenle eşit midir? Fark neden oluşur?',
          cevap: '<strong>Eşit değildir.</strong> İki küp için 15 552 − 12 960 = <strong>2592 cm²</strong> fazla malzeme gerekir.',
          aciklama: 'Kesim, bloğun içinden iki yeni kare yüz ortaya çıkarır. Her biri 36 · 36 = 1296 cm²; iki yüz 2592 cm² eder. Hacim aynı kalsa da yüzey alanı artar.' },
      ],
    }],
  },
  {
    slug: 'sayfa-134', sayfalar: [134], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 4: Kutuların kapasitesini karşılaştırma',
    giris: "Sayfa 134'teki etkinlikte iki kutunun hangisinin daha büyük kapasiteye sahip olduğunu tahmin ediyor, kutuları sayı küpü ya da bilye gibi eş nesnelerle doldurarak tahminimizi kontrol ediyoruz. Sonuçlar kutulara göre değişeceği için örnek cevap verdik.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 4', baslik: 'Eş nesnelerle kapasite', sayfa: 134,
      sorular: [
        { no: '1', soru: 'Hangi kutunun kapasitesinin daha büyük olduğunu tahmin ediniz.', ornekCevap: true,
          cevap: 'Örnek: Parfüm kutusu daha uzun göründüğü için onun kapasitesinin daha büyük olduğunu tahmin ediyorum.' },
        { no: '2', soru: 'Kapasiteleri eş nesnelerle nasıl karşılaştırırsınız?',
          cevap: 'İki kutuyu <strong>aynı türden, eş</strong> nesnelerle (ör. sayı küpleri) arada boşluk kalmayacak biçimde doldurur, kullanılan nesneleri sayarız. Daha çok nesne alan kutunun kapasitesi daha büyüktür.',
          aciklama: 'Nesnelerin eş olması gerekir; farklı büyüklükteki nesnelerin sayıları karşılaştırılamaz.' },
        { no: '3', soru: 'İki farklı nesneyle kutuları doldurup tablolara yazınız.', ornekCevap: true,
          cevap: 'Örnek: Sayı küpüyle 1. kutu 24, 2. kutu 30 küp aldı. Pinpon topuyla 1. kutu 6, 2. kutu 8 top aldı.' },
        { no: '4', soru: 'Tahmininizi tablodaki değerlerle karşılaştırınız.', ornekCevap: true,
          cevap: 'Örnekte iki nesneyle de 2. kutu daha fazla nesne aldı; 2. kutunun kapasitesi daha büyüktür. Toplar arasında boşluk kaldığı için sayı küpleri daha doğru bir karşılaştırma sağlar.' },
      ],
    }],
  },
  {
    slug: 'sayfa-135', sayfalar: [135], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 4 ve 5: Makarna kutuları ve tuğla depoları',
    giris: "Sayfa 135'te farklı şekildeki makarnaları sayarak kapasite karşılaştırmanın neden yanlış olduğunu tartışıyor ve küp ile kare prizma biçimindeki iki depoya kaç tuğla sığdığını hesaplıyoruz.",
    konuOzeti: ['Kapasiteleri karşılaştırmak için prizmaların içi eş nesnelerle boşluk kalmadan doldurulmalıdır.'],
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 4', baslik: 'Makarna kutuları', sayfa: 135,
        sorular: [
          { no: '1', soru: 'Alper\'in düşüncesini değerlendiriniz. Kapasiteleri kesin olarak nasıl karşılaştırırsınız?',
            cevap: 'Alper\'in yorumu <strong>doğru değildir</strong>. Çubuk makarna ile fiyonk makarna aynı büyüklükte ve şekilde değildir; aralarında kalan boşluklar da farklıdır. Kesin karşılaştırma için iki kutu da <strong>aynı eş nesnelerle</strong> (ör. birim küplerle) boşluk kalmadan doldurulup sayılmalıdır.' },
        ] },
      { tur: 'Düşün-Tartış-Açıkla 5', baslik: 'Tuğla depoları', sayfa: 135,
        sorular: [
          { no: '1', soru: 'Depolara kaçar tuğla yerleştirilir? Hangisinin kapasitesi daha fazladır?',
            cevap: 'Depo 1: <strong>125 tuğla</strong>, Depo 2: <strong>144 tuğla</strong>. <strong>Depo 2\'nin</strong> kapasitesi daha fazladır.',
            aciklama: 'Depo 1 küp biçiminde; her kenarına 5 tuğla sığar: 5 · 5 · 5 = 125. Depo 2 kare prizma biçiminde; tabanın her kenarına 6, yüksekliğine 4 tuğla sığar: 6 · 6 · 4 = 144.' },
          { no: '2', soru: 'Kapasite ile tuğla sayısı arasında nasıl bir ilişki vardır? Bu sayı hangi kavramla ifade edilir?',
            cevap: 'Depoya sığan eş tuğla sayısı arttıkça kapasite de artar; tuğla sayısı deponun kapasitesini gösterir. Bu sayı matematikte <strong>hacim</strong> kavramıyla ifade edilir (birim küp cinsinden hacim).' },
        ] },
    ],
  },
];
