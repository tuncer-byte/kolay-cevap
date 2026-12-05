import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 2. Tema: hacmi eş nesnelerle yorumlama, dikdörtgenler prizmasının
 * hacim bağıntısı, hacim ölçme birimleri (sayfa 136-147). Küp sayıları PDF vektörlerinden sayıldı.
 */
const G = '2026-12-05';

export const sayfalar136_147: CevapSayfasi[] = [
  {
    slug: 'sayfa-136', sayfalar: [136], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 6: Denge oyunu kutularının kapasitesi',
    giris: "Sayfa 136'da Ali ile Filiz'in ahşap denge oyunu parçalarını kutulara dizme biçimlerini inceliyor, kutulara sığan parça sayısından hangi kutunun kapasitesinin daha büyük olduğunu buluyoruz.",
    konuOzeti: ['Bir cismin uzayda kapladığı yere o cismin hacmi denir.', 'Bir kutuyu boşluk kalmadan dolduran eş nesnelerin sayısı, kutunun hacmini o nesne cinsinden verir.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 6', baslik: 'Ahşap denge oyunu', sayfa: 136,
      sorular: [
        { no: '1', soru: 'Kutuların kapasiteleri ile yerleştirilen parça sayıları arasındaki ilişkiyi açıklayınız; kapasitesi fazla olan kutuyu yazınız.',
          cevap: 'Parçalar eş olduğundan kutuya sığan parça sayısı arttıkça kutunun kapasitesi de artar. Ali\'nin kutusuna 4 · 10 = <strong>40</strong>, Filiz\'in kutusuna 3 · 13 = <strong>39</strong> parça girer. <strong>Ali\'nin kutusunun</strong> kapasitesi daha fazladır.',
          aciklama: 'Ali her katta 4 parçayı 3 cm\'lik yüzleri yan yana gelecek biçimde dizer: 12 cm × 12 cm\'lik kat, 4 cm kalınlıkta; 10 kat → 40 cm yükseklik. Filiz her katta 3 parçayı 4 cm\'lik yüzleri yan yana dizer: yine 12 cm × 12 cm, 3 cm kalınlıkta; 13 kat → 39 cm. Tabanları aynı olduğundan yüksek olan, yani Ali\'nin yapısı daha fazla yer kaplar.' },
      ],
    }],
  },
  {
    slug: 'sayfa-137', sayfalar: [137], guncelleme: G,
    konu: 'Neler Öğrendik? Birim küplerle hacim, ilaç rafı',
    giris: "Sayfa 137'de dört prizmanın hacmini birim küplerle buluyor, 2 birimlik eş küplerle doldurulan prizmanın olası ayrıtlarını hesaplıyor ve ilaç kutularıyla dolu rafın kapasitesini yorumluyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Hacmi eş nesnelerle yorumlama', sayfa: 137,
      sorular: [
        { no: '1a', soru: 'Mavi küplerle başlanmış prizmanın hacmi kaç br³\'tür?', cevap: '<strong>36 br³</strong>',
          aciklama: 'Tabanda 6 · 2 = 12 birim küp var; köşedeki sütun prizmanın 3 kat yüksekliğinde olduğunu gösteriyor: 12 · 3 = 36.' },
        { no: '1b', soru: 'Turuncu küplerle başlanmış prizmanın hacmi kaç br³\'tür?', cevap: '<strong>32 br³</strong>',
          aciklama: 'Taban 4 · 4 = 16 birim küp; köşedeki sütun 2 kat: 16 · 2 = 32.' },
        { no: '1c', soru: 'Yeşil küplerle başlanmış prizmanın hacmi kaç br³\'tür?', cevap: '<strong>64 br³</strong>',
          aciklama: 'Taban 4 · 4 = 16 birim küp; sütun 4 kat: 16 · 4 = 64.' },
        { no: '1ç', soru: 'Pembe küplerle başlanmış prizmanın hacmi kaç br³\'tür?', cevap: '<strong>36 br³</strong>',
          aciklama: 'Taban 3 · 3 = 9 birim küp; sütun 4 kat: 9 · 4 = 36.' },
        { no: '2', soru: 'Ayrıtı 2 birim olan 10 eş küple tam dolan prizmanın hacmini ve olası ayrıt uzunluklarını bulunuz.',
          cevap: 'Hacim <strong>80 br³</strong>. Olası ayrıtlar: <strong>2 br, 2 br, 20 br</strong> veya <strong>2 br, 4 br, 10 br</strong>.',
          aciklama: 'Bir küpün hacmi 2 · 2 · 2 = 8 br³, 10 küp 80 br³. Küpler boşluksuz dizildiği için her ayrıt 2\'nin katıdır. Her yöndeki küp sayılarının çarpımı 10 olmalı: 1 · 1 · 10 → 2, 2, 20 ve 1 · 2 · 5 → 2, 4, 10.' },
        { no: '3a', soru: 'Rafın kapasitesini, yerleştirilebilecek en fazla ilaç kutusu sayısına göre yazınız.',
          cevap: 'Rafın kapasitesi <strong>36 ilaç kutusu</strong>dur.',
          aciklama: 'Önden bakınca 6 sütun ve 3 sıra (18 kutu), derinlikte 2 kutu var: 6 · 3 · 2 = 36.' },
        { no: '3b', soru: 'Kutular 3 cm × 3 cm × 5 cm ise rafın ayrıt uzunlukları ne olabilir?',
          cevap: 'Şekildeki dizilişte raf <strong>18 cm × 6 cm × 15 cm</strong>\'dir (genişlik × derinlik × yükseklik).',
          aciklama: 'Kutu dik durduğunda eni ve derinliği 3 cm, boyu 5 cm: genişlik 6 · 3 = 18, derinlik 2 · 3 = 6, yükseklik 3 · 5 = 15 cm. Kutular yatırılırsa 5 cm\'lik ayrıt başka yöne gelir; örneğin 30 cm × 6 cm × 9 cm veya 18 cm × 10 cm × 9 cm de olabilir. Hepsinin hacmi 1620 cm³ = 36 · 45 cm³\'tür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-138', sayfalar: [138], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 7 ve Uygulayalım 2: Birim küp ve hacim',
    giris: "Sayfa 138'de cam kabın farklı nesnelerle doldurulduğunda neden farklı sonuçlar çıktığını tartışıyor, birim küp kavramını öğreniyor ve iki prizmanın hacmini birim küp cinsinden buluyoruz.",
    konuOzeti: ['Ayrıtlarının her biri 1 birim olan küpe birim küp denir.', 'Prizmayı boşluksuz dolduran birim küplerin sayısı, prizmanın birim küp cinsinden hacmidir.'],
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 7', baslik: 'Cam kabı doldurmak', sayfa: 138,
        sorular: [
          { no: 'a', soru: 'Farklı nesneler kullanıldığında farklı sonuçlar bulunmasının sebebi nedir?',
            cevap: 'Kullanılan nesnelerin <strong>büyüklükleri farklıdır</strong>; büyük kutulardan az, küçük küplerden çok sayıda sığar. Ayrıca dikdörtgen kutular kabı tam dolduramaz, aralarda boşluk kalır.' },
          { no: 'b', soru: 'Hangi nesne daha uygun birimdir?',
            cevap: '<strong>Küp şeklindeki kutular</strong> daha uygundur; kabı hiç boşluk bırakmadan doldurdukları için hacmi doğru ölçerler.' },
        ] },
      { tur: 'Uygulayalım 2', baslik: 'Birim küplerle hacim', sayfa: 138,
        sorular: [
          { no: 'a', soru: '6 br, 4 br ve 5 br ayrıtlı prizmanın hacmi kaç birim küptür?', cevap: '<strong>120 birim küp</strong>',
            aciklama: 'Tabana 6 · 4 = 24 birim küp sığar, 5 kat olur: 24 · 5 = 120.' },
          { no: 'b', soru: '10 br, 8 br ve 5 br ayrıtlı prizmanın hacmi kaç birim küptür?', cevap: '<strong>400 birim küp</strong>',
            aciklama: 'Tabana 10 · 8 = 80 birim küp sığar, 5 kat olur: 80 · 5 = 400.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-139', sayfalar: [139], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 8: Katmanlarla birim küp sayma',
    giris: "Sayfa 139'da Ahmet, Ceren ve Mehmet'in 5 × 2 × 3'lük prizmayı farklı katmanlarla doldurma yöntemlerini karşılaştırıyor, tabloları dolduruyor ve hacmin ayrıt uzunluklarının çarpımı olduğunu buluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 8', baslik: 'Üç farklı yöntem', sayfa: 139,
      sorular: [
        { no: '1', soru: 'Ahmet\'in yönteminde prizmada toplam kaç katman olur?', cevap: '<strong>3 katman</strong>',
          aciklama: 'Tabandaki katmanda 5 · 2 = 10 küp var; prizma 3 birim yüksekliğinde olduğundan 3 katman gerekir.' },
        { no: '2', soru: 'Tabloyu doldurunuz. Birim küp sayısı yönteme göre değişir mi?',
          cevap: `<ul>
<li>1. Yöntem (Ahmet): 10 küp, 3 katman, toplam 30</li>
<li>2. Yöntem (Ceren): <strong>6</strong> küp, <strong>5</strong> katman, toplam <strong>30</strong></li>
<li>3. Yöntem (Mehmet): <strong>15</strong> küp, <strong>2</strong> katman, toplam <strong>30</strong></li>
</ul><strong>Değişmez</strong>; hangi yüzden başlanırsa başlansın prizmaya 30 birim küp sığar.`,
          aciklama: 'Ceren yan yüze 2 · 3 = 6 küp dizer, uzunluk boyunca 5 katman olur. Mehmet ön yüze 5 · 3 = 15 küp dizer, derinlik boyunca 2 katman olur.' },
        { no: '3', soru: 'Birim küp sayısına küpleri saymadan nasıl ulaşılır?',
          cevap: 'Bir katmandaki küp sayısı (iki dik ayrıtın çarpımı) bulunur ve <strong>katman sayısıyla çarpılır</strong>. Yani üç ayrıt uzunluğu çarpılır.' },
        { no: '4', soru: 'Tabloyu doldurup hacmi ayrıt uzunluklarıyla ifade ediniz.',
          cevap: `<ul>
<li>Ahmet: 5, 2, 3 → 30</li>
<li>Ceren: <strong>2, 3, 5 → 30</strong></li>
<li>Mehmet: <strong>5, 3, 2 → 30</strong></li>
</ul>Dikdörtgenler prizmasının hacmi = <strong>üç ayrıt uzunluğunun çarpımı</strong> (a · b · c).` },
      ],
    }],
  },
  {
    slug: 'sayfa-140', sayfalar: [140], guncelleme: G,
    konu: 'Dikdörtgenler prizmasının hacim bağıntısı (taban alanı × yükseklik)',
    giris: "Sayfa 140'ta çok sayıda birim küpten oluşan prizmanın hacmini saymadan nasıl bulacağımızı açıklıyor, hacim = taban alanı × yükseklik bağıntısını ve birim küplerin uzunluk ile alan hakkında verdiği bilgiyi yorumluyoruz.",
    konuOzeti: ['Dikdörtgenler prizmasının hacmi = (tabana ait iki dik ayrıtın çarpımı) × yükseklik = taban alanı × yükseklik.', 'Hangi yüz taban seçilirse seçilsin sonuç değişmez: (a · b) · c = (b · c) · a = (a · c) · b.'],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Hacim bağıntısı', sayfa: 140,
      sorular: [
        { no: '5', soru: 'Birim küpleri saymak zor olduğunda prizmanın hacmini ayrıt uzunluklarıyla nasıl hesaplarsınız?',
          cevap: 'Bir ayrıt boyunca, ona dik ikinci ayrıt boyunca ve yükseklik boyunca kaç birim küp olduğu bulunur; bu üç sayı <strong>çarpılır</strong>. Önce tabandaki iki ayrıt çarpılarak taban alanı, sonra taban alanı yükseklikle çarpılarak hacim bulunur.' },
        { no: 'Düşün', soru: 'Birim küpler uzunluk ve alan ölçmede kullanılmadığı hâlde bu ölçüler hakkında nasıl bilgi verir?',
          cevap: 'Bir ayrıt boyunca dizilen küp sayısı o ayrıtın <strong>kaç birim uzunlukta</strong> olduğunu gösterir. Tabandaki bir katmandaki küp sayısı da tabanın <strong>kaç birimkare</strong> olduğunu gösterir, çünkü her küpün alt yüzü 1 birimkaredir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-141', sayfalar: [141], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 5 ve 6: 18 küple prizmalar, eşit hacimli yapılar',
    giris: "Sayfa 141'de 18 eş küple kurulabilecek bütün dikdörtgenler prizmalarını buluyor ve önden-üstten görünümü verilen üç yapının her birinin kaç küpten oluştuğunu belirliyoruz.",
    etkinlikler: [
      { tur: 'Katıl-Uygula-Keşfet 5', baslik: '18 eş küple prizmalar', sayfa: 141,
        sorular: [
          { no: 'a', soru: '18 eş küple kaç farklı dikdörtgenler prizması elde edilir? Ayrıtları nelerdir?',
            cevap: '<strong>4 farklı</strong> prizma: 1 × 1 × 18, 1 × 2 × 9, 1 × 3 × 6 ve 2 × 3 × 3.',
            aciklama: 'Çarpımı 18 olan üç doğal sayı aranır (sıralama farkı aynı prizmayı verir).' },
          { no: 'b', soru: 'Şekilleri farklı prizmaların hacimleri değişir mi?',
            cevap: '<strong>Değişmez.</strong> Hepsi aynı 18 eş küpten oluştuğu için hacimleri 18 birim küptür; değişen yalnızca görünüşleridir.' },
        ] },
      { tur: 'Katıl-Uygula-Keşfet 6', baslik: 'Eşit hacimli yapılar', sayfa: 141,
        sorular: [
          { no: 'a', soru: 'Yapıların kaçar eş küpten oluştuğunu belirleyiniz.',
            cevap: 'Üç yapı da <strong>18 küpten</strong> oluşur.',
            aciklama: `<ul>
<li>1. yapı: Önden 3 × 2, üstten 3 × 3. Dikdörtgenler prizması olabilecek tek yapı budur: 3 · 3 · 2 = 18.</li>
<li>3. yapı: Üstten 9 sütun, önden her sütun 4 kat. Her sıra için en az bir 4'lük kule gerekir; en az 3 · 4 + 6 · 1 = 18 küp. Hacimler eşit olduğu için tam 18 küptür.</li>
<li>2. yapı: Önden 3 × 3, üstten 3 × 3; 18 küple kurulabilir (ör. arka sıra 3 kat, orta sıra 2 kat, ön sıra 1 kat).</li>
</ul>` },
          { no: 'b', soru: 'Yapıları kurup eşit hacimleri hakkındaki düşüncelerinizi açıklayınız.', ornekCevap: true,
            cevap: 'Yapıların görünümleri farklı olsa da hepsi aynı sayıda eş küpten oluştuğu için hacimleri eşittir. Hacim, cismin biçimine değil, kapladığı birim küp sayısına bağlıdır.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-142', sayfalar: [142], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 9: Kare prizma ve küpün hacmi',
    giris: "Sayfa 142'de Doruk'un kare prizma ve Emel'in küp biçimindeki yapılarının hacmini buluyor, dikdörtgenler prizmasının hacim bağıntısının bu özel prizmalar için de geçerli olduğunu görüyoruz.",
    konuOzeti: ['Kare prizma ve küp, dikdörtgenler prizmasının özel hâlleridir; hacimleri taban alanı × yükseklik ile bulunur.', 'Üç uzunluk çarpıldığı için hacim br³ ile gösterilir: br · br · br = br³.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 9', baslik: 'Emel ve Doruk\'un yapıları', sayfa: 142,
      sorular: [
        { no: '1', soru: 'Emel ve Doruk\'un yapılarının hacimlerini bulunuz.',
          cevap: 'Doruk (kare prizma): <strong>45 birim küp</strong>. Emel (küp): <strong>27 birim küp</strong>.',
          aciklama: 'Doruk: taban 3 · 3 = 9, yükseklik 5 kat → 9 · 5 = 45. Emel: 3 · 3 · 3 = 27.' },
        { no: '2', soru: 'Kare prizma ve küpün hacmi için dikdörtgenler prizmasının hacim bağıntısı kullanılabilir mi?',
          cevap: '<strong>Evet.</strong> Kare prizma ve küpün bütün yüzleri dikdörtgendir (kare de bir dikdörtgendir), yani ikisi de dikdörtgenler prizmasıdır. Hacimleri taban alanı × yükseklik ile bulunur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-143', sayfalar: [143], guncelleme: G,
    konu: 'Neler Öğrendik? Hacim hesapları, D/Y, kesilen prizma',
    giris: "Sayfa 143'te üç prizmanın hacmini buluyor, ayrıtlar büyüyünce hacmin nasıl değiştiğine dair beş ifadeyi değerlendiriyor ve köşesinden parça kesilen prizmada kesilen parçanın olası ayrıtlarını hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Hacim bağıntısı', sayfa: 143,
      sorular: [
        { no: '1a', soru: 'Ayrıtları 20 br, 20 br, 20 br olan küpün hacmi?', cevap: '<strong>8000 br³</strong>', aciklama: '20 · 20 · 20 = 8000.' },
        { no: '1b', soru: 'Ayrıtları 30 br, 22 br, 45 br olan prizmanın hacmi?', cevap: '<strong>29 700 br³</strong>', aciklama: '30 · 22 = 660; 660 · 45 = 29 700.' },
        { no: '1c', soru: 'Ayrıtları 25 br, 25 br, 80 br olan kare prizmanın hacmi?', cevap: '<strong>50 000 br³</strong>', aciklama: '25 · 25 = 625; 625 · 80 = 50 000.' },
        { no: '2a', soru: 'Yükseklik 2 katına çıkarsa hacim de 2 katına çıkar.', cevap: '<strong>D</strong>', aciklama: 'a · b · (2c) = 2 · (a · b · c).' },
        { no: '2b', soru: 'Kare prizmanın iki dik ayrıtı 2 katına çıkarsa hacim 2 katına çıkar.', cevap: '<strong>Y</strong>',
          aciklama: 'İki ayrıt 2 katına çıkarsa hacim 2 · 2 = 4 katına çıkar.' },
        { no: '2c', soru: 'Küpün her ayrıtı 3 katına çıkarsa hacim 3 katına çıkar.', cevap: '<strong>Y</strong>', aciklama: '3 · 3 · 3 = 27 katına çıkar.' },
        { no: '2ç', soru: 'Her ayrıt 2 katına çıkarsa hacim 8 katına çıkar.', cevap: '<strong>D</strong>', aciklama: '2 · 2 · 2 = 8.' },
        { no: '2d', soru: 'Bir taban ayrıtı 2 katına çıkıp yükseklik yarıya inerse hacim değişmez.', cevap: '<strong>D</strong>', aciklama: '(2a) · b · (c ÷ 2) = a · b · c.' },
        { no: '3', soru: '8 br, 7 br, 5 br ayrıtlı prizmadan kesilen parçadan sonra kalan hacim 244 br³ ise kesilen prizmanın ayrıtları ne olabilir?',
          cevap: `Kesilen parçanın hacmi <strong>36 br³</strong>. Olası ayrıtlar:
<ul><li><strong>1 br, 6 br, 6 br</strong></li><li><strong>2 br, 3 br, 6 br</strong></li><li><strong>3 br, 3 br, 4 br</strong></li></ul>`,
          aciklama: 'Büyük prizma 8 · 7 · 5 = 280 br³; 280 − 244 = 36 br³ kesilmiş. Çarpımı 36 olan üç doğal sayıdan, köşeden kesilebilecek olanlar (her biri karşılık gelen ayrıttan kısa: 8, 7 ve 5\'ten küçük) bu üçüdür. 2 · 2 · 9 ve 1 · 4 · 9 gibi seçenekler 9 br 8 br\'den uzun olduğu için olmaz.' },
      ],
    }],
  },
  {
    slug: 'sayfa-144', sayfalar: [144], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 10: Metreküp mü litre mi?',
    giris: "Sayfa 144'te Elif ile Metin'in konuşmasından yola çıkarak farklı durumlarda neden farklı hacim birimleri kullanıldığını tartışıyor ve dört durum için uygun birimi seçiyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 10', baslik: 'Hangi ölçüm birimi daha uygun?', sayfa: 144,
      sorular: [
        { no: 'a', soru: 'Farklı durumlar için neden farklı ölçü birimleri gerekir?',
          cevap: 'Ölçülen nesnenin büyüklüğüne uygun birim seçilirse sayılar <strong>kolay okunur ve karşılaştırılır</strong>. Küçük hacimler için çok küçük ondalıklar (0,0002 m³), büyük hacimler için çok büyük sayılar yazmak zorlaşır; 0,0002 m³ yerine 200 mL demek daha anlaşılırdır.' },
        { no: 'b', soru: 'Metreküp veya litre: hangisi uygun?',
          cevap: `<ul>
<li>Bir şişe zeytinyağı: <strong>litre</strong></li>
<li>Arabanın deposuna alınan benzin: <strong>litre</strong></li>
<li>Kargo konteynerinin kapasitesi: <strong>metreküp</strong></li>
<li>Sıcak hava balonundaki hava: <strong>metreküp</strong></li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-145', sayfalar: [145], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 11: m³ ile dm³, cm³, mm³ arasındaki ilişki',
    giris: "Sayfa 145'te 3 m × 2 m × 2 m'lik kamyon kasasını 1 m'lik kolilerle ve 1 dm'lik kutularla dolduruyor, hacmi m³ ve dm³ cinsinden hesaplayarak hacim birimleri arasındaki dönüşüm kurallarını buluyoruz.",
    konuOzeti: ['1 m³ = 1000 dm³ = 1 000 000 cm³ = 1 000 000 000 mm³.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 11', baslik: 'Hacim ölçüleri arasındaki ilişki', sayfa: 145,
      sorular: [
        { no: '1', soru: 'Kasa kaç koliyle boşluksuz doldurulur?', cevap: '<strong>12 koli</strong>', aciklama: '3 · 2 · 2 = 12.' },
        { no: '2', soru: 'Kutular kolilere, koliler kasaya yerleştirilince kasada kaç kutu olur?', cevap: '<strong>12 000 kutu</strong>',
          aciklama: '1 m = 10 dm olduğundan bir koliye 10 · 10 · 10 = 1000 kutu sığar; 12 koli · 1000 = 12 000.' },
        { no: '3', soru: 'Kasanın hacmini m³ ve dm³ cinsinden hesaplayıp karşılaştırınız.',
          cevap: 'Hacim <strong>12 m³ = 12 000 dm³</strong>. Buna göre <strong>1 m³ = 1000 dm³</strong>\'tür.' },
        { no: '4', soru: 'm³ ile cm³ ve m³ ile mm³ arasındaki dönüşüm kurallarını yazınız.',
          cevap: '<strong>1 m³ = 1 000 000 cm³</strong> ve <strong>1 m³ = 1 000 000 000 mm³</strong>.',
          aciklama: '1 m = 100 cm → 100 · 100 · 100 = 1 000 000. 1 m = 1000 mm → 1000 · 1000 · 1000 = 1 000 000 000. Her basamakta 1000 ile çarpılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-146', sayfalar: [146], guncelleme: G,
    konu: 'Uygulayalım 3: Hacim birimi dönüşümleri',
    giris: "Sayfa 146'da hacim ölçülerini istenen birimlere çeviriyor, hacmi 2 dm³ olan kare prizmanın yüksekliğini ve sebze yatağı için gereken toprak paketi sayısını hesaplıyoruz.",
    konuOzeti: ['Büyük birimden küçüğe geçerken her basamakta 1000 ile çarpılır, küçükten büyüğe geçerken 1000\'e bölünür (mm³ – cm³ – dm³ – m³).'],
    etkinlikler: [{
      tur: 'Uygulayalım 3', baslik: 'Birim dönüşümleri', sayfa: 146,
      sorular: [
        { no: '1', soru: 'Hacim ölçülerini istenen birimle yazınız.',
          cevap: `<ul>
<li>15 m³ = <strong>15 000 000 cm³</strong></li>
<li>1 700 000 000 cm³ = <strong>1700 m³</strong></li>
<li>130 dm³ = <strong>130 000 cm³</strong></li>
<li>2 dm³ = <strong>2 000 000 mm³</strong></li>
<li>0,24 dm³ = <strong>0,00024 m³</strong></li>
</ul>`,
          aciklama: 'm³ → cm³ iki basamak: · 1 000 000. cm³ → m³: ÷ 1 000 000. dm³ → cm³: · 1000. dm³ → mm³ iki basamak: · 1 000 000. dm³ → m³: ÷ 1000.' },
        { no: '2', soru: 'Taban ayrıtı 20 cm, hacmi 2 dm³ olan kare prizmanın yüksekliği kaç cm\'dir?', cevap: '<strong>5 cm</strong>',
          aciklama: '2 dm³ = 2000 cm³. Taban alanı 20 · 20 = 400 cm². Yükseklik = 2000 ÷ 400 = 5 cm.' },
        { no: '3', soru: 'Sebze yatağı için en az kaç paket toprak gerekir (paket 60 dm³)?', cevap: '<strong>20 paket</strong>',
          aciklama: 'Ölçüleri dm\'ye çevirelim: 2 m = 20 dm, 1,5 m = 15 dm, 40 cm = 4 dm. Hacim 20 · 15 · 4 = 1200 dm³. 1200 ÷ 60 = 20 paket.' },
      ],
    }],
  },
  {
    slug: 'sayfa-147', sayfalar: [147], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 7 ve 8: Litre, dm³ ve sıvı ölçüleri',
    giris: "Sayfa 147'deki deneylerde bir kabın dm³ cinsinden hacmini litreyle karşılaştırıyor, 1 dm³ = 1 L ilişkisini ve litrenin alt birimleri (dL, cL, mL) arasındaki dönüşümleri buluyoruz. Ölçümler kaba göre değişeceği için örnek değerler verdik.",
    konuOzeti: ['1 dm³ = 1 L.', '1 L = 10 dL = 100 cL = 1000 mL; buna göre 1 mL = 1 cm³.'],
    etkinlikler: [
      { tur: 'Katıl-Uygula-Keşfet 7', baslik: 'Litre ile dm³', sayfa: 147,
        sorular: [
          { no: 'a', soru: 'Kabın ayrıtlarını dm cinsinden ölçüp hacmini hesaplayınız.', ornekCevap: true,
            cevap: 'Örnek: Kap 2 dm × 1 dm × 1,5 dm ise hacmi 2 · 1 · 1,5 = 3 dm³ olur.' },
          { no: 'b', soru: 'Kabı 1 litrelik şişeyle kaç kerede doldurursunuz? dm³ ile litre arasındaki ilişki nedir?', ornekCevap: true,
            cevap: 'Örnekteki 3 dm³\'lük kap, 1 L\'lik şişeyle <strong>3 kerede</strong> dolar. Buradan <strong>1 dm³ = 1 L</strong> olduğu görülür.' },
          { no: 'c', soru: 'Litre hacim ölçü birimi olarak kullanılabilir mi?',
            cevap: '<strong>Evet.</strong> Litre de bir cismin ya da kabın kapladığı/aldığı yeri ölçer; 1 L, kenarı 1 dm olan küpün hacmine eşittir.' },
        ] },
      { tur: 'Katıl-Uygula-Keşfet 8', baslik: 'Litre ve alt birimleri', sayfa: 147,
        sorular: [
          { no: 'a', soru: '1 litrelik şişeyi 1 desilitrelik kapla kaç kerede doldurursunuz? 1 L ile 1 dL arasındaki ilişki nedir?',
            cevap: '<strong>10 kerede</strong> dolar; <strong>1 L = 10 dL</strong>.' },
          { no: 'b', soru: 'Litre, santilitre ve mililitre arasındaki dönüşüm kuralını yazınız.',
            cevap: '<strong>1 L = 10 dL = 100 cL = 1000 mL</strong>. Sıvı ölçülerinde her basamakta 10 ile çarpılır ya da 10\'a bölünür.' },
        ] },
    ],
  },
];
