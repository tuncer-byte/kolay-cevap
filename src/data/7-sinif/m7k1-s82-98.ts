import type { CevapSayfasi } from '../types';

/** 7. Sınıf Matematik 1. Kitap, 1. Tema: Rasyonel sayılarla toplama, çıkarma ve çarpma (sayfa 82-98). */
const G = '2026-12-05';

export const sayfalar82_98: CevapSayfasi[] = [
  {
    slug: 'sayfa-82', sayfalar: [82], guncelleme: G,
    konu: 'Rasyonel sayılarla işlemler: Dikey hareketlerde işlem',
    giris: "Rasyonel sayılarla işlemler bölümü, deniz altındaki plastik atıkları gözlemleyen bir denizaltıyla başlıyor. Sayfa 82'de denizaltının inip çıkmasını kesirlerle yazıyor, paydaları eşitleyerek son konumunu buluyoruz.",
    etkinlikler: [{
      tur: 'Dikey Hareketlerde İşlem', baslik: 'Denizaltının konumu', sayfa: 82,
      sorular: [
        { no: 'a', soru: 'Denizaltının hareketlerini dikey sayı doğrusunda okla gösterip rasyonel sayılarla yazınız.',
          cevap: 'Önce 3/4 km aşağı: <strong>−3/4</strong>. Sonra 1/8 km yukarı: <strong>+1/8</strong>.',
          cizim: { min: -1, max: 0, adim: 0.125, isaretler: [{ deger: -0.75, etiket: '−3/4' }, { deger: -0.625, etiket: 'Son konum −5/8' }] } },
        { no: 'b', soru: 'Son konumu bulmak için hangi işlem yapılır, işlem için nasıl bir düzenleme gerekir?',
          cevap: '<strong>(−3/4) + (+1/8)</strong> işlemi yapılır. Paydalar farklı olduğu için <strong>paydalar eşitlenir</strong>: −3/4 = −6/8.' },
        { no: 'c', soru: '−a/b = (−a)/b bilgisini kullanarak işlemin sonucunu nasıl bulursunuz?',
          cevap: '−6/8 yerine (−6)/8 yazılır, paylar toplanır: (−6 + 1)/8 = <strong>−5/8</strong>. Denizaltı deniz seviyesinin 5/8 km altındadır.' },
        { no: 'ç', soru: 'Denizaltı 1/2 km daha aşağı inerse konumu ne olur?',
          cevap: '(−5/8) + (−1/2) = (−5/8) + (−4/8) = <strong>−9/8 km</strong> (yaklaşık 1 1/8 km derinlik).' },
        { no: 'd', soru: 'Rasyonel sayılarda toplama ve çıkarma nasıl yapılır?',
          cevap: 'Paydalar eşitlenir, sonra eksi işareti paya katılarak paylar toplanır ya da çıkarılır; ortak payda sonucun paydasına yazılır. Çıkarma, çıkanın ters işaretlisini eklemeye çevrilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-83', sayfalar: [83], guncelleme: G,
    konu: 'Toplama ve çıkarma kuralı, Uygulayalım 43',
    giris: "Sayfa 83'teki bilgi kutusu rasyonel sayılarda toplama ve çıkarma kuralını özetliyor. Uygulayalım 43'te 40 dakikalık bir ders çalışma programındaki kesirli süreleri toplayıp oyuna kalan süreyi buluyoruz.",
    konuOzeti: [
      'Toplama ve çıkarma için paydalar genişletme veya sadeleştirmeyle eşitlenir.',
      'Negatif rasyonel sayılarda eksi işareti paya dahil edilir: (−1/2) + (−1/5) = (−5)/10 + (−2)/10 = −7/10.',
      'Çıkarma, toplamaya dönüştürülerek yapılır: (−3/4) − (+8/12) = (−9/12) + (−8/12) = −17/12.',
    ],
    etkinlikler: [{
      tur: 'Uygulayalım 43', baslik: 'Beyza\'nın çalışma programı', sayfa: 83,
      sorular: [
        { no: '1', soru: 'Video 50/4 dk, soru çözümü 75/6 dk, mola 5 dk, video 15/2 dk olan 40 dakikalık programda oyuna ayrılan süre nedir?',
          cevap: 'Diğer etkinlikler: 50/4 + 75/6 + 5 + 15/2 = 25/2 + 25/2 + 10/2 + 15/2 = 75/2 = 37,5 dk.<br>Oyun: 40 − 75/2 = 80/2 − 75/2 = <strong>5/2 dakika (2,5 dk)</strong>.',
          aciklama: '50/4 ve 75/6 sadeleştirilince ikisi de 25/2 olur; bu, paydaları eşitlemeyi kolaylaştırır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-84', sayfalar: [84], guncelleme: G,
    konu: 'Uygulayalım 44: Rasyonel sayılarla toplama ve çıkarma',
    giris: "Sayfa 84'te on rasyonel sayı toplama ve çıkarma işlemini paydaları eşitleyerek çözüyoruz. Dikkat kutusundaki tam sayılı kesirlerle işlem yapmanın iki yolunu da özetledik.",
    konuOzeti: [
      'Tam sayılı kesirlerde ya önce bileşik kesre çevirip işlem yapılır ya da tam kısımlar ve kesir kısımlar ayrı ayrı toplanır.',
      'Negatif tam sayılı kesirde eksi işareti hem tam kısma hem kesir kısmına aittir: −2 1/6 = −2 − 1/6.',
    ],
    etkinlikler: [{
      tur: 'Uygulayalım 44', baslik: 'Toplama ve çıkarma işlemleri', sayfa: 84,
      sorular: [
        { no: '1', soru: 'İşlemlerin sonuçlarını bulunuz.',
          cevap: `<ul>
<li>a) 5/11 + 4/11 = <strong>9/11</strong></li>
<li>b) 2 + (−2/7) = 14/7 − 2/7 = <strong>12/7</strong></li>
<li>c) (−13/4) + 8/4 = <strong>−5/4</strong></li>
<li>ç) (−3/5) + (−2/5) = −5/5 = <strong>−1</strong></li>
<li>d) 9/2 − 10/2 = <strong>−1/2</strong></li>
<li>e) (−1/8) − 1 = −1/8 − 8/8 = <strong>−9/8</strong></li>
<li>f) (−5/6) − (−5/6) = <strong>0</strong></li>
<li>g) (−1/10) + 2/5 = −1/10 + 4/10 = <strong>3/10</strong></li>
<li>ğ) 7/12 − (−3/4) = 7/12 + 9/12 = 16/12 = <strong>4/3</strong></li>
<li>h) (−1/5) + (−2/7) = −7/35 − 10/35 = <strong>−17/35</strong></li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-85', sayfalar: [85], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 23: Denizaltı rotaları',
    giris: "Sayfa 85'te kirliliği araştıran bir denizaltının farklı sırayla yaptığı hareketleri karşılaştırıyoruz. Hareketlerin sırası ya da gruplanması değişince sonucun değişmediğini, hareketsiz kalmanın ve başlangıca dönmenin hangi işlemlerle gösterildiğini buluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 23', baslik: 'Hareketlerin sırası', sayfa: 85,
      sorular: [
        { no: 'a', soru: 'Önce 7/3 km inip 5/9 km çıkmak ile önce 5/9 km çıkıp 7/3 km inmek aynı sonucu verir mi?',
          cevap: '<strong>Evet.</strong> (−7/3) + (+5/9) = −21/9 + 5/9 = <strong>−16/9</strong>; (+5/9) + (−7/3) = <strong>−16/9</strong>.',
          aciklama: 'Toplananların yeri değişince sonuç değişmez (değişme özelliği).' },
        { no: 'b', soru: '1. rota (−15/4 + 7/8) + 1/2 ile 2. rota −15/4 + (7/8 + 1/2) arasındaki fark nedir?',
          cevap: 'İki rotada da aynı hareketler yapılmış, yalnızca <strong>hangi ikisinin önce toplandığı</strong> farklıdır. Sonuçlar aynıdır:<br>1. rota: (−30/8 + 7/8) + 4/8 = −23/8 + 4/8 = <strong>−19/8</strong><br>2. rota: −30/8 + (7/8 + 4/8) = −30/8 + 11/8 = <strong>−19/8</strong>',
          aciklama: 'Bu durum toplama işleminin birleşme özelliğidir.' },
        { no: 'c', soru: '5/4 km derinlikte hiç hareket etmeyen denizaltının yer değiştirmesi hangi işlemle gösterilir?',
          cevap: '<strong>(−5/4) + 0 = −5/4</strong>. Konum değişmez; 0 toplamada etkisiz elemandır.' },
        { no: 'ç', soru: 'Denizaltının deniz seviyesine çıkması için ne kadar, hangi yönde hareket etmesi gerekir?',
          cevap: '<strong>5/4 km yukarı (+5/4)</strong> çıkmalıdır: (−5/4) + (+5/4) = <strong>0</strong>.',
          aciklama: 'Toplamı 0 olan iki sayı birbirinin toplama işlemine göre tersidir (ters eleman).' },
      ],
    }],
  },
  {
    slug: 'sayfa-86', sayfalar: [86], guncelleme: G,
    konu: 'Toplamanın özellikleri, Uygulayalım 45 ve 46',
    giris: "Sayfa 86'da rasyonel sayılarda toplamanın değişme, birleşme, etkisiz eleman ve ters eleman özelliklerini görüyoruz. Uygulayalım 45'te her adımda hangi özelliğin kullanıldığını, Uygulayalım 46'da kartların arka yüzlerindeki sayıların toplamını buluyoruz.",
    konuOzeti: [
      'Değişme: a + b = b + a.',
      'Birleşme: (a + b) + c = a + (b + c).',
      'Etkisiz eleman: a + 0 = a.',
      'Ters eleman: a + (−a) = 0.',
    ],
    etkinlikler: [
      { tur: 'Uygulayalım 45', baslik: 'Özlem\'in çözüm adımları', sayfa: 86,
        sorular: [
          { no: '1', soru: '[(−2/9) + (+1/3)] + (+2/9) işleminin her adımında hangi özellik kullanılmıştır?',
            cevap: `<ul>
<li>1. adım → 2. adım: (−2/9) ile (+1/3) yer değiştirmiş: <strong>değişme özelliği</strong></li>
<li>2. adım → 3. adım: Parantez (+1/3)'ten (−2/9) + (+2/9)'a geçmiş: <strong>birleşme özelliği</strong></li>
<li>3. adım → 4. adım: (−2/9) + (+2/9) = 0: <strong>ters eleman özelliği</strong></li>
<li>4. adım → 5. adım: (+1/3) + 0 = +1/3: <strong>etkisiz eleman özelliği</strong></li>
</ul>` },
        ] },
      { tur: 'Uygulayalım 46', baslik: 'Kartların arka yüzleri', sayfa: 86,
        sorular: [
          { no: '1', soru: 'Ön yüzlerinde 7/2, 5, −4, −9/2, 0 yazan kartların her birinin iki yüzündeki sayıların toplamı 0 ise arka yüzlerdeki sayıların toplamı nedir?',
            cevap: 'Arka yüzler: −7/2, −5, 4, 9/2, 0. Toplam: (−7/2 + 9/2) + (−5 + 4) + 0 = 1 + (−1) = <strong>0</strong>.',
            aciklama: 'Her kartın arka yüzü ön yüzün toplama işlemine göre tersidir (ters eleman). Sayıları değişme ve birleşme özellikleriyle uygun ikililer hâlinde gruplamak işlemi kolaylaştırır.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-87', sayfalar: [87], guncelleme: G,
    konu: 'Problem 5: Bağlanan dal parçaları',
    giris: "Sayfa 87'de topu ağaçtan düşürmek için iki dal parçasını üst üste bindirerek bağlayan iki çocuğun elde ettiği dalın uzunluğunu buluyoruz. Kesirli uzunlukları toplayıp üst üste binen kısmı çıkarıyoruz.",
    etkinlikler: [{
      tur: 'Problem 5', baslik: 'Dalın toplam uzunluğu', sayfa: 87,
      sorular: [
        { no: 'a', soru: 'Toplam uzunluğu bulmak için gereken nicelikler nelerdir?',
          cevap: 'Birinci dal <strong>1 1/3 m</strong>, ikinci dal ondan <strong>3/7 m</strong> uzun, üst üste gelen kısım <strong>2/5 m</strong>. İki dal toplanır, üst üste gelen kısım bir kez çıkarılır.' },
        { no: 'b', soru: 'Dal parçalarını modelleyip bir çözüm stratejisi belirleyiniz.',
          cevap: 'Örnek strateji: İki dalı yan yana çizip uzunluklarını yazarız. Bağlanınca 2/5 m\'lik kısım iki kez sayılmış olur; bu yüzden toplamdan 2/5 çıkarılır.', ornekCevap: true },
        { no: 'c', soru: 'İşlemleri yazıp problemi çözünüz.',
          cevap: 'Birinci dal: 4/3 m. İkinci dal: 4/3 + 3/7 = 28/21 + 9/21 = 37/21 m.<br>Toplam: 4/3 + 37/21 − 2/5 = 65/21 − 2/5 = 325/105 − 42/105 = <strong>283/105 m</strong> (2 73/105 m, yaklaşık 2,7 m).' },
        { no: 'ç', soru: 'Problemi farklı bir stratejiyle çözünüz.',
          cevap: 'Örnek: Tam ve kesir kısımları ayrı toplarız. 1 1/3 + 1 16/21 = 2 + 7/21 + 16/21 = 3 2/21 m; 3 2/21 − 2/5 = 3 10/105 − 42/105 = 2 73/105 m. Sonuç aynıdır.', ornekCevap: true },
        { no: 'd', soru: 'Toplam uzunluğun 3 m olması için kaç metrelik kısımlar üst üste gelmeli?',
          cevap: '65/21 − 3 = 65/21 − 63/21 = <strong>2/21 m</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-88', sayfalar: [88], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 24: Köstebeğin kazısı',
    giris: "Sayfa 88'de dakikada 3/25 m derine inen bir köstebeğin 4 dakika sonraki konumunu çarpma işlemiyle buluyoruz. Pozitif ve negatif çarpanlarla dört çarpmayı karşılaştırarak sonucun işaretinin nasıl belirlendiğini görüyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 24', baslik: 'Kesirlerde çarpma', sayfa: 88,
      sorular: [
        { no: 'a', soru: '3/25 m aşağı yönlü hareketin rasyonel sayı karşılığı nedir?',
          cevap: '<strong>−3/25</strong>' },
        { no: 'b', soru: 'Her dakikadaki hareketi dikey sayı doğrusunda gösteriniz.',
          cevap: '0\'dan başlayıp her dakika 3/25 birim aşağı inen dört ok çizilir: −3/25, −6/25, −9/25, −12/25.',
          cizim: { min: -0.6, max: 0, adim: 0.12, isaretler: [{ deger: -0.12, etiket: '1. dk' }, { deger: -0.48, etiket: '4. dk' }] } },
        { no: 'c', soru: '4 dakika sonraki konumu bulmak için işlemi yazıp sonucu bulunuz.',
          cevap: '<strong>4 · (−3/25) = −12/25 m</strong>',
          aciklama: 'Pozitif ile negatifin çarpımı tam sayılarda olduğu gibi negatiftir.' },
        { no: 'ç', soru: 'Dört çarpma işleminin sonuçlarını bulunuz.',
          cevap: '<ul><li>4 · 3/25 = <strong>12/25</strong></li><li>(−4) · (−3/25) = <strong>12/25</strong></li><li>4 · (−3/25) = <strong>−12/25</strong></li><li>(−4) · 3/25 = <strong>−12/25</strong></li></ul>',
          aciklama: 'Sayıların mutlak değerleri hep aynı; yalnızca işaretler farklı. Aynı işaretliler pozitif, farklı işaretliler negatif sonuç verir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-89', sayfalar: [89], guncelleme: G,
    konu: 'Sadeleştirerek çarpma, Uygulayalım 47',
    giris: "Sayfa 89'da çarpma işleminde sadeleştirmeyi sona bırakmak ile işlem sırasında yapmak arasındaki farkı tartışıyoruz. Uygulayalım 47'de bahçe, sıcaklık ve havuz gibi durumları kesirlerle çarpma işlemine çeviriyoruz.",
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 24', baslik: 'Çözüm yollarını karşılaştırma', sayfa: 89,
        sorular: [
          { no: 'd', soru: '5 · (−3/25) işleminin iki çözüm yolu arasındaki fark nedir, hangisi daha kullanışlıdır?',
            cevap: '1. yolda önce çarpılıp sonra −15/25 sadeleştirilir; 2. yolda 5 ile 25 çarpmadan önce sadeleştirilir. İkisi de <strong>−3/5</strong> verir. 2. yol sayılar küçük kaldığı için genellikle daha kullanışlıdır.', ornekCevap: true },
          { no: 'e', soru: '7 1/2 dakika kazı yapan köstebeğin konumunu bulunuz.',
            cevap: '7 1/2 · (−3/25) = 15/2 · (−3/25) = −45/50 = <strong>−9/10 m</strong>',
            aciklama: 'Tam sayılı kesir önce bileşik kesre çevrilir. 15 ile 25, 5 ile sadeleşir: (3/2) · (−3/5) = −9/10.' },
        ] },
      { tur: 'Uygulayalım 47', baslik: 'Durumdan çarpmaya', sayfa: 89,
        sorular: [
          { no: 'b', soru: 'Bahçenin 4/7\'lik bölümünün 3/5\'ine çiçek ekilmiştir. Çiçekli bölüm bahçenin kaçta kaçıdır?',
            cevap: '4/7 · 3/5 = <strong>12/35</strong>' },
          { no: 'c', soru: 'Dakikada −5/4 °C değişen karışımın sıcaklığı 3/2 dakikada ne kadar değişir?',
            cevap: '3/2 · (−5/4) = <strong>−15/8 °C</strong>' },
          { no: 'ç', soru: 'Saatte 1/8 m azalan su seviyesi gider 5/2 saat açık kalınca ne kadar değişir?',
            cevap: '5/2 · (−1/8) = <strong>−5/16 m</strong>' },
        ] },
    ],
  },
  {
    slug: 'sayfa-90', sayfalar: [90], guncelleme: G,
    konu: 'Uygulayalım 48: Rasyonel sayılarla çarpma',
    giris: "Sayfa 90'daki bilgi kutusu payların ve paydaların ayrı ayrı çarpıldığını, işaretin tam sayılardaki gibi belirlendiğini anlatıyor. Uygulayalım 48'de on iki çarpma işlemini en sade hâliyle sonuçlandırıyoruz.",
    konuOzeti: [
      'Paylar çarpılıp paya, paydalar çarpılıp paydaya yazılır: 4/7 · 2/3 = 8/21.',
      'Çarpmanın işareti tam sayılardaki kurala göre belirlenir.',
      'Tam sayılı kesirler önce bileşik kesre çevrilir; çarpmadan önce sadeleştirmek işlemi kolaylaştırır.',
    ],
    etkinlikler: [{
      tur: 'Uygulayalım 48', baslik: 'Çarpma işlemleri', sayfa: 90,
      sorular: [
        { no: '1', soru: 'Çarpma işlemlerinin sonuçlarını en sade hâliyle bulunuz.',
          cevap: `<ul>
<li>a) (−7/8) · 6/11 = <strong>−21/44</strong></li>
<li>b) 9/2 · (−3/5) = <strong>−27/10</strong></li>
<li>c) (−2/3) · (−7/4) = <strong>7/6</strong></li>
<li>ç) (−11/3) · 5/22 = <strong>−5/6</strong></li>
<li>d) (−12/35) · (15/−18) = <strong>2/7</strong></li>
<li>e) 16/27 · (−9/8) = <strong>−2/3</strong></li>
<li>f) (−5/12) · (−6/5) = <strong>1/2</strong></li>
<li>g) (−2/15) · 45/4 = <strong>−3/2</strong></li>
<li>ğ) (−5/12) · 18/25 = <strong>−3/10</strong></li>
<li>h) 3 1/2 · 2/7 = 7/2 · 2/7 = <strong>1</strong></li>
<li>ı) (−1 1/4) · 5/9 = (−5/4) · 5/9 = <strong>−25/36</strong></li>
<li>i) 1/6 · (−4 2/3) = 1/6 · (−14/3) = <strong>−7/9</strong></li>
</ul>`,
          aciklama: 'd şıkkında 15/−18 negatiftir; iki negatifin çarpımı pozitif olur. 12 ile 18 (6\'ya), 15 ile 35 (5\'e) sadeleşince 2/7 kalır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-91', sayfalar: [91], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 25: Bayram harçlığı',
    giris: "Sayfa 91'de 1800 TL bayram harçlığının 1/5'ini kitaba, 2/9'unu sinemaya harcayan bir öğrencinin kumbarasına kalan parayı buluyoruz. Harcamaları negatif kesirlerle gösterip çarpma ve toplama ile çözüyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 25', baslik: 'Kumbaraya kalan para', sayfa: 91,
      sorular: [
        { no: 'a', soru: 'Harcanan kısımları gösteren rasyonel sayılar nelerdir?',
          cevap: 'Kitap: <strong>−1/5</strong>, sinema: <strong>−2/9</strong>' },
        { no: 'b', soru: 'Kumbaradaki parayı bulmadan önce hangi nicelikler bulunmalı?',
          cevap: 'Kitaba ve sinemaya harcanan para miktarları bulunmalıdır. Bunlar 1800 ile ilgili kesir çarpılarak hesaplanır.' },
        { no: 'c', soru: 'Sinemadan sonraki değişimi hesaplayınız.',
          cevap: '1800 · (−2/9) = <strong>−400 TL</strong>' },
        { no: 'ç', soru: 'Toplam değişimi ve kumbaraya atılan parayı bulunuz.',
          cevap: 'Toplam değişim: (−360) + (−400) = −760 TL. Kumbaraya atılan: 1800 + (−760) = <strong>1040 TL</strong>.',
          aciklama: 'Kontrol: harcanmayan kısım 1 − 1/5 − 2/9 = 26/45; 1800 · 26/45 = 1040.' },
      ],
    }],
  },
  {
    slug: 'sayfa-92', sayfalar: [92], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 26: Bulut bilişim ve çarpmanın özellikleri',
    giris: "Sayfa 92'de dosya aktaran iki çalışanın farklı sırayla yaptığı kesir çarpımlarını karşılaştırıyoruz. Çarpmanın değişme ve birleşme özelliklerini, 1 ile ve 0 ile çarpmanın sonucunu bu örnekler üzerinden keşfediyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 26', baslik: 'Veri aktarımı', sayfa: 92,
      sorular: [
        { no: 'a', soru: 'Aslı 2/5\'in 1/4\'ünü, Burak 1/4\'ün 2/5\'ini aktarmıştır. Dosyanın kaçta kaçını aktarmışlardır?',
          cevap: 'Aslı: 2/5 · 1/4 = <strong>1/10</strong>. Burak: 1/4 · 2/5 = <strong>1/10</strong>. Çarpanların yeri değişmiş ama sonuç aynıdır (değişme özelliği).' },
        { no: 'b', soru: 'Aslı (12 · 2/3) · 1/4, Burak 12 · (2/3 · 1/4) işlemini yapmıştır. Sonuçları karşılaştırınız.',
          cevap: 'Aslı: 8 · 1/4 = <strong>2 GB</strong>. Burak: 12 · 1/6 = <strong>2 GB</strong>. Hangi ikisinin önce çarpıldığı sonucu değiştirmez (birleşme özelliği).' },
        { no: 'c', soru: 'Dakikada 5/2 GB aktaran araç 1 dakika ve hiç çalışmazsa ne kadar veri aktarır?',
          cevap: '1 dakika: 5/2 · 1 = <strong>5/2 GB</strong> (1 etkisiz eleman). Hiç çalışmazsa: 5/2 · 0 = <strong>0 GB</strong> (0 yutan eleman).' },
      ],
    }],
  },
  {
    slug: 'sayfa-93', sayfalar: [93], guncelleme: G,
    konu: 'Çarpmada ters eleman ve dağılma özelliği',
    giris: "Sayfa 93'te hızı önce 3/4'üne düşüp sonra 4/3 katına çıkan bir yükleme programıyla çarpmaya göre tersi kavramını görüyoruz. Ardından aynı veri miktarını iki farklı yolla hesaplayarak dağılma özelliğine ulaşıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 26', baslik: 'Ters eleman ve dağılma', sayfa: 93,
      sorular: [
        { no: 'ç', soru: 'Hız 3/4\'üne düşüp sonra 4/3 katına çıkarsa son hız ile ilk hız nasıl karşılaştırılır?',
          cevap: '3/4 · 4/3 = 1; son hız <strong>ilk hıza eşittir</strong>.',
          aciklama: 'Çarpımları 1 olan sayılar çarpma işlemine göre birbirinin tersidir.' },
        { no: 'd', soru: '24 · (3/8 + 1/3) ile 24 · 3/8 + 24 · 1/3 yöntemlerini karşılaştırınız; verilen iki işlemi iki yolla çözünüz.',
          cevap: 'Aslı: 24 · (9/24 + 8/24) = 24 · 17/24 = <strong>17 GB</strong>. Burak: 9 + 8 = <strong>17 GB</strong>. Bu, çarpmanın toplama üzerine <strong>dağılma özelliğidir</strong>.<br>[(−4) − (+1)] · 6 = (−5) · 6 = <strong>−30</strong>; dağıtarak (−4) · 6 − (+1) · 6 = −24 − 6 = <strong>−30</strong>.<br>[(−2/3) − 7/6] · (−5) = (−11/6) · (−5) = <strong>55/6</strong>; dağıtarak 10/3 + 35/6 = 20/6 + 35/6 = <strong>55/6</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-94', sayfalar: [94], guncelleme: G,
    konu: 'Çarpmanın özellikleri, Uygulayalım 49',
    giris: "Sayfa 94'te rasyonel sayılarda çarpmanın tüm özellikleri özetleniyor. Uygulayalım 49'da bir tarlanın alanını dağılma özelliğiyle hesaplıyor ve kartların arka yüzlerindeki çarpmaya göre ters sayıların çarpımını buluyoruz.",
    konuOzeti: [
      'Değişme: a · b = b · a. Birleşme: (a · b) · c = a · (b · c).',
      'Etkisiz eleman 1: a · 1 = a. Yutan eleman 0: a · 0 = 0.',
      'Ters eleman: çarpımları 1 olan sayılar (2/7 ve 7/2 gibi) birbirinin tersidir.',
      'Dağılma: a · (b ± c) = a · b ± a · c.',
    ],
    etkinlikler: [{
      tur: 'Uygulayalım 49', baslik: 'Özellikleri kullanma', sayfa: 94,
      sorular: [
        { no: '1', soru: 'Kısa kenarı 27/4 m, uzun kenarı 9/2 m ve 10/3 m\'lik iki parçadan oluşan tarlanın dikim yapılan toplam alanını dağılma özelliğiyle bulunuz.',
          cevap: '27/4 · (9/2 + 10/3) = 27/4 · 9/2 + 27/4 · 10/3 = 243/8 + 45/2 = 243/8 + 180/8 = <strong>423/8 m²</strong> (52 7/8 m²).' },
        { no: '2', soru: 'Ön yüzleri −4/3, 3, 1/8, 2/7, −14 olan kartların her birinin iki yüzündeki sayıların çarpımı 1 ise arka yüzlerdeki sayıların çarpımı nedir?',
          cevap: 'Arka yüzler: −3/4, 1/3, 8, 7/2, −1/14. Çarpım: (−3/4) · 1/3 · 8 · 7/2 · (−1/14) = <strong>1/2</strong>.',
          aciklama: 'Ön yüzlerin çarpımı 2\'dir; her kart ters eleman olduğundan arka yüzlerin çarpımı 2\'nin tersi, yani 1/2 olur. Değişme ve birleşme özellikleriyle sadeleşen sayıları yan yana getirmek işi kolaylaştırır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-95', sayfalar: [95], guncelleme: G,
    konu: 'Problem 6: Robot süpürge ve halı',
    giris: "Sayfa 95'te salonun ölçülerinden ve kenarlarda bırakılan boşluklardan halının ölçülerini buluyoruz. Robot süpürgenin şarjdan önce ve sonra süpürdüğü kısımları kesirle hesaplayıp süpürülmeyen alanı metrekare olarak buluyoruz.",
    etkinlikler: [{
      tur: 'Problem 6', baslik: 'Süpürülmeyen alan', sayfa: 95,
      sorular: [
        { no: 'a', soru: 'Halının ölçülerini bulmak için hangi nicelikler kullanılır?',
          cevap: 'Salonun kenarları (14/3 m ve 27/4 m) ile her iki yanda bırakılan boşluklar (kısa kenarda 1\'er m, uzun kenarda 1 1/2\'şer m). Salon kenarından iki boşluk çıkarılır.' },
        { no: 'b', soru: 'Halının ölçülerini bulunuz.',
          cevap: 'Kısa kenar: 14/3 − 2 · 1 = <strong>8/3 m</strong>. Uzun kenar: 27/4 − 2 · 3/2 = 27/4 − 3 = <strong>15/4 m</strong>. Alan: 8/3 · 15/4 = <strong>10 m²</strong>.' },
        { no: 'c', soru: 'Şarjdan sonra süpürülen kısım halının kaçta kaçıdır? Süpürülmeyen kısım kaçta kaçtır?',
          cevap: 'Şarjdan önce 3/5 süpürülür, geriye 2/5 kalır. Şarjdan sonra bunun 3/4\'ü: 2/5 · 3/4 = <strong>3/10</strong>. Süpürülmeyen: 2/5 · 1/4 = <strong>1/10</strong>.' },
        { no: 'ç', soru: 'Problemi çözüp farklı bir stratejiyle kontrol ediniz.',
          cevap: 'Süpürülmeyen alan: 10 · 1/10 = <strong>1 m²</strong>.<br>Kontrol: Önce 10 · 3/5 = 6 m², kalan 4 m²; sonra 4 · 3/4 = 3 m²; süpürülmeyen 4 − 3 = 1 m².' },
      ],
    }],
  },
  {
    slug: 'sayfa-96', sayfalar: [96], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 27: Bakterilerin çoğalması',
    giris: "Sayfa 96'da her 30 dakikada ikiye bölünen bir bakterinin 3 saat sonraki sayısını tabloyla buluyoruz. Tekrarlı çarpmayı kısaca üslü ifadeyle yazmaya ve 300 dakika için aynı hesabı yapmaya geçiyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 27', baslik: 'İkiye katlanan sayı', sayfa: 96,
      sorular: [
        { no: 'a', soru: 'Her 30 dakika sonundaki bakteri sayısı nasıl bulunur?',
          cevap: 'Bir önceki sayı <strong>2 ile çarpılır</strong>.' },
        { no: 'b', soru: 'Tabloyu doldurup 3 saat sonundaki bakteri sayısını bulunuz.',
          cevap: '<ul><li>90 dk: 2 · 2 · 2 = <strong>8</strong></li><li>120 dk: 2 · 2 · 2 · 2 = <strong>16</strong></li><li>150 dk: 2 · 2 · 2 · 2 · 2 = <strong>32</strong></li><li>180 dk: 2 · 2 · 2 · 2 · 2 · 2 = <strong>64</strong></li></ul>' },
        { no: 'c', soru: '3 saat sonundaki sayıyı bulan işlem kısaca nasıl yazılır?',
          cevap: '<strong>2⁶ = 64</strong> (6 tane 2\'nin çarpımı)' },
        { no: 'ç', soru: 'Tablo kullanmadan 3 saat sonraki ve 300 dakika sonraki sayıyı nasıl bulursunuz?',
          cevap: 'Süre 30\'a bölünerek kaç kez bölündüğü bulunur: 180 ÷ 30 = 6 → 2⁶ = 64. 300 ÷ 30 = 10 → <strong>2¹⁰ = 1024</strong> bakteri.' },
      ],
    }],
  },
  {
    slug: 'sayfa-97', sayfalar: [97], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 28: Zıplayan top',
    giris: "Sayfa 97'de her zıplamada bir önceki yüksekliğin yarısına çıkan topun ulaştığı yükseklikleri kesirli üslü ifadelerle yazıyoruz. Dördüncü ve dokuzuncu çarpmadan sonraki yüksekliğin başlangıcın kaçta kaçı olduğunu buluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 28', baslik: 'Yarıya inen yükseklik', sayfa: 97,
      sorular: [
        { no: 'a', soru: 'Top bir kez çarptıktan sonra yüksekliği başlangıcın kaçta kaçıdır?',
          cevap: '<strong>1/2</strong>' },
        { no: 'b', soru: 'İki kez çarptıktan sonraki yükseklik için işlem nedir?',
          cevap: '1/2 · 1/2 = <strong>1/4</strong>' },
        { no: 'c', soru: 'Üçüncü ve dördüncü çarpma için işlemi, üslü gösterimi ve değeri yazınız.',
          cevap: '3: 1/2 · 1/2 · 1/2 = <strong>(1/2)³ = 1/8</strong><br>4: 1/2 · 1/2 · 1/2 · 1/2 = <strong>(1/2)⁴ = 1/16</strong>' },
        { no: 'ç', soru: 'Dokuzuncu çarpmadan sonraki yükseklik başlangıcın kaçta kaçıdır?',
          cevap: '<strong>(1/2)⁹</strong> = 1/512' },
      ],
    }],
  },
  {
    slug: 'sayfa-98', sayfalar: [98], guncelleme: G,
    konu: 'Üslü ifadeler: taban, üs ve değer',
    giris: "Sayfa 98 üslü ifadeleri tanıtan bir bilgi sayfasıdır ve cevaplanacak soru içermez. Aşağıda taban, üs ve üslü ifadenin değeri kavramlarını kendi örneklerimizle özetledik; sayfadaki üstel büyüme ve azalma örneklerinin ortak fikrini de açıkladık.",
    konuOzeti: [
      'Bir sayının kendisiyle tekrarlı çarpımına üslü ifade denir: 5 · 5 · 5 · 5 = 5⁴.',
      'Tekrarlı çarpılan sayı taban, kaç kez çarpıldığını gösteren sayı üs (kuvvet), çarpımın sonucu üslü ifadenin değeridir: 5⁴ = 625.',
      'Kesirli tabanlar parantez içinde yazılır: (2/3)⁵ = 32/243, "iki bölü üç üssü beş" diye okunur.',
      'Bakteri çoğalması, bellek kapasiteleri (8, 16, 32, 64 GB) ve radyoaktif azalma üslü ifadelerle anlatılan üstel değişimlere örnektir.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Kavramları pekiştirme', sayfa: 98,
      sorular: [
        { no: '1', soru: '(2/3)⁵ ifadesinde taban, üs ve değer nedir?',
          cevap: 'Taban <strong>2/3</strong>, üs <strong>5</strong>, değer <strong>32/243</strong>.',
          aciklama: 'Pay ve payda ayrı ayrı 5 kez çarpılır: 2⁵ = 32, 3⁵ = 243.' },
        { no: '2', soru: 'Bellek kapasitelerinde neden 8, 16, 32, 64 gibi sayılar kullanılır?',
          cevap: 'Bu sayılar <strong>2\'nin kuvvetleridir</strong> (2³, 2⁴, 2⁵, 2⁶). Her adımda kapasite ikiye katlanır.' },
      ],
    }],
  },
];
