import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 2. Tema: Neler biliyoruz, cisimlerin farklı yönlerden görünümleri,
 * küp ve dikdörtgenler prizması açınımları (sayfa 118-127).
 * Görünüm çizimleri kendi çizimimizdir (Kareler bileşeni); kitabın görselleri kullanılmaz.
 * Kareli çizimlerde üstten görünümün üst satırı "arka", alt satırı "ön" taraftır.
 */
const G = '2026-12-05';

export const sayfalar118_127: CevapSayfasi[] = [
  {
    slug: 'sayfa-118', sayfalar: [118], guncelleme: G,
    konu: 'Neler Biliyoruz? (Alan birimleri, alan hesabı, küp açınımı)',
    giris: "2. temanın giriş sayfası olan 118. sayfada alan ölçme birimleri arasında dönüşüm yapıyor, iki paralel doğru arasındaki şekillerin alanlarını buluyor ve hangi şekillerin küp açınımı olduğunu belirliyoruz.",
    etkinlikler: [{
      tur: 'Neler Biliyoruz?', baslik: 'Alan birimleri, alan ve küp açınımı', sayfa: 118,
      sorular: [
        { no: '1', soru: '0,08 km² ile başlayan şemada eşit alan ölçülerini izleyerek hangi çıkışa ulaşılır?',
          cevap: '<strong>3. Çıkış</strong> (0,08 km² → 80 000 m² → 800 000 000 cm²)',
          aciklama: '1 km² = 1 000 000 m² olduğundan 0,08 km² = 80 000 m² eder (800 m² değil). 1 m² = 10 000 cm² olduğundan 80 000 m² = 800 000 000 cm² eder. 80 000 m², 8 000 000 dm² ettiği için 4. çıkıştaki 8 000 000 cm² de yanlıştır.' },
        { no: '2', soru: 'Aralarındaki uzaklık 5 cm olan k ve m doğruları arasına çizilen şekillerin alanlarını hesaplayınız.',
          cevap: `<ul>
<li>DEF üçgeni: 8 · 5 ÷ 2 = <strong>20 cm²</strong></li>
<li>GHI üçgeni: 2 · 5 ÷ 2 = <strong>5 cm²</strong></li>
<li>JKLM (kenarı 5 cm olan kare): 5 · 5 = <strong>25 cm²</strong></li>
<li>NOPR paralelkenarı: 6 · 5 = <strong>30 cm²</strong></li>
<li>VSTU dikdörtgeni: 11 · 5 = <strong>55 cm²</strong></li>
</ul>`,
          aciklama: 'Doğrular paralel olduğu için bütün şekillerin yüksekliği doğrular arasındaki uzaklığa, yani 5 cm\'ye eşittir. Üçgende alan taban × yükseklik ÷ 2, paralelkenar ve dikdörtgende taban × yüksekliktir.' },
        { no: '3', soru: 'Verilen beş şekilden hangileri bir küpün açınımıdır?',
          cevap: '<strong>1. ve 3. şekiller</strong> küp açınımıdır.',
          aciklama: '2. şekilde 2 × 2\'lik kare bloğu var; bu dört kare katlanınca üst üste biner. 4. şekilde dört karelik sütunun iki kanadı aynı tarafta; ikisi de aynı yüzün yerine gelir. 5. şekilde 7 kare var, küpün ise 6 yüzü vardır.',
          kareler: [
            { baslik: '1. şekil ✓', satirlar: ['###', '.#.', '.#.', '.#.'] },
            { baslik: '2. şekil ✗', satirlar: ['##.', '###', '.#.'] },
            { baslik: '3. şekil ✓', satirlar: ['#..', '##.', '.##', '..#'] },
            { baslik: '4. şekil ✗', satirlar: ['##', '#.', '##', '#.'] },
            { baslik: '5. şekil ✗', satirlar: ['#.#', '###', '.#.', '.#.'] },
          ] },
      ],
    }],
  },
  {
    slug: 'sayfa-119', sayfalar: [119], guncelleme: G,
    konu: 'Başlayalım: Farklı yönlerden görünümler',
    giris: "Sayfa 119'da aynı yapının farklı açılardan çekilmiş fotoğraflarının neden birbirinden farklı göründüğünü ve bir nesneye tek yönden bakmanın neden yanıltıcı olabileceğini tartışıyoruz.",
    etkinlikler: [{
      tur: 'Başlayalım', baslik: 'Aynı yapı, farklı görünümler', sayfa: 119,
      sorular: [
        { no: '1', soru: 'Aynı mimari yapının farklı açılardan çekilmiş fotoğraflarında ne gibi değişiklikler vardır?', ornekCevap: true,
          cevap: 'Önden bakınca yapının girişi, sütunları ve merdivenleri görülür. Yandan bakınca sütun sırası uzun bir dizi gibi görünür ve ön cephe daralır. Yukarıdan bakınca yapının taban planı ve çevresindeki alanlar ortaya çıkar. Yani yapı aynı kalsa da bakış yönü değiştikçe görülen yüzler, şekiller ve uzunluklar değişir.' },
        { no: '2', soru: 'Nesneleri tek bir yönden bakarak değerlendirmek yanıltıcı olabilir mi?',
          cevap: '<strong>Evet.</strong> Örneğin yolun bir tarafındaki ağaçlar tam hizadan bakılınca tek bir ağaç gibi görünür; arkadaki ağaçlar öndekinin arkasında kalır.',
          aciklama: 'Bir cismi doğru anlamak için onu birden fazla yönden (önden, yandan, üstten) incelemek gerekir. Bu temada küp yapılarının görünümlerini bu nedenle birkaç yönden çiziyoruz.' },
      ],
    }],
  },
  {
    slug: 'sayfa-120', sayfalar: [120], guncelleme: G,
    konu: 'Farklı yönlerden görülen kare sayısı ve en az küp sayısı',
    giris: "Sayfa 120'de eş küplerle kurulan bir yapıya beş yönden bakınca kaç kare görüldüğünü sayıyor, ardından üç yapının en az kaç eş küple oluşturulabileceğini buluyoruz.",
    etkinlikler: [
      { tur: 'Etkinlik', baslik: 'Yapıya farklı yönlerden bakmak', sayfa: 120,
        sorular: [
          { no: '1', soru: 'Eş küplerle kurulan yapıya önden, üstten, sağdan, soldan ve arkadan bakınca kaçar kare görülür?',
            cevap: '<ul><li>Önden: <strong>5</strong> kare</li><li>Üstten: <strong>4</strong> kare</li><li>Sağdan: <strong>4</strong> kare</li><li>Soldan: <strong>4</strong> kare</li><li>Arkadan: <strong>5</strong> kare</li></ul>',
            aciklama: 'Yapı 7 küptür: solda arka arkaya iki tane 2 katlı sütun, arkadaki sütunun sağında 2 katlı bir sütun ve onun da sağında tek küp var. Önden bakınca sütun yükseklikleri 2, 2, 1 görünür (5 kare). Sağdan bakınca öndeki ve arkadaki sıra 2 katlıdır (4 kare). Arkadan görünüm önden görünümün, soldan görünüm sağdan görünümün aynadaki görüntüsüdür; kare sayıları aynıdır.',
            kareler: [
              { baslik: 'Önden', satirlar: ['##.', '###'] },
              { baslik: 'Üstten', satirlar: ['###', '#..'] },
              { baslik: 'Sağdan', satirlar: ['##', '##'] },
              { baslik: 'Soldan', satirlar: ['##', '##'] },
              { baslik: 'Arkadan', satirlar: ['.##', '###'] },
            ] },
          { no: '2a', soru: 'Kırmızı yapı en az kaç eş küple oluşturulur?',
            cevap: '<strong>15 küp</strong>',
            aciklama: 'Yapı 3 × 3\'lük bir zemin üzerinde basamaklı yükselir. Üstten bakınca her karenin üzerindeki küp sayısı (arka sıradan öne): 3-2-2, 2-2-1, 1-1-1. Toplam 7 + 5 + 3 = 15.',
            kareler: [{ baslik: 'Üstten (sütun yükseklikleri)', satirlar: ['322', '221', '111'] }] },
          { no: '2b', soru: 'Yeşil yapı en az kaç eş küple oluşturulur?',
            cevap: '<strong>11 küp</strong>',
            aciklama: 'Arka sol köşede 4 katlı bir sütun var; ondan öne ve sağa doğru yükseklikler azalıyor. Üstten bakınca (arkadan öne): 4-2-1, 2-1, 1. Toplam 7 + 3 + 1 = 11.',
            kareler: [{ baslik: 'Üstten (sütun yükseklikleri)', satirlar: ['421', '21.', '1..'] }] },
          { no: '2c', soru: 'Pembe yapı en az kaç eş küple oluşturulur?',
            cevap: '<strong>13 küp</strong>',
            aciklama: '3 × 3\'lük zeminin üzerinde arka solda 3 katlı bir sütun ve ortada 2 katlı sütunlar var. Üstten bakınca (arkadan öne): 3-2-1, 1-2-1, 1-1-1. Toplam 6 + 4 + 3 = 13. Yukarıdaki küplerin altı boş kalamayacağı için görünmeyen destek küpleri de sayılır.',
            kareler: [{ baslik: 'Üstten (sütun yükseklikleri)', satirlar: ['321', '121', '111'] }] },
        ] },
    ],
  },
  {
    slug: 'sayfa-121', sayfalar: [121], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 1: Kendi yapını oluştur, görünümlerini çiz',
    giris: "Sayfa 121'deki etkinlikte eş küplerle kendi yapımızı kurup beş yönden görülen kare sayılarını tabloya yazıyor ve görünümleri kareli kâğıda çiziyoruz. Her öğrencinin yapısı farklı olacağından aşağıda örnek bir yapı üzerinden cevap verdik.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 1', baslik: 'Eş küplerle yapı ve görünümleri', sayfa: 121,
      sorular: [
        { no: '1', soru: 'Oluşturduğunuz yapıya farklı yönlerden bakınca görülen kare sayılarını tabloya yazınız.', ornekCevap: true,
          cevap: 'Örnek yapı (5 küp): sol önde 3 katlı bir sütun, onun sağında 1 küp, arkasında 1 küp.<ul><li>Ön: <strong>4</strong> kare</li><li>Üst: <strong>3</strong> kare</li><li>Sağ: <strong>4</strong> kare</li><li>Sol: <strong>4</strong> kare</li><li>Arka: <strong>4</strong> kare</li></ul>',
          aciklama: 'Bir yönden görülen kare sayısı, o yönden bakınca her sütunda görünen en yüksek küp sayılarının toplamıdır. Öndeki sütun arkadakini kapatabilir; bu yüzden kare sayısı küp sayısından az olabilir.' },
        { no: '2', soru: 'Yapınızın farklı yönlerden görünümlerini kareli alana çiziniz.', ornekCevap: true,
          cevap: 'Yukarıdaki örnek yapının görünümleri:',
          kareler: [
            { baslik: 'Önden', satirlar: ['#.', '#.', '##'] },
            { baslik: 'Üstten', satirlar: ['#.', '##'] },
            { baslik: 'Sağdan', satirlar: ['#.', '#.', '##'] },
            { baslik: 'Soldan', satirlar: ['.#', '.#', '##'] },
            { baslik: 'Arkadan', satirlar: ['.#', '.#', '##'] },
          ],
          aciklama: 'Arkadan görünüm önden görünümün, soldan görünüm de sağdan görünümün sağ-sol yer değiştirmiş hâlidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-122', sayfalar: [122], guncelleme: G,
    konu: 'Görünümlerden yapıyı bulma ve görünümler arasındaki simetri',
    giris: "Sayfa 122'de önden, sağdan ve üstten görünümleri verilen yapıyı en az kaç küple kurabileceğimizi buluyor, yapının arkadan, soldan ve alttan görünümlerini çiziyor ve karşılıklı görünümler arasındaki ilişkiyi açıklıyoruz.",
    konuOzeti: ['Eş küplerle oluşturulan yapıların ön-arka ve sağ-sol görünümleri dikey bir doğruya göre, üst-alt görünümleri yatay bir doğruya göre birbirinin simetriğidir.'],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 1', baslik: 'Görünümleri verilen yapı', sayfa: 122,
      sorular: [
        { no: '3a', soru: 'Önden, sağdan ve üstten görünümleri verilen yapı en az kaç eş küple oluşturulur?',
          cevap: '<strong>10 küp</strong>',
          aciklama: 'Üstten görünümde 6 kare var; her birinin üzerinde en az 1 küp olmalı. Önden görünüm sütunları 2, 1, 4; sağdan görünüm (önden arkaya) 1, 2, 4 kat. 4 katlı sütun yalnızca sağ arka köşede olabilir. Sol sütundaki 2 kat ile ortadaki sıranın 2 katını aynı sütun (sol orta) karşılar. Üstten bakınca yükseklikler (arkadan öne): 1-1-4, 2-·-1, 1. Toplam 6 + 3 + 1 = 10.',
          kareler: [{ baslik: 'Üstten (sütun yükseklikleri)', satirlar: ['114', '2.1', '1..'] }] },
        { no: '3b', soru: 'Yapının arkadan, soldan ve alttan görünümlerini çiziniz.',
          cevap: 'Görünümler aşağıdadır (karşılaştırmak için verilen görünümler de çizildi):',
          kareler: [
            { baslik: 'Önden (verilen)', satirlar: ['..#', '..#', '#.#', '###'] },
            { baslik: 'Arkadan', satirlar: ['#..', '#..', '#.#', '###'] },
            { baslik: 'Sağdan (verilen)', satirlar: ['..#', '..#', '.##', '###'] },
            { baslik: 'Soldan', satirlar: ['#..', '#..', '##.', '###'] },
            { baslik: 'Üstten (verilen)', satirlar: ['###', '#.#', '#..'] },
            { baslik: 'Alttan', satirlar: ['#..', '#.#', '###'] },
          ] },
        { no: '3c', soru: 'Ön-arka, sağ-sol ve alt-üst görünümler arasında nasıl bir ilişki vardır?',
          cevap: 'Ön ile arka ve sağ ile sol görünümler <strong>dikey bir doğruya göre</strong> birbirinin simetriğidir (sağ ve sol yer değiştirir). Üst ile alt görünümler ise <strong>yatay bir doğruya göre</strong> simetriktir (ön ve arka yer değiştirir).' },
      ],
    }],
  },
  {
    slug: 'sayfa-123', sayfalar: [123], guncelleme: G,
    konu: 'Neler Öğrendik? Görünümleri yapılarla eşleştirme',
    giris: "Sayfa 123'te üç grup görünümün dört yapıdan hangisine ait olduğunu buluyor ve arka ile sol tarafı görünmeyen bir yapının üstten görünümünün neler olabileceğini tartışıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Görünüm-yapı eşleştirme', sayfa: 123,
      sorular: [
        { no: '1', soru: 'Verilen görünüm gruplarını a, b, c, ç yapılarıyla eşleştiriniz.',
          cevap: `<ul>
<li>1. grup (arkadan, soldan, üstten) → <strong>b</strong></li>
<li>2. grup (üstten, önden) → <strong>c</strong></li>
<li>3. grup (alttan, arkadan) → <strong>ç</strong></li>
</ul>a yapısı hiçbir grupla eşleşmez.`,
          aciklama: 'b yapısı 2 kat yüksekliğinde ve 3 küp genişliğindedir; arkadan 3 × 2\'lik tam dikdörtgen görünür, soldan 2 × 2 kare görünür. c yapısının zemini 3 × 2\'lik dikdörtgendir (üstten 6 kare) ve önden 2-2-1 kat görünür. ç yapısında sol arkada 2 katlı sütun vardır; arkadan bakınca bu sütun sağ tarafta görünür, alttan görünümde de ön ve arka yer değiştirir.' },
        { no: '2', soru: 'Yapının görünmeyen arka ve sol tarafında başka küpler olabilir mi? Üstten olası görünümleri çiziniz.',
          cevap: '<strong>Evet, olabilir.</strong> Sol taraftaki iki konum, öndeki 2 katlı küplerin tam arkasında kaldığı için oradaki küpler bu açıdan hiç görünmez. Bu iki konumun dolu ya da boş olmasına göre dört farklı üstten görünüm mümkündür.',
          aciklama: 'Görünen küpler kesin vardır; 2. kattaki küplerin altındaki küpler de destek olarak bulunmak zorundadır. Kareli çizimlerde turuncu kareler görünmeyen ama olabilecek küplerdir.',
          kareler: [
            { baslik: 'İkisi de boş (5 kare)', satirlar: ['.##', '.#.', '##.'] },
            { baslik: 'Yalnız arka-sol dolu', satirlar: ['+##', '.#.', '##.'] },
            { baslik: 'Yalnız orta-sol dolu', satirlar: ['.##', '+#.', '##.'] },
            { baslik: 'İkisi de dolu (7 kare)', satirlar: ['+##', '+#.', '##.'] },
          ] },
      ],
    }],
  },
  {
    slug: 'sayfa-124', sayfalar: [124], guncelleme: G,
    konu: 'Neler Öğrendik? Küp taşıma, doğru-yanlış ve en az küp',
    giris: "Sayfa 124'te numaralı küplerin yeri değişince ya da küpler çıkarılınca hangi görünümlerin değiştiğini doğru-yanlış olarak değerlendiriyor, ardından önden, sağdan ve üstten 3 × 3 kare görünen yapının en az kaç küple kurulabileceğini buluyoruz.",
    etkinlikler: [
      { tur: 'Neler Öğrendik?', baslik: 'Numaralı küpler (D/Y)', sayfa: 124,
        sorular: [
          { no: '3a', soru: '1 numaralı küp 6 numaralı küpün üstüne alınırsa üstten görünüm değişmez.', cevap: '<strong>D</strong>',
            aciklama: '1 numaralı küp 4 katlı sütunun en üstündedir; alınınca sütun 3 kat kalır ama yeri boşalmaz. 6 numaralı küpün bulunduğu kare zaten doludur. Üstten görülen kareler aynı kalır.' },
          { no: '3b', soru: '2 ve 3 numaralı küpler çıkarılırsa sağdan görünüm değişir.', cevap: '<strong>D</strong>',
            aciklama: 'Sağdan bakınca önden arkaya sıraların yükseklikleri 1, 2, 3, 4\'tür. 3 katlı sıradaki en yüksek küp 2 numaralı küptür; çıkarılınca o sıra 2 kata iner. 3 numaralı küp çıksa da en arka sırada 4 katlı sütun kaldığı için o sıra değişmez. Bir sıranın yüksekliği değiştiği için görünüm değişir.' },
          { no: '3c', soru: '6 numaralı küp 2\'nin, 1 numaralı küp 5\'in üstüne alınırsa arkadan görünüm değişmez.', cevap: '<strong>D</strong>',
            aciklama: 'Arkadan görünüm, soldan sağa sütunların en yüksek kat sayılarına bağlıdır: 4, 3, 1, 1. Taşımadan sonra sol sütunda 2\'nin olduğu kule 4 kata çıkar (en yüksek yine 4); 1 ve 5\'in olduğu sütunda en yüksek değer 3 kalır. Sağ sütunda 6 numaralı küp gitse de önde 1 katlı küp bulunduğundan o sütun yine 1 kattır.' },
          { no: '3ç', soru: '3, 5 ve 6 numaralı küpler çıkarılırsa sağ ve soldan görünümler değişir.', cevap: '<strong>Y</strong>',
            aciklama: 'Sağdan bakınca her sıranın yüksekliği, o sıradaki en yüksek sütuna göre belirlenir. 3 ve 5 numaralı küplerin olduğu sıralarda daha yüksek sütunlar (1 ve 2 numaralı küplerin sütunları) bulunduğu için bu sıralar değişmez. 6 numaralı küpün sırasında da başka küpler vardır. Sağdan görünüm değişmediğinden soldan görünüm de değişmez.' },
        ] },
      { tur: 'Neler Öğrendik?', baslik: 'Üç görünümü 3 × 3 kare olan yapı', sayfa: 124,
        sorular: [
          { no: '4a', soru: 'Önden, sağdan ve üstten görünümü 3 × 3 kare olan yapı en az kaç eş küple kurulur?',
            cevap: '<strong>15 küp</strong>',
            aciklama: 'Üstten 9 kare göründüğü için 9 konumun hepsinde en az 1 küp olmalı. Önden her sütunda ve sağdan her sırada 3 kat görünmesi için 3 katlı en az 3 sütun gerekir ve bunlar farklı sütun ve sıralarda olmalıdır (örneğin bir köşegen boyunca). 3 · 3 + 6 · 1 = 15.',
            kareler: [{ baslik: 'Örnek yapı (üstten, kat sayıları)', satirlar: ['113', '131', '311'] }] },
          { no: '4b', soru: 'Yine en az küple aynı görünümleri veren ikinci bir yapı oluşturunuz.', ornekCevap: true,
            cevap: '3 katlı sütunları diğer köşegene ya da farklı bir düzene yerleştirmek yeterlidir; her sütunda ve her sırada tam bir tane 3 katlı kule olmalıdır.',
            kareler: [
              { baslik: '2. yapı', satirlar: ['311', '131', '113'] },
              { baslik: '3. yapı', satirlar: ['131', '311', '113'] },
            ] },
          { no: 'Araştırma', soru: 'Yer çekimi olmayan sanal küp programlarında aynı görünümler en az kaç küple elde edilir?',
            cevap: '<strong>9 küp</strong>',
            aciklama: 'Küpler havada durabildiği için her katta 3 küp yeterlidir: her katta her sütuna ve her sıraya bir küp düşecek şekilde yerleştirilir (örneğin alt katta bir köşegen, orta katta kaydırılmış köşegen, üst katta diğeri). Böylece üç yönden de 9 kare görünür.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-125', sayfalar: [125], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 2 ve 3: Küp ve prizma açınımı',
    giris: "Sayfa 125'te bir küpün yüzey açınımını çiziyor, küp şeklindeki kutunun hangi ayrıtlarından kesilince bu açınımın elde edildiğini tartışıyor ve parfüm kutusu gibi dikdörtgenler prizmalarının açınımını çizmeye başlıyoruz.",
    etkinlikler: [
      { tur: 'Katıl-Uygula-Keşfet 2', baslik: 'Küpün yüzey açınımı', sayfa: 125,
        sorular: [
          { no: '1', soru: 'Görseldeki küpün yüzey açınımını kareli bölgeye çiziniz.', ornekCevap: true,
            cevap: 'Ayrıtı 2 birim alınan küp için örnek açınım: dört yan yüz yan yana, alt ve üst yüz birinci yüzün altına ve üstüne.',
            kareler: [{ baslik: 'Küp açınımı (ayrıt 2 br)', satirlar: ['++......', '++......', '##++##++', '##++##++', '++......', '++......'] }],
            aciklama: 'Küpün 6 eş kare yüzü vardır. Açınımda karşılıklı iki yüz yan yana gelmemelidir.' },
          { no: '2', soru: 'Küp şeklindeki kutu hangi ayrıtlarından kesilirse bu açınım elde edilir?', ornekCevap: true,
            cevap: 'Küpün 12 ayrıtından <strong>7 tanesi</strong> kesilir, 5 tanesi kesilmeden kalır. Yukarıdaki açınım için üst yüzün 3 kenarı, alt yüzün 3 kenarı ve yan yüzleri birleştiren 4 dikey ayrıttan 1 tanesi kesilir.',
            aciklama: 'Açınımda 6 yüzü bir arada tutmak için 5 ayrıt bağlı kalmalıdır; geriye kalan 12 − 5 = 7 ayrıt kesilir.' },
        ] },
      { tur: 'Katıl-Uygula-Keşfet 3', baslik: 'Parfüm kutusunun açınımı', sayfa: 125,
        sorular: [
          { no: '1', soru: 'Parfüm kutusu biçimindeki dikdörtgenler prizmasının açınımını çiziniz.', ornekCevap: true,
            cevap: 'Tabanı 2 × 2, yüksekliği 4 birim olan kutu için örnek açınım: 2 × 4\'lük dört yan yüz yan yana, 2 × 2\'lik alt ve üst yüz birinci yan yüzün altında ve üstünde.',
            kareler: [{ baslik: 'Parfüm kutusu (2 × 2 × 4 br)', satirlar: ['++......', '++......', '##++##++', '##++##++', '##++##++', '##++##++', '++......', '++......'] }],
            aciklama: 'Küp açınımındaki adımlar aynen uygulanır; yalnız yan yüzler kare değil dikdörtgendir.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-126', sayfalar: [126], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 3: Çikolata ve ilaç kutusu açınımları',
    giris: "Sayfa 126'da çikolata kutusunun ve kare prizma biçimindeki ilaç kutusunun yüzey açınımlarını çiziyor, kutuları keserek elde ettiğimiz açınımları çizimlerimizle karşılaştırıyoruz.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 3', baslik: 'Prizma açınımları', sayfa: 126,
      sorular: [
        { no: '1 (çikolata)', soru: 'Çikolata kutusunun yüzey açınımını çiziniz.', ornekCevap: true,
          cevap: 'Tabanı 4 × 3, yüksekliği 1 birim olan kutu için örnek açınım:',
          kareler: [{ baslik: 'Çikolata kutusu (4 × 3 × 1 br)', satirlar: ['++++..........', '++++..........', '++++..........', '####+++####+++', '++++..........', '++++..........', '++++..........'] }],
          aciklama: 'Yan yüzler 4 × 1 ve 3 × 1 birimlik ince dikdörtgenlerdir; alt ve üst yüz 4 × 3\'lük büyük dikdörtgenlerdir.' },
        { no: '1 (ilaç)', soru: 'Kare prizma biçimindeki ilaç kutusunun yüzey açınımını çiziniz.', ornekCevap: true,
          cevap: 'Tabanı 3 × 3, yüksekliği 4 birim olan kutu için örnek açınım:',
          kareler: [{ baslik: 'İlaç kutusu (3 × 3 × 4 br)', satirlar: ['+++.........', '+++.........', '+++.........', '###+++###+++', '###+++###+++', '###+++###+++', '###+++###+++', '+++.........', '+++.........', '+++.........'] }],
          aciklama: 'Kare prizmada alt ve üst yüz karedir; dört yan yüz birbirine eş dikdörtgendir.' },
        { no: '2', soru: 'Kutuları bir ayrıtından keserek açınız; çizdiğinizden farklı bir açınım çıktıysa çiziniz.', ornekCevap: true,
          cevap: 'Kesilen ayrıtlar değişince farklı açınımlar ortaya çıkar. Örneğin alt ve üst yüz farklı yan yüzlere bağlı kalabilir:',
          kareler: [{ baslik: 'Farklı bir küp açınımı', satirlar: ['##..', '.++.', '..##'] }],
          aciklama: 'Hangi açınım çıkarsa çıksın yüz sayısı ve yüzlerin ölçüleri aynıdır; yalnızca yüzlerin birbirine bağlandığı kenarlar değişir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-127', sayfalar: [127], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 3: Karşılıklı yüzler ve kapanan açınımlar',
    giris: "Sayfa 127'de kutunun yüzlerini ayırıp karşılıklı yüzleri aynı sembolle işaretliyor, bu yüzlerle farklı açınımlar kuruyor ve hangi açınımların kutu biçiminde kapandığını karşılıklı yüzlerin konumuna bakarak açıklıyoruz.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 3', baslik: 'Karşılıklı yüzler', sayfa: 127,
      sorular: [
        { no: '3', soru: 'Kutunun karşılıklı yüzlerini aynı sembolle işaretlerseniz kaç farklı sembol kullanırsınız?',
          cevap: '<strong>3 sembol</strong>',
          aciklama: 'Dikdörtgenler prizmasının 6 yüzü vardır ve yüzler karşılıklı ikişer ikişer eştir: alt-üst, ön-arka, sağ-sol. 6 ÷ 2 = 3 çift.' },
        { no: '4', soru: 'Yüzleri birleştirerek farklı açınımlar kurunuz ve sembolleri açınım üzerinde gösteriniz.', ornekCevap: true,
          cevap: 'Örnek: yan yana dört yan yüz ön (●), sağ (▲), arka (●), sol (▲) diye sıralanır; alt ve üst yüz (■) bu şeridin üstüne ve altına eklenir. Aynı sembollü yüzler arasında her zaman başka bir yüz bulunur.' },
        { no: '5', soru: 'Aynı sembollü yüzler yan yana geldiyse açınım kutunun kapalı hâline uygun mudur?',
          cevap: '<strong>Hayır.</strong> Aynı sembollü yüzler kutuda karşılıklıdır, ortak bir ayrıtları yoktur. Açınımda yan yana gelirlerse katlanınca komşu olurlar; kutu kapanmaz ya da yüzler üst üste biner.' },
        { no: '6', soru: 'Kapanabilen açınımlarda aynı sembollü yüzlerin konumu hakkında ne söylenebilir?',
          cevap: 'Kapanabilen bütün açınımlarda aynı sembollü (karşılıklı) yüzler <strong>hiçbir zaman ortak kenarı paylaşmaz</strong>; aralarında en az bir yüz bulunur.',
          aciklama: 'Komşu yüzleri yan yana yerleştiririz çünkü kutuda ortak bir ayrıtları vardır. Karşılıklı yüzleri ayrı yerleştiririz çünkü kutuda birbirine değmezler; aralarında bir yüz kalır.' },
      ],
    }],
  },
];
