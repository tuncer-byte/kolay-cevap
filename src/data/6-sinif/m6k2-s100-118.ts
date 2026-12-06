import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 2. Kitap, 7. Tema: Alan ölçme birimleri, dikdörtgen ve paralelkenarın alanı (sayfa 100-118).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar100_118: CevapSayfasi[] = [
  {
    slug: 'sayfa-100-101', sayfalar: [100, 101], guncelleme: G,
    konu: 'Hazır mıyız: uzunluk birimleri, dikdörtgenin alanı ve çember çizimi',
    giris: 'Sayfa 100 ve 101’de 7. temaya hazırlık için uzunluk ölçme birimleri arasında dönüşüm yapıyor, dikdörtgenlerin alanını hesaplıyor ve sınıftaki nesnelerin alanlarını hangi birimle ölçebileceğimizi tartışıyoruz.',
    konuOzeti: ['1 km = 1000 m, 1 m = 10 dm = 100 cm = 1000 mm.', 'Dikdörtgenin alanı = uzun kenar × kısa kenar.'],
    etkinlikler: [
      {
        tur: 'Hazır mıyız?', baslik: 'Uzunluk Birimleri ve Alan', sayfa: 100,
        sorular: [
          { no: '1a', soru: '5000 cm, 60 m, 120 mm, 70 000 m, 400 cm ve 9000 mm’yi istenen birimlere çeviriniz.', cevap: '5000 cm = <strong>500 dm</strong> · 60 m = <strong>6000 cm</strong> · 120 mm = <strong>0,12 m</strong> · 70 000 m = <strong>70 km</strong> · 400 cm = <strong>4 m</strong> · 9000 mm = <strong>9 m</strong>', aciklama: 'Büyük birimden küçüğe geçerken çarpılır, küçükten büyüğe geçerken bölünür (1 m = 100 cm = 1000 mm).' },
          { no: '1b', soru: '250 000 m, 450 cm, 0,56 m, 54 000 cm, 0,35 km ve 12 000 mm’yi istenen birimlere çeviriniz.', cevap: '250 000 m = <strong>250 km</strong> · 450 cm = <strong>4500 mm</strong> · 0,56 m = <strong>56 cm</strong> · 54 000 cm = <strong>540 m</strong> · 0,35 km = <strong>350 m</strong> · 12 000 mm = <strong>1200 cm</strong>' },
          { no: '2', soru: 'Kenar uzunlukları verilen altı dikdörtgenin alanlarını hesaplayınız.', cevap: 'a) 5 · 3 = <strong>15 m²</strong> · b) 12 · 7 = <strong>84 m²</strong> · c) 6 · 5 = <strong>30 cm²</strong> · ç) 50 · 28 = <strong>1400 cm²</strong> · d) 9 · 3 = <strong>27 cm²</strong> · e) 7 · 4 = <strong>28 m²</strong>', aciklama: 'Her dikdörtgende iki komşu kenarın uzunlukları çarpılır; birim, kenarların biriminin karesidir.' },
          { no: '3', soru: 'Yarıçapı 3 cm olan ve çapı 4 cm olan çemberleri pergelle çiziniz.', cevap: 'a) Pergelin açıklığı <strong>3 cm</strong> yapılır, sivri ucu O noktasına konup bir tam tur çizilir. b) Çap 4 cm ise yarıçap <strong>2 cm</strong>dir; pergel 2 cm açılıp M merkezli çember çizilir.', ornekCevap: true },
        ],
      },
      {
        tur: 'Başlayalım', baslik: 'Sınıftaki Nesnelerin Alanı', sayfa: 101,
        sorular: [
          { no: 'a', soru: 'Kapı, pencere, defter, pano gibi nesnelerin alanını tek bir birimle ölçmek kullanışlı olur mu?', cevap: 'Kullanışlı olmaz. Defter gibi küçük nesneler için cm², kapı ve tahta gibi büyük yüzeyler için m² daha uygundur; büyük alanı küçük birimle yazmak çok büyük sayılar verir.', ornekCevap: true },
          { no: 'b', soru: 'Alanı hesaplamak için nesnelerin hangi özellikleri gerekir?', cevap: 'Yüzeyin şekli ve <strong>kenar uzunlukları</strong> (dikdörtgen ise eni ve boyu) bilinmelidir.', ornekCevap: true },
          { no: 'c', soru: 'Bir nesnenin alanını bilmek diğerlerinin alanını bulmaya yardımcı olur mu?', cevap: 'Olabilir. Örneğin defterin alanını biliyorsak panonun kaç defter büyüklüğünde olduğunu tahmin ederek panonun alanını yaklaşık bulabiliriz.', ornekCevap: true },
          { no: 'ç', soru: 'İki nesnenin alanını önce tahmin edip sonra ölçerek karşılaştırınız.', cevap: 'Örnek: Defter tahmini 500 cm²; ölçüm 20 cm × 28 cm = 560 cm². Tahmin gerçeğe yakındır.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-102-105', sayfalar: [102, 103, 104, 105], guncelleme: G,
    konu: 'Alan ölçme birimleri: cm², dm², m² ve mm² arasındaki ilişki',
    giris: 'Sayfa 102-105’te hediye kutusu, karton ve kareli kâğıt etkinlikleriyle uzunluk birimi 10 kat büyüyünce alan biriminin 100 kat büyüdüğünü keşfediyoruz.',
    konuOzeti: ['1 m² = 100 dm², 1 dm² = 100 cm², 1 cm² = 100 mm².', 'Uzunlukta komşu birimler arası 10 kat, alanda 100 kat fark vardır.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Alanlar Aynı, Birimler Farklı', sayfa: 102,
        sorular: [
          { no: 'a', soru: '10 cm ve 5 cm’lik kenarları desimetre cinsinden yazınız; dm ile cm arasındaki ilişki nedir?', cevap: '10 cm = <strong>1 dm</strong>, 5 cm = <strong>0,5 dm</strong>. 1 dm = 10 cm’dir.' },
          { no: 'b', soru: 'Kutunun üst yüzünün alanını cm² ve dm² cinsinden hesaplayınız. Alanlar eşit midir?', cevap: '10 · 5 = <strong>50 cm²</strong>; 1 · 0,5 = <strong>0,5 dm²</strong>. Aynı yüzeyi gösterdikleri için iki alan <strong>eşittir</strong>, sadece birimleri farklıdır.' },
          { no: 'c', soru: 'cm² ve dm² cinsinden alanlar arasında nasıl bir ilişki vardır?', cevap: '50 = 0,5 · 100 olduğundan <strong>1 dm² = 100 cm²</strong>. Bu 100 katlık ilişki diğer komşu alan birimleri arasında da geçerlidir.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Metrekareden Desimetrekareye', sayfa: 103,
        sorular: [
          { no: 'a', soru: '1 m²’lik kartona kaç tane 1 dm²’lik kâğıt yerleştirdiniz?', cevap: 'Her kenara 10 tane, toplam 10 · 10 = <strong>100 tane</strong>. Yani 1 m² = 100 dm².' },
          { no: 'b', soru: 'Parçalar 1 cm² olsaydı kaç parça gerekirdi?', cevap: '100 · 100 = <strong>10 000 parça</strong> (1 m² = 10 000 cm²).' },
          { no: 'c', soru: 'Uzunluk ve alan birimlerinin dönüşümündeki benzerlik ve farklar nelerdir?', cevap: 'İkisinde de büyük birimden küçüğe geçerken çarpılır, küçükten büyüğe geçerken bölünür. Fark: uzunlukta her basamak <strong>10</strong>, alanda her basamak <strong>100</strong> kattır.', ornekCevap: true },
        ],
      },
      {
        tur: 'Etkinlik 3', baslik: 'Desimetrekareden Milimetrekareye', sayfa: 105,
        sorular: [
          { no: 'a', soru: '1 dm²’lik kâğıda kaç tane 1 cm²’lik bölme sığar?', cevap: '<strong>100 tane</strong>; 1 dm² = 100 cm².' },
          { no: 'b', soru: '1 dm²’lik kâğıda kaç tane 1 mm²’lik bölme sığar?', cevap: '100 · 100 = <strong>10 000 tane</strong>; 1 dm² = 10 000 mm².' },
          { no: 'c', soru: 'Uzunluk biriminin değişmesi alan birimini nasıl etkiler?', cevap: 'Alan iki uzunluğun çarpımı olduğundan uzunluk birimi 10 kat değişince alan birimi 10 · 10 = <strong>100 kat</strong> değişir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-106-107', sayfalar: [106, 107], guncelleme: G,
    konu: 'Alan ölçme birimleri arasında dönüşüm (km²’den mm²’ye)',
    giris: 'Sayfa 106 ve 107’de alan birimleri merdivenini kullanarak dikdörtgenlerin alanını mm² cinsinden buluyor ve verilen dönüşümlerin doğru ya da yanlış olduğunu belirliyoruz.',
    konuOzeti: ['km² → hm² → dam² → m² → dm² → cm² → mm²: aşağı inerken her basamakta 100 ile çarpılır, yukarı çıkarken 100’e bölünür.', '1 km² = 1 000 000 m², 1 m² = 10 000 cm² = 1 000 000 mm².'],
    etkinlikler: [
      {
        tur: 'Örnek 1', baslik: 'Alanı Milimetrekare Cinsinden Bulma', sayfa: 107,
        sorular: [
          { no: 'a', soru: '12 mm × 8 mm', cevap: '<strong>96 mm²</strong>' },
          { no: 'b', soru: '1,3 dm × 2 cm', cevap: '130 mm · 20 mm = <strong>2600 mm²</strong>' },
          { no: 'c', soru: '0,9 m × 5 dm', cevap: '900 mm · 500 mm = <strong>450 000 mm²</strong>' },
          { no: 'ç', soru: '1,5 cm × 24 mm', cevap: '15 mm · 24 mm = <strong>360 mm²</strong>' },
          { no: 'd', soru: '0,24 m × 4 dm', cevap: '240 mm · 400 mm = <strong>96 000 mm²</strong>' },
          { no: 'e', soru: '300 mm × 0,5 dm', cevap: '300 mm · 50 mm = <strong>15 000 mm²</strong>', aciklama: 'Önce bütün kenarları mm’ye çevirip sonra çarpmak en kolay yoldur.' },
        ],
      },
      {
        tur: 'Örnek 2', baslik: 'Doğru mu, Yanlış mı?', sayfa: 107,
        sorular: [
          { no: 'a', soru: '13 km² = 13 000 000 m²', cevap: '<strong>D</strong>' },
          { no: 'b', soru: '60 000 m² = 0,6 km²', cevap: '<strong>Y</strong> — doğrusu 0,06 km²' },
          { no: 'c', soru: '800 cm² = 0,08 m²', cevap: '<strong>D</strong>' },
          { no: 'ç', soru: '120 mm² = 12 cm²', cevap: '<strong>Y</strong> — doğrusu 1,2 cm²' },
          { no: 'd', soru: '0,005 km² = 5000 m²', cevap: '<strong>D</strong>' },
          { no: 'e', soru: '15 000 000 cm² = 150 m²', cevap: '<strong>Y</strong> — doğrusu 1500 m²' },
          { no: 'f', soru: '89 000 000 000 mm² = 8900 m²', cevap: '<strong>Y</strong> — doğrusu 89 000 m²' },
          { no: 'g', soru: '17 m² = 170 000 cm²', cevap: '<strong>D</strong>' },
          { no: 'ğ', soru: '0,025 dm² = 2500 mm²', cevap: '<strong>Y</strong> — doğrusu 250 mm²' },
          { no: 'h', soru: '0,3 cm² = 0,003 dm²', cevap: '<strong>D</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-108-109', sayfalar: [108, 109], guncelleme: G,
    konu: 'Kareli zeminde alan ve eşit alan ölçülerini bulma',
    giris: 'Sayfa 108 ve 109’da farklı birimlerle verilen karelerin alanını cm² cinsinden hesaplıyor, her çubuktaki dört alan ölçüsünden farklı olanı buluyoruz.',
    etkinlikler: [
      {
        tur: 'Örnek 3', baslik: 'Alanı Santimetrekare Cinsinden Bulma', sayfa: 108,
        sorular: [
          { no: 'a', soru: '8 cm × 8 cm', cevap: '<strong>64 cm²</strong>' },
          { no: 'b', soru: '100 mm × 100 mm', cevap: '10 cm · 10 cm = <strong>100 cm²</strong>' },
          { no: 'c', soru: '0,04 m × 0,04 m', cevap: '4 cm · 4 cm = <strong>16 cm²</strong>' },
          { no: 'ç', soru: '0,2 dm × 0,2 dm', cevap: '2 cm · 2 cm = <strong>4 cm²</strong>' },
          { no: 'd', soru: '5 mm × 5 mm', cevap: '0,5 cm · 0,5 cm = <strong>0,25 cm²</strong>' },
        ],
      },
      {
        tur: 'Örnek 4', baslik: 'Farklı Olanı Bulma', sayfa: 109,
        sorular: [
          { no: 'a', soru: '3 km², 3 000 000 m², 3 000 000 000 mm², 300 000 000 dm²', cevap: 'Farklı olan: <strong>3 000 000 000 mm²</strong>', aciklama: '3 km² = 3 000 000 m² = 300 000 000 dm² ama mm² karşılığı 3 000 000 000 000’dur.' },
          { no: 'b', soru: '0,05 m², 5 dm², 5000 cm², 50 000 mm²', cevap: 'Farklı olan: <strong>5000 cm²</strong>', aciklama: '0,05 m² = 5 dm² = 500 cm² = 50 000 mm².' },
          { no: 'c', soru: '300 m², 30 000 dm², 3 000 000 cm², 0,003 km²', cevap: 'Farklı olan: <strong>0,003 km²</strong>', aciklama: '0,003 km² = 3000 m²; diğerleri 300 m²’dir.' },
          { no: 'ç', soru: '80 dm², 80 000 mm², 0,08 m², 800 cm²', cevap: 'Farklı olan: <strong>80 dm²</strong>', aciklama: '80 000 mm² = 800 cm² = 0,08 m² = 8 dm²; 80 dm² on katıdır.' },
          { no: 'd', soru: '900 000 mm², 90 000 cm², 90 dm², 0,9 m²', cevap: 'Farklı olan: <strong>90 000 cm²</strong>', aciklama: 'Diğerleri 0,9 m²; 90 000 cm² ise 9 m²’dir.' },
          { no: 'e', soru: '0,0004 km², 4 000 000 cm², 40 000 dm², 4000 m²', cevap: 'Farklı olan: <strong>4000 m²</strong>', aciklama: 'Diğerlerinin hepsi 400 m²’dir.' },
          { no: 'f', soru: '6000 mm², 60 cm², 0,006 m², 6 dm²', cevap: 'Farklı olan: <strong>6 dm²</strong>', aciklama: 'Diğerleri 60 cm² = 0,6 dm²’dir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-110-111', sayfalar: [110, 111], guncelleme: G,
    konu: 'Dikdörtgenin özellikleri ve dikdörtgenden paralelkenar oluşturma',
    giris: 'Sayfa 110 ve 111’de dikdörtgenin açı ve kenar özelliklerini hatırlıyor, dikdörtgeni kesip paralelkenara dönüştürünce alanın değişmediğini görüyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Dikdörtgenin Özellikleri ve Alanı', sayfa: 110,
        sorular: [
          { no: 'a', soru: 'ABCD dikdörtgeninin iç açıları kaç derecedir?', cevap: 'Dört iç açının her biri <strong>90°</strong>dir.' },
          { no: 'b', soru: 'Karşılıklı kenar uzunlukları arasında nasıl bir ilişki vardır?', cevap: 'Karşılıklı kenarlar <strong>eşit uzunluktadır</strong> (|AB| = |DC|, |AD| = |BC|). Uzunlukları birimkareleri sayarak buluruz.' },
          { no: 'c', soru: 'Dikdörtgenin alanı kaç birimkaredir?', cevap: 'Alan = uzun kenarın birim sayısı × kısa kenarın birim sayısı; içteki birimkareler sayılarak da kontrol edilir.', ornekCevap: true },
          { no: 'ç', soru: 'Kesikli çizgiden ayrılan iki parçanın alanları toplamı ile dikdörtgenin alanını karşılaştırınız.', cevap: 'Parçaların alanları toplamı dikdörtgenin alanına <strong>eşittir</strong>; kesmek alanı değiştirmez.' },
          { no: 'd', soru: 'Paralelkenarın alanı nasıl hesaplanabilir?', cevap: 'Bir kenar uzunluğu ile o kenara ait <strong>yüksekliğin çarpımıyla</strong>.', ornekCevap: true },
          { no: 'e', soru: 'Üçgenin alanı dikdörtgenden yararlanarak nasıl bulunabilir?', cevap: 'Dikdörtgen bir köşegenle iki eş üçgene ayrılır; bu yüzden üçgenin alanı <strong>(taban × yükseklik) ÷ 2</strong> olur.', ornekCevap: true },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Alan Değişir mi?', sayfa: 111,
        sorular: [
          { no: 'a', soru: 'Çizdiğiniz dikdörtgenin alanını yazınız.', cevap: 'Örnek: 6 br × 4 br’lik dikdörtgen → <strong>24 birimkare</strong>.', ornekCevap: true },
          { no: 'b', soru: 'Oluşturduğunuz paralelkenarın alanını birimkareleri sayarak bulunuz.', cevap: 'Aynı parçalar kullanıldığı için yine <strong>24 birimkare</strong> bulunur.', ornekCevap: true },
          { no: 'c', soru: 'Alan değişti mi? Nedeni nedir?', cevap: '<strong>Değişmedi.</strong> Parçalar yalnızca yer değiştirdi; ne eklendi ne çıkarıldı. Şekil değişse de kaplanan yüzey aynıdır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-112-114', sayfalar: [112, 113, 114], guncelleme: G,
    konu: 'Dikdörtgende yükseklik ve alan bağıntısı',
    giris: 'Sayfa 112-114’te dikdörtgende karşılıklı kenarlar arasındaki dikmelerin yükseklik olduğunu, alanın kenar × yükseklik ile bulunduğunu öğreniyor ve bir kapının alanını hesaplıyoruz.',
    konuOzeti: ['Dikdörtgende bir kenara ait yükseklik, komşu kenarın uzunluğuna eşittir.', 'Alan = kenar × o kenara ait yükseklik.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 3', baslik: 'Dikdörtgende Yükseklik', sayfa: 112,
        sorular: [
          { no: 'a', soru: 'AD, BC ve KL, MN, PR dikmelerinin uzunluklarını karşılaştırınız.', cevap: 'Hepsinin uzunluğu <strong>eşittir</strong>; AB ile DC arasındaki her dikme, AD ve BC kenarları kadar uzundur.' },
          { no: 'b', soru: 'Alan bağıntısını dikmeleri kullanarak yazınız.', cevap: 'A(ABCD) = |KL| · |DC| (veya |MN| · |DC|, |PR| · |DC|). Hangi dikme seçilirse seçilsin sonuç aynıdır.' },
        ],
      },
      {
        tur: 'Örnek 1 ve 2', baslik: 'Dikdörtgende Yükseklik Çizme', sayfa: 113,
        sorular: [
          { no: 'Örnek 1', soru: 'Kareli zemindeki dikdörtgenlerde kırmızı kenara ait yüksekliği çizip kaç birim olduğunu yazınız.', cevap: 'Kırmızı kenara dik olarak karşı kenara kadar kare sayılır; bu sayı, kırmızı kenarın komşu kenarının birim uzunluğuna eşittir.', aciklama: 'Dikdörtgende bir kenara ait yükseklik her zaman komşu kenarın uzunluğudur.' },
          { no: 'Örnek 2', soru: 'Dikdörtgenlerde bir kenara ait yüksekliği gönyeyle çizip ölçünüz.', cevap: 'Gönyenin dik kenarı seçilen kenara oturtulur, karşı kenara kadar dikme çizilir ve cetvelle ölçülür. Ölçü komşu kenarın uzunluğuna eşit çıkar.', ornekCevap: true },
        ],
      },
      {
        tur: 'Örnek 3', baslik: 'Dikdörtgenin Alanı', sayfa: 114,
        sorular: [
          { no: 'a', soru: '12 cm ve 8 cm', cevap: '<strong>96 cm²</strong>' },
          { no: 'b', soru: '6 cm ve 6 cm', cevap: '<strong>36 cm²</strong>' },
          { no: 'c', soru: '11 cm ve 7 cm', cevap: '<strong>77 cm²</strong>' },
        ],
      },
      {
        tur: 'Etkinlik 4', baslik: 'Alan Hesaplayalım', sayfa: 114,
        sorular: [
          { no: 'a', soru: 'AB dikmesi kaç cm’dir?', cevap: '<strong>200 cm</strong> (uzun kenara eşit)' },
          { no: 'b', soru: 'KL dikmesi kaç cm’dir?', cevap: '<strong>80 cm</strong> (kısa kenara eşit)' },
          { no: 'c', soru: 'Dikmelerle kenarlar arasında nasıl bir ilişki vardır?', cevap: 'Her dikme, kendisine paralel olan kenara eşittir.' },
          { no: 'ç', soru: 'Uzun kenara ait yükseklik kaç cm’dir?', cevap: '<strong>80 cm</strong>' },
          { no: 'd', soru: 'Kapının ön yüzünün alanı kaç cm²’dir?', cevap: 'A = |AB| · |KL| = 200 · 80 = <strong>16 000 cm²</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-115-117', sayfalar: [115, 116, 117], guncelleme: G,
    konu: 'Paralelkenarın yüksekliği ve alanı',
    giris: 'Sayfa 115-117’de masa örtüsü etkinliğiyle paralelkenarın alanının taban × yükseklik olduğunu buluyor, kareli zeminde yükseklik çiziyor ve paralelkenar alanları hesaplıyoruz.',
    konuOzeti: ['Paralelkenarda yükseklik, bir kenardan karşı kenara (veya uzantısına) çizilen dikmedir.', 'Alan = kenar × o kenara ait yükseklik.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 5', baslik: 'Paralelkenarın Yüksekliği ve Alanı', sayfa: 115,
        sorular: [
          { no: 'a', soru: 'Örtünün yüksekliği ile Şekil 4’teki AB dikmesini karşılaştırınız. AB yükseklik midir?', cevap: 'Uzunlukları <strong>eşittir</strong>. AB, paralel iki kenar arasındaki dikme olduğu için paralelkenarın <strong>yüksekliğidir</strong>.' },
          { no: 'b', soru: 'Parçalar yer değiştirince toplam alan değişir mi?', cevap: '<strong>Değişmez</strong>; aynı parçalar farklı biçimde birleştirilmiştir.' },
          { no: 'c', soru: 'Paralelkenarın alanı nasıl hesaplanır?', cevap: 'Dikdörtgenle aynı tabana ve yüksekliğe sahip olduğundan <strong>Alan = taban × yükseklik</strong>.' },
        ],
      },
      {
        tur: 'Örnek 4', baslik: 'Paralelkenarda Yükseklik (Birim)', sayfa: 116,
        sorular: [
          { no: 'a', soru: 'ABCD’de kırmızı kenara ait yükseklik', cevap: '<strong>4 birim</strong>' },
          { no: 'b', soru: 'EFHS’de kırmızı kenara ait yükseklik', cevap: '<strong>3 birim</strong>' },
          { no: 'c', soru: 'KLMN’de kırmızı kenara ait yükseklik', cevap: '<strong>4 birim</strong>' },
          { no: 'ç', soru: 'UVYZ’de kırmızı kenara ait yükseklik', cevap: '<strong>6 birim</strong>', aciklama: 'Kırmızı kenara dik olarak karşı kenara (ya da uzantısına) kadar olan kare sayısı sayılır. Değerler kareli şekilden okunmuştur.' },
        ],
      },
      {
        tur: 'Örnek 5', baslik: 'Gönye ile Yükseklik Çizme', sayfa: 117,
        sorular: [
          { no: 'a-ç', soru: 'Paralelkenarlarda bir kenara ait yüksekliği gönyeyle çizip ölçünüz.', cevap: 'Gönyenin bir dik kenarı seçilen kenara yerleştirilir, diğer dik kenar karşı köşeden geçecek şekilde kaydırılıp dikme çizilir ve cetvelle ölçülür. Dikme kenarın dışına düşerse kenar uzatılır.', ornekCevap: true },
        ],
      },
      {
        tur: 'Örnek 6', baslik: 'Paralelkenarın Alanı', sayfa: 117,
        sorular: [
          { no: 'a', soru: 'Taban 11 cm, yükseklik 4 cm', cevap: '11 · 4 = <strong>44 cm²</strong>' },
          { no: 'b', soru: 'Taban 12 cm, yükseklik 9 cm', cevap: '12 · 9 = <strong>108 cm²</strong>' },
          { no: 'c', soru: 'Taban 8 cm, yükseklik 7 cm', cevap: '8 · 7 = <strong>56 cm²</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-118', sayfalar: [118], guncelleme: G,
    konu: 'Paralelkenarın alanı ile bilinmeyen yüksekliği bulma',
    giris: 'Sayfa 118’de kareli zeminden kenar uzunluğunu bulup paralelkenarın alanını hesaplıyor, aynı alanı iki farklı kenar-yükseklik çiftiyle yazarak bilinmeyen yüksekliği buluyoruz.',
    etkinlikler: [
      {
        tur: 'Örnekler', baslik: 'Örnek 7 ve 8', sayfa: 118,
        sorular: [
          { no: 'Örnek 7', soru: 'AE dikmesi 18 cm ise kareli zemindeki paralelkenarın alanı kaç cm²’dir?', cevap: '<strong>324 cm²</strong>', aciklama: 'AE 6 kare boyunda olduğundan 1 kare = 18 ÷ 6 = 3 cm. DC de 6 kare yani 18 cm’dir. Alan = 18 · 18 = 324 cm².' },
          { no: 'Örnek 8', soru: '|AB| = 20 cm, |AE| = 12 cm, |BC| = 15 cm ve AF ⊥ BC ise |AF| kaç cm’dir?', cevap: '<strong>16 cm</strong>', aciklama: 'Alan = |DC| · |AE| = 20 · 12 = 240 cm². Aynı alan |BC| · |AF| = 15 · |AF| olduğundan |AF| = 240 ÷ 15 = 16 cm.' },
        ],
      },
    ],
  },
];
