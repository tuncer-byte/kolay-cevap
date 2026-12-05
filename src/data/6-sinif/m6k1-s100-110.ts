import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 3. Tema: Kesir-bölme ilişkisi, devirli ondalık gösterimler ve kesirlerle işlemlere giriş (sayfa 100-110).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';
/** Devir çizgisi (üst çizgi) için. */
const d = (s: string) => `<span style="text-decoration:overline">${s}</span>`;

export const sayfalar100_110: CevapSayfasi[] = [
  {
    slug: 'sayfa-100', sayfalar: [100], guncelleme: G,
    konu: 'Payı paydaya bölerek ondalık gösterim bulma örnekleri',
    giris: 'Sayfa 100’deki örneklerde 1/2, 3/4, 2/5, 4/20 ve 12/5, 81/10 gibi kesirlerin ondalık gösterimlerini payı paydaya bölerek buluyor ve uygun kutulara yerleştiriyoruz.',
    konuOzeti: ['Bir kesrin ondalık gösterimini bulmanın bir yolu da payı paydaya bölmektir.'],
    etkinlikler: [{
      tur: 'Örnekler', baslik: 'Kesirden ondalık gösterime', sayfa: 100,
      sorular: [
        { no: 'Örnek 1', soru: '1/2, 3/4, 2/5 ve 4/20 kesirlerinin ondalık gösterimlerini bulunuz.',
          cevap: 'a) 1 ÷ 2 = <strong>0,5</strong> b) 3 ÷ 4 = <strong>0,75</strong> c) 2 ÷ 5 = <strong>0,4</strong> ç) 4 ÷ 20 = <strong>0,2</strong>' },
        { no: 'Örnek 2', soru: '12/5, 81/10, 37/25, 135/50, 6/8, 40/16, 18/90, 21/24 kesirlerinin ondalık gösterimlerini bulup kutulara yerleştiriniz.',
          cevap: '(c) 1,48 · (g) 0,875 · (d) 0,75 · (e) 2,5 · (a) 2,4 · (…) 1,5 · (f) 0,2 · (ç) 2,7 · (b) 8,1',
          aciklama: '12 ÷ 5 = 2,4; 81 ÷ 10 = 8,1; 37 ÷ 25 = 1,48; 135 ÷ 50 = 2,7; 6 ÷ 8 = 0,75; 40 ÷ 16 = 2,5; 18 ÷ 90 = 0,2; 21 ÷ 24 = 0,875. 1,5’e karşılık gelen kesir yoktur; o kutu boş kalır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-101', sayfalar: [101], guncelleme: G,
    konu: 'Bölme işlemiyle ondalık gösterim problemleri',
    giris: 'Sayfa 101’deki Örnek 3’te pasta paylaşımı, yakıt tüketimi, kare bahçenin kenarı, para paylaşımı, süt fiyatı ve direk aralığı problemlerini bölme yaparak ondalık gösterimle çözüyoruz.',
    etkinlikler: [{
      tur: 'Örnek 3', baslik: 'Bölme ile problem çözme', sayfa: 101,
      sorular: [
        { no: 'a', soru: 'Bir pasta 2 kişiye eşit paylaştırılırsa kişi başı ne kadar düşer?',
          cevap: '1 ÷ 2 = <strong>0,5 pasta</strong>' },
        { no: 'b', soru: '6 litreyle 30 km giden araba 1 km’de kaç litre yakar?',
          cevap: '6 ÷ 30 = <strong>0,2 litre</strong>' },
        { no: 'c', soru: 'Çevresi 17 m olan kare bahçenin bir kenarı kaç metredir?',
          cevap: '17 ÷ 4 = <strong>4,25 m</strong>' },
        { no: 'ç', soru: '144 TL 5 arkadaşa eşit paylaştırılırsa her birine kaç TL düşer?',
          cevap: '144 ÷ 5 = <strong>28,8 TL</strong>' },
        { no: 'd', soru: '8 litresi 180 TL olan sütün litresi kaç TL’dir?',
          cevap: '180 ÷ 8 = <strong>22,5 TL</strong>' },
        { no: 'e', soru: '254 m’lik yolun başında ve sonunda olmak üzere 6 direk varsa iki direk arası kaç metredir?',
          cevap: '254 ÷ 5 = <strong>50,8 m</strong>',
          aciklama: '6 direk arasında 5 aralık vardır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-102', sayfalar: [102], guncelleme: G,
    konu: 'Sonlu ve sürekli tekrar eden ondalık gösterimler',
    giris: 'Sayfa 102’deki Örnek 4’te 1/4 ve 1/3 kesirlerini payı paydaya bölerek ondalık gösterimin sonlu ya da sürekli tekrar eden olabileceğini görüyoruz.',
    konuOzeti: ['Bölme işleminde bölümdeki ondalık kısım ya sonludur ya da sürekli tekrar eden bir rakam veya rakam öbeğinden oluşur.'],
    etkinlikler: [{
      tur: 'Örnek 4', baslik: '1/4 ve 1/3', sayfa: 102,
      sorular: [
        { no: 'a', soru: '1/4’ün ondalık gösteriminde sürekli tekrar eden sayı var mıdır?',
          cevap: '<strong>Hayır.</strong> 1/4 = 0,25; bölme kalan 0 olunca biter.' },
        { no: 'b', soru: '1/3’ün ondalık gösteriminde sürekli tekrar eden sayı var mıdır?',
          cevap: '<strong>Evet</strong>, 3 rakamı sürekli tekrar eder: 0,333…' },
        { no: 'c', soru: 'İki ondalık gösterimi karşılaştırınız.',
          cevap: '1/4’ün ondalık gösterimi <strong>sonludur</strong> (iki basamak), 1/3’ünkü ise kalan hiç sıfır olmadığından <strong>sonsuza kadar tekrar eder</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-103', sayfalar: [103], guncelleme: G,
    konu: 'Payı paydaya bölme: Sonlu mu, devirli mi?',
    giris: 'Sayfa 103’teki Etkinlik 3’te altı kesrin ondalık gösterimini bulup hangilerinin sonlu, hangilerinin sürekli tekrar eden olduğunu ve bunun paydayla ilişkisini inceliyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 3', baslik: 'Payı Paydaya Bölme', sayfa: 103,
      sorular: [
        { no: '1', soru: '1/2, 4/3, 2/9, 9/5, 11/4, 10/6 kesirlerinin ondalık gösterimlerini bulup sonlu mu tekrar eden mi olduğunu yazınız.',
          cevap: '<ul><li>a) 1/2 = 0,5 → <strong>sonlu</strong></li><li>b) 4/3 = 1,333… → <strong>sürekli tekrar eden</strong></li><li>c) 2/9 = 0,222… → <strong>sürekli tekrar eden</strong></li><li>ç) 9/5 = 1,8 → <strong>sonlu</strong></li><li>d) 11/4 = 2,75 → <strong>sonlu</strong></li><li>e) 10/6 = 1,666… → <strong>sürekli tekrar eden</strong></li></ul>' },
        { no: '2', soru: 'Neden bazı kesirlerin ondalık gösterimi sonlu, bazılarınınki tekrar eden olur?',
          cevap: 'Paydası 10, 100, 1000 gibi bir sayıya genişletilebilen kesirlerin ondalık gösterimi sonludur (paydada yalnızca 2 ve 5 çarpanları vardır). Paydası bu biçime getirilemeyen (sadeleştikten sonra paydasında 3, 7, 11 gibi çarpanlar olan) kesirlerde bölme hiç bitmez ve rakamlar tekrar eder.' },
        { no: '3', soru: 'Tekrar eden gösterimlerde pay paydaya kalansız bölünebildi mi? Paydalar hakkında ne söylenebilir?',
          cevap: '<strong>Hayır</strong>, her adımda aynı kalanlar tekrar ettiği için bölme kalansız bitmedi. Bu kesirlerin paydaları (3, 9, 6) 3 çarpanı içerir; 10’un kuvvetlerine genişletilemez.' },
        { no: '4', soru: 'Tekrar eden kısımdaki örüntüleri belirleyiniz.',
          cevap: '4/3’te 3, 2/9’da 2, 10/6’da 6 rakamı tekrar eder. Kalanlar da her adımda aynıdır (4/3’te hep 1, 2/9’da hep 2, 10/6’da hep 4 kalır).' },
      ],
    }],
  },
  {
    slug: 'sayfa-104', sayfalar: [104], guncelleme: G,
    konu: 'Devirli ondalık gösterimler',
    giris: 'Sayfa 104’te devirli ondalık gösterimi ve devir çizgisini öğreniyor, 7/11 örneğinden yararlanarak sekiz kesrin devirli gösterimini yazıyoruz.',
    konuOzeti: ['Paydası 10, 100, 1000 yapılamayan kesirlerin ondalık kısmında belirli bir örüntüyle sürekli tekrar eden rakamlar bulunur; bunlara devirli ondalık gösterim denir. Tekrar eden kısmın üzerine devir çizgisi çizilir: 0,1666… = 0,1' + d('6') + '.'],
    etkinlikler: [{
      tur: 'Örnek 5', baslik: 'Devir çizgisiyle yazma', sayfa: 104,
      sorular: [
        { no: 'a-g', soru: '7/3, 8/9, 12/11, 25/6, 6/9, 17/9, 16/6, 14/3 kesirlerinin devirli ondalık gösterimlerini yazınız.',
          cevap: `<ul><li>a) 7/3 = 2,${d('3')}</li><li>b) 8/9 = 0,${d('8')}</li><li>c) 12/11 = 1,${d('09')}</li><li>ç) 25/6 = 4,1${d('6')}</li><li>d) 6/9 = 0,${d('6')}</li><li>e) 17/9 = 1,${d('8')}</li><li>f) 16/6 = 2,${d('6')}</li><li>g) 14/3 = 4,${d('6')}</li></ul>`,
          aciklama: 'Örneğin 12 ÷ 11: 1 tam, kalan 1; 10 ÷ 11 = 0 kalan 10; 100 ÷ 11 = 9 kalan 1; sonra yine 0, 9, 0, 9 … gelir (1,0909…). 25 ÷ 6 = 4,1666…: 1 bir kez, 6 sürekli tekrar eder.' },
      ],
    }],
  },
  {
    slug: 'sayfa-105', sayfalar: [105], guncelleme: G,
    konu: 'Devirli ondalık gösterimlerin açınımı ve tanılayıcı dallanmış ağaç',
    giris: 'Sayfa 105’te devir çizgisiyle verilen ondalık gösterimlerin açılımlarını yazıyor, doğru-yanlış ifadeleri izleyerek dallanmış ağaçta doğru çıkışı buluyoruz.',
    etkinlikler: [
      {
        tur: 'Örnek 6', baslik: 'Devirli gösterimlerin açınımı', sayfa: 105,
        sorular: [
          { no: 'a-ğ', soru: 'Devirli ondalık gösterimlerin açınımlarını yazınız.',
            cevap: `<ul><li>a) 0,0${d('7')} = 0,0777…</li><li>b) 20,${d('45')} = 20,4545…</li><li>c) 3,88${d('4')} = 3,88444…</li><li>ç) 104,5${d('56')} = 104,55656…</li><li>d) 4,${d('96')} = 4,9696…</li><li>e) 19,${d('86')} = 19,8686…</li><li>f) 25,${d('897')} = 25,897897…</li><li>g) 9,${d('299')} = 9,299299…</li><li>ğ) 808,${d('08')} = 808,0808…</li></ul>`,
            aciklama: 'Yalnızca çizginin altındaki rakamlar tekrarlanır; çizgiden önceki rakamlar bir kez yazılır.' },
        ],
      },
      {
        tur: 'Örnek 7', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 105,
        sorular: [
          { no: '1', soru: 'Doğru ifadeleri izleyerek hangi çıkışa ulaşılır?',
            cevap: '<strong>3. Çıkış</strong>',
            aciklama: `0,1111… = 0,${d('1')} → <strong>D</strong>. 1,232323… = 1,2${d('3')} → <strong>Y</strong> (1,2${d('3')} = 1,2333… olur; doğrusu 1,${d('23')}). 5,0040404… = 5,0${d('04')} → <strong>D</strong>. Bu yol 3. çıkışa gider.` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-106', sayfalar: [106], guncelleme: G,
    konu: 'Sayı kartlarıyla kesir ve ondalık gösterim eşleştirme',
    giris: 'Sayfa 106’daki Etkinlik 4’te kesir kartlarını ondalık gösterim kartlarıyla eşleştiriyor, eşleştirmelerin doğruluğunu payı paydaya bölerek kontrol ediyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 4', baslik: 'Sayı Kartlarıyla Eşleştirme', sayfa: 106,
      sorular: [
        { no: '1', soru: 'Örnek kartlardaki kesirleri ondalık gösterimleriyle eşleştiriniz.',
          cevap: `1/3 → 0,${d('3')} · 5/6 → 0,8${d('3')} · 2/5 → 0,4` },
        { no: '2', soru: 'Kartların yerinden nasıl emin oluruz?', ornekCevap: true,
          cevap: 'Her kesirde payı paydaya bölüp sonucu karttaki ondalık gösterimle karşılaştırırız ya da hesap makinesiyle kontrol ederiz. Sık yapılan hata: 5/6’yı 0,83 sanmak; doğrusu 0,8333… yani 0,8' + d('3') + '’tür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-107', sayfalar: [107], guncelleme: G,
    konu: 'Kesirlerin tarihsel gelişimi (Rhind Papirüsü)',
    giris: 'Sayfa 107’deki Etkinlik 1’de Eski Mısırlıların kesirleri birim kesirlerin toplamı olarak gösterme yöntemini inceliyor ve kesirlerle ilgilenen matematikçileri araştırıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Kesirlerin Tarihsel Gelişimi', sayfa: 107,
      sorular: [
        { no: 'a', soru: 'Rhind Papirüsü’ndeki kesir gösterim stratejisini inceleyiniz.', ornekCevap: true,
          cevap: 'Mısırlılar payı 1 olan birim kesirleri kullanmış, diğer kesirleri farklı birim kesirlerin toplamı olarak yazmışlardır. Örneğin 2/7 = 1/4 + 1/28 (7/28 + 1/28 = 8/28 = 2/7). Benzer biçimde 3/4 = 1/2 + 1/4 ve 2/5 = 1/3 + 1/15 yazılabilir. Bu yöntem paylaştırma işlerinde pratikti; ancak işlem yapmak bugünkü gösterime göre zordur.' },
        { no: 'b', soru: 'Kesirler ve ondalık gösterimlerle ilgilenen matematikçileri araştırınız.', ornekCevap: true,
          cevap: 'Harezmî (9. yy) Hint-Arap rakamlarını ve hesap yöntemlerini yaygınlaştırdı. Kâşî (15. yy) ondalık kesirleri sistemleştirdi. Fibonacci (13. yy) kesir çizgisini Avrupa’da kullandı. Simon Stevin (16. yy) ondalık gösterimi günlük hayata taşıdı, John Napier ondalık virgül/noktanın yaygınlaşmasını sağladı.' },
      ],
    }],
  },
  {
    slug: 'sayfa-108-109', sayfalar: [108, 109], guncelleme: G,
    konu: 'Kesirlerle işlemler: Pizza dilimleri',
    giris: 'Sayfa 108 ve 109’daki Etkinlik 2’de 8 ve 12 dilime ayrılmış iki pizzadan yenen miktarları kesirle ifade edip paydaları eşit ve farklı kesirlerle toplama-çıkarma yapıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 2', baslik: 'Kesirlerle İşlemler', sayfa: 108,
      sorular: [
        { no: 'a', soru: 'Eymen 1. pizzadan 2, Tuğba 4 dilim yedi. Toplam yedikleri 1. pizzanın kaçta kaçıdır?',
          cevap: '2/8 + 4/8 = 6/8 = <strong>3/4</strong>',
          aciklama: 'Dilimler eş büyüklükte olduğu için paylar toplanır, payda aynı kalır.' },
        { no: 'b', soru: 'Uraz 2. pizzadan 4, Eray 5 dilim yedi. Eray, Uraz’dan 2. pizzanın kaçta kaçı kadar fazla yedi?',
          cevap: '5/12 − 4/12 = <strong>1/12</strong>' },
        { no: 'c1', soru: 'Göktuğ 1. pizzadan, Tuncay 2. pizzadan kalanları yedi. Toplamı gösteren sayı cümlesini yazınız.',
          cevap: 'Göktuğ: 8 − 6 = 2 dilim → 2/8. Tuncay: 12 − 9 = 3 dilim → 3/12. Sayı cümlesi: <strong>2/8 + 3/12</strong>' },
        { no: 'c2', soru: 'Denk kesirlerle eş değer sayı cümleleri yazınız.',
          cevap: '2/8 + 3/12 = 1/4 + 1/4 = 6/24 + 6/24 = 12/24 = <strong>1/2</strong>',
          aciklama: '2/8 ve 3/12’nin ikisi de 1/4’e denktir; ortak payda 24 de seçilebilir.' },
        { no: 'ç', soru: 'İkisinin toplam yediği bir pizzanın kaçta kaçıdır? Dilimlerin eş olması gerekli midir?',
          cevap: 'Toplam <strong>yarım pizza (1/2)</strong>. Bu toplamı bulabilmek için iki pizzanın <strong>eş büyüklükte</strong> olması gerekir; bütünler farklıysa kesirler aynı birimi göstermez ve toplanamaz.' },
      ],
    }],
  },
  {
    slug: 'sayfa-110', sayfalar: [110], guncelleme: G,
    konu: 'Kesirlerde toplama ve çıkarma modellemeleri',
    giris: 'Sayfa 110’daki Etkinlik 3’te 1/4 + 3/8 ve 2/3 − 1/2 modellemelerini inceleyip paydaları farklı kesirlerde neden denk kesirler kullandığımızı açıklıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 3', baslik: 'Kesirlerde Toplama ve Çıkarma Modellemeleri', sayfa: 110,
      sorular: [
        { no: 'a', soru: 'Modellemelerin başındaki kesirlerin birim kesirlerini belirleyiniz; birim kesirler eş büyüklükte midir?',
          cevap: '1. modellemede 1/4 ve 3/8’in birim kesirleri <strong>1/4 ve 1/8</strong>; 2. modellemede 2/3 ve 1/2’nin birim kesirleri <strong>1/3 ve 1/2</strong>’dir. Her iki modellemede birim kesirler <strong>eş büyüklükte değildir</strong>.' },
        { no: 'b', soru: 'Neden denk kesir modelleri kullanılmıştır?',
          cevap: 'Toplama ve çıkarma yapabilmek için parçaların <strong>eş büyüklükte</strong> olması gerekir. Bu yüzden 1/4 yerine 2/8; 2/3 ve 1/2 yerine 4/6 ve 3/6 kullanılarak paydalar eşitlenmiş, ardından paylar toplanmış veya çıkarılmıştır: 1/4 + 3/8 = 2/8 + 3/8 = 5/8; 2/3 − 1/2 = 4/6 − 3/6 = 1/6.' },
      ],
    }],
  },
];
