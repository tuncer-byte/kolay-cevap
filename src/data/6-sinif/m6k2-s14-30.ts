import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 2. Kitap, 5. Tema: Paralel doğrular, kesenler, üçgenin açıları, yamuk ve paralelkenar (sayfa 14-30).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar14_30: CevapSayfasi[] = [
  {
    slug: 'sayfa-14-15', sayfalar: [14, 15], guncelleme: G,
    konu: '5. Tema Hazır mıyız ve Başlayalım: Doğrular ve açılar',
    giris: 'Sayfa 14 ve 15’teki hazırlık sorularında doğruların birbirine göre durumunu, kesişen doğruların oluşturduğu açıları ve ters, komşu, bütünler, eş açıları tekrar ediyoruz.',
    etkinlikler: [
      {
        tur: 'Hazır mıyız?', baslik: 'Hazırlık soruları', sayfa: 14,
        sorular: [
          { no: '1', soru: 'Kareli zemindeki doğruların birbirine göre durumları nedir?',
            cevap: 'a) <strong>Kesişen</strong> doğrular b) <strong>Paralel</strong> doğrular c) <strong>Çakışık</strong> doğrular' },
          { no: '2', soru: 'AB ve CD doğrularının kesişmesiyle oluşan açılar nelerdir?',
            cevap: '<strong>AOC, COB, BOD, DOA</strong> açıları.' },
          { no: '3', soru: 'Üç doğrunun kesişmesiyle oluşan, kolları ardışık açıları belirleyiniz.',
            cevap: 'AOF, FOC, COB, BOE, EOD ve DOA açıları oluşur. Bunlardan AOF ile BOE, FOC ile EOD, COB ile DOA <strong>ters açılardır</strong> ve ölçüleri eşittir. Bir doğrunun aynı tarafındaki üç açının toplamı 180°’dir.',
            aciklama: 'Açı türleri (dar, dik, geniş) açıölçerle ölçülerek belirlenir.' },
          { no: '4', soru: 'Doğruların kesişmesiyle oluşan çokgenlerin türleri nedir?',
            cevap: 'a) Dörtgen b) Üçgen c) Beşgen ç) Dörtgen (yamuk)' },
        ],
      },
      {
        tur: 'Başlayalım', baslik: 'Hemzemin geçit ve açılar', sayfa: 15,
        sorular: [
          { no: '1', soru: 'Üç doğrunun birbirine göre durumuna günlük hayattan örnek veriniz.', ornekCevap: true,
            cevap: 'Yaya geçidinin şeritleri ve onları kesen kaldırım çizgisi, merdiven korkulukları ve basamaklar, otoparktaki paralel park çizgileri ile onları kesen yol çizgisi.' },
          { no: '2a', soru: 'Ters açılar hangileridir?', cevap: '<strong>AOC ile BOD</strong>, <strong>AOD ile COB</strong>.' },
          { no: '2b', soru: 'Komşu açılar hangileridir?', cevap: 'AOC ile COB, COB ile BOD, BOD ile DOA, DOA ile AOC.' },
          { no: '2c', soru: 'Bütünler açılar hangileridir?', cevap: 'Komşu açı çiftlerinin her biri bütünlerdir (toplamları 180°): AOC + COB, COB + BOD, BOD + DOA, DOA + AOC.' },
          { no: '2ç', soru: 'Eş açılar hangileridir?', cevap: 'Ters açılar eştir: m(AOC) = m(BOD) ve m(AOD) = m(COB).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-16-17', sayfalar: [16, 17], guncelleme: G,
    konu: 'İki paralel doğru ve bir kesenle oluşan açılar: Yöndeş, iç ters, dış ters',
    giris: 'Sayfa 16 ve 17’de iki paralel doğru ile bir kesenin oluşturduğu sekiz açıyı inceliyor; nehir ve köprü örneğinde m(EOA) = 123° verilerek yöndeş, iç ters ve dış ters açıları buluyoruz.',
    konuOzeti: ['Yöndeş açılar aynı yöne bakar; iç ters açılar paralel doğruların arasında, dış ters açılar dışında ve kesenin zıt taraflarındadır.', 'Paralel doğrularda yöndeş, iç ters ve dış ters açılar eştir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'İki Paralel Doğru ve Bir Kesen İle Oluşan Açılar', sayfa: 16,
        sorular: [
          { no: 'a-ç', soru: 'Çizdiğiniz şekildeki açıları ölçüp aynı yöne bakan, iç ters ve dış ters açıları karşılaştırınız.', ornekCevap: true,
            cevap: 'Kesen paralel doğrularla 4’er açı oluşturur: dördü dar (ör. 60°), dördü geniş (120°). Aynı yöne bakan açılar, iç bölgedeki ters açılar ve dış bölgedeki ters açılar <strong>eşit</strong> ölçülür. Komşu iki açının toplamı her zaman 180°’dir.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Eş Açıları Belirliyorum', sayfa: 17,
        sorular: [
          { no: 'a', soru: 'EOA açısının yöndeşi ve ölçüsü nedir?', cevap: '<strong>FPO</strong> açısı, <strong>123°</strong>.' },
          { no: 'b', soru: 'Dış ters açı çiftleri ve ölçüleri nedir?', cevap: '<strong>EOA ile GPB</strong> (123°), <strong>AOD ile FPB</strong> (57°).',
            aciklama: 'm(AOD) = 180° − 123° = 57°.' },
          { no: 'c', soru: 'İç ters açı çiftleri ve ölçüleri nedir?', cevap: '<strong>EOP ile OPG</strong> (57°), <strong>DOP ile OPF</strong> (123°).' },
          { no: 'ç', soru: 'Bu açı çiftleri eş midir?', cevap: '<strong>Evet.</strong> Kıyılar paralel olduğu için yöndeş, iç ters ve dış ters açı çiftlerinin hepsi eştir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-18', sayfalar: [18], guncelleme: G,
    konu: 'Paralellik kontrolü: KN ve PT doğruları, kesişen yollar',
    giris: 'Sayfa 18’de verilen açılara bakarak iki doğrunun paralel olup olmadığını yöndeş açılarla kontrol ediyor, üç yolun kesişmesinde iki açının toplamını buluyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 3', baslik: 'Paralel mi?', sayfa: 18,
        sorular: [
          { no: 'a', soru: 'm(MRT) = 72° ve m(KLM) = 108° ise KN ile PT paralel midir?',
            cevap: '<strong>Evet, paraleldir.</strong> m(MLN) = 180° − 108° = 72° olur ve MLN ile MRT yöndeş açılardır; yöndeş açılar eşit olduğu için doğrular paraleldir.' },
          { no: 'b', soru: 'İki doğrunun paralel olup olmadığı nasıl anlaşılır?',
            cevap: 'Bir kesenle oluşan yöndeş, iç ters veya dış ters açılardan bir çiftin eşit olduğu gösterilir. Eşitse doğrular paraleldir, değilse kesişir.' },
        ],
      },
      {
        tur: 'Örnek 1', baslik: 'Kesişen yollar', sayfa: 18,
        sorular: [
          { no: 'a', soru: 'Üçgen ve kare ile gösterilen açıların toplamı kaçtır?',
            cevap: '<strong>284°</strong>',
            aciklama: 'Üçgenli açı 43°’lik açıyla bütünlerdir: 180° − 43° = 137°. Kareli açı 147°’lik açıyla ters açıdır: 147°. Toplam 137° + 147° = 284°.' },
          { no: 'b', soru: '1. ve 2. yol paralel midir?',
            cevap: '<strong>Hayır.</strong> Üçgenli ve kareli açılar yöndeştir; yollar paralel olsaydı eşit olurlardı. 137° ≠ 147° olduğundan yollar paralel değildir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-19-20', sayfalar: [19, 20], guncelleme: G,
    konu: 'Paralel doğrularda açı hesaplama: Geometri şeritleri',
    giris: 'Sayfa 19 ve 20’de paralel doğrular ve kesenlerde bilinmeyen açıları buluyor, iki paralel şerit arasındaki kırık çizgide açıyı noktadan paralel doğru çizerek hesaplıyoruz.',
    konuOzeti: ['Paralel doğrular arasındaki kırık bir çizginin köşesinden paralel bir doğru çizilirse köşedeki açı, iki iç ters açının toplamına eşit olur.'],
    etkinlikler: [
      {
        tur: 'Örnek 2', baslik: 'Kesen ve paralel doğrular', sayfa: 19,
        sorular: [
          { no: 'a', soru: 'AB // DC iken yıldızlı açı kaç derecedir?',
            cevap: '<strong>45°</strong>', aciklama: 'B’deki 135°’lik açının C’deki yöndeşi de 135°’dir; yıldızlı açı onunla bütünlerdir: 180° − 135° = 45°.' },
          { no: 'b', soru: 'KL // MN iken altıgenli açı kaç derecedir?',
            cevap: '<strong>113°</strong>', aciklama: '67°’lik açı ile altıgenli açı kesenin aynı tarafında, paralel doğruların arasındadır; toplamları 180°’dir: 180° − 67° = 113°.' },
        ],
      },
      {
        tur: 'Örnek 3', baslik: 'Geometri şeritleri', sayfa: 19,
        sorular: [
          { no: '1', soru: 'Verilen açıların ölçülerini bulunuz.',
            cevap: 'a) m(AEF) = <strong>115°</strong> b) m(AEO) = <strong>65°</strong> c) m(OEB) = <strong>115°</strong> ç) m(DHO) = <strong>110°</strong> d) m(OHC) = <strong>70°</strong> e) m(CHG) = <strong>110°</strong> f) m(FOG) = <strong>135°</strong>',
            aciklama: 'AEO, 65°’lik FEB ile ters; OHC, 70°’lik GHD ile terstir. O’dan paralel çizilince OE paralelle 65°, OH paralelle 70° yapar: 65° + 70° = 135°.' },
        ],
      },
      {
        tur: 'Örnek 4', baslik: 'Kırık çizgide açı', sayfa: 20,
        sorular: [
          { no: '1', soru: '“?” ile gösterilen açı kaç derecedir?',
            cevap: '<strong>121°</strong>',
            aciklama: 'O’dan şeritlere paralel bir doğru çizelim. Sol şerit bu doğruyla 58° (yöndeş) yapar. O’daki 63°’lik açıyla birlikte sağ şeridin paralelle yaptığı açı 180° − 58° − 63° = 59° olur. 2. şeritteki “?” açısı bu 59°’lik açıyla bütünlerdir: 180° − 59° = 121°.' },
        ],
      },
      {
        tur: 'Örnek 5', baslik: 'Kesenler arası açı', sayfa: 20,
        sorular: [
          { no: 'a', soru: 'AD // CE iken kırmızı noktalı açı kaç derecedir?',
            cevap: '61° + 29° = <strong>90°</strong>', aciklama: 'B’den paralel çizilince BA paralelle 61°, BE ise 29° yapar (iç ters açılar).' },
          { no: 'b', soru: 'KL // MN iken beşgenli açı kaç derecedir?',
            cevap: '<strong>19°</strong>', aciklama: 'R’den paralel çizilince RK paralelle 180° − 132° = 48°, RM ise 180° − 151° = 29° yapar. İki kenar paralelin aynı tarafında olduğu için açı 48° − 29° = 19°.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-21-23', sayfalar: [21, 22, 23], guncelleme: G,
    konu: 'İki paralel doğrunun iki kesenle oluşturduğu şekiller',
    giris: 'Sayfa 21-23’te iki paralel doğruyu farklı yerlerde kesişen iki kesenle kesiyor, oluşan üçgen, yamuk ve paralelkenarları sınıflandırıyor; arada kesişen kesenlerin oluşturduğu iki üçgenin açılarını karşılaştırıyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'İki Paralel Doğrunun İki Kesenle Oluşturduğu Şekiller', sayfa: 21,
        sorular: [
          { no: '1-6', soru: 'Kesenler farklı yerlerde kesişirse hangi çokgenler oluşur?',
            cevap: 'Kesenler <strong>paralel doğrulardan birinin üzerinde</strong> kesişirse bir <strong>üçgen</strong>; <strong>paralel doğruların arasında</strong> kesişirse karşılıklı iki <strong>üçgen</strong>; <strong>dışarıda</strong> kesişirse bir <strong>yamuk</strong> (ve dışarıda bir üçgen); kesenler <strong>birbirine paralel</strong> ise <strong>paralelkenar</strong> oluşur.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Paralel Doğruların Arasındaki Bölgede Kesişen İki Kesen', sayfa: 23,
        sorular: [
          { no: 'a', soru: 'Oluşan çokgenler hangileridir?', cevap: '<strong>OKJ</strong> ve <strong>LKM</strong> üçgenleri.' },
          { no: 'b', soru: 'Boyadığınız açılara göre iki üçgenin iç açılarını karşılaştırınız.',
            cevap: 'İki üçgenin karşılıklı açıları eştir: m(OJK) = m(KLM) ve m(JOK) = m(KML) (iç ters açılar), m(OKJ) = m(LKM) (ters açılar). Üçgenlerin boyutları farklı olsa da açıları aynıdır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-24-25', sayfalar: [24, 25], guncelleme: G,
    konu: 'Üçgenin açıları: İç açılar toplamı ve dış açı',
    giris: 'Sayfa 24 ve 25’te paralel doğrulardan birinin üzerinde kesişen kesenlerle oluşan üçgende iç açıların toplamının 180° olduğunu, bir dış açının kendisine komşu olmayan iki iç açının toplamına eşit olduğunu keşfediyoruz.',
    konuOzeti: ['Üçgenin iç açılarının ölçüleri toplamı 180°’dir.', 'Bir dış açının ölçüsü, kendisine komşu olmayan iki iç açının ölçüleri toplamına eşittir.', 'Üçgenin dış açılarının ölçüleri toplamı 360°’dir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Paralel Doğrulardan Birinin Üzerinde Kesişen İki Kesen', sayfa: 24,
        sorular: [
          { no: 'a', soru: 'Oluşan çokgen nedir?', cevap: '<strong>KJL üçgeni</strong>.' },
          { no: 'b', soru: 'AB üzerindeki boyalı açılarla üçgenin iç açılarını karşılaştırınız.',
            cevap: 'L noktasında AB doğrusu üzerinde yan yana duran üç açı, üçgenin K, J ve L’deki iç açılarına eşittir (iki tanesi iç ters açı). Bu üç açı bir doğru açı oluşturduğu için <strong>iç açıların toplamı 180°</strong>’dir.' },
          { no: 'c', soru: 'L’deki dış açının K ve J’deki iç açılarla ilişkisi nedir?',
            cevap: 'Dış açı, K ve J’deki iç açıların <strong>toplamına eşittir</strong>.' },
          { no: 'ç', soru: 'Üçgenin dış açılarının toplamı kaçtır?',
            cevap: '<strong>360°</strong>. Her dış açı diğer iki iç açının toplamı olduğundan üç dış açının toplamı 2 x 180° = 360° olur.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'İki İç Açı ve Bir Dış Açı', sayfa: 25,
        sorular: [
          { no: 'a-c', soru: 'Ölçtüğünüz açılarla üçgenlerin iç açılarını ve 1. caddedeki açıları bulunuz.', ornekCevap: true,
            cevap: 'Ölçülen açılar yöndeş ve iç ters açılar yardımıyla diğer köşelere taşınır. Her üçgende bulunan üç açının toplamı 180° çıkar; 1. caddedeki açılar 2. caddedeki yöndeşlerine eşittir.' },
          { no: 'ç', soru: 'İki iç açının toplamı ile komşu olmayan dış açı arasındaki ilişki nedir?',
            cevap: 'İki iç açının toplamı, bu açılara komşu olmayan <strong>dış açıya eşittir</strong>.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-26-27', sayfalar: [26, 27], guncelleme: G,
    konu: 'Dörtgenlerin özellikleri: Yamuk',
    giris: 'Sayfa 26 ve 27’de paralel iki doğrunun dışında kesişen kesenlerle oluşan yamuğu inceliyor; yamuğun iç açılarının toplamını ve bütünler açı çiftlerini izometrik kâğıttaki şekillerde buluyoruz.',
    konuOzeti: ['Karşılıklı kenar çiftlerinden en az biri paralel olan dörtgene yamuk denir.', 'Yamukta paralel kenarlar arasındaki aynı yan kenara ait iki iç açının toplamı 180°’dir. İç açıların toplamı 360°’dir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'İki Paralel Doğrunun Dışındaki Bölgede Kesişen İki Kesen', sayfa: 26,
        sorular: [
          { no: 'a', soru: 'Hangi çokgen oluşmuştur?', cevap: '<strong>ABCD yamuğu</strong>.' },
          { no: 'b', soru: 'Kenar uzunlukları eşit mi?', cevap: '<strong>Hayır.</strong> Alt taban üst tabandan uzundur; yan kenarlar birbirine eşittir (ikizkenar yamuk).' },
          { no: 'c', soru: 'Karşılıklı kenar çiftleri paralel mi?', cevap: 'Yalnızca <strong>AD ile BC</strong> paraleldir; AB ile DC paralel değildir.' },
          { no: 'ç', soru: 'Hangi iç açıların toplamı 180°’dir?',
            cevap: '<strong>D ile C</strong> ve <strong>A ile B</strong> açıları. İzometrik kâğıtta alt açılar 60°, üst açılar 120°’dir: 60° + 120° = 180°.' },
          { no: 'd', soru: 'Dış açıların toplamı kaçtır?', cevap: '<strong>360°</strong> (120° + 120° + 60° + 60°).' },
        ],
      },
      {
        tur: 'Örnek 1', baslik: 'İzometrik kâğıtta yamuklar', sayfa: 27,
        sorular: [
          { no: 'a', soru: 'Oluşan yamuklar hangileridir?',
            cevap: 'AB ve DF paralel doğruları ile GE, LC ve KH kesenlerinden ikisinin sınırladığı dörtgenler yamuktur: GE-LC, LC-KH ve GE-KH kesenleriyle oluşan <strong>üç yamuk</strong>.' },
          { no: 'b', soru: 'Tüm açıları bulmak için hangi açıları bilmek yeterlidir?',
            cevap: 'Her kesenin paralel doğrularla yaptığı <strong>birer açıyı</strong> bilmek yeterlidir. GE paralellere diktir (90°); LC ve KH izometrik kâğıtta 60° ve 120°’lik açılar yapar. Diğer açılar ters, bütünler, yöndeş, iç ters ve dış ters açılarla bulunur.' },
          { no: 'c', soru: 'Her yamuk için toplamı 180° olan bir iç açı çifti veriniz.',
            cevap: 'Her yamukta aynı yan kenarın iki ucundaki iç açılar: 90° + 90°, 60° + 120° gibi.' },
          { no: 'ç', soru: 'Her yamuk için toplamı 180° olan bir dış açı çifti veriniz.',
            cevap: 'Aynı yan kenarın uçlarındaki dış açılar da bütünlerdir: 120° + 60°, 90° + 90°.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-28-30', sayfalar: [28, 29, 30], guncelleme: G,
    konu: 'Dörtgenlerin özellikleri: Paralelkenar, eşkenar dörtgen, dikdörtgen, kare',
    giris: 'Sayfa 28-30’da iki paralel doğru ile birbirine paralel iki kesenin oluşturduğu paralelkenarları, kesenler dik olduğunda oluşan dikdörtgen ve kareyi kenar ve açı özellikleriyle inceliyoruz.',
    konuOzeti: ['Paralelkenar: Karşılıklı kenarlar paralel ve eşit, karşılıklı açılar eşit.', 'Eşkenar dörtgen: Tüm kenarları eşit paralelkenar.', 'Dikdörtgen: Tüm açıları 90° olan paralelkenar. Kare: Tüm kenarları eşit dikdörtgen.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 2', baslik: 'İki Paralel Doğru ve Birbiriyle Kesişmeyen İki Kesen', sayfa: 28,
        sorular: [
          { no: 'a', soru: 'Kenar uzunlukları hakkında ne söylersiniz?', cevap: 'Her iki durumda da <strong>karşılıklı kenarlar eşit</strong> uzunluktadır.' },
          { no: 'b', soru: 'İç açılar hakkında ne söylersiniz?', cevap: '<strong>Karşılıklı iç açılar eşittir</strong> (izometrik kâğıtta 60° ve 120°); ardışık iki iç açının toplamı 180°’dir.' },
          { no: 'c', soru: 'Dış açılar hakkında ne söylersiniz?', cevap: 'Karşılıklı dış açılar da eşittir; her dış açı komşu iç açıyla 180° tamamlar.' },
          { no: 'ç', soru: 'İç açıların toplamı kaçtır?', cevap: '<strong>360°</strong>' },
          { no: 'd', soru: 'Dış açıların toplamı kaçtır?', cevap: '<strong>360°</strong>' },
          { no: 'e', soru: 'Bu çokgenler yamuk tanımındaki özellikleri içerir mi?',
            cevap: '<strong>Evet.</strong> En az bir çift karşılıklı kenarı paralel olduğu için her paralelkenar aynı zamanda bir yamuktur; ayrıca iki çift kenarı da paraleldir.' },
        ],
      },
      {
        tur: 'Etkinlik 3', baslik: 'Paralel Doğrular ve İki Dik Kesen', sayfa: 30,
        sorular: [
          { no: 'a', soru: 'Kenar uzunlukları hakkında ne söylersiniz?', cevap: '1. durumda karşılıklı kenarlar eşittir (<strong>dikdörtgen</strong>); 2. durumda dört kenar da eşittir (<strong>kare</strong>).' },
          { no: 'b-c', soru: 'İç ve dış açılar hakkında ne söylersiniz?', cevap: 'Tüm iç açılar ve tüm dış açılar <strong>90°</strong>’dir.' },
          { no: 'ç-d', soru: 'İç ve dış açıların toplamı kaçtır?', cevap: 'İkisi de 4 x 90° = <strong>360°</strong>.' },
          { no: 'e', soru: 'Paralelkenarın özelliklerini içerir mi?', cevap: '<strong>Evet.</strong> Karşılıklı kenarlar paralel ve eşit, karşılıklı açılar eşit olduğundan dikdörtgen ve kare birer paralelkenardır.' },
        ],
      },
    ],
  },
];
