import type { CevapSayfasi } from '../types';

/** 7. Sınıf Matematik 1. Kitap, 1. Tema: Üslü ifadeler, bölme, çok adımlı işlemler ve tema değerlendirmesi (sayfa 99-116). */
const G = '2026-12-05';

export const sayfalar99_116: CevapSayfasi[] = [
  {
    slug: 'sayfa-99', sayfalar: [99], guncelleme: G,
    konu: 'Uygulayalım 50 ve 51: Üslü ifadeler',
    giris: "Sayfa 99'da harita uygulamasında her yakınlaştırmada uzunluğun 3/2 katına çıkmasını üslü ifadeyle hesaplıyoruz. Uygulayalım 51'de tekrarlı çarpımları üslü ifadeye, üslü ifadeleri tekrarlı çarpıma çeviriyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 50', baslik: 'Harita yakınlaştırma', sayfa: 99,
        sorular: [
          { no: 'a', soru: '"+" tuşuna 3 kez basılırsa A-B uzaklığı başlangıçtakinin kaç katı olur?',
            cevap: '3/2 · 3/2 · 3/2 = <strong>(3/2)³ = 27/8 katı</strong>' },
          { no: 'b', soru: 'Başlangıçta 8 cm olan uzaklık 3 basıştan sonra kaç cm olur?',
            cevap: '8 · 27/8 = <strong>27 cm</strong>' },
        ] },
      { tur: 'Uygulayalım 51', baslik: 'Tekrarlı çarpım ve üslü ifade', sayfa: 99,
        sorular: [
          { no: '1', soru: 'Tekrarlı çarpımları üslü ifadeyle, üslü ifadeleri tekrarlı çarpımla yazınız.',
            cevap: `<ul>
<li>a) 8 · 8 · 8 · 8 · 8 = <strong>8⁵</strong></li>
<li>b) (−13)³ = <strong>(−13) · (−13) · (−13)</strong></li>
<li>c) yedi tane (−10)\'un çarpımı = <strong>(−10)⁷</strong></li>
<li>ç) 6⁷ = <strong>6 · 6 · 6 · 6 · 6 · 6 · 6</strong></li>
<li>d) altı tane (7/4)\'ün çarpımı = <strong>(7/4)⁶</strong></li>
<li>e) (5/2)⁵ = <strong>5/2 · 5/2 · 5/2 · 5/2 · 5/2</strong></li>
<li>f) (−2/9) · (−2/9) · (−2/9) = <strong>(−2/9)³</strong></li>
<li>g) (−1/11)⁴ = <strong>(−1/11) · (−1/11) · (−1/11) · (−1/11)</strong></li>
</ul>`,
            aciklama: 'Negatif ve kesirli tabanlar parantez içine alınır; parantez olmazsa üs yalnızca sayıya ya da paya ait sanılır.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-100', sayfalar: [100], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 29: Üslü ifadelerin işareti',
    giris: "Sayfa 100'de 2'nin ve −2'nin kuvvetlerini hesaplayarak üslü ifadenin değerinin ne zaman pozitif, ne zaman negatif olduğunu buluyoruz. Negatif tabanda üssün tek ya da çift olmasının işareti belirlediğini görüyoruz.",
    konuOzeti: ['Pozitif sayıların tüm kuvvetleri pozitiftir. Negatif sayıların çift kuvvetleri pozitif, tek kuvvetleri negatiftir.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 29', baslik: '2 ve −2\'nin kuvvetleri', sayfa: 100,
      sorular: [
        { no: 'Tablo', soru: 'Üslü ifadeleri tekrarlı çarpımla yazıp değerlerini bulunuz.',
          cevap: `<ul>
<li>c) 2⁴ = <strong>16</strong> · ç) (−2)⁴ = <strong>16</strong></li>
<li>d) 2⁵ = <strong>32</strong> · e) (−2)⁵ = <strong>−32</strong></li>
<li>f) 2⁶ = <strong>64</strong> · g) (−2)⁶ = <strong>64</strong></li>
<li>ğ) 2⁷ = <strong>128</strong> · h) (−2)⁷ = <strong>−128</strong></li>
</ul>` },
        { no: 'a', soru: '2\'nin kuvvetlerinin işareti nedir? 2²⁶ pozitif mi negatif mi?',
          cevap: 'Hepsi <strong>pozitiftir</strong>; 2²⁶ de pozitiftir.', aciklama: 'Pozitif sayıların çarpımı her zaman pozitiftir.' },
        { no: 'b', soru: '(−2)\'nin kuvvetleri ne zaman pozitif, ne zaman negatiftir? (−2)²⁶ ve (−2)²⁷ için karar veriniz.',
          cevap: 'Üs <strong>çift</strong> ise pozitif, <strong>tek</strong> ise negatiftir. (−2)²⁶ <strong>pozitif</strong>, (−2)²⁷ <strong>negatif</strong>.',
          aciklama: 'Negatifler ikişer ikişer eşleşince her ikili pozitif olur; tek sayıda negatif varsa biri eşsiz kalır ve sonuç negatif olur.' },
        { no: 'c', soru: 'Üslü ifadenin işareti nasıl belirlenir?',
          cevap: 'Taban pozitifse değer her zaman pozitiftir. Taban negatifse çift üste pozitif, tek üste negatiftir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-101', sayfalar: [101], guncelleme: G,
    konu: 'Uygulayalım 52 ve 53: Üslü ifadelerin değeri',
    giris: "Sayfa 101'de on beş üslü ifadenin değerini buluyor ve dört ifadenin işaretini hesaplamadan belirliyoruz. Dikkat kutusundaki (−3)² ile −3² farkını Uygulayalım 53'te benzer sorularla pekiştiriyoruz.",
    konuOzeti: ['(−3)² = (−3) · (−3) = 9, ama −3² = −(3 · 3) = −9. Parantez yoksa üs yalnızca sayıya aittir.'],
    etkinlikler: [
      { tur: 'Uygulayalım 52', baslik: 'Değer ve işaret', sayfa: 101,
        sorular: [
          { no: '1', soru: 'Üslü ifadelerin değerlerini bulunuz.',
            cevap: `<ul>
<li>a) 5³ = <strong>125</strong> · b) 0⁷ = <strong>0</strong> · c) 1919¹ = <strong>1919</strong></li>
<li>ç) 2⁷ = <strong>128</strong> · d) 1²⁰²⁵ = <strong>1</strong> · e) (−1923)¹ = <strong>−1923</strong></li>
<li>f) (−1)¹⁹ = <strong>−1</strong> · g) 8² = <strong>64</strong> · ğ) 4⁴ = <strong>256</strong></li>
<li>h) (−2)⁵ = <strong>−32</strong> · ı) (2/7)³ = <strong>8/343</strong> · i) (−1/4)³ = <strong>−1/64</strong></li>
<li>j) (−1/3)⁴ = <strong>1/81</strong> · k) (4/9)² = <strong>16/81</strong> · l) (1/7)³ = <strong>1/343</strong></li>
</ul>`,
            aciklama: 'Bir sayının 1. kuvveti kendisidir; 1\'in her kuvveti 1, 0\'ın sıfırdan büyük her kuvveti 0\'dır.' },
          { no: '2', soru: 'Değerlerini bulmadan işaretlerini belirleyiniz: (−18)⁵, (+13)³, (−112)², (−1000)⁹.',
            cevap: 'a) <strong>negatif</strong> (tek üs) · b) <strong>pozitif</strong> · c) <strong>pozitif</strong> (çift üs) · ç) <strong>negatif</strong> (tek üs)' },
        ] },
      { tur: 'Uygulayalım 53', baslik: 'Parantez ve işaret', sayfa: 101,
        sorular: [
          { no: '1', soru: 'Üslü ifadelerin değerlerini bulunuz.',
            cevap: `<ul>
<li>a) (−1)²⁸ = <strong>1</strong> · b) (+1)²⁸ = <strong>1</strong> · c) (−1)²⁹ = <strong>−1</strong></li>
<li>ç) (+1)²⁹ = <strong>1</strong> · d) −2⁸ = <strong>−256</strong> · e) (−6)³ = <strong>−216</strong></li>
<li>f) −(4)⁴ = <strong>−256</strong> · g) −(−23)¹ = <strong>23</strong></li>
<li>ğ) (−2/15)² = <strong>4/225</strong> · h) (−1/5)³ = <strong>−1/125</strong></li>
</ul>`,
            aciklama: 'd ve f şıklarında eksi işareti parantezin dışında olduğu için önce kuvvet alınır, sonra sonucun önüne eksi konur.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-102', sayfalar: [102], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 30: Sirke şişeleri ve bölme',
    giris: "Sayfa 102'de 6 litre sirkeyi 1/2, 3/4 veya 2/3 litrelik şişelere doldurmak isteyen birinin hangi şişeyi seçmesi gerektiğini araştırıyoruz. Modelle 6'yı 1/2'ye bölmenin 6'yı 2 ile çarpmakla aynı olduğunu görüyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 30', baslik: 'Kesre bölme', sayfa: 102,
      sorular: [
        { no: 'a', soru: 'Hangi şişeden kaç tane gerektiğini bulmak için hangi nicelikler ve işlemler kullanılır?',
          cevap: 'Toplam sirke (6 L), şişe hacimleri (1/2, 3/4, 2/3 L) ve eldeki şişe sayıları (10, 9, 6). 6 litre her şişe hacmine <strong>bölünür</strong>, sonuç eldeki şişe sayısıyla karşılaştırılır.' },
        { no: 'b', soru: '6 ÷ 1/2 modeline göre cümleyi tamamlayınız.',
          cevap: '6\'yı 1/2\'ye bölmek ile 6\'yı <strong>2</strong> ile çarpmak aynı anlama gelir: 6 ÷ 1/2 = 6 · 2 = 12 şişe.',
          aciklama: 'Her litrede iki tane yarım litre vardır; 6 litrede 12 tane. Ama evde yalnızca 10 tane 1/2 litrelik şişe var.' },
      ],
    }],
  },
  {
    slug: 'sayfa-103', sayfalar: [103], guncelleme: G,
    konu: 'Bölme ve çarpma ilişkisi: Hangi şişe seçilmeli?',
    giris: "Sayfa 103'te 6 litre sirkenin 3/4 ve 2/3 litrelik şişelere bölünmesini modelleyip hangi şişelerle sirkenin artmadan doldurulabileceğine karar veriyoruz. Bölmenin, bölenin tersiyle çarpmak anlamına geldiğini genelliyoruz.",
    konuOzeti: ['Rasyonel sayılarda bölme, bölünenin bölenin çarpma işlemine göre tersiyle çarpılmasıdır: a ÷ (b/c) = a · (c/b).'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 30', baslik: 'Şişe seçimi', sayfa: 103,
      sorular: [
        { no: 'c', soru: '3/4 ve 2/3 litrelik şişelerle kaç şişe sirke elde edilir? Hangi şişe kullanılmalı?',
          cevap: '3/4 L: her bütün 4 parçaya ayrılır, 24 parça olur; her şişe 3 parça alır: 6 ÷ 3/4 = <strong>8 şişe</strong> (elde 9 var ✓).<br>2/3 L: her bütün 3 parçaya ayrılır, 18 parça olur; her şişe 2 parça: 6 ÷ 2/3 = <strong>9 şişe</strong> (elde 6 var ✗).<br>Zehra teyze <strong>3/4 litrelik</strong> şişeleri kullanmalıdır.' },
        { no: 'ç', soru: 'Sonuca model kullanmadan nasıl ulaşılır? Bölme çarpmayla nasıl ilişkilendirilir?',
          cevap: 'Bölünen sayı, bölenin <strong>tersiyle çarpılır</strong>: 6 ÷ 3/4 = 6 · 4/3 = 8; 6 ÷ 2/3 = 6 · 3/2 = 9.' },
        { no: 'd', soru: '3/4 litre sirke 3 bardağa eşit paylaştırılırsa bir bardakta kaç litre olur?',
          cevap: '3/4 ÷ 3 = 3/4 · 1/3 = <strong>1/4 litre</strong>',
          aciklama: 'Modelde 3/4 litrelik kısım (3 çeyrek) 3 bardağa bölünür; her bardağa bir çeyrek düşer.' },
      ],
    }],
  },
  {
    slug: 'sayfa-104', sayfalar: [104], guncelleme: G,
    konu: 'Uygulayalım 54: Kesirlerle bölme problemleri',
    giris: "Sayfa 104'te asansör, dondurucu, elektrik kablosu ve kazı gibi durumları kesirlerle bölme işlemine çeviriyoruz. Bilgi kutusundaki paydaları eşitleme ve tersle çarpma yöntemlerini de özetledik.",
    konuOzeti: [
      '1. yöntem: Paydalar eşitlenir, paylar birbirine bölünür: 4/9 ÷ 21/9 = 4/21.',
      '2. yöntem: Bölünen, bölenin tersiyle çarpılır: 4/9 ÷ 7/3 = 4/9 · 3/7 = 4/21.',
    ],
    etkinlikler: [{
      tur: 'Uygulayalım 54', baslik: 'Durumdan bölmeye', sayfa: 104,
      sorular: [
        { no: 'b', soru: '8 3/4 dakikada sıcaklığı −7/2 °C değişen gıdanın 1 dakikadaki ortalama sıcaklık değişimi nedir?',
          cevap: '(−7/2) ÷ 8 3/4 = (−7/2) ÷ 35/4 = (−7/2) · 4/35 = <strong>−2/5 °C</strong>' },
        { no: 'c', soru: '9 3/5 m kablo 8 eş parçaya ayrılırsa bir parça kaç metredir?',
          cevap: '9 3/5 ÷ 8 = 48/5 · 1/8 = <strong>6/5 m</strong> (1,2 m)' },
        { no: 'ç', soru: 'Dakikada 7/8 m inen işçi 7/2 m derine kaç dakikada iner?',
          cevap: '(−7/2) ÷ (−7/8) = 7/2 · 8/7 = <strong>4 dakika</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-105', sayfalar: [105], guncelleme: G,
    konu: 'Uygulayalım 55 ve 56: Bölme işlemleri, bariyer ve ekmek',
    giris: "Sayfa 105'te on rasyonel sayı bölme işlemi yapıyoruz. Uygulayalım 56'da yol kenarına konacak bariyer sayısını ve eşit dilimlere ayrılan ekmeğin dilim kalınlığını, aralık sayısına dikkat ederek buluyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 55', baslik: 'Bölme işlemleri', sayfa: 105,
        sorular: [
          { no: '1', soru: 'Bölme işlemlerinin sonuçlarını bulunuz.',
            cevap: `<ul>
<li>a) 9/8 ÷ 1/3 = 9/8 · 3 = <strong>27/8</strong></li>
<li>b) 2/3 ÷ 3/4 = 2/3 · 4/3 = <strong>8/9</strong></li>
<li>c) 1/10 ÷ (−3/8) = 1/10 · (−8/3) = <strong>−4/15</strong></li>
<li>ç) (−9/28) ÷ 3/4 = (−9/28) · 4/3 = <strong>−3/7</strong></li>
<li>d) 5/4 ÷ (−4/3) = 5/4 · (−3/4) = <strong>−15/16</strong></li>
<li>e) (−1/8) ÷ (−1/16) = (−1/8) · (−16) = <strong>2</strong></li>
<li>f) 1/12 ÷ (−3/4) = 1/12 · (−4/3) = <strong>−1/9</strong></li>
<li>g) (−8) ÷ (−4/3) = (−8) · (−3/4) = <strong>6</strong></li>
<li>ğ) (−2 5/8) ÷ 3 = (−21/8) · 1/3 = <strong>−7/8</strong></li>
<li>h) 1 1/3 ÷ 1 1/4 = 4/3 · 4/5 = <strong>16/15</strong></li>
</ul>` },
        ] },
      { tur: 'Uygulayalım 56', baslik: 'Aralık problemleri', sayfa: 105,
        sorular: [
          { no: '1', soru: '12 3/4 m\'lik bölüme, aralarında 2 1/8 m olacak ve iki uca da konacak şekilde kaç bariyer yerleştirilir?',
            cevap: 'Aralık sayısı: 51/4 ÷ 17/8 = 51/4 · 8/17 = 6. İki uca da bariyer konduğu için bariyer sayısı 6 + 1 = <strong>7</strong>.' },
          { no: '2', soru: '20 2/5 cm\'lik ekmek 8 kez kesilerek eş dilimlere ayrılmıştır. Bir dilim kaç cm\'dir?',
            cevap: '8 kesimle 9 dilim oluşur. 102/5 ÷ 9 = 102/45 = <strong>34/15 cm</strong> (2 4/15 cm).',
            aciklama: 'Bir ekmeği 1 kez kesmek 2 parça verir; kesim sayısının bir fazlası kadar dilim olur.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-106', sayfalar: [106], guncelleme: G,
    konu: 'Uygulayalım 57 ve 58: Kurdele ve kesir çizgisiyle bölme',
    giris: "Sayfa 106'da kurdelenin kalanıyla kaç büyük paket süslenebileceğini buluyor, ardından kesir çizgisiyle yazılmış bölme işlemlerini çözüyoruz. Bir sayıyı 1'e ve 1'i bir sayıya bölmenin sonucunu genelliyoruz.",
    konuOzeti: ['Bölme işleminde değişme özelliği yoktur: 1/2 ÷ 1/4 = 2, ama 1/4 ÷ 1/2 = 1/2.'],
    etkinlikler: [
      { tur: 'Uygulayalım 57', baslik: 'Hediye paketleri', sayfa: 106,
        sorular: [
          { no: '1', soru: '12 1/5 m kurdeleyle 4/5 m\'lik 9 küçük paket süslendikten sonra 5/4 m\'lik en fazla kaç büyük paket süslenir?',
            cevap: 'Küçük paketler: 9 · 4/5 = 36/5 m. Kalan: 61/5 − 36/5 = 25/5 = 5 m. Büyük paket: 5 ÷ 5/4 = 5 · 4/5 = <strong>4 paket</strong>.' },
        ] },
      { tur: 'Uygulayalım 58', baslik: 'Kesir çizgisiyle bölme', sayfa: 106,
        sorular: [
          { no: '1', soru: 'Bölme işlemlerinin sonuçlarını bulunuz: (3/4)/(4/3), (11/2)/(−4), (−1)/(3/4).',
            cevap: 'a) 3/4 · 3/4 = <strong>9/16</strong> · b) 11/2 · (−1/4) = <strong>−11/8</strong> · c) (−1) · 4/3 = <strong>−4/3</strong>' },
          { no: '2', soru: '(2/3)/1 ve 1/(2/3) işlemlerini yapıp cümleleri tamamlayınız.',
            cevap: 'a) (2/3)/1 = 2/3. Bir rasyonel sayının 1\'e bölümü bu sayının <strong>kendisine</strong> eşittir.<br>b) 1/(2/3) = 3/2. 1\'in sıfır dışındaki bir rasyonel sayıya bölümü bu sayının çarpma işlemine göre <strong>tersine</strong> eşittir.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-107', sayfalar: [107], guncelleme: G,
    konu: 'Problem 7: Pencere camları',
    giris: "Sayfa 107'de yüksekliği ve çerçeve kalınlıkları kesirle verilen bir pencerede kare şeklindeki her cam bölmenin alanını buluyoruz. Ardından camların toplam fiyatını hesaplıyor ve raftaki kitaplarla ilgili kendi problemimizi kuruyoruz.",
    etkinlikler: [{
      tur: 'Problem 7', baslik: 'Cam bölmelerin alanı', sayfa: 107,
      sorular: [
        { no: 'a', soru: 'Çözüm için hangi nicelik bulunmalı, buna hangi niceliklerle ulaşılır?',
          cevap: 'Bir cam bölmenin <strong>kenar uzunluğu</strong> bulunmalıdır. Pencere yüksekliğinden üst ve alt çerçeve ile cam aralarındaki 3 ince çıta çıkarılır; kalan yükseklik üst üste duran 4 cama eşit bölünür.' },
        { no: 'b', soru: 'Problemi çözüp kontrol ediniz.',
          cevap: 'Camların toplam yüksekliği: 21/4 − 2 · 9/20 − 3 · 1/4 = 105/20 − 18/20 − 15/20 = 72/20 = 18/5 dm.<br>Bir camın kenarı: 18/5 ÷ 4 = <strong>9/10 dm</strong>. Alanı: 9/10 · 9/10 = <strong>81/100 dm²</strong>.',
          aciklama: 'Kontrol: 4 · 9/10 + 3 · 1/4 + 2 · 9/20 = 72/20 + 15/20 + 18/20 = 105/20 = 21/4 dm ✓' },
        { no: 'c', soru: 'Camın dm²\'si 50 TL ise tüm camlar için kaç TL ödenir?',
          cevap: '8 cam: 8 · 81/100 = 162/25 dm². Tutar: 162/25 · 50 = <strong>324 TL</strong>.' },
        { no: 'ç', soru: '8 dm\'lik rafa yerleştirilen kitaplarla ilgili bir problem kurup çözünüz.',
          cevap: 'Örnek problem: Sol taraftaki 3 kitabın her biri 2/8 dm, sağdaki 4 kitabın her biri 5/8 dm kalınlığındadır. Rafta kalan boşluğa soldaki kitaplardan kaç tane daha sığar?<br>Çözüm: 3 · 2/8 + 4 · 5/8 = 26/8 = 13/4 dm dolu; boşluk 8 − 13/4 = 19/4 dm; 19/4 ÷ 2/8 = <strong>19 kitap</strong>.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-108', sayfalar: [108], guncelleme: G,
    konu: 'Çok adımlı işlemler: Valiz kütlesi',
    giris: "Çok adımlı işlemler bölümü, uçak yolculuğunda 20 kg sınırını aşmamaya çalışan bir yolcuyla başlıyor. Sayfa 108'de problemi adım adım işlemlere ayırıp tek bir çok adımlı işlemle yazıyor, sonra verilen bir işleme uygun problem kuruyoruz.",
    etkinlikler: [{
      tur: 'İşlem Adımlarını Belirleyelim', baslik: 'Valize eklenebilecek kütle', sayfa: 108,
      sorular: [
        { no: 'a', soru: 'İlk işlem nedir, neyi ifade eder?',
          cevap: '3 · 9/2 = <strong>27/2 kg</strong>: valize konan üç eşyanın toplam kütlesi.' },
        { no: 'b', soru: 'İkinci işlem nedir, neyi ifade eder?',
          cevap: '14/3 + 27/2 = 28/6 + 81/6 = <strong>109/6 kg</strong>: valizin eşyalarla birlikte kütlesi.' },
        { no: 'c', soru: 'Üçüncü işlem nedir, neyi ifade eder?',
          cevap: '20 − 109/6 = 120/6 − 109/6 = <strong>11/6 kg</strong>: ek ücret ödemeden eklenebilecek en fazla kütle.' },
        { no: 'ç', soru: 'Tüm işlemleri sırasıyla tek ifadede yazınız.',
          cevap: '<strong>20 − (14/3 + 3 · 9/2) = 11/6 kg</strong> (1 5/6 kg).',
          aciklama: 'Önce yapılması gereken toplama paranteze alınır; parantez içinde de çarpma toplamadan önce yapılır.' },
        { no: 'd', soru: '(13/4 + 12/5 · 4) − 12 işlemine uygun bir problem kurup çözünüz.',
          cevap: 'Örnek problem: Bir pazarcının tezgâhında 13/4 kg domates ve her biri 12/5 kg olan 4 kasa biber vardır. Gün içinde toplam 12 kg sebze satarsa tezgâhta kaç kg sebze kalır?<br>Çözüm: 12/5 · 4 = 48/5; 13/4 + 48/5 = 65/20 + 192/20 = 257/20; 257/20 − 240/20 = <strong>17/20 kg</strong>.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-109', sayfalar: [109], guncelleme: G,
    konu: 'İşlem önceliği, Uygulayalım 59 ve 60',
    giris: "Sayfa 109'daki bilgi kutusu çok adımlı işlemlerde işlem sırasını veriyor. Uygulayalım 59'da tel çit, alışveriş ve kepçe problemlerini tek bir işlem olarak yazıyor, Uygulayalım 60'ta eşitliği doğru yapan parantezi yerleştiriyoruz.",
    konuOzeti: [
      'İşlem sırası: 1) üslü ifadeler, 2) parantez içi, 3) çarpma ve bölme, 4) toplama ve çıkarma.',
      'Aynı önceliğe sahip işlemlerde soldaki işlem önce yapılır.',
      'Parantezin kuvveti alınıyorsa önce parantez içi hesaplanır.',
    ],
    etkinlikler: [
      { tur: 'Uygulayalım 59', baslik: 'Durumdan çok adımlı işleme', sayfa: 109,
        sorular: [
          { no: 'b', soru: 'Kenarları 66/5 m ve 75/8 m olan bahçe etrafına üç sıra tel çekilecektir. Toplam tel uzunluğu için işlem nedir?',
            cevap: '<strong>3 · [2 · (66/5 + 75/8)]</strong> = 3 · 2 · 903/40 = <strong>2709/20 m</strong> (135,45 m)' },
          { no: 'c', soru: 'Kilogramı 165/2 TL elmadan ve 86/3 TL mandalinadan 2\'şer kg alıp 350 TL veren Tuğba kaç TL para üstü alır?',
            cevap: '<strong>350 − 2 · (165/2 + 86/3)</strong> = 350 − (165 + 172/3) = 350 − 667/3 = <strong>383/3 TL</strong> (yaklaşık 127,67 TL)' },
          { no: 'ç', soru: 'Büyük kepçe 1/5 L, küçük kepçe 3/25 L alır. Büyük kepçeyle 12 seferde biten çorba küçük kepçeyle kaç seferde biter?',
            cevap: '<strong>12 · 1/5 ÷ 3/25</strong> = 12/5 · 25/3 = <strong>20 sefer</strong>' },
        ] },
      { tur: 'Uygulayalım 60', baslik: 'Parantezin yeri', sayfa: 109,
        sorular: [
          { no: '1', soru: '7/2 − 2 ÷ 5/6 + 1 = 14/5 eşitliğinin doğru olması için parantezi yerleştiriniz.',
            cevap: '<strong>(7/2 − 2) ÷ 5/6 + 1 = 14/5</strong>',
            aciklama: 'Kontrol: 7/2 − 2 = 3/2; 3/2 ÷ 5/6 = 3/2 · 6/5 = 9/5; 9/5 + 1 = 14/5 ✓' },
        ] },
    ],
  },
  {
    slug: 'sayfa-110', sayfalar: [110], guncelleme: G,
    konu: 'Uygulayalım 61: Çok adımlı işlemler',
    giris: "Sayfa 110'da tam sayı ve rasyonel sayılarla yazılmış on dört çok adımlı işlemi, işlem önceliğine dikkat ederek çözüyoruz. Her işlemde hangi adımın önce yapıldığını cevabın yanında belirttik.",
    etkinlikler: [{
      tur: 'Uygulayalım 61', baslik: 'İşlem önceliği', sayfa: 110,
      sorular: [
        { no: '1', soru: 'İşlem önceliğini açıklayarak sonuçları bulunuz.',
          cevap: `<ul>
<li>a) [(−2) + (+7)] : [(−10) + (+5)] = 5 : (−5) = <strong>−1</strong> (önce köşeli parantezler)</li>
<li>b) 12 − (−3) · (+4) = 12 − (−12) = <strong>24</strong> (önce çarpma)</li>
<li>c) [(+9) + (+21)] : 2 = 30 : 2 = <strong>15</strong></li>
<li>ç) [(−11) + (−1)] : [(−12) + (+11)] = (−12) : (−1) = <strong>12</strong></li>
<li>d) (−1) + (−15) : (−3) − (−2) = −1 + 5 + 2 = <strong>6</strong> (önce bölme)</li>
<li>e) 2 − [27 : (−3) + (+3)] = 2 − [−9 + 3] = 2 − (−6) = <strong>8</strong></li>
<li>f) 2³ + (−3)² = 8 + 9 = <strong>17</strong> (önce üsler)</li>
<li>g) 3 − 3³ : 9¹ = 3 − 27 : 9 = 3 − 3 = <strong>0</strong></li>
<li>ğ) 5/10 − (1/10 + 2/10) = 5/10 − 3/10 = <strong>1/5</strong></li>
<li>h) [(−2/3) + (−1/6)] − [(+7/12) + (+1/3)] = −5/6 − 11/12 = <strong>−7/4</strong></li>
<li>ı) (−4/5) + (−1/10) · 5/2 = −4/5 − 1/4 = <strong>−21/20</strong> (önce çarpma)</li>
<li>i) 1 + (−2/9) : (+2/9) = 1 + (−1) = <strong>0</strong> (önce bölme)</li>
<li>j) (2/3)² + (1/4)² = 4/9 + 1/16 = <strong>73/144</strong></li>
<li>k) (−1/2)⁴ − (1/2)² = 1/16 − 1/4 = <strong>−3/16</strong></li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-111', sayfalar: [111], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 31 ve Uygulayalım 62: Kesir çizgili işlemler',
    giris: "Sayfa 111'de pay ve paydasında işlem bulunan kesirlerde nereden başlanacağını iki öğrencinin konuşmasıyla tartışıyoruz. Pay ve paydadaki işlemlerin önce yapıldığı kuralıyla Uygulayalım 62'deki altı işlemi çözüyoruz.",
    konuOzeti: ['Bölmenin kesir çizgisiyle gösterildiği işlemlerde önce pay ve paydadaki işlemler yapılır.'],
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 31', baslik: 'Önce pay ve payda', sayfa: 111,
        sorular: [
          { no: 'a', soru: '(2 + 1/3) / (5/2 − 1) işleminde ilk olarak hangi adım uygulanmalı?',
            cevap: 'Önce <strong>paydaki ve paydadaki işlemler</strong> yapılmalı (Serap\'ın son önerisi). Ana kesir çizgisindeki bölme en son yapılır.' },
          { no: 'b', soru: 'İşlemin sonucunu bulunuz.',
            cevap: 'Pay: 2 + 1/3 = 7/3. Payda: 5/2 − 1 = 3/2. Sonuç: 7/3 ÷ 3/2 = 7/3 · 2/3 = <strong>14/9</strong>.' },
        ] },
      { tur: 'Uygulayalım 62', baslik: 'Kesir çizgili işlemler', sayfa: 111,
        sorular: [
          { no: '1', soru: 'İşlemlerin sonuçlarını bulunuz.',
            cevap: `<ul>
<li>a) (1 + 2/3) / 2 = (5/3) / 2 = <strong>5/6</strong></li>
<li>b) (5/6 − 1/3) / (3/4 + 1/8) = (1/2) / (7/8) = <strong>4/7</strong></li>
<li>c) (9/2 · 1/18) / (5/7 · (−14/10)) = (1/4) / (−1) = <strong>−1/4</strong></li>
<li>ç) (−1 + 1/3) / (1 + 1/3) = (−2/3) / (4/3) = <strong>−1/2</strong></li>
<li>d) 1 / (1 + 1/(1/2)) = 1 / (1 + 2) = <strong>1/3</strong></li>
<li>e) (4/5)/2 − 4/(5/2) = 2/5 − 8/5 = <strong>−6/5</strong></li>
</ul>`,
            aciklama: 'd şıkkında en içteki 1/(1/2) önce hesaplanır: 1\'in 1/2\'ye bölümü 2\'dir.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-112', sayfalar: [112], guncelleme: G,
    konu: 'Neler Öğrendik? Rasyonel sayılarla işlemler (1-2)',
    giris: "Sayfa 112, rasyonel sayılarla işlemler bölümünün değerlendirmesiyle başlıyor. On ifadenin doğru mu yanlış mı olduğuna karar veriyor, şekillerin kare, küp, toplamaya ve çarpmaya göre ters alma anlamına geldiği işlemleri çözüyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Doğru-yanlış ve şekilli işlemler', sayfa: 112,
      sorular: [
        { no: '1', soru: 'İfadelerin doğru (D) ya da yanlış (Y) olduğunu belirleyiniz.',
          cevap: `<ul>
<li>a) Negatif iki tam sayının toplamı her zaman negatiftir: <strong>D</strong></li>
<li>b) −1 ile çarpım, toplamaya göre terse eşittir: <strong>D</strong></li>
<li>c) Bir sayının kendisiyle çarpımı her zaman pozitiftir: <strong>Y</strong> (0 · 0 = 0)</li>
<li>ç) −2⁴ ile (−2)⁴ aynıdır: <strong>Y</strong> (−16 ve 16)</li>
<li>d) Sıfırın toplamaya göre tersi 0'dır: <strong>D</strong></li>
<li>e) Pozitiften pozitif çıkarılırsa sonuç her zaman pozitiftir: <strong>Y</strong> (1/2 − 3/4 = −1/4)</li>
<li>f) Taban pozitifse üssün tek-çift olması işareti etkilemez: <strong>D</strong></li>
<li>g) Bölmenin değişme özelliği yoktur: <strong>D</strong></li>
<li>ğ) Pozitif bir sayı ile 0'ın çarpımı pozitiftir: <strong>Y</strong> (sonuç 0)</li>
<li>h) Çarpımları 1 olan iki sayı çarpmaya göre birbirinin tersidir: <strong>D</strong></li>
</ul>` },
        { no: '2', soru: 'Kare: karesi, daire: küpü, dikdörtgen: toplamaya göre tersi, beşgen: çarpmaya göre tersi alınır. İşlemleri yapınız.',
          cevap: `<ul>
<li>a) [2]² + beşgen(−3): 4 + (−1/3) = <strong>11/3</strong></li>
<li>b) [4]² − beşgen(−1/4): 16 − (−4) = <strong>20</strong></li>
<li>c) beşgen(5/6) + daire(2/3) : dikdörtgen(1/9): 6/5 + 8/27 : (−1/9) = 6/5 − 8/3 = <strong>−22/15</strong></li>
<li>ç) [dikdörtgen(15/4) + daire(−1)] / [beşgen(−7/3) − kare(−1)]: (−15/4 − 1) / (−3/7 − 1) = (−19/4) / (−10/7) = <strong>133/40</strong></li>
</ul>`,
            aciklama: 'c şıkkında işlem önceliği gereği önce bölme yapılır: 8/27 · (−9) = −8/3.' },
      ],
    }],
  },
  {
    slug: 'sayfa-113', sayfalar: [113], guncelleme: G,
    konu: 'Neler Öğrendik? Rasyonel sayılarla işlemler (3-6)',
    giris: "Sayfa 113'te çarpımları eşit satırlardan oluşan tabloyu tamamlıyor, eksiye düşen yemek kartı bakiyesinden gün sayısını ve yardım kolisi sayısını buluyoruz. Son soruda sayı doğrusunda döndürülen bir çerçevenin köşesini hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Değerlendirme soruları (3-6)', sayfa: 113,
      sorular: [
        { no: '3', soru: 'Her satırdaki sayıların çarpımı eşit olan 3×3 tabloda ▲ ve ● kaçtır?',
          cevap: 'İlk satırın çarpımı: (−2) · 3 · 4 = −24.<br>▲ · 8 · 1 = −24 → <strong>▲ = −3</strong>. 12 · ● · (−2) = −24 → <strong>● = 1</strong>.' },
        { no: '4', soru: 'Her öğle yemeği 120 TL olan kartta 920 TL varken bakiye −40 TL\'ye düşmüştür. Kaç gün yemek yenmiştir?',
          cevap: 'Harcanan: 920 − (−40) = 960 TL. Gün sayısı: 960 ÷ 120 = <strong>8 gün</strong>.' },
        { no: '5', soru: 'Kolilerin 2/7\'si teslim edilmiş, kalanın 14/15\'i dağıtıma çıkmış, depoda 800 koli kalmıştır. Başlangıçta kaç koli vardır?',
          cevap: 'Teslimden sonra 5/7 kalır. Bunun 1/15\'i depoda kalır: 5/7 · 1/15 = 1/21. Toplamın 1/21\'i 800 ise başlangıçta <strong>16 800 koli</strong> vardır.' },
        { no: '6', soru: 'Kısa kenarı −14/3 ile 7/2 arasında, uzun kenarı kısa kenardan 5 2/6 fazla olan çerçevenin uzun kenarı bir köşesi −1\'de olacak şekilde konursa diğer köşe nerededir?',
          cevap: 'Kısa kenar: 7/2 − (−14/3) = 21/6 + 28/6 = 49/6. Uzun kenar: 49/6 + 32/6 = 81/6 = 27/2. Diğer köşe −1\'in solunda: −1 − 27/2 = <strong>−29/2</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-114', sayfalar: [114], guncelleme: G,
    konu: '1. Tema ölçme ve değerlendirme soruları (1-4)',
    giris: "Sayfa 114, Sayılar ve Nicelikler temasının ölçme ve değerlendirme sorularıyla başlıyor. Çıkış kartını doldurmak için örnek bir cevap verdik; lale fotoğrafı, bal peteğinin çevresi ve tekrar tekrar kesilen ip sorularını çözdük.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Sorular 1-4', sayfa: 114,
      sorular: [
        { no: '1', soru: '3-2-1 çıkış kartını doldurunuz.',
          cevap: 'Örnek cevap:<br><strong>Üç yaz:</strong> Devirli ondalıkları kesre çevirme, işlem önceliği, negatif sayıların çift ve tek kuvvetleri.<br><strong>İki öğren:</strong> Üstel büyüme örnekleri, saat dilimleri hesabı.<br><strong>Bir paylaş:</strong> Pay ve paydasında işlem olan kesirlerde nereden başlanacağı.', ornekCevap: true },
        { no: '2', soru: 'Odak uzaklığı 90 cm iken karelerde uzaklık 86, 95 ve 88 cm olmuştur. En net fotoğraf hangisidir?',
          cevap: '<strong>3. kare</strong>. Farklar: |86 − 90| = 4, |95 − 90| = 5, |88 − 90| = 2. En küçük fark 3. karededir.' },
        { no: '3', soru: 'Kenarı 8,(27) mm olan 10 eş altıgenden oluşan bal peteğinin çevresi kaç mm\'dir?',
          cevap: '8,(27) = (827 − 8)/99 = 819/99 = 91/11 mm. Peteğin dış çevresinde <strong>22 kenar</strong> vardır. Çevre: 22 · 91/11 = <strong>182 mm</strong>.',
          aciklama: '3-4-3 dizilişindeki 10 altıgenin toplam 60 kenarından 19 çift ortak kenar içte kalır: 60 − 2 · 19 = 22 dış kenar.' },
        { no: '4', soru: 'İpin 3/4\'ü kesilmiş, sonra her seferinde kesilen parçanın 3/4\'ü kesilerek işlem 4 kez tekrarlanmıştır. Son parça başlangıcın kaçta kaçıdır?',
          cevap: '3/4 · 3/4 · 3/4 · 3/4 = <strong>(3/4)⁴ = 81/256</strong>',
          aciklama: 'Her kesimde bir önceki parçanın 3/4\'ü alındığı için 3/4 dört kez çarpılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-115', sayfalar: [115], guncelleme: G,
    konu: '1. Tema ölçme ve değerlendirme soruları (5-6)',
    giris: "Sayfa 115'te bölgelerin ocak ayı sıcaklık ortalamasından Akdeniz Bölgesi'nin eksik değerini buluyoruz. Lastik basıncı sorusunda kesirleri ondalığa çevirip olması gereken aralıklarla karşılaştırıyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Sorular 5-6', sayfa: 115,
      sorular: [
        { no: '5', soru: 'Yedi bölgenin ortalaması 4 °C ise Akdeniz Bölgesi\'nin sıcaklık ortalaması nedir?',
          cevap: 'Toplam: 7 · 4 = 28. Bilinen altı bölge: 8 + 10 + 3 + 6 + (−3) + (−6) = 18. Akdeniz: 28 − 18 = <strong>10 °C</strong>.' },
        { no: '6', soru: 'Ön lastik 2,2-2,3 bar, arka lastik 2,1-2,2 bar olmalı; ön sağ ve arka sol düşüktür. Hangi seçenek olabilir?',
          cevap: '<strong>C</strong> seçeneği: 106/50 = 2,12 bar (2,2\'den düşük) ve 41/20 = 2,05 bar (2,1\'den düşük).',
          aciklama: 'A\'da 111/50 = 2,22 normal; B\'de 108/50 = 2,16 normal; D\'de 89/40 = 2,225 normal. Yalnızca C\'de iki lastik de olması gerekenin altındadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-116', sayfalar: [116], guncelleme: G,
    konu: '1. Tema ölçme ve değerlendirme soruları (7-9)',
    giris: "Sayfa 116, birinci temanın son değerlendirme sayfası. Ön ve arka yüzündeki sayılar karşılaştırılan kartları, sayı doğrusunda döndürülen dikdörtgeni ve harflerle gösterilen rasyonel sayılarla kurulan çok adımlı işlemi çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Sorular 7-9', sayfa: 116,
      sorular: [
        { no: '7', soru: 'Birinci kartın ön yüzü (−8) arka yüzünden büyük, ikinci kartın arka yüzü (−12) ön yüzünden küçüktür. Birinci kartın arkasına yazılabilecek en büyük ile ikinci kartın önüne yazılabilecek en küçük tam sayının çarpımı nedir?',
          cevap: 'Birinci kart: arka &lt; −8 → en büyük <strong>−9</strong>. İkinci kart: ön &gt; −12 → en küçük <strong>−11</strong>. Çarpım: (−9) · (−11) = <strong>99</strong>.' },
        { no: '8', soru: 'Kısa kenarı −7/2 ile −1/3 arasında, uzun kenarı kısa kenarın 3 katı olan dikdörtgen B etrafında saat yönünde döndürülürse C köşesi nereye gelir?',
          cevap: 'Kısa kenar: −1/3 − (−7/2) = 19/6. Uzun kenar: 3 · 19/6 = 19/2. C köşesi B\'nin sağında: −1/3 + 19/2 = <strong>55/6</strong>.' },
        { no: '9', soru: 'Sayı doğrusundaki A, B, C noktalarına göre 1 − B / (A + 2/C) işleminin sonucu nedir?',
          cevap: 'A = <strong>−3/4</strong>, B = <strong>7/3</strong>, C = <strong>3</strong>.<br>A + 2/C = −3/4 + 2/3 = −1/12. B ÷ (−1/12) = 7/3 · (−12) = −28. Sonuç: 1 − (−28) = <strong>29</strong>.',
          aciklama: '−1 ile 0 arası 4 eş parçaya bölündüğü için A, −1\'in bir parça sağındadır. 2 ile 3 arası 3 eş parçaya bölündüğü için B, 2\'nin bir parça sağındadır.' },
      ],
    }],
  },
];
