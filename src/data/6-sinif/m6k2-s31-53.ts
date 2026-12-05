import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 2. Kitap, 5. Tema: Dörtgenler, çokgenlerin açıları, köşegenler, problemler ve değerlendirme (sayfa 31-53).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar31_53: CevapSayfasi[] = [
  {
    slug: 'sayfa-31-33', sayfalar: [31, 32, 33], guncelleme: G,
    konu: 'Dörtgenlerin özellik tablosu ve doğru-yanlış soruları',
    giris: 'Sayfa 31-33’te dikdörtgen ve kareyi tanıyor, yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin özelliklerini tabloda karşılaştırıyor ve dörtgenler arasındaki “aynı zamanda” ilişkilerini değerlendiriyoruz.',
    konuOzeti: ['Her kare bir dikdörtgen ve eşkenar dörtgendir; her dikdörtgen ve eşkenar dörtgen bir paralelkenardır; her paralelkenar bir yamuktur.'],
    etkinlikler: [
      {
        tur: 'Örnek 2', baslik: 'Dörtgenlerin özellikleri tablosu', sayfa: 32,
        sorular: [
          { no: '1', soru: 'Özelliklerin hangi dörtgenlerde bulunduğunu işaretleyiniz.',
            cevap: '<strong>Bütün kenarlar eşit:</strong> eşkenar dörtgen, kare<br><strong>Karşılıklı kenarlar eşit:</strong> paralelkenar, eşkenar dörtgen, dikdörtgen, kare<br><strong>Karşılıklı iç açılar eşit:</strong> paralelkenar, eşkenar dörtgen, dikdörtgen, kare<br><strong>Bütün iç açılar eşit:</strong> dikdörtgen, kare<br><strong>Karşılıklı kenarlar paralel:</strong> paralelkenar, eşkenar dörtgen, dikdörtgen, kare<br><strong>Bir iç açı bir dış açıya eşit:</strong> beşi de<br><strong>Bütün dış açılar eşit:</strong> dikdörtgen, kare<br><strong>Ardışık iki iç açının toplamı 180°:</strong> beşi de<br><strong>İç açılar toplamı 360°:</strong> beşi de<br><strong>Dış açılar toplamı 360°:</strong> beşi de<br><strong>En az bir çift kenar paralel:</strong> beşi de',
            aciklama: 'Yamukta paralel kenarlar arasındaki ardışık iki iç açı bütünler olduğundan, bir köşedeki dış açı komşu köşedeki iç açıya eşittir. Bu yüzden bu özellik yamuk dâhil beş dörtgende de vardır.' },
        ],
      },
      {
        tur: 'Örnek 3', baslik: 'Doğru-yanlış', sayfa: 32,
        sorular: [
          { no: '1', soru: 'İfadeleri D veya Y olarak işaretleyiniz.',
            cevap: 'a) <strong>Y</strong> b) <strong>D</strong> c) <strong>Y</strong> ç) <strong>D</strong> d) <strong>D</strong> e) <strong>Y</strong> f) <strong>D</strong>',
            aciklama: 'a: Paralelkenarın kenarları eşit olmak zorunda değildir. c: Eşkenar dörtgenin açıları 90° olmak zorunda değildir. e: Dikdörtgenin kenarları eşit olmak zorunda değildir.' },
        ],
      },
      {
        tur: 'Etkinlik 4', baslik: 'Bil Bakalım', sayfa: 33,
        sorular: [
          { no: '1', soru: 'Dörtgenleri yasaklı kelimeleri kullanmadan anlatınız.', ornekCevap: true,
            cevap: 'Kare için: “Dört kenarı da aynı boyda, köşeleri tam köşe olan dörtgen; satranç tahtasındaki her bir hane bu şekildedir.” Yamuk için: “Üst ve alt kenarı aynı doğrultuda uzanan ama yan kenarları birbirine doğru eğilen dörtgen.”' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-34-35', sayfalar: [34, 35], guncelleme: G,
    konu: 'Çokgenlerin iç açılarının ölçüleri toplamı',
    giris: 'Sayfa 34 ve 35’te bir köşeden çizilen köşegenlerle çokgeni üçgenlere ayırarak beşgen, altıgen, yedigen ve sekizgenin iç açılar toplamını buluyor; düzgün beşgen ve altıgende istenen açıları hesaplıyoruz.',
    konuOzeti: ['n kenarlı bir çokgen bir köşeden çizilen köşegenlerle (n − 2) üçgene ayrılır. İç açılar toplamı (n − 2) x 180°’dir.'],
    etkinlikler: [
      {
        tur: 'Örnek 4', baslik: 'Köşegenlerle iç açılar toplamı', sayfa: 34,
        sorular: [
          { no: 'a', soru: 'Beşgenin iç açılarının toplamı kaçtır?', cevap: '3 üçgen → 3 x 180° = <strong>540°</strong>' },
          { no: 'b', soru: 'Altıgenin iç açılarının toplamı kaçtır?', cevap: '4 üçgen → 4 x 180° = <strong>720°</strong>' },
          { no: 'c', soru: 'Yedigenin iç açılarının toplamı kaçtır?', cevap: '5 üçgen → 5 x 180° = <strong>900°</strong>' },
          { no: '2', soru: 'İç açılar toplamının nasıl bulunacağına dair sonucunuz nedir?',
            cevap: 'Bir köşeden çizilen köşegenler çokgeni kenar sayısının 2 eksiği kadar üçgene ayırır. Bu üçgen sayısı 180° ile çarpılır: <strong>(n − 2) x 180°</strong>.' },
        ],
      },
      {
        tur: 'Örnek 5', baslik: 'Düzgün sekizgen', sayfa: 35,
        sorular: [
          { no: '1', soru: 'Düzgün sekizgenin iç açılarının toplamı kaçtır?',
            cevap: '6 x 180° = <strong>1080°</strong>', aciklama: 'Her bir iç açı 1080° ÷ 8 = 135°’dir.' },
        ],
      },
      {
        tur: 'Örnek 6', baslik: 'Düzgün çokgenlerde açılar', sayfa: 35,
        sorular: [
          { no: 'a', soru: 'Düzgün beşgende m(BAD) ve m(CDA) kaçtır?',
            cevap: 'm(BAD) = <strong>72°</strong>, m(CDA) = <strong>72°</strong>',
            aciklama: 'DEA üçgeni ikizkenardır (ED = EA), tepe açısı 108° → taban açıları (180° − 108°) ÷ 2 = 36°. m(BAD) = 108° − 36° = 72°, m(CDA) = 108° − 36° = 72°.' },
          { no: 'b', soru: 'Düzgün altıgende m(ADF) ve m(CDA) kaçtır?',
            cevap: 'm(ADF) = <strong>30°</strong>, m(CDA) = <strong>60°</strong>',
            aciklama: 'AD altıgeni simetrik ikiye böler; m(BAD) = 60° olduğundan m(CDA) = 60°, m(EDA) = 120° − 60° = 60°. DEF ikizkenar üçgeninde tepe açısı 120° → m(EDF) = 30°. m(ADF) = 60° − 30° = 30°.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-36-38', sayfalar: [36, 37, 38], guncelleme: G,
    konu: 'Çokgenlerin dış açılarının ölçüleri toplamı ve origami',
    giris: 'Sayfa 36-38’de dış açıları birleştirerek her çokgende dış açılar toplamının 360° olduğunu görüyor, geometri tahtasındaki sekizgenin dış ve iç açılarını buluyor ve origamideki katlama izlerinde çokgenleri arıyoruz.',
    konuOzeti: ['Her çokgenin dış açılarının ölçüleri toplamı 360°’dir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 5', baslik: 'Bir Çokgenin Dış Açılarının Ölçüleri Toplamı', sayfa: 36,
        sorular: [
          { no: '1-2', soru: 'Beşgen ve altıgenin dış açılarını ölçüp toplayınız. Sonucunuz nedir?',
            cevap: 'Ölçümler farklı olsa da toplamlar her iki çokgende <strong>360°</strong> çıkar. Dış açılar uç uca eklendiğinde tam bir tur oluşturur; bu yüzden <strong>her çokgenin dış açılarının toplamı 360°</strong>’dir.' },
        ],
      },
      {
        tur: 'Örnek 7', baslik: 'Geometri tahtasında sekizgen', sayfa: 37,
        sorular: [
          { no: 'a', soru: 'Sekizgenin dış açıları ve toplamı kaçtır?',
            cevap: 'Her dış açı <strong>45°</strong>, toplam 8 x 45° = <strong>360°</strong>.',
            aciklama: 'Karenin köşelerinden kesilen parçalar ikizkenar dik üçgenlerdir; dar açıları (180° − 90°) ÷ 2 = 45°. Sekizgenin dış açısı bu 45°’lik açıyla ters açıdır.' },
          { no: 'b', soru: 'Sekizgenin iç açıları kaç derecedir?', cevap: '180° − 45° = <strong>135°</strong>; toplam 8 x 135° = 1080°.' },
        ],
      },
      {
        tur: 'Etkinlik 6', baslik: 'Origami ile Çokgenler Buluyorum', sayfa: 38,
        sorular: [
          { no: 'a', soru: 'Tilki origamisi açıldığında katlama izlerinde hangi çokgenler oluşur?', ornekCevap: true,
            cevap: 'Kare kâğıtta köşegen ve orta noktaları birleştiren katlar <strong>ikizkenar dik üçgenler</strong>, <strong>yamuklar</strong> ve küçük <strong>kareler/paralelkenarlar</strong> oluşturur.' },
          { no: 'b', soru: 'Farklı bir origami yapıp çokgenleri belirleyiniz.', ornekCevap: true,
            cevap: 'Kâğıttan uçak yapıldığında açılan kâğıtta dik üçgenler, yamuklar ve beşgenler görülür.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-39-40', sayfalar: [39, 40], guncelleme: G,
    konu: 'Performans görevi: Uçurtma tasarlıyorum',
    giris: 'Sayfa 39 ve 40’taki performans görevinde üçgen ve dörtgenlerden oluşan bir uçurtma tasarlayıp açı ve kenar özelliklerini sunuyoruz. Aşağıda örnek bir plan var.',
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Uçurtma tasarımı', sayfa: 39,
      sorular: [
        { no: '1', soru: 'Üçgen ve dörtgen içeren bir uçurtma tasarlayıp özelliklerini yazınız.', ornekCevap: true,
          cevap: 'İki çıtayı birbirine dik bağlayıp uçlarını birleştirerek köşegenleri dik kesişen bir dörtgen (deltoid) oluşturduk. Kısa çıta uzun çıtayı ortadan kestiği için iki eş ikizkenar üçgen, uzun çıtanın üst ve alt kısımları ise farklı üçgenler oluşturdu. Kuyruğa eşkenar üçgen şeklinde süsler ekledik. Zorluk: çıtaların dik açıyla bağlanması ve dengenin sağlanması.' },
      ],
    }],
  },
  {
    slug: 'sayfa-41-47', sayfalar: [41, 42, 43, 44, 45, 46, 47], guncelleme: G,
    konu: 'Köşegenlerden dörtgene: Köşegen özellikleri',
    giris: 'Sayfa 41-47’de birbirini ortalayan iki doğru parçasının uçlarını birleştirerek hangi dörtgenlerin oluştuğunu buluyor, köşegenlerin uzunluk ve aralarındaki açıya göre dörtgenleri tanımlıyor, eşleştirme ve doğru-yanlış sorularını çözüyoruz.',
    konuOzeti: ['Köşegenleri birbirini ortalayan dörtgen paralelkenardır.', 'Köşegenler eşit ve birbirini ortalıyorsa dikdörtgen; birbirini ortalayıp dik kesişiyorsa eşkenar dörtgen; eşit, birbirini ortalayan ve dik kesişen köşegenler kare oluşturur.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 7-8', baslik: 'Hangi Dörtgen? Köşegenden Dörtgene', sayfa: 41,
        sorular: [
          { no: 'Etkinlik 7', soru: 'Birbirini ortalayan iki doğru parçasının uçları birleşince hangi çokgenler oluşur?',
            cevap: 'Her durumda bir <strong>paralelkenar</strong> oluşur. Doğru parçaları eşitse dikdörtgen, dik kesişiyorsa eşkenar dörtgen, hem eşit hem dikse kare olur.' },
          { no: '1. Görev', soru: '8 cm ve 8 cm, aralarındaki açı 90°', cevap: '<strong>Kare</strong>. Köşegenler eşit, birbirini ortalıyor ve dik kesişiyor.' },
          { no: '2. Görev', soru: '6 cm ve 10 cm, aralarındaki açı 90°', cevap: '<strong>Eşkenar dörtgen</strong>. Köşegenler birbirini ortalıyor ve dik kesişiyor ama eşit değil.' },
          { no: '3. Görev', soru: '9 cm ve 9 cm, aralarındaki açı 60°', cevap: '<strong>Dikdörtgen</strong>. Köşegenler eşit ve birbirini ortalıyor, dik değil.' },
          { no: '4. Görev', soru: '6 cm ve 8 cm, aralarındaki açı 45°', cevap: '<strong>Paralelkenar</strong>. Köşegenler yalnızca birbirini ortalıyor.' },
        ],
      },
      {
        tur: 'Örnek 8', baslik: 'Köşegen özellikleri', sayfa: 46,
        sorular: [
          { no: '1', soru: 'Dörtgenlerin köşegenlerini çizip özelliklerini yazınız.',
            cevap: '<strong>Paralelkenar:</strong> köşegenler birbirini ortalar. <strong>Dikdörtgen:</strong> eşit uzunlukta ve birbirini ortalar. <strong>Eşkenar dörtgen:</strong> birbirini ortalar ve dik keser. <strong>Kare:</strong> eşit, birbirini ortalar ve dik keser.' },
        ],
      },
      {
        tur: 'Örnek 9', baslik: 'Köşegenlerden çokgene eşleştirme', sayfa: 47,
        sorular: [
          { no: 'a', soru: '6 cm ve 6 cm, 30° | 6 cm ve 8 cm, 30°', cevap: '6-6 → <strong>Dikdörtgen</strong>; 6-8 → <strong>Paralelkenar</strong>' },
          { no: 'b', soru: '8 cm ve 8 cm, 90° | 6 cm ve 8 cm, 90°', cevap: '8-8 → <strong>Kare</strong>; 6-8 → <strong>Eşkenar dörtgen</strong>' },
          { no: 'c', soru: '7 cm ve 7 cm, 120° | 6 cm ve 8 cm, 120°', cevap: '7-7 → <strong>Dikdörtgen</strong>; 6-8 → <strong>Paralelkenar</strong>' },
        ],
      },
      {
        tur: 'Örnek 10', baslik: 'Doğru-yanlış', sayfa: 47,
        sorular: [
          { no: '1', soru: 'İfadeleri D veya Y olarak işaretleyiniz.',
            cevap: 'a) <strong>D</strong> b) <strong>Y</strong> c) <strong>D</strong> ç) <strong>Y</strong> d) <strong>Y</strong> e) <strong>Y</strong>',
            aciklama: 'ç: Köşegenleri dik kesişip birbirini ortalayan dörtgen eşkenar dörtgendir; kare olması için köşegenler eşit de olmalıdır. e: Dikdörtgen de bir paralelkenardır ve köşegenleri eşittir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-48-50', sayfalar: [48, 49, 50], guncelleme: G,
    konu: 'Gerçek yaşam problemleri: Kroki ve yürüyüş yolu',
    giris: 'Sayfa 48-50’de paralel caddeleri kesen sokaklarda istenen açıların yerini buluyor, paralelkenar ve ikizkenar üçgen özellikleriyle yürüyüş yolundaki geniş açıyı hesaplıyoruz.',
    etkinlikler: [
      {
        tur: 'Problem 1', baslik: 'Geri dönüşüm kutuları (10. adım)', sayfa: 49,
        sorular: [
          { no: '10. Adım', soru: '50°’lik köşeler hangileridir?',
            cevap: 'Caddeler paralel olduğu için Gülşen Sokak her caddeyle aynı açıları yapar: verilen 50°’lik açının <strong>yöndeşleri ve ters açıları</strong> (her kavşakta 2 köşe) 50°’dir. Tunç Sokak’ta 130°’lik açının <strong>bütünleri</strong> olan köşeler (her kavşakta 2 köşe) 50°’dir. Kutular bu köşelere konur.' },
        ],
      },
      {
        tur: 'Problem 2', baslik: 'Yürüyüş yolu', sayfa: 50,
        sorular: [
          { no: '1', soru: 'AD ile DC yolu arasındaki geniş açı kaç derecedir?',
            cevap: '<strong>115°</strong>',
            aciklama: 'AB // DC ve AD // EC olduğundan AECD paralelkenardır, DC = AE. Cansu’nun yolu AB, Çağrı’nın yolu BC + CD; ikisi eşit: AE + EB = BC + AE → EB = BC. EBC ikizkenar üçgen, m(B) = 50° → m(BEC) = (180° − 50°) ÷ 2 = 65°. AD // EC olduğundan m(DAE) = 65° (yöndeş). Paralelkenarda ardışık açılar bütünler: m(ADC) = 180° − 65° = 115°.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-51-52', sayfalar: [51, 52], guncelleme: G,
    konu: '5. Tema izleme testi: Telefon aparatı, çatı ve katlanan kâğıt',
    giris: 'Sayfa 51 ve 52’deki izleme testinde üçgenin dış açı özelliği, ikizkenar üçgen ve paralelkenar açıları ile katlama sonrası oluşan açıları buluyoruz.',
    etkinlikler: [{
      tur: 'İzleme Testi', baslik: 'Sorular 1-3', sayfa: 51,
      sorular: [
        { no: '1', soru: '2. ve 3. aparat arasındaki açı kaç derecedir?',
          cevap: '<strong>140°</strong>',
          aciklama: '1. aparat, 2. aparat ve 3. aparatın uzantısı bir üçgen oluşturur. Uzantının 1. aparatla yaptığı 120°’lik açı dış açıdır, iç açı 60°. Üçgenin üçüncü açısı 180° − 80° − 60° = 40°. 2. ve 3. aparat arasındaki açı bununla bütünlerdir: 180° − 40° = 140°.' },
        { no: '2', soru: 'Isıtma sistemi 128°’lik hangi köşelere yerleştirilir?',
          cevap: '<strong>E, A ve B</strong> köşelerine.',
          aciklama: 'ABC ikizkenar üçgeninde m(B) = m(C) = (180° − 76°) ÷ 2 = 52°. m(ABD) = 180° − 52° = 128°. Paralelkenarda karşılıklı açılar eşit: m(E) = 128°. A köşesinde çatının açısı m(EAB) + m(BAC) = 52° + 76° = 128°.' },
        { no: '3a', soru: 'Dikdörtgen katlanınca oluşan açı kaçtır?',
          cevap: '<strong>80°</strong>', aciklama: 'Katlama çizgisi kenarla 40° yapar; katlanan kenar çizginin öbür tarafında da 40° yapar. Katlanan kenarla alt kenar arasındaki açı 40° + 40° = 80° olur.' },
        { no: '3b', soru: 'Paralelkenar katlanınca oluşan açı kaçtır?',
          cevap: '<strong>80°</strong>', aciklama: 'Katlama çizgisi üst kenarla 70° yapar; katlanan üst kenar parçası üst kenarla 180° − 2 x 70° = 40°’lik açı yapar. Görünen üçgende paralelkenarın 60°’lik köşesi de vardır: 180° − 40° − 60° = 80°.' },
      ],
    }],
  },
  {
    slug: 'sayfa-53', sayfalar: [53], guncelleme: G,
    konu: '5. Tema ölçme ve değerlendirme: Defter çizgileri ve geometri tahtası',
    giris: 'Sayfa 53’te defter çizgileriyle kesişen iki doğru arasındaki açıyı buluyor, geometri tahtasında kare, paralelkenar, dikdörtgen ve yamuk belirliyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Soru 1 ve 2', sayfa: 53,
      sorular: [
        { no: '1', soru: '“?” ile gösterilen açı kaç derecedir?',
          cevap: '<strong>78°</strong>',
          aciklama: 'Defter çizgileri paraleldir. Birinci doğru çizgilerle 180° − 133° = 47°, ikinci doğru 55° yapar. Kesişim noktasından çizgilere paralel çizilince “?” = 180° − 47° − 55° = 78°.' },
        { no: '2a', soru: 'Bir kare belirleyiniz.', cevap: '<strong>BCKS</strong>' },
        { no: '2b', soru: 'Bir paralelkenar belirleyiniz.', cevap: '<strong>BELV</strong>', aciklama: 'BE ve VL yatay doğrular üzerinde eşit uzunlukta; BV ve EL paralel eğik lastiklerdir.' },
        { no: '2c', soru: 'İki dikdörtgen belirleyiniz.', cevap: '<strong>BFHS</strong> ve <strong>CFHK</strong>' },
        { no: '2ç', soru: 'Üç yamuk belirleyiniz.', cevap: '<strong>ABSR</strong>, <strong>CELK</strong>, <strong>EFHL</strong>', aciklama: 'Her birinin yalnızca üst ve alt kenarları paraleldir.' },
      ],
    }],
  },
];
