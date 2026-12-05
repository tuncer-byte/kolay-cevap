import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 3. Tema: Kesirlerle toplama, çıkarma, çarpma ve bölme problemleri (sayfa 111-128).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar111_128: CevapSayfasi[] = [
  {
    slug: 'sayfa-111', sayfalar: [111], guncelleme: G,
    konu: 'Kesirlerle toplama ve çıkarma (modelleme)',
    giris: 'Sayfa 111’de 1/5 + 7/10, 5/12 − 1/4, 1 1/3 + 2/5 ve 2 1/2 − 3/7 işlemlerini paydaları eşitleyerek ve modelleyerek çözüyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 3', baslik: 'Toplama ve çıkarma işlemleri', sayfa: 111,
      sorular: [
        { no: 'c1', soru: '1/5 + 7/10 = ?', cevap: '2/10 + 7/10 = <strong>9/10</strong>',
          aciklama: '1/5’i 10 eş parçalı modelde 2 parça olarak gösterip 7 parça ekleriz.' },
        { no: 'c2', soru: '5/12 − 1/4 = ?', cevap: '5/12 − 3/12 = 2/12 = <strong>1/6</strong>' },
        { no: 'c3', soru: '1 1/3 + 2/5 = ?', cevap: '4/3 + 2/5 = 20/15 + 6/15 = 26/15 = <strong>1 11/15</strong>',
          aciklama: 'Tam sayılı kesir önce bileşik kesre çevrilir; 3 ve 5’in ortak katı 15 ortak payda olur.' },
        { no: 'c4', soru: '2 1/2 − 3/7 = ?', cevap: '5/2 − 3/7 = 35/14 − 6/14 = 29/14 = <strong>2 1/14</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-112-114', sayfalar: [112, 113, 114], guncelleme: G,
    konu: 'Problem çözme adımları: Çiçek bahçesi',
    giris: 'Sayfa 112, 113 ve 114’te bahçenin yarısına dikilen papatya, gül ve yasemin problemini 10 adımlık problem çözme stratejisiyle çözüyor, aynı yolu ağaç dikme problemine uyguluyoruz.',
    konuOzeti: ['Kesirlerde toplama ve çıkarma eş büyüklükteki birim kesirlerle yapılır: paydalar eşitlenir, paylar toplanır ya da çıkarılır, ortak payda aynen yazılır.', 'Tam sayılı kesirler önce bileşik kesre çevrilebilir; doğal sayının paydasına 1 yazılarak kesir gibi işlem yapılır.'],
    etkinlikler: [{
      tur: 'Problem 1', baslik: 'Çiçek ve ağaç dikimi', sayfa: 112,
      sorular: [
        { no: 'Problem 1', soru: 'Bahçenin yarısına çiçek dikilecek; çiçek alanının 1/20’sine papatya, 2/5’ine gül, kalanına yasemin. Yasemin alanı bahçenin kaçta kaçıdır?',
          cevap: '<strong>11/40</strong>',
          aciklama: 'Papatya + gül = 1/20 + 8/20 = 9/20; yasemin çiçek alanının 1 − 9/20 = 11/20’si. Çiçek alanı bahçenin yarısı olduğundan yasemin bahçenin 11/20 x 1/2 = 11/40’ıdır. Tahmin: 1/20 ≈ 0, 2/5 ≈ 1/2 olduğundan yasemin yaklaşık bahçenin 1/4’ü (10/40) olmalıydı; sonuç tahmine yakındır.' },
        { no: '10. Adım', soru: 'Bahçenin yarısına ağaç dikilecek; ağaç alanının 1/14’üne çam, 3/7’sine meşe, kalanına kavak. Kavak alanı bahçenin kaçta kaçıdır?',
          cevap: '<strong>1/4</strong>',
          aciklama: 'Çam + meşe = 1/14 + 6/14 = 7/14 = 1/2; kavak ağaç alanının diğer 1/2’si. Ağaç alanı bahçenin yarısı olduğundan kavak bahçenin 1/2’sinin 1/2’si = 1/4’üdür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-115', sayfalar: [115], guncelleme: G,
    konu: 'Problem çözme: Vişne ve portakal suyu sürahileri',
    giris: 'Sayfa 115’teki Problem 2’de vişne suyunun 5/8’i ve portakal suyunun 11/16’sı satıldıktan sonra karıştırılan meyve suyunun ikinci sürahide ne kadar boşluk bıraktığını problem çözme adımlarıyla buluyoruz.',
    etkinlikler: [{
      tur: 'Problem 2', baslik: 'Karışık meyve suyu', sayfa: 115,
      sorular: [
        { no: '1', soru: 'Son durumda 2. sürahide boş kalan kısım sürahinin kaçta kaçıdır?',
          cevap: '<strong>5/16</strong>',
          aciklama: '<strong>Verilenler:</strong> Eş sürahiler dolu; vişnenin 5/8’i, portakalın 11/16’sı satılıyor. <strong>Kalanlar:</strong> vişne 1 − 5/8 = 3/8 = 6/16, portakal 1 − 11/16 = 5/16. <strong>Birleştirme:</strong> 2. sürahide 5/16 + 6/16 = 11/16 meyve suyu olur. <strong>Boş kısım:</strong> 16/16 − 11/16 = 5/16. <strong>Kontrol:</strong> 11/16 + 5/16 = 1 ✓. Tahmin olarak 3/8 ≈ yarıya yakın, 5/16 ≈ üçte bire yakın; toplam bir sürahinin 2/3’ü civarıdır, boşluk yaklaşık 1/3 olmalıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-116', sayfalar: [116], guncelleme: G,
    konu: 'Kesir problemleri: Limonata, defter-kitap ve duvar boyama',
    giris: 'Sayfa 116’daki problemlerde iki kesrin farkını, harcanan paradan kalanı ve üç günde boyanan duvarın üçüncü gün boyanan kısmını buluyoruz.',
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Kesirlerle toplama-çıkarma', sayfa: 116,
      sorular: [
        { no: 'Problem 3', soru: 'Limonatanın 1/3’ünü Erkan, 2/5’ini Sevgi içti. İçtikleri miktarların farkı sürahinin kaçta kaçıdır?',
          cevap: '2/5 − 1/3 = 6/15 − 5/15 = <strong>1/15</strong> (Sevgi daha fazla içmiştir).' },
        { no: 'Problem 4', soru: 'Ezgi parasının 2/9’u ile defter, 11/27’si ile kitap aldı. Kalan parası başlangıçtakinin kaçta kaçıdır?',
          cevap: '<strong>10/27</strong>',
          aciklama: 'Harcanan: 6/27 + 11/27 = 17/27. Kalan: 27/27 − 17/27 = 10/27.' },
        { no: 'Problem 5', soru: 'Usta duvarın 3/7’sini 1. gün, 5/28’ini 2. gün boyadı ve üç günde bitirdi. 3. gün kaçta kaçını boyadı?',
          cevap: '<strong>11/28</strong>',
          aciklama: '12/28 + 5/28 = 17/28 boyanmış; 28/28 − 17/28 = 11/28.' },
      ],
    }],
  },
  {
    slug: 'sayfa-117', sayfalar: [117], guncelleme: G,
    konu: 'Kesir problemleri: Atık pil toplama kampanyası',
    giris: 'Sayfa 117’deki Problem 6’da sınıfların topladığı atık pil miktarlarını (1 3/4, 3, 15/6, 9/10 kg) kullanarak tahmin yapıyor, toplama ve çıkarma işlemlerini gerçekleştiriyoruz.',
    etkinlikler: [{
      tur: 'Problem 6', baslik: 'Atık pil miktarları', sayfa: 117,
      sorular: [
        { no: 'a', soru: '6-B’nin topladığı pil 6-A’nınkinden ne kadar fazladır? Önce tahmin ediniz.',
          cevap: 'Tahmin: 3/4 kesri 1’e yakın olduğundan 1 3/4 ≈ 2 kg; fark ≈ 3 − 2 = 1 kg.<br>Gerçek: 3 − 1 3/4 = 12/4 − 7/4 = 5/4 = <strong>1 1/4 kg</strong>. Tahmin gerçeğe yakındır.' },
        { no: 'b', soru: '6-C ve 6-D’nin topladığı pillerin toplamı kaç kg’dır?',
          cevap: '15/6 + 9/10 = 75/30 + 27/30 = 102/30 = <strong>3 2/5 kg</strong>' },
        { no: 'c', soru: 'En çok pil toplayan sınıf en az toplayandan ne kadar fazla toplamıştır?',
          cevap: 'En çok 6-B (3 kg), en az 6-D (9/10 kg): 3 − 9/10 = 30/10 − 9/10 = <strong>2 1/10 kg</strong>',
          aciklama: '6-A 1,75 kg, 6-C 15/6 = 2,5 kg’dır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-118', sayfalar: [118], guncelleme: G,
    konu: 'Bir doğal sayı ile bir kesrin çarpımı: 10 x 1/2 ve 1/2 x 10',
    giris: 'Sayfa 118’deki Etkinlik 4’te sonuçları aynı olan 10 x 1/2 ve 1/2 x 10 eşitliklerinin anlamlarının nasıl farklı okunabileceğini tartışıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 4', baslik: 'Bir Doğal Sayı ile Bir Kesrin Çarpımı', sayfa: 118,
      sorular: [
        { no: '1', soru: 'İki eşitliğin anlamları üzerine düşünüp fikrinizi yazınız.', ornekCevap: true,
          cevap: 'Sonuçlar aynıdır (çarpma değişme özelliğine sahiptir) ama anlatılan durum farklıdır. <strong>10 x 1/2</strong>: 10 tane yarımın toplamı (1/2 + 1/2 + … = 5), örneğin 10 kişiye yarımşar ekmek. <strong>1/2 x 10</strong>: 10’un yarısı, örneğin 10 elmanın yarısı 5 elma. İkinci öğrenci haklıdır: cümleler farklı durumları anlatır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-119', sayfalar: [119], guncelleme: G,
    konu: 'Sonuçları karşılaştırma: Masalara konan ekmekler',
    giris: 'Sayfa 119’daki Etkinlik 5’te 10 masaya 1/3 ve 3/2 ekmek koyarak bir doğal sayıyı 1’den küçük ve büyük kesirlerle çarpınca sonucun nasıl değiştiğini görüyoruz.',
    konuOzeti: ['Bir doğal sayı 1’den küçük bir kesirle çarpılınca sonuç sayıdan küçük, 1’den büyük bir kesirle çarpılınca sonuç sayıdan büyük olur: 10 x 1/2 = 5, 10 x 3/2 = 15.'],
    etkinlikler: [{
      tur: 'Etkinlik 5', baslik: 'Sonuçları Karşılaştırma', sayfa: 119,
      sorular: [
        { no: 'a', soru: 'Çocuk masalarına konan toplam ekmek kaç ekmektir?',
          cevap: '10 x 1/3 = 10/3 = <strong>3 1/3 ekmek</strong>' },
        { no: 'b', soru: 'Yetişkin masalarına konan toplam ekmek kaç ekmektir?',
          cevap: '10 x 3/2 = 30/2 = <strong>15 ekmek</strong>' },
        { no: 'c', soru: 'Çocuk masalarındaki toplam ekmeği masa sayısıyla karşılaştırınız.',
          cevap: '3 1/3 < 10. Her masaya 1’den az ekmek kondu, bu yüzden toplam ekmek <strong>masa sayısından azdır</strong>.' },
        { no: 'ç', soru: 'Yetişkin masalarındaki toplam ekmeği masa sayısıyla karşılaştırınız.',
          cevap: '15 > 10. Her masaya 1’den fazla ekmek kondu, bu yüzden toplam ekmek <strong>masa sayısından fazladır</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-120', sayfalar: [120], guncelleme: G,
    konu: 'Doğal sayı ile kesir çarpımı: Eşleştirme ve problemler',
    giris: 'Sayfa 120’de çarpımların sonucunun çarpılan sayıdan küçük mü büyük mü olduğunu eşleştiriyor, yanlış cevaplanan soru sayısını ve biriktirilen harçlığı buluyoruz.',
    etkinlikler: [{
      tur: 'Örnek ve Problemler', baslik: 'Doğal sayı ile kesir çarpımı', sayfa: 120,
      sorular: [
        { no: 'Örnek 1', soru: 'Çarpımları "sonuç doğal sayıdan küçük/büyük" ifadeleriyle eşleştiriniz.',
          cevap: '<strong>Küçük:</strong> b) 28 x 1/7 = 4, c) 60 x 1/5 = 12, ç) 81 x 5/9 = 45<br><strong>Büyük:</strong> a) 75 x 4/3 = 100, d) 55 x 12/11 = 60',
          aciklama: 'Kesir 1’den küçükse (pay < payda) sonuç küçülür, 1’den büyükse (pay > payda) büyür.' },
        { no: 'Problem 7', soru: '20 sorunun 1/4’ünü yanlış cevaplayan Hatice kaç soruyu yanlış yapmıştır?',
          cevap: '20 x 1/4 = <strong>5 soru</strong>' },
        { no: 'Problem 8', soru: '300 TL harçlığının 2/5’ini biriktiren Ebrar her ay kaç TL biriktirir?',
          cevap: '300 x 2/5 = 600/5 = <strong>120 TL</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-121-122', sayfalar: [121, 122], guncelleme: G,
    konu: 'İki kesrin çarpımı: Pasta dilimleri (alan modeli)',
    giris: 'Sayfa 121 ve 122’deki Etkinlik 6’da kare pastanın 3/4’ünün 1/3’ünü alan modeliyle bulup iki kesrin çarpımında pay ve paydanın nasıl belirlendiğini keşfediyor, Mete’nin payını hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 6', baslik: 'İki Kesrin Çarpımı', sayfa: 121,
      sorular: [
        { no: 'a', soru: 'Arda’nın eşitliğinde (1/3 x 3/4 = 3/12) sonucun paydası nasıl belirlenmiştir?',
          cevap: 'Kare önce 4, sonra 3 eş parçaya bölündüğü için 4 x 3 = <strong>12</strong> eş parça oluşur. Sonucun paydası <strong>paydaların çarpımıdır</strong>.' },
        { no: 'b', soru: 'Sonucun payı nasıl belirlenmiştir?',
          cevap: 'Taralı dikdörtgen 3 sütun ve 1 satırdan oluşur: 3 x 1 = <strong>3</strong> parça. Sonucun payı <strong>payların çarpımıdır</strong>.' },
        { no: 'c', soru: 'Mete’nin tabağındaki pasta miktarını (5/8’in 2/6’sı) modelle bulup eşitliği yazınız.',
          cevap: '2/6 x 5/8 = 10/48 = <strong>5/24</strong>',
          aciklama: 'Kare 8 dikey şeride bölünüp 5’i, sonra 6 yatay şeride bölünüp 2’si alınır. 48 küçük parçanın 10’u Mete’ye düşer.' },
        { no: 'ç', soru: 'Ayşe Hanım adil bir paylaşım yapmış mıdır?',
          cevap: '<strong>Hayır.</strong> Arda 1/4 = 6/24, Mete 5/24 pasta almıştır; Arda’nın payı daha büyüktür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-123', sayfalar: [123], guncelleme: G,
    konu: 'İki kesrin çarpımı problemleri',
    giris: 'Sayfa 123’te payları ve paydaları çarparak kitabın okunan kısmını, deponun dolu kısmını ve kullanılan boya miktarını buluyoruz.',
    konuOzeti: ['İki kesir çarpılırken paylar çarpılıp paya, paydalar çarpılıp paydaya yazılır. Tam sayılı kesirler önce bileşik kesre çevrilir.'],
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Kesirlerle çarpma', sayfa: 123,
      sorular: [
        { no: 'Problem 9', soru: 'Kitabın 4/5’inin 3/4’ünü okuyan Abdullah kitabın kaçta kaçını okumuştur?',
          cevap: '4/5 x 3/4 = 12/20 = <strong>3/5</strong>' },
        { no: 'Problem 10', soru: 'Deponun 5/6’sının 7/10’u doluysa deponun kaçta kaçı doludur?',
          cevap: '5/6 x 7/10 = 35/60 = <strong>7/12</strong>' },
        { no: 'Problem 11', soru: 'Süleyman boyanın 1 1/3’ünün 1/4’ünü kullandı. Bir kutunun kaçta kaçını kullanmıştır?',
          cevap: '4/3 x 1/4 = 4/12 = <strong>1/3</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-124-125', sayfalar: [124, 125], guncelleme: G,
    konu: 'Bir doğal sayı ile bir kesrin bölümü: Su böreği',
    giris: 'Sayfa 124 ve 125’teki Etkinlik 7’de 6 ÷ 1/3 ve 1/3 ÷ 6 işlemlerini su böreği tepsileriyle modelleyip bölmenin paylaşım ve gruplama anlamlarını karşılaştırıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 7', baslik: 'Bir Doğal Sayı ile Bir Kesrin Bölümü', sayfa: 124,
      sorular: [
        { no: 'a', soru: 'Problemleri bölmenin paylaşım ve eşit gruplama anlamları üzerinden inceleyiniz.', ornekCevap: true,
          cevap: 'Problem 1’de (6 ÷ 1/3 = 18) bir masaya düşen miktar (1/3 tepsi) bellidir, kaç masa olacağı aranır; yani 6 tepsinin içinde kaç tane 1/3 olduğu sayılır. Problem 2’de (1/3 ÷ 6 = 1/18) kaç tabak olduğu (6) bellidir, bir tabağa düşen pay aranır; yani 1/3 tepsi 6 tabağa paylaştırılır. Birinde sonuç bölünenden büyük, diğerinde küçük çıkar.' },
        { no: 'b-Problem 3', soru: '8 tahta, her parça bir tahtanın 1/5’i olacak şekilde kesilirse kaç parça elde edilir?',
          cevap: '8 ÷ 1/5 = <strong>40 parça</strong>',
          aciklama: 'Her tahtadan 5 parça çıkar: 8 x 5 = 40. Sayı doğrusunda 0-8 arası 1/5’lik adımlarla 40 adımda geçilir.' },
        { no: 'b-Problem 4', soru: 'Bir tahtanın 1/5’i 8 eş parçaya ayrılırsa bir parça tahtanın kaçta kaçıdır?',
          cevap: '1/5 ÷ 8 = <strong>1/40</strong>',
          aciklama: 'Tahta 5 parçaya, her parça 8 parçaya bölünürse tahta 40 eş parçaya ayrılmış olur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-126', sayfalar: [126], guncelleme: G,
    konu: 'Bir kesrin bir kesre bölümü',
    giris: 'Sayfa 126’daki Etkinlik 8’de 3/4 ÷ 1/4 ve 4/5 ÷ 2/3 modellerini inceleyerek kesirleri ortak paydada yazıp payları bölme yöntemini öğreniyoruz.',
    konuOzeti: ['Bir kesir başka bir kesre bölünürken paydalar eşitlenir, sonra paylar birbirine bölünür: 3/2 ÷ 1/6 = 9/6 ÷ 1/6 = 9. Paylar tam bölünmüyorsa sonuç kesir olarak yazılır: 7/5 ÷ 2/25 = 35/25 ÷ 2/25 = 35/2.'],
    etkinlikler: [{
      tur: 'Etkinlik 8', baslik: 'Bir Kesrin Bir Kesre Bölümü', sayfa: 126,
      sorular: [
        { no: '1', soru: 'Modellere bakarak bir kesrin başka bir kesre nasıl bölüneceğini yazınız.',
          cevap: 'Bölme, "bölünende bölenden kaç tane var?" sorusunun cevabıdır. 3/4 ÷ 1/4: 3/4’te üç tane 1/4 vardır → <strong>3</strong>. 4/5 ÷ 2/3: önce aynı birime çeviririz, 12/15 ÷ 10/15; 12 parçada 10 parçadan 12/10 tane vardır → <strong>12/10 = 6/5</strong>. Yani paydalar eşitlenir ve paylar bölünür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-127', sayfalar: [127], guncelleme: G,
    konu: 'Kesirlerle bölme problemleri: Damacana, patates, çelik halat',
    giris: 'Sayfa 127’de suyun damacanalara dağıtımını, patateslerin poşetlere doldurulmasını ve çelik halatın eş parçalara ayrılmasını kesirlerle bölmeyle çözüyoruz.',
    konuOzeti: ['Tam sayılı kesirlerle bölmede tam sayılı kesirler önce bileşik kesre çevrilir.'],
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Kesirlerle bölme', sayfa: 127,
      sorular: [
        { no: 'Problem 12', soru: 'Deponun 7/8’i 14 eş damacanaya dolduruldu. Bir damacanaya deponun kaçta kaçı kondu?',
          cevap: '7/8 ÷ 14 = 7/112 = <strong>1/16</strong>' },
        { no: 'Problem 13', soru: '20 kg patates 4/5 kg’lık poşetlere doldurulacaksa kaç poşet gerekir?',
          cevap: '20 ÷ 4/5 = 100/5 ÷ 4/5 = <strong>25 poşet</strong>' },
        { no: 'Problem 14', soru: '6 3/4 m halat 9/16 m’lik parçalara ayrılırsa kaç parça olur?',
          cevap: '27/4 ÷ 9/16 = 108/16 ÷ 9/16 = <strong>12 parça</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-128', sayfalar: [128], guncelleme: G,
    konu: 'Kesirlerle bölme: Yaprak ve yıldız çizimleri',
    giris: 'Sayfa 128’deki Problem 15’te 48 cm ve 60 cm’lik kartonlara çizilebilecek yaprak ve yıldız sayılarını tahmin edip kesirlerle bölmeyle hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Problem 15', baslik: 'Yapraklar ve yıldızlar', sayfa: 128,
      sorular: [
        { no: 'a', soru: 'Genişliği 4/5 cm olan yapraklardan 48 cm’lik kartona kaç tane çizilir?',
          cevap: 'Tahmin: 4/5 ≈ 1 olduğundan yaklaşık 48’den biraz fazla. Gerçek: 48 ÷ 4/5 = 240/5 ÷ 4/5 = <strong>60 yaprak</strong>.' },
        { no: 'b', soru: 'İki yıldızın toplam genişliği 1 7/8 cm ise 60 cm’lik kartona kaç yıldız çizilir?',
          cevap: 'Bir yıldız 15/8 ÷ 2 = 15/16 cm. Tahmin: 15/16 ≈ 1 → 60’tan biraz fazla. Gerçek: 60 ÷ 15/16 = 960/16 ÷ 15/16 = <strong>64 yıldız</strong>.' },
        { no: 'c', soru: 'Yaprak genişliği 2 2/3 cm olursa yaprak sayısı ne kadar azalır?',
          cevap: '48 ÷ 8/3 = 144/3 ÷ 8/3 = 18 yaprak; 60 − 18 = <strong>42 azalır</strong>.' },
        { no: 'ç', soru: 'İki yıldızın toplam genişliği 6/7 cm olursa yıldız sayısı ne kadar artar?',
          cevap: 'Bir yıldız 3/7 cm; 60 ÷ 3/7 = 420/7 ÷ 3/7 = 140 yıldız; 140 − 64 = <strong>76 artar</strong>.' },
      ],
    }],
  },
];
