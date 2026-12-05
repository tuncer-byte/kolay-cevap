import type { CevapSayfasi } from '../types';

/** 7. Sınıf Matematik 1. Kitap, 1. Tema: Rasyonel sayıların farklı temsilleri, karşılaştırma ve sıralama (sayfa 41-61). */
const G = '2026-12-05';
/** Devreden basamakların üstüne çizgi. */
const d = (s: string) => `<span class="devir">${s}</span>`;

export const sayfalar41_61: CevapSayfasi[] = [
  {
    slug: 'sayfa-41', sayfalar: [41], guncelleme: G,
    konu: 'Rasyonel sayıların farklı temsilleri: Rasyonel sayılar hayatımızda',
    giris: "Yeni bölüm, süt kutusu, madenî para, küp şeker gibi günlük nesnelerin ölçülerini kesirle veriyor. Sayfa 41'de bu kesirleri payı paydaya bölerek ondalık gösterime çeviriyor ve hangilerinin paydasının 10'un kuvvetine genişletilebildiğini buluyoruz.",
    etkinlikler: [{
      tur: 'Rasyonel Sayılar Hayatımızda', baslik: 'Kesirden ondalık gösterime', sayfa: 41,
      sorular: [
        { no: 'a', soru: 'Görsellerin altındaki rasyonel sayıları payı paydaya bölerek ondalık gösterimle yazınız.',
          cevap: `<ul>
<li>Kutu süt: 1/5 = <strong>0,2</strong></li>
<li>Su şişesi: 1/3 = <strong>0,${d('3')}</strong> (0,333…)</li>
<li>Madenî para: 1/4 = <strong>0,25</strong></li>
<li>Fon karton: 72/15 = <strong>4,8</strong></li>
<li>Küp şeker: 16/6 = <strong>2,${d('6')}</strong> (2,666…)</li>
<li>Kurşun kalem: 92/15 = <strong>6,1${d('3')}</strong> (6,1333…)</li>
<li>El sabunu: 185/2 = <strong>92,5</strong></li>
<li>Pinpon topu: 30/11 = <strong>2,${d('72')}</strong> (2,7272…)</li>
</ul>`,
          aciklama: 'Bölme bazılarında kalansız biter (sonlu ondalık), bazılarında ise aynı kalan tekrar tekrar gelir ve rakamlar sonsuza kadar tekrar eder (devirli ondalık). Tekrar eden kısmın üstüne çizgi çekilir.' },
        { no: 'b', soru: 'Bu sayılardan hangileri paydası 10\'un kuvvetine çevrilerek ondalık yazılabilir?',
          cevap: '<strong>1/5 = 2/10</strong>, <strong>1/4 = 25/100</strong>, <strong>72/15 = 24/5 = 48/10</strong> ve <strong>185/2 = 925/10</strong>. Diğer dördü (1/3, 16/6, 92/15, 30/11) 10\'un kuvvetine genişletilemez.',
          aciklama: '10, 100, 1000 … sayılarının asal çarpanları yalnızca 2 ve 5\'tir. Sadeleştirilmiş paydada 3 veya 11 gibi başka bir asal çarpan varsa genişletmeyle 10\'un kuvveti elde edilemez.' },
      ],
    }],
  },
  {
    slug: 'sayfa-42', sayfalar: [42], guncelleme: G,
    konu: 'Sonlu ve devirli ondalık gösterim tablosu',
    giris: "Sayfa 42'de önceki sayfadaki sekiz sayıyı sonlu ya da devirli olarak tabloya yerleştiriyoruz. Paydaları aynı olan iki kesrin neden farklı türde ondalık gösterime sahip olduğunu ve paydadaki asal çarpanların rolünü açıklıyoruz.",
    konuOzeti: [
      'En sade hâldeki paydanın asal çarpanları yalnızca 2 ve/veya 5 ise ondalık gösterim sonludur.',
      'Paydada 2 ve 5 dışında bir asal çarpan (3, 7, 11 …) varsa ondalık gösterim devirlidir.',
      'Her rasyonel sayının sonlu ya da devirli bir ondalık gösterimi vardır.',
    ],
    etkinlikler: [{
      tur: 'Rasyonel Sayılar Hayatımızda', baslik: 'Tablo ve tartışma soruları', sayfa: 42,
      sorular: [
        { no: 'c', soru: 'Tabloyu doldurunuz: Her sayının ondalık gösterimi sonlu mu, devirli mi, paydası 10\'un kuvveti yapılabilir mi?',
          cevap: `<ul>
<li>Kutu süt 1/5: <strong>sonlu</strong>, paydası 10'un kuvveti yapılabilir</li>
<li>Su şişesi 1/3: <strong>devirli</strong></li>
<li>Madenî para 1/4: <strong>sonlu</strong>, 10'un kuvveti yapılabilir</li>
<li>Fon karton 72/15: <strong>sonlu</strong>, 10'un kuvveti yapılabilir</li>
<li>Küp şeker 16/6: <strong>devirli</strong></li>
<li>El sabunu 185/2: <strong>sonlu</strong>, 10'un kuvveti yapılabilir</li>
<li>Kurşun kalem 92/15: <strong>devirli</strong></li>
<li>Pinpon topu 30/11: <strong>devirli</strong></li>
</ul>` },
        { no: 'ç', soru: 'Paydaları aynı (15) olduğu hâlde fon kartonun fiyatı sonlu, kurşun kalemin kütlesi neden devirli?',
          cevap: '72/15 sadeleşir: <strong>72/15 = 24/5</strong>, paydada yalnızca 5 kalır, bu yüzden sonludur. <strong>92/15</strong> sadeleşmez; paydadaki <strong>3</strong> çarpanı kalır, bu yüzden devirlidir.',
          aciklama: 'Karar verirken her zaman kesrin en sade hâline bakılır. 15 = 3 × 5\'teki 3, pay da 3\'e bölünüyorsa sadeleşip kaybolur.' },
        { no: 'd', soru: 'Ondalık gösterimin sonlu ya da devirli olmasını en sade paydanın çarpanlarıyla ilişkilendiriniz.',
          cevap: 'En sade hâlde paydaları 5, 4, 5 ve 2 olan sayılar (1/5, 1/4, 24/5, 185/2) <strong>sonludur</strong>. Paydaları 3, 3, 15 ve 11 olan sayılar (1/3, 8/3, 92/15, 30/11) <strong>devirlidir</strong>.' },
        { no: 'e', soru: 'Paydada hangi asal çarpanlar sonlu ya da devirli olmaya neden olur?',
          cevap: 'Paydada yalnızca <strong>2 ve 5</strong> varsa sayı <strong>sonlu</strong>; 3, 7, 11 gibi <strong>başka bir asal çarpan</strong> varsa <strong>devirli</strong> olur.' },
        { no: 'f', soru: 'Bütün rasyonel sayılar ondalık gösterimle yazılabilir mi?',
          cevap: '<strong>Evet.</strong> Her rasyonel sayı payı paydaya bölünerek ondalık gösterimle yazılabilir; sonuç ya sonlu ya da devirlidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-43', sayfalar: [43], guncelleme: G,
    konu: 'Uygulayalım 13 ve 14: Sonlu mu, devirli mi?',
    giris: "Sayfa 43'te verilen rasyonel sayıları önce en sade hâle getiriyor, sonra paydanın asal çarpanlarına bakarak ondalık gösterimin sonlu mu devirli mi olduğuna karar veriyoruz. Uygulayalım 14'te paydası 12 olan bir kesrin ne zaman sonlu olacağını buluyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 13', baslik: 'En sade hâl ve ondalık türü', sayfa: 43,
        sorular: [
          { no: '1', soru: 'Tablodaki sayıların en sade hâllerini yazıp ondalık gösterimlerinin sonlu mu devirli mi olduğunu işaretleyiniz.',
            cevap: `<ul>
<li>12/25 → 12/25 (payda 5 × 5): <strong>sonlu</strong> (0,48)</li>
<li>−8/18 → −4/9 (payda 3 × 3): <strong>devirli</strong> (−0,${d('4')})</li>
<li>−63/35 → −9/5: <strong>sonlu</strong> (−1,8)</li>
<li>18/15 → 6/5: <strong>sonlu</strong> (1,2)</li>
<li>−2 7/16 → −39/16 (payda 2⁴): <strong>sonlu</strong> (−2,4375)</li>
<li>37/22 → 37/22 (payda 2 × 11): <strong>devirli</strong> (1,6${d('81')})</li>
<li>7/7 → 1: <strong>sonlu</strong></li>
</ul>`,
            aciklama: '37/22\'de paydada 2 olsa da 11 çarpanı bulunduğu için gösterim devirli olur. Tek bir "yabancı" asal çarpan yeterlidir.' },
        ] },
      { tur: 'Uygulayalım 14', baslik: 'Paydası 12 olan kesir', sayfa: 43,
        sorular: [
          { no: '1', soru: '△/12 rasyonel sayısının sonlu ondalık gösterimle yazılabilmesi için △ yerine yazılabilecek sayıların ortak özelliği nedir?',
            cevap: '△ yerine yazılacak sayılar <strong>3\'ün katı</strong> olmalıdır (3, 6, 9, 12, 15 …).',
            aciklama: '12 = 2 × 2 × 3. Paydadaki 3\'ün sadeleşip gitmesi için payın da 3\'e bölünmesi gerekir. Örneğin 9/12 = 3/4 = 0,75 sonlu; 5/12 = 0,41' + d('6') + ' devirlidir.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-44', sayfalar: [44], guncelleme: G,
    konu: 'Uygulayalım 15 ve 16: Paydayı 10\'un kuvvetine çevirme',
    giris: "Sayfa 44'te deniz canlılarının deniz seviyesine göre konumlarını paydayı 10, 100 veya 1000 yaparak ondalık yazıyoruz. Uygulayalım 16'da ise boy, sıcaklık, borç gibi ondalık değerleri a/b biçimindeki rasyonel sayılara geri çeviriyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 15', baslik: 'Deniz canlılarının konumları', sayfa: 44,
        sorular: [
          { no: '1', soru: 'Canlıların konumlarını gösteren sayıların paydasını 10\'un kuvvetine çevirerek ondalık gösterimlerini yazınız.',
            cevap: `<ul>
<li>Yengeç: −41/8 = −5125/1000 = <strong>−5,125</strong></li>
<li>Kelebek: 43/20 = 215/100 = <strong>2,15</strong></li>
<li>Ördek: 8 14/28 = 8 1/2 = 8 5/10 = <strong>8,5</strong></li>
<li>Balık: −39/15 = −13/5 = −26/10 = <strong>−2,6</strong></li>
<li>Denizanası: −18/25 = −72/100 = <strong>−0,72</strong></li>
</ul>`,
            aciklama: '8 = 2³ olduğu için pay ve payda 5³ = 125 ile, 20 = 2² × 5 olduğu için 5 ile, 25 = 5² olduğu için 4 ile genişletilir. Deniz seviyesinin altındakiler negatiftir.' },
        ] },
      { tur: 'Uygulayalım 16', baslik: 'Ondalıktan a/b biçimine', sayfa: 44,
        sorular: [
          { no: '1', soru: 'Boy 1,32 m; hava sıcaklığı −14,2 °C; ilaç kapsülü 0,375 g; 1,5 milyon TL borç; kahve 0,7 L değerlerini a/b biçiminde yazınız.',
            cevap: `<ul>
<li>1,32 = 132/100 = <strong>33/25</strong></li>
<li>−14,2 = −142/10 = <strong>−71/5</strong></li>
<li>0,375 = 375/1000 = <strong>3/8</strong></li>
<li>Borç: −1,5 = −15/10 = <strong>−3/2</strong> (milyon TL)</li>
<li>0,7 = <strong>7/10</strong></li>
</ul>`,
            aciklama: 'Virgülden sonra kaç basamak varsa paydaya 1\'in yanına o kadar sıfır yazılır, sonra sadeleştirilir. Borç, eksi (−) ile gösterilir.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-45', sayfalar: [45], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 10: Devirli ondalığı kesre çevirme',
    giris: "Sayfa 45'te devirli ondalık gösterimlerin a/b biçimine nasıl çevrildiğini örneklerden çıkarıyoruz. Payın ve paydanın nasıl bulunduğunu kurala bağlayıp 1,2(14) sayısını kesre çeviriyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 10', baslik: 'Devirli gösterimden kesre', sayfa: 45,
      sorular: [
        { no: 'a', soru: 'Paya yazılacak sayı bulunurken hangi adımlar izlenir?',
          cevap: 'Virgül ve devir çizgisi yokmuş gibi sayının <strong>tamamı</strong> yazılır, bundan <strong>devretmeyen kısımdan oluşan sayı</strong> çıkarılır. Sonuç paya yazılır.',
          aciklama: `Örneğin 2,1${d('5')} için: 215 − 21 = 194 paya yazılır.` },
        { no: 'b', soru: 'Paydadaki 9, 90, 99 gibi sayılar ile devreden ve devretmeyen basamak sayıları arasındaki ilişki nedir?',
          cevap: 'Virgülden sonraki <strong>her devreden basamak için bir 9</strong>, ardından <strong>her devretmeyen basamak için bir 0</strong> yazılır.',
          aciklama: `0,${d('4')} → payda 9; 0,${d('23')} → 99; 0,3${d('6')} → 90; 1,2${d('14')} → 990.` },
        { no: 'c', soru: '1,2(14) devirli ondalık gösterimini (14 devreden) a/b biçiminde yazınız.',
          cevap: `1,2${d('14')} = (1214 − 12) / 990 = 1202/990 = <strong>601/495</strong>`,
          aciklama: 'Devreden 2 basamak (14) için 99, devretmeyen 1 ondalık basamak (2) için bir 0: payda 990. Pay ve payda 2 ile sadeleşir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-46', sayfalar: [46], guncelleme: G,
    konu: 'Uygulayalım 17: Devirli ondalıkları kesre çevirme',
    giris: "Sayfa 46'daki bilgi kutusu devirli ondalığı kesre çevirme kuralını özetliyor. Uygulayalım 17'de beş devirli sayıyı kesre çeviriyor, −1,(7)'yi sayı doğrusunda gösteriyor ve 0,3(6) için a + b'nin en küçük değerini buluyoruz.",
    konuOzeti: [
      'Pay: virgül ve çizgi olmadan yazılan sayının tamamı − devretmeyen rakamların oluşturduğu sayı.',
      'Payda: ondalık kısımdaki her devreden basamak için 9, her devretmeyen basamak için 0.',
    ],
    etkinlikler: [{
      tur: 'Uygulayalım 17', baslik: 'Devirli gösterimden a/b biçimine', sayfa: 46,
      sorular: [
        { no: 'a', soru: 'Devirli ondalık gösterimleri a/b biçiminde yazınız.',
          cevap: `<ul>
<li>0,${d('4')} = <strong>4/9</strong></li>
<li>0,${d('23')} = <strong>23/99</strong></li>
<li>−2,${d('27')} = −(227 − 2)/99 = −225/99 = <strong>−25/11</strong></li>
<li>−6,${d('15')} = −(615 − 6)/99 = −609/99 = <strong>−203/33</strong></li>
<li>5,4${d('12')} = (5412 − 54)/990 = 5358/990 = <strong>893/165</strong></li>
</ul>`,
          aciklama: 'Negatif sayılarda işlem işaretsiz yapılır, sonuca eksi konur. Sonuçlar mümkün olduğunca sadeleştirilir.' },
        { no: 'b', soru: '−1,(7) devirli sayısını (7 devreden) sayı doğrusunda gösteriniz.',
          cevap: `−1,${d('7')} = −16/9 = <strong>−1 7/9</strong>. Bu sayı <strong>−2 ile −1 arasında</strong>, −2\'ye daha yakın bir noktadır.`,
          aciklama: '−1 ile −2 arası 9 eş parçaya bölünür; −1\'den sola doğru 7. çentik işaretlenir.',
          cizim: { min: -3, max: 1, adim: 1, isaretler: [{ deger: -16 / 9, etiket: '−1 7/9' }] } },
        { no: 'c', soru: 'a ve b pozitif tam sayılar ve 0,3(6) = a/b ise (6 devreden) a + b en az kaçtır?',
          cevap: `0,3${d('6')} = (36 − 3)/90 = 33/90 = <strong>11/30</strong>. a + b en az <strong>11 + 30 = 41</strong>.`,
          aciklama: 'a + b\'nin en küçük olması için kesir en sade hâlde yazılmalıdır; 22/60 gibi denk kesirler daha büyük toplam verir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-47', sayfalar: [47], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 11: 0,999… 1\'e eşit mi?',
    giris: "Sayfa 47'de iki öğrencinin 0,999… sayısının 1'e eşit olup olmadığı tartışmasını inceliyoruz. Birinci stratejide sayı doğrusunu tekrar tekrar büyüterek A ve B noktalarını buluyor ve 1'e ne kadar yaklaştıklarını yorumluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 11', baslik: '1. strateji: Büyüteçli sayı doğrusu', sayfa: 47,
      sorular: [
        { no: 'a', soru: 'A ve B noktalarına karşılık gelen ondalık gösterimlerden hangisi 1\'e daha yakındır?',
          cevap: 'A = <strong>0,99</strong>, B = <strong>0,999</strong>. B, 1\'e daha yakındır.',
          aciklama: 'A ile 1 arasındaki fark 0,01; B ile 1 arasındaki fark 0,001\'dir. Her yeni 9, farkı 10 kat küçültür.' },
        { no: 'b', soru: '0,999… ifadesindeki 9\'lar sonsuza kadar devam ederse bu sayı hangi sayıya karşılık gelir?',
          cevap: 'Sayı <strong>1\'e</strong> karşılık gelir: 0,999… = 1.',
          aciklama: '9\'lar sonsuza kadar sürerse 1 ile arasındaki fark sıfırdan büyük hiçbir sayı olamaz; fark 0 olduğu için iki sayı eşittir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-48', sayfalar: [48], guncelleme: G,
    konu: '0,999… = 1 stratejileri ve Uygulayalım 18',
    giris: "Sayfa 48'de 0,999…'un 1'e eşit olduğunu kesre çevirme ve 1/3 × 3 stratejileriyle doğruluyoruz. Uygulayalım 18'de devirli gösterimlerdeki bilinmeyen iki basamaklı sayıları bularak oranlarını hesaplıyoruz.",
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 11', baslik: '2. ve 3. strateji', sayfa: 48,
        sorular: [
          { no: '2. strateji', soru: '0,999… sayısını a/b biçiminde yazıp 1 ile karşılaştırınız.',
            cevap: `0,${d('9')} = 9/9 = <strong>1</strong>. Sonuç 1\'e eşittir.` },
          { no: '3. strateji', soru: '1/3 × 3 = 1 eşitliğinde 1/3 yerine 0,333… yazıp sonucu yorumlayınız.',
            cevap: '0,333… × 3 = 0,999… olur. Aynı işlem 1/3 × 3 = 1 olduğundan <strong>0,999… = 1</strong>.' },
          { no: 'a', soru: 'Stratejilerden sonra hangi öğrencinin görüşüne katılırsınız?',
            cevap: '0,999…\'un 1\'e eşit olduğunu söyleyen <strong>Mete</strong>\'nin görüşüne.' },
          { no: 'b', soru: 'Görüşünüzde değişiklik oldu mu? Nedenini açıklayınız.',
            cevap: 'Örnek cevap: Başta 0,999…\'un 1\'den biraz küçük olduğunu düşündüm. Üç strateji de aynı sonucu verince 9\'lar sonsuz devam ettiğinde aradaki farkın kalmadığını anladım.', ornekCevap: true },
          { no: 'Düşünelim', soru: '4,999… devirli gösterimi hangi rasyonel sayıya eşittir?',
            cevap: `4,${d('9')} = (49 − 4)/9 = 45/9 = <strong>5</strong>` },
        ] },
      { tur: 'Uygulayalım 18', baslik: 'AB ve CD sayıları', sayfa: 48,
        sorular: [
          { no: '1', soru: '1,(AB) = 51/33 ve 0,(CD) = 70/77 ise (AB ve CD devreden iki basamaklı sayılar) AB/CD\'nin ondalık gösterimi nedir?',
            cevap: `51/33 = 17/11 = 1,${d('54')} → <strong>AB = 54</strong>. 70/77 = 10/11 = 0,${d('90')} → <strong>CD = 90</strong>. AB/CD = 54/90 = 3/5 = <strong>0,6</strong>.`,
            aciklama: '17 ÷ 11 = 1,5454…; 10 ÷ 11 = 0,9090… Bölme işlemi yapılınca tekrar eden iki basamak görülür.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-49', sayfalar: [49], guncelleme: G,
    konu: 'Neler Öğrendik? Farklı temsiller değerlendirmesi',
    giris: "Sayfa 49, rasyonel sayıların farklı temsilleri bölümünün değerlendirme sorularını içeriyor. Kesirleri ondalığa, sonlu ve devirli ondalıkları kesre çeviriyor; ardından iki sayının ondalık gösterimini karşılaştırıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Değerlendirme soruları', sayfa: 49,
      sorular: [
        { no: '1a', soru: 'Rasyonel sayıları ondalık gösterimle yazınız: 3/8, 32/20, −14/9, −4/15, −2 16/50, 150/22.',
          cevap: `<ul>
<li>3/8 = <strong>0,375</strong></li>
<li>32/20 = 8/5 = <strong>1,6</strong></li>
<li>−14/9 = <strong>−1,${d('5')}</strong></li>
<li>−4/15 = <strong>−0,2${d('6')}</strong></li>
<li>−2 16/50 = −2 32/100 = <strong>−2,32</strong></li>
<li>150/22 = 75/11 = <strong>6,${d('81')}</strong></li>
</ul>` },
        { no: '1b', soru: 'Ondalık gösterimleri a/b biçiminde yazınız: −1,2; −3,17; 0,007; 1,(4); −2,1(5); 1,(26).',
          cevap: `<ul>
<li>−1,2 = −12/10 = <strong>−6/5</strong></li>
<li>−3,17 = <strong>−317/100</strong></li>
<li>0,007 = <strong>7/1000</strong></li>
<li>1,${d('4')} = (14 − 1)/9 = <strong>13/9</strong></li>
<li>−2,1${d('5')} = −(215 − 21)/90 = −194/90 = <strong>−97/45</strong></li>
<li>1,${d('26')} = (126 − 1)/99 = <strong>125/99</strong></li>
</ul>` },
        { no: '2', soru: '7/15 ve 3/8 sayılarının ondalık gösterimlerini yazınız; hangisi sonlu, hangisi devirli?',
          cevap: `7/15 = <strong>0,4${d('6')}</strong> (devirli, paydada 3 var). 3/8 = <strong>0,375</strong> (sonlu, payda 2³).` },
      ],
    }],
  },
  {
    slug: 'sayfa-50', sayfalar: [50], guncelleme: G,
    konu: 'Rasyonel sayılarda karşılaştırma ve sıralama: Gezegen sıcaklıkları',
    giris: "Karşılaştırma ve sıralama bölümü gezegenlerin yüzey sıcaklıklarıyla başlıyor. Sayfa 50'de sekiz gezegenin sıcaklığını sayı doğrusuna yerleştiriyor, hangisinin daha sıcak olduğunu sayı doğrusundaki konuma bakarak söylüyoruz.",
    etkinlikler: [{
      tur: 'Gezegenlerin Yüzey Sıcaklıkları', baslik: 'Sıcaklıkları sayı doğrusunda sıralama', sayfa: 50,
      sorular: [
        { no: 'a', soru: 'Gezegenlerin sıcaklıklarını sayı doğrusuna yerleştiriniz.',
          cevap: 'Soldan sağa: <strong>Neptün −200</strong>, Uranüs −165, Satürn −140, Jüpiter −110, Mars −65, Dünya 15, Merkür 167, <strong>Venüs 464</strong> (°C).',
          cizim: { min: -200, max: 500, adim: 100, isaretler: [{ deger: -200, etiket: 'Neptün' }, { deger: -110, etiket: 'Jüpiter' }, { deger: -65, etiket: 'Mars' }, { deger: 15, etiket: 'Dünya' }, { deger: 167, etiket: 'Merkür' }, { deger: 464, etiket: 'Venüs' }] },
          aciklama: 'Uranüs (−165) ve Satürn (−140), çizimde yazılar üst üste binmesin diye ayrıca gösterilmedi; ikisi de Neptün ile Jüpiter arasındadır.' },
        { no: 'b', soru: 'Merkür-Dünya ve Mars-Dünya karşılaştırmalarında hangisi daha sıcaktır?',
          cevap: 'Merkür ile Dünya: <strong>Merkür</strong> daha sıcaktır (167 > 15). Mars ile Dünya: <strong>Dünya</strong> daha sıcaktır (15 > −65).' },
        { no: 'c', soru: 'Mars ile Neptün\'den hangisi daha sıcaktır?',
          cevap: '<strong>Mars</strong> daha sıcaktır: −65 > −200.',
          aciklama: 'Sayı doğrusunda −65, −200\'ün sağındadır. Sağdaki sayı her zaman daha büyüktür; negatif sayılarda 0\'a yakın olan büyüktür.' },
        { no: 'ç', soru: 'En yüksek sıcaklık sayı doğrusunun hangi tarafındadır?',
          cevap: 'En <strong>sağda</strong> (Venüs, 464 °C).' },
        { no: 'd', soru: 'En düşük sıcaklık sayı doğrusunun hangi tarafındadır?',
          cevap: 'En <strong>solda</strong> (Neptün, −200 °C).' },
      ],
    }],
  },
  {
    slug: 'sayfa-51', sayfalar: [51], guncelleme: G,
    konu: 'Uygulayalım 19 ve 20: Tam sayılarda sıralama',
    giris: "Sayfa 51'de puanları eşit iki futbol takımından birinin öne geçmesi için averajının en az kaç olması gerektiğini buluyoruz. Uygulayalım 20'de tam sayıları ve mutlak değerleri <, > veya = ile karşılaştırıyoruz.",
    konuOzeti: ['Sayı doğrusundaki bir tam sayı, solundaki tam sayılardan büyük, sağındaki tam sayılardan küçüktür.'],
    etkinlikler: [
      { tur: 'Uygulayalım 19', baslik: 'Averaj sıralaması', sayfa: 51,
        sorular: [
          { no: '1', soru: 'A ve B takımlarının puanı 24, A\'nın averajı −2. B\'nin A\'nın üstünde olması için averajı en az kaç olmalı?',
            cevap: 'B\'nin averajı en az <strong>−1</strong> olmalıdır.',
            aciklama: 'Puanlar eşit olduğundan averajı büyük olan üstte yer alır. Averaj tam sayıdır ve −2\'den büyük en küçük tam sayı −1\'dir.' },
        ] },
      { tur: 'Uygulayalım 20', baslik: 'Karşılaştırma ve mutlak değer', sayfa: 51,
        sorular: [
          { no: '1', soru: 'Boşluklara <, > veya = yazınız.',
            cevap: `<ul>
<li>a) −5 <strong>&lt;</strong> +7</li>
<li>b) −100 <strong>&lt;</strong> −99</li>
<li>c) −7 <strong>&gt;</strong> −12</li>
<li>ç) |−12| <strong>&gt;</strong> −12</li>
<li>d) 0 <strong>&lt;</strong> 3</li>
<li>e) −1 <strong>&gt;</strong> −8</li>
<li>f) |−2| <strong>&gt;</strong> −2</li>
<li>g) −1995 <strong>&lt;</strong> −2</li>
</ul>`,
            aciklama: 'Negatif sayılardan 0\'a yakın olan büyüktür. Mutlak değer hiçbir zaman negatif olmadığı için |−12| = 12, −12\'den büyüktür.' },
          { no: '2', soru: 'Mutlak değeri 10\'dan küçük olan en küçük tam sayı kaçtır?',
            cevap: '<strong>−9</strong>',
            aciklama: 'Mutlak değeri 10\'dan küçük tam sayılar −9, −8, …, 8, 9\'dur. Bunların en küçüğü −9\'dur.' },
          { no: '3', soru: '|■| > ■ ifadesinde ■ yerine hangi tam sayılar yazılabilir?',
            cevap: '<strong>Bütün negatif tam sayılar</strong> (−1, −2, −3, …).',
            aciklama: 'Pozitif sayılar ve 0 için |■| = ■ olur. Yalnızca negatif sayılarda mutlak değer sayının kendisinden büyüktür.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-52', sayfalar: [52], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 12: Sarı ve mor kartonlar',
    giris: "Sayfa 52'de beş pozitif rasyonel sayıyı küçükten büyüğe sıralayıp sarı kartona yazıyoruz. Üzerine eksi işaretli mor karton konunca sıralamanın neden ters dönmesi gerektiğini tartışıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 12', baslik: 'Pozitif ve negatif sıralama', sayfa: 52,
      sorular: [
        { no: 'a', soru: '1/2, 16/15, 1/10, 8/18, 7/13 sayılarını küçükten büyüğe sıralayınız.',
          cevap: '<strong>1/10 &lt; 8/18 &lt; 1/2 &lt; 7/13 &lt; 16/15</strong>',
          aciklama: '1/2\'ye göre karşılaştırma işe yarar: 8/18 = 4/9 yarımdan küçük (4,5/9 yarım olurdu), 7/13 yarımdan büyük (6,5/13 yarım olurdu). 1/10 en küçük, 16/15 ise 1\'den büyük olduğu için en büyüktür.' },
        { no: 'b', soru: 'Sayıları sayı doğrusunda yaklaşık gösterip sıralamayı kontrol ediniz.',
          cevap: '1/10 ≈ 0,1; 8/18 ≈ 0,44; 1/2 = 0,5; 7/13 ≈ 0,54; 16/15 ≈ 1,07. Konumlar sıralamayı doğrular.',
          cizim: { min: 0, max: 1.5, adim: 0.5, isaretler: [{ deger: 0.1, etiket: '1/10' }, { deger: 4 / 9, etiket: '8/18' }, { deger: 7 / 13, etiket: '7/13' }, { deger: 16 / 15, etiket: '16/15' }] } },
        { no: 'c', soru: 'Mor karton konunca oluşan negatif sayıların sıralaması doğru olur mu?',
          cevap: '<strong>Hayır.</strong> Mor kartonda sayılar −1/10, −8/18, −1/2, −7/13, −16/15 sırasıyla okunur ve bu sıra küçükten büyüğe değil, <strong>büyükten küçüğe</strong> doğrudur.',
          aciklama: 'Bir pozitif sayı ne kadar büyükse negatifi 0\'ın solunda o kadar uzakta, yani o kadar küçüktür.' },
        { no: 'ç', soru: 'Negatif sayıları küçükten büyüğe sıralayınız.',
          cevap: '<strong>−16/15 &lt; −7/13 &lt; −1/2 &lt; −8/18 &lt; −1/10</strong>' },
        { no: 'd', soru: 'Gerçek yaşamdan üç rasyonel sayı örneği verip sıralayınız.',
          cevap: 'Örnek cevap: Sabah sıcaklığı −2,5 °C, öğle 4 °C, gece −6 °C. Sıralama: −6 &lt; −2,5 &lt; 4. Sayı doğrusunda soldan sağa gidildikçe değer büyür, sağdan sola gidildikçe küçülür.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-53', sayfalar: [53], guncelleme: G,
    konu: 'Uygulayalım 21 ve Düşün-Tartış-Açıkla 13',
    giris: "Sayfa 53'te bir öğrencinin tam sayılar için yaptığı yanlış sıralamayı düzeltiyoruz. Ardından sayı doğrusundaki harflerin sıfırdan büyük mü küçük mü olduğunu belirleyip pozitif ve negatif rasyonel sayılarla ilgili cümleleri tamamlıyoruz.",
    konuOzeti: ['Sayı doğrusunda soldan sağa gidildikçe rasyonel sayılar büyür, sağdan sola gidildikçe küçülür.'],
    etkinlikler: [
      { tur: 'Uygulayalım 21', baslik: 'Aslı\'nın sıralaması', sayfa: 53,
        sorular: [
          { no: '1', soru: 'Aslı\'nın yaptığı "−1 < −4 < −7 < 0 < 2 < 8 < 11" sıralaması doğru mu? Yanlışsa düzeltiniz.',
            cevap: 'Sıralama <strong>yanlıştır</strong>. Doğrusu: <strong>−7 &lt; −4 &lt; −1 &lt; 0 &lt; 2 &lt; 8 &lt; 11</strong>.',
            aciklama: 'Aslı negatif sayıları pozitifmiş gibi sıralamış. Negatiflerde 0\'dan uzaklaştıkça sayı küçülür, bu yüzden −7 en küçüktür.' },
        ] },
      { tur: 'Düşün-Tartış-Açıkla 13', baslik: 'Harflerin konumu', sayfa: 53,
        sorular: [
          { no: 'a', soru: 'Sıfırdan büyük sayılara karşılık gelen harfler hangileri?',
            cevap: '<strong>Ç ve D</strong>',
            aciklama: 'C tam olarak 0 noktasındadır; 0 ne pozitif ne negatiftir.' },
          { no: 'b', soru: 'Sıfırdan küçük sayılara karşılık gelen harfler hangileri?',
            cevap: '<strong>A ve B</strong>' },
          { no: 'c', soru: 'Cümlelerdeki boşlukları doldurunuz.',
            cevap: `<ul>
<li>Pozitif rasyonel sayılar sıfırın <strong>sağında</strong> bulunduğu için daima sıfırdan <strong>büyüktür</strong>.</li>
<li>Pozitif rasyonel sayılar sıfıra yaklaştıkça değeri <strong>azalır</strong>.</li>
<li>Negatif rasyonel sayılar sıfırın <strong>solunda</strong> bulunduğu için daima sıfırdan <strong>küçüktür</strong>.</li>
<li>Negatif rasyonel sayılar sıfırdan uzaklaştıkça değeri <strong>azalır</strong>.</li>
<li>Pozitif rasyonel sayılar her zaman negatif rasyonel sayılardan daha <strong>büyüktür</strong>.</li>
</ul>` },
        ] },
    ],
  },
  {
    slug: 'sayfa-54', sayfalar: [54], guncelleme: G,
    konu: 'Uygulayalım 22 ve 23: Okyanus derinlikleri',
    giris: "Sayfa 54'te rasyonel sayıları büyükten küçüğe sıralıyoruz. Uygulayalım 23'te okyanusta farklı derinliklerde yaşayan canlıların konumlarını negatif rasyonel sayılarla dikey sayı doğrusunda gösterip sıralıyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 22', baslik: 'Büyükten küçüğe sıralama', sayfa: 54,
        sorular: [
          { no: 'a', soru: '−2 5/7, 0, 3/4', cevap: '<strong>3/4 &gt; 0 &gt; −2 5/7</strong>' },
          { no: 'b', soru: '0, 12/5, 2/9', cevap: '<strong>12/5 &gt; 2/9 &gt; 0</strong>' },
          { no: 'c', soru: '−1/7, 0, −4/3', cevap: '<strong>0 &gt; −1/7 &gt; −4/3</strong>',
            aciklama: '−1/7 sıfıra çok yakın, −4/3 ise −1\'den de küçüktür.' },
          { no: 'ç', soru: '−1/10, 7, 0, 4/3, −4', cevap: '<strong>7 &gt; 4/3 &gt; 0 &gt; −1/10 &gt; −4</strong>' },
        ] },
      { tur: 'Uygulayalım 23', baslik: 'Okyanustaki canlılar', sayfa: 54,
        sorular: [
          { no: 'a', soru: 'Canlıların okyanus seviyesine göre konumlarını gösteren sayıları küçükten büyüğe sıralayınız.',
            cevap: 'Mikroorganizmalar <strong>−6</strong> &lt; Basket deniz yıldızı <strong>−4 4/5</strong> &lt; Derin deniz balinası <strong>−2 1/2</strong> &lt; Işık saçan kalamar <strong>−1</strong> &lt; Balıklar <strong>−1/5</strong>',
            aciklama: 'Yüzeyin altındaki konumlar negatiftir. Daha derin olan canlı sayı doğrusunda daha aşağıda (daha küçük) yer alır.',
            cizim: { min: -7, max: 0, adim: 1, isaretler: [{ deger: -6, etiket: 'Mikroorg.' }, { deger: -4.8, etiket: 'Deniz yıldızı' }, { deger: -2.5, etiket: 'Balina' }, { deger: -1, etiket: 'Kalamar' }, { deger: -0.2, etiket: 'Balık' }] } },
          { no: 'b', soru: 'Balinanın konumundan küçük olan en büyük tam sayı nedir?',
            cevap: '<strong>−3</strong>', aciklama: '−2 1/2 = −2,5. Bundan küçük tam sayılar −3, −4, …; en büyüğü −3\'tür.' },
          { no: 'c', soru: 'Deniz yıldızının konumundan büyük olan en küçük tam sayı nedir?',
            cevap: '<strong>−4</strong>', aciklama: '−4 4/5 = −4,8. Bundan büyük tam sayılar −4, −3, …; en küçüğü −4\'tür.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-55', sayfalar: [55], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 14: Serbest atış başarıları',
    giris: "Sayfa 55'te üç öğrencinin serbest atış başarılarını gösteren 5/12, 3/8 ve 2/6 kesirlerini karşılaştırıyoruz. Payları eşitleme ve ondalığa çevirme stratejilerini inceleyip hangisinin daha kullanışlı olduğunu tartışıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 14', baslik: 'Kesirleri karşılaştırma stratejileri', sayfa: 55,
      sorular: [
        { no: 'a', soru: 'Üç öğrencinin başarısını sayı doğrusunda karşılaştırmak için nasıl bir strateji uygulanabilir?',
          cevap: 'Örnek cevap: Paydaları eşitleyip (24) sayı doğrusunu 24 eş parçaya bölmek ya da kesirleri ondalığa çevirip yaklaşık yerlerini işaretlemek.', ornekCevap: true },
        { no: 'b', soru: 'Sayıları sayı doğrusunda gösterip büyükten küçüğe sıralayınız.',
          cevap: '<strong>5/12 &gt; 3/8 &gt; 2/6</strong> (10/24 &gt; 9/24 &gt; 8/24)',
          cizim: { min: 0, max: 1, adim: 0.25, isaretler: [{ deger: 1 / 3, etiket: '2/6' }, { deger: 5 / 12, etiket: '5/12' }] },
          aciklama: 'Paydalar 24\'te eşitlenir: 5/12 = 10/24, 3/8 = 9/24, 2/6 = 8/24. 3/8 tam olarak 0,375 noktasında, diğer ikisinin arasındadır.' },
        { no: 'c', soru: '1. ve 2. stratejide nasıl bir yol izlenmiştir?',
          cevap: `1. strateji: <strong>Paylar eşitlenmiştir</strong> (hepsi 30). Payları eşit kesirlerde paydası küçük olan büyüktür: 30/72 &gt; 30/80 &gt; 30/90.<br>2. strateji: Kesirler <strong>ondalık gösterime</strong> çevrilip karşılaştırılmıştır: 0,41${d('6')} &gt; 0,375 &gt; 0,${d('3')}.` },
        { no: 'ç', soru: 'Hangi strateji daha kullanışlıdır? Gerekçelendiriniz.',
          cevap: 'Örnek cevap: Bu sayılar için payları eşitlemek kullanışlıdır, çünkü 5, 3 ve 2\'nin ortak katı (30) küçüktür ve bölme yapmaya gerek kalmaz. Ondalık yöntemi her zaman çalışır ama devirli sonuçlar uğraştırabilir.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-56', sayfalar: [56], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 15: Suya atlama',
    giris: "Sayfa 56'da üç sporcunun suya atladığı yükseklikleri ve ulaştıkları derinlikleri gösteren rasyonel sayıları sıralıyoruz. Pozitif ve negatif sayıları birlikte sıralarken hangi stratejinin işe yaradığını açıklıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 15', baslik: 'Atlama ve derinlik', sayfa: 56,
      sorular: [
        { no: 'a', soru: 'Atlanan konumlar 10/7, 15/11, 5/3: küçükten büyüğe sıralayıp stratejinizi açıklayınız.',
          cevap: '<strong>15/11 (Sinem) &lt; 10/7 (Funda) &lt; 5/3 (Merve)</strong>',
          aciklama: 'Üçü de 1 ile 2 arasındadır. Tam kısımları ayırırsak 1 4/11, 1 3/7, 1 2/3 olur. 4/11 ≈ 0,36; 3/7 ≈ 0,43; 2/3 ≈ 0,67 karşılaştırılır.' },
        { no: 'b', soru: 'Ulaşılan derinlikler −3/8, −5/12, −11/24: küçükten büyüğe sıralayınız.',
          cevap: '<strong>−11/24 (Merve) &lt; −5/12 (Sinem) &lt; −3/8 (Funda)</strong>',
          aciklama: 'Paydalar 24\'te eşitlenir: −9/24, −10/24, −11/24. Negatiflerde payı büyük olan daha küçüktür.' },
        { no: 'c', soru: 'Tablodaki tüm sayıları küçükten büyüğe sıralayınız.',
          cevap: '<strong>−11/24 &lt; −5/12 &lt; −3/8 &lt; 15/11 &lt; 10/7 &lt; 5/3</strong>',
          aciklama: 'Negatif sayıların hepsi pozitiflerden küçüktür, bu yüzden iki grup ayrı ayrı sıralanıp yan yana yazılır.' },
        { no: 'Düşünelim', soru: '7/35, 13/39, 11/44 sayılarını kolayca sıralamak için hangi strateji izlenmeli?',
          cevap: 'Önce <strong>sadeleştirmek</strong>: 7/35 = 1/5, 13/39 = 1/3, 11/44 = 1/4. Payları eşit (1) olduğundan: <strong>7/35 &lt; 11/44 &lt; 13/39</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-57', sayfalar: [57], guncelleme: G,
    konu: 'Uygulayalım 24 ve 25: Karşılaştırma stratejileri',
    giris: "Sayfa 57'de tam kısımları aynı olan negatif kesirleri sıralıyor, ardından on dört karşılaştırmada <, > ve = sembollerini kullanıyoruz. Son soruda eşitsizlikleri sağlayan en büyük tam sayıları buluyoruz.",
    konuOzeti: [
      'Karşılaştırmayı kolaylaştıran ipuçları: işaret (pozitif/negatif), tam kısımların farkı, 0, 1/2 ve 1\'e yakınlık, eşit pay ya da payda, ondalık gösterim.',
    ],
    etkinlikler: [
      { tur: 'Uygulayalım 24', baslik: 'Tam kısmı aynı negatif sayılar', sayfa: 57,
        sorular: [
          { no: '1', soru: '−11/3, −73/20, −40/11 sayılarını büyükten küçüğe sıralayınız ve stratejinizi açıklayınız.',
            cevap: '<strong>−40/11 &gt; −73/20 &gt; −11/3</strong>',
            aciklama: `Üçünün de tam kısmı −3: −3 2/3, −3 13/20, −3 7/11. Kesir kısımlarını ondalığa çeviririz: 7/11 = 0,${d('63')}; 13/20 = 0,65; 2/3 = 0,${d('6')}. Kesir kısmı küçük olan negatif sayı 0\'a daha yakın, yani daha büyüktür.` },
        ] },
      { tur: 'Uygulayalım 25', baslik: 'Sembollerle karşılaştırma', sayfa: 57,
        sorular: [
          { no: '1', soru: 'Boşluklara <, > veya = yazınız.',
            cevap: `<ul>
<li>a) −16/3 <strong>&lt;</strong> −5 (−5,33 &lt; −5)</li>
<li>b) −20/2 <strong>&lt;</strong> −16/4 (−10 &lt; −4)</li>
<li>c) 9/12 <strong>&gt;</strong> 8/12</li>
<li>ç) 35/3 <strong>&gt;</strong> 22/5 (11,6… &gt; 4,4)</li>
<li>d) 3 <strong>&lt;</strong> 7/2 (3 &lt; 3,5)</li>
<li>e) −5 1/3 <strong>&gt;</strong> −9 6/7</li>
<li>f) 15/23 <strong>&lt;</strong> 15/17</li>
<li>g) −1/5 <strong>&lt;</strong> 11/2</li>
<li>ğ) 11/8 <strong>&gt;</strong> |−11/9|</li>
<li>h) 3/25 <strong>&lt;</strong> 8/25</li>
<li>ı) −3/7 <strong>&lt;</strong> 6/7</li>
<li>i) −5/12 <strong>&lt;</strong> −3/8 (−10/24 &lt; −9/24)</li>
<li>j) −9/3 <strong>=</strong> −3</li>
<li>k) 8/28 <strong>&lt;</strong> 12/21 (2/7 &lt; 4/7)</li>
<li>l) −10/14 <strong>&gt;</strong> −10/6</li>
<li>m) −2/17 <strong>&gt;</strong> −3/13</li>
</ul>`,
            aciklama: 'Payları eşit pozitif kesirlerde paydası küçük olan büyüktür (15/17 &gt; 15/23, 11/8 &gt; 11/9). Negatiflerde bu durum tersine döner (−10/14 &gt; −10/6). m şıkkında −2/17 ≈ −0,12 ve −3/13 ≈ −0,23 olduğu için −2/17 daha büyüktür.' },
          { no: '2', soru: 'Harflerin yerine gelebilecek en büyük tam sayılar: 23/7 > 3 a/7; 25/15 > b/30; 4/c > 0,8.',
            cevap: `<ul>
<li>a) 23/7 = 3 2/7 olduğundan a &lt; 2 → <strong>a = 1</strong></li>
<li>b) 25/15 = 50/30 olduğundan b &lt; 50 → <strong>b = 49</strong></li>
<li>c) 0,8 = 4/5 olduğundan 4/c &gt; 4/5 için c &lt; 5 → <strong>c = 4</strong></li>
</ul>`,
            aciklama: 'c şıkkında c negatif olursa 4/c negatif olur ve 0,8\'den büyük olamaz; bu yüzden c pozitif ve 5\'ten küçük olmalı.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-58', sayfalar: [58], guncelleme: G,
    konu: 'Uygulayalım 26-27 ve Düşün-Tartış-Açıkla 16',
    giris: "Sayfa 58'de altı grup rasyonel sayıyı uygun stratejiyle sıralıyoruz. Düşün-Tartış-Açıkla 16'da 3/4, 4/5, 5/6 gibi sayıları bütüne yakınlıklarına göre, Uygulayalım 27'de ise 99/100 gibi 1'e çok yakın sayıları karşılaştırıyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 26', baslik: 'Strateji seçerek sıralama', sayfa: 58,
        sorular: [
          { no: 'a', soru: '9/7, 5/12, 2/3', cevap: '<strong>5/12 &lt; 2/3 &lt; 9/7</strong>', aciklama: '5/12 yarımdan küçük, 2/3 yarımdan büyük, 9/7 ise 1\'den büyüktür.' },
          { no: 'b', soru: '−11/7, 4/7, 10/21', cevap: '<strong>−11/7 &lt; 10/21 &lt; 4/7</strong>', aciklama: 'Tek negatif sayı en küçüktür. 4/7 = 12/21 olduğundan 10/21 &lt; 12/21.' },
          { no: 'c', soru: '−3/10, −1/10, −8/10', cevap: '<strong>−8/10 &lt; −3/10 &lt; −1/10</strong>', aciklama: 'Paydalar eşit; negatiflerde payı büyük olan küçüktür.' },
          { no: 'ç', soru: '−6/2, −6/7, −6/5', cevap: '<strong>−6/2 &lt; −6/5 &lt; −6/7</strong>', aciklama: 'Paylar eşit: pozitifte paydası küçük olan büyük olurdu, negatifte paydası küçük olan en küçüktür (−3 &lt; −1,2 &lt; −0,86).' },
          { no: 'd', soru: '6/11, 3/5, 5/9', cevap: '<strong>6/11 &lt; 5/9 &lt; 3/5</strong>', aciklama: 'Ondalığa çevirince: 6/11 ≈ 0,545; 5/9 ≈ 0,556; 3/5 = 0,6.' },
          { no: 'e', soru: '−7/6, −11/9, −20/18', cevap: '<strong>−11/9 &lt; −7/6 &lt; −20/18</strong>', aciklama: 'Paydalar 18\'de eşitlenir: −21/18, −22/18, −20/18.' },
        ] },
      { tur: 'Düşün-Tartış-Açıkla 16', baslik: 'Şekillerden rasyonel sayı', sayfa: 58,
        sorular: [
          { no: 'a', soru: 'Kare (3), beşgen (4), altıgen (5) için iç sayı / kenar sayısı kesirlerini yazıp küçükten büyüğe sıralayınız.',
            cevap: 'Kesirler: <strong>3/4, 4/5, 5/6</strong>. Sıralama: <strong>3/4 &lt; 4/5 &lt; 5/6</strong>.',
            aciklama: 'Bütüne kalan eksik parçalar 1/4, 1/5, 1/6\'dır. Eksik parça küçüldükçe sayı 1\'e yaklaşır, yani büyür.' },
          { no: 'b', soru: 'İçinde −3, −4, −5 yazan şekiller için kesirleri sayı doğrusunda gösterip sıralayınız.',
            cevap: 'Kesirler: −3/4, −4/5, −5/6. Sıralama: <strong>−5/6 &lt; −4/5 &lt; −3/4</strong>.',
            aciklama: 'Hepsi −1\'e yakındır. −1\'e en yakın olan (−5/6) en küçüktür.',
            cizim: { min: -1, max: 0, adim: 0.25, isaretler: [{ deger: -5 / 6, etiket: '−5/6' }, { deger: -0.75, etiket: '−3/4' }] } },
        ] },
      { tur: 'Uygulayalım 27', baslik: '1\'e çok yakın sayılar', sayfa: 58,
        sorular: [
          { no: 'a', soru: '99/100, 100/101, 101/102 sayılarını büyükten küçüğe sıralayınız.',
            cevap: '<strong>101/102 &gt; 100/101 &gt; 99/100</strong>',
            aciklama: 'Her biri 1\'den sırasıyla 1/100, 1/101, 1/102 eksiktir. Eksik parça en küçük olan 101/102, 1\'e en yakındır.' },
          { no: 'b', soru: '−99/100, −100/101, −101/102 sayılarını büyükten küçüğe sıralayınız.',
            cevap: '<strong>−99/100 &gt; −100/101 &gt; −101/102</strong>',
            aciklama: 'Negatiflerde sıralama tersine döner: −1\'e en uzak olan (0\'a en yakın) en büyüktür.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-59', sayfalar: [59], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 17: İki sayı arasındaki sayılar',
    giris: "Sayfa 59'da iki tam sayı arasında sınırlı sayıda tam sayı olduğunu, ama iki rasyonel sayı arasında her zaman başka bir rasyonel sayı bulunduğunu adım adım keşfediyoruz. Orta noktayı bulmak için aralığı daha fazla eş parçaya bölüyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 17', baslik: 'Aradaki rasyonel sayılar', sayfa: 59,
      sorular: [
        { no: 'a', soru: '−4 ile −1 arasında kaç tam sayı vardır?',
          cevap: '<strong>2</strong> tam sayı: −3 ve −2.' },
        { no: 'b', soru: '−1 ile 0 arasında kaç tam sayı vardır?',
          cevap: '<strong>Hiç (0)</strong>. −1 ve 0 ardışık tam sayılardır.' },
        { no: 'c', soru: 'Adımları uygulayınız: −3/5 ile −2/5 arasında sayı var mı, orta noktası nedir, bu noktayla −2/5\'in ortası nedir?',
          cevap: `1. adım: Evet, aralarında başka rasyonel sayılar vardır.<br>2. adım: −1 ile 0 arası <strong>10</strong> eş parçaya bölünür; −3/5 = −6/10 ile −2/5 = −4/10\'un ortası <strong>−5/10 = −1/2</strong>.<br>3. adım: −1 ile 0 arası <strong>20</strong> eş parçaya bölünür; −10/20 ile −8/20\'nin ortası <strong>−9/20</strong>.`,
          cizim: { min: -1, max: 0, adim: 0.1, isaretler: [{ deger: -0.6, etiket: '−3/5' }, { deger: -0.5, etiket: '−1/2' }, { deger: -0.45, etiket: '−9/20' }, { deger: -0.4, etiket: '−2/5' }] } },
        { no: 'ç', soru: 'İki rasyonel sayı arasındaki bir sayıyı sayı doğrusu kullanmadan nasıl bulursunuz? Daha fazla sayı için ne yaparsınız?',
          cevap: 'İki sayıyı <strong>toplayıp 2\'ye bölerek</strong> tam ortadaki sayı bulunur. Daha fazla sayı için paydaları <strong>10, 100 gibi sayılarla genişletip</strong> aradaki payları yazabiliriz.',
          aciklama: 'Örneğin −6/10 ile −4/10 arasında yalnızca −5/10 var gibi görünür; −60/100 ile −40/100 yazınca arada 19 sayı ortaya çıkar.' },
        { no: 'd', soru: 'İki rasyonel sayı arasında daima başka bir rasyonel sayı bulunur mu? Genellemenizi yazınız.',
          cevap: '<strong>Evet.</strong> Farklı iki rasyonel sayı arasında her zaman başka bir rasyonel sayı vardır; bu işlem sonsuza kadar tekrarlanabildiği için aralarında <strong>sonsuz sayıda</strong> rasyonel sayı bulunur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-60', sayfalar: [60], guncelleme: G,
    konu: 'Uygulayalım 28 ve Neler Öğrendik? eşleştirme',
    giris: "Sayfa 60'ta 1/3 ile 3/4 arasına beş farklı rasyonel sayı yazıyor ve bir kesrin iki sayı arasında kalması için payın alabileceği değerleri buluyoruz. Neler Öğrendik bölümünde sözel ifadeleri doğru tam sayılarla eşleştiriyoruz.",
    konuOzeti: ['Herhangi iki rasyonel sayı arasında en az bir (aslında sonsuz sayıda) rasyonel sayı bulunur.'],
    etkinlikler: [
      { tur: 'Uygulayalım 28', baslik: 'Aradaki rasyonel sayılar', sayfa: 60,
        sorular: [
          { no: '1', soru: '1/3 ile 3/4 arasında en az beş farklı rasyonel sayı yazınız.',
            cevap: 'Paydalar 24\'te eşitlenir: 1/3 = 8/24, 3/4 = 18/24. Aradaki sayılardan beşi: <strong>9/24, 10/24, 12/24, 14/24, 16/24</strong> (3/8, 5/12, 1/2, 7/12, 2/3).',
            aciklama: '8/24 ile 18/24 arasında 9/24\'ten 17/24\'e kadar dokuz sayı vardır; herhangi beşi doğru cevaptır.', ornekCevap: true },
          { no: '2', soru: '−■/48 sayısı −3/16 ile −1/8 arasındaysa ■ yerine hangi tam sayılar gelebilir?',
            cevap: '<strong>■ = 7 veya 8</strong>',
            aciklama: 'Paydalar 48\'de eşitlenir: −3/16 = −9/48, −1/8 = −6/48. −9/48 &lt; −■/48 &lt; −6/48 olması için 6 &lt; ■ &lt; 9 olmalıdır.' },
        ] },
      { tur: 'Neler Öğrendik?', baslik: 'Sözel ifadeleri eşleştirme (1)', sayfa: 60,
        sorular: [
          { no: '1', soru: 'Sözel ifadeleri verilen tam sayılarla eşleştiriniz.',
            cevap: `<ul>
<li>1) İki basamaklı en büyük negatif tam sayı: <strong>g) −10</strong> (örnek)</li>
<li>2) İki basamaklı en küçük tam sayı: <strong>ç) −99</strong></li>
<li>3) Bir basamaklı en büyük negatif tam sayı: <strong>i) −1</strong></li>
<li>4) Bir basamaklı en büyük çift tam sayı: <strong>c) 8</strong></li>
<li>5) En küçük pozitif tam sayı: <strong>a) 1</strong></li>
<li>6) −60'tan küçük en büyük çift tam sayı: <strong>d) −62</strong></li>
<li>7) Rakamları farklı iki basamaklı en küçük tam sayı: <strong>l) −98</strong></li>
<li>8) Mutlak değeri 8 olan negatif tam sayı: <strong>m) −8</strong></li>
<li>9) −7/3'ten küçük en büyük tam sayı: <strong>e) −3</strong></li>
<li>10) 15/4'ten büyük en küçük tam sayı: <strong>h) 4</strong></li>
<li>11) 25/2'den küçük en büyük tam sayı: <strong>b) 12</strong></li>
<li>12) −46/3'ten büyük en küçük tam sayı: <strong>k) −15</strong></li>
</ul>`,
            aciklama: 'Kesirli olanlarda önce ondalığa çeviririz: −7/3 ≈ −2,33; 15/4 = 3,75; 25/2 = 12,5; −46/3 ≈ −15,33. f) 0, ğ) −58, ı) 10 ve j) −9 seçenekleri hiçbir ifadeyle eşleşmez.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-61', sayfalar: [61], guncelleme: G,
    konu: 'Neler Öğrendik? Karşılaştırma ve sıralama soruları (2-5)',
    giris: "Sayfa 61, karşılaştırma ve sıralama bölümünün değerlendirmesini tamamlıyor. Çubuk uzunluklarından bilinmeyen payı, antifrizin donduğu sıcaklıkları, ısı akışının yönünü ve fanuslardaki toplarla oluşan rasyonel sayıların sıralamasını buluyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Değerlendirme soruları (2-5)', sayfa: 61,
      sorular: [
        { no: '2', soru: 'En uzun çubuk 3/5 m, en kısa çubuk 1/3 m, mor çubuk ■/15 m ise ■ yerine hangi tam sayılar gelebilir?',
          cevap: '<strong>■ = 6, 7 veya 8</strong>',
          aciklama: 'Paydalar 15\'te eşitlenir: 1/3 = 5/15, 3/5 = 9/15. Mor çubuk ikisinin arasında olduğundan 5 &lt; ■ &lt; 9.' },
        { no: '3', soru: 'Donma noktası −36,8 °C olan antifrizin etkili olmadığı sıcaklıklara iki tam sayı örneği veriniz.',
          cevap: 'Örnek: <strong>−37 °C ve −40 °C</strong>. −36,8\'den küçük her tam sayı doğrudur.',
          aciklama: 'Antifriz −36,8 °C\'nin altında donar; bu sıcaklıklar sayı doğrusunda −36,8\'in solundadır.', ornekCevap: true },
        { no: '4', soru: 'Isı sıcak maddeden soğuk maddeye akar. Hangi seçenekte ısı akışının yönü yanlış gösterilmiştir?',
          cevap: '<strong>D</strong> seçeneği.',
          aciklama: 'D\'de kardan adam −3 °C, buz sarkıtı −7 °C\'dir. −3 &gt; −7 olduğundan ısı kardan adamdan buz sarkıtına akmalı, ama ok ters yöndedir. A\'da −14 &gt; −18, B\'de 48 &gt; −3, C\'de 18 &gt; 4 olduğundan oklar doğrudur.' },
        { no: '5', soru: 'Birinci fanustaki (−8, −5, −2) toplar paya, ikinci fanustaki (3, 5) toplar paydaya yazılırsa elde edilebilecek sayıları küçükten büyüğe sıralayınız.',
          cevap: 'Altı sayı oluşur: −8/3, −5/3, −2/3, −8/5, −5/5 (= −1), −2/5.<br>Sıralama: <strong>−8/3 &lt; −5/3 &lt; −8/5 &lt; −1 &lt; −2/3 &lt; −2/5</strong>',
          aciklama: 'Ondalık karşılıkları: −2,67; −1,67; −1,6; −1; −0,67; −0,4. −5/3 ile −8/5 birbirine çok yakındır: 15\'lik paydayla −25/15 &lt; −24/15.' },
      ],
    }],
  },
];
