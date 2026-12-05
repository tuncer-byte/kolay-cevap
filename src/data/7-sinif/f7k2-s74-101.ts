import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 2. Kitap, 5. Ünite: Maddenin Doğasına Yolculuk (sayfa 74-101).
 */
const G = '2026-12-05';

export const sayfalar74_101: CevapSayfasi[] = [
  {
    slug: 'sayfa-74', sayfalar: [74], guncelleme: G,
    konu: 'Kontrol Noktası: Periyodik tablo kavramları',
    giris: "Sayfa 74'teki Kontrol Noktası etkinliğinde periyodik tablo ile ilgili kavramları numaralı kutulardan eşleştiriyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Periyodik tablo kavramlarını numaralandırma', sayfa: 74,
      sorular: [
        { no: 'a', soru: 'Periyodik tablodaki yatay satırlardır.', cevap: '<strong>5</strong> (Periyot)' },
        { no: 'b', soru: 'Elektron dağılımında grup numarasını belirleyen değerdir.', cevap: '<strong>8</strong> (Son katmandaki elektron sayısı)' },
        { no: 'c', soru: 'Periyodik tablodaki yeri bakımından istisna olan elementtir.', cevap: '<strong>6</strong> (Helyum)' },
        { no: 'ç', soru: 'Periyodik tabloda 6. sütun 5. satırda bulunan elementin grubudur.', cevap: '<strong>4</strong> (B grubu)' },
        { no: 'd', soru: 'Atomun proton sayısının belirlediği değerdir.', cevap: '<strong>10</strong> (Atom numarası)' },
        { no: 'e', soru: 'Periyodik tablodaki dikey sütunlardır.', cevap: '<strong>2</strong> (Grup)' },
        { no: 'f', soru: 'Elektron dağılımında periyot numarasını belirleyen değerdir.', cevap: '<strong>3</strong> (Katman sayısı)' },
        { no: 'g', soru: '6A grubu 2. periyotta bulunan elementtir.', cevap: '<strong>7</strong> (Oksijen — ₈O: 2 - 6)' },
      ],
    }],
  },
  {
    slug: 'sayfa-75-76', sayfalar: [75, 76], guncelleme: G,
    konu: 'Bileşikler, Formüller ve Kontrol Noktası Tablosu',
    giris: "Sayfa 75 ve 76'da bileşiklerin formül-model ilişkisini açıklıyor ve yaygın bileşiklerin formül, ad ve atom sayısı tablosunu tamamlıyoruz.",
    konuOzeti: [
      'Bileşikler en az iki farklı elementin sembolüyle oluşturulan formüllerle gösterilir.',
      'Sembolün sağ altındaki küçük sayı o elementten bileşikte kaç atom bulunduğunu gösterir (yazılmamışsa 1 atom vardır).',
    ],
    etkinlikler: [
      {
        tur: 'Kontrol Noktası (Haber)', baslik: 'Sodyum klorür ve bileşiklerin gösterimi', sayfa: 75,
        sorular: [
          { no: '1', soru: 'Zeynep, sofra tuzunun (sodyum klorür) bir bileşik olduğu sonucuna nasıl ulaşmış olabilir? Bileşiklerin gösterimi hakkında neler düşünüyorsunuz?',
            cevap: 'Sofra tuzunun sodyum (Na) ve klor (Cl) olmak üzere <strong>iki farklı cins elementten</strong> belirli bir oranda oluştuğunu ve NaCl formülüyle ifade edildiğini görünce bileşik olduğu sonucuna ulaşmıştır. Tıpkı elementlerin uluslararası sembolleri gibi bileşiklerin de tüm dünyada aynı biçimde anlaşılması için ortak <strong>formüllerle</strong> gösterilmesi büyük kolaylık sağlar.' },
        ],
      },
      {
        tur: 'Bileşikler Değerlendirme', baslik: 'Formül ve model ilişkisi', sayfa: 76,
        sorular: [
          { no: '1', soru: 'Bileşiklerin formülleri ile modelleri arasında nasıl bir ilişki vardır?',
            cevap: 'Formüldeki her farklı element sembolü modelde farklı bir renk/büyüklükteki atom küresine; element sembolünün sağ altındaki sayı ise modelde o atomdan kaç tane bulunduğuna karşılık gelir.' },
          { no: '2', soru: 'İncelediğiniz bileşiklerin formüllerini bileşikleri oluşturan elementleri de düşündüğünüzde nasıl açıklarsınız?',
            cevap: 'Bileşiklerin formülleri, kendisini oluşturan elementlerin sembollerinin yan yana yazılması ve her elementten kaç atom birleştiğinin sağ alt köşede belirtilmesiyle oluşur (örneğin CO₂’de 1 C ve 2 O atomu vardır).' },
        ],
      },
      {
        tur: 'Kontrol Noktası (Tablo)', baslik: 'Yaygın bileşikler, formülleri ve atom sayıları', sayfa: 76,
        sorular: [
          { no: '1-10', soru: 'Tablodaki boş bırakılan bileşik adı, formülü ve atom sayısı-çeşidi sütunlarını doldurunuz.',
            cevap: '<ul><li><strong>Su</strong> | H₂O | <strong>2 Hidrojen - 1 Oksijen</strong></li><li>Sodyum klorür | <strong>NaCl</strong> | <strong>1 Sodyum - 1 Klor</strong></li><li><strong>Karbon dioksit</strong> | <strong>CO₂</strong> | 1 Karbon - 2 Oksijen</li><li><strong>Karbonmonoksit</strong> | CO | <strong>1 Karbon - 1 Oksijen</strong></li><li>Amonyak | <strong>NH₃</strong> | <strong>1 Azot - 3 Hidrojen</strong></li><li><strong>Hidrojen klorür</strong> | <strong>HCl</strong> | 1 Hidrojen - 1 Klor</li><li>Sülfürik asit | <strong>H₂SO₄</strong> | <strong>2 Hidrojen - 1 Kükürt - 4 Oksijen</strong></li><li><strong>Sodyum hidroksit</strong> | NaOH | <strong>1 Sodyum - 1 Oksijen - 1 Hidrojen</strong></li><li>Glikoz | <strong>C₆H₁₂O₆</strong> | <strong>6 Karbon - 12 Hidrojen - 6 Oksijen</strong></li><li>Kükürt dioksit | <strong>SO₂</strong> | <strong>1 Kükürt - 2 Oksijen</strong></li></ul>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-77', sayfalar: [77], guncelleme: G,
    konu: 'Etkinlik Noktası-6: Bileşik formüllerini yapılandırma',
    giris: "Sayfa 77'de kart eşleştirme etkinliğinin değerlendirme sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-6 Değerlendirme', baslik: 'Bileşik formülleri ve kart oyunu', sayfa: 77,
      sorular: [
        { no: '1', soru: 'Bileşiklerin model, isim ve formülleri arasındaki hangi ilişkiye göre kartları eşleştirdiniz?',
          cevap: 'Modeldeki farklı renkli atom kürelerinin çeşidine ve sayısına bakarak bu atomların sembolleri ile alt indislerinin yazılı olduğu formül kartlarını ve yaygın isimlerini eşleştirdik.' },
        { no: '2', soru: 'Bileşik formüllerini atom çeşitleri ve sayıları ile nasıl açıklarsınız?',
          cevap: 'Formülde yer alan her büyük-küçük harf grubu bir atom çeşidini, sağ alt köşesindeki rakam ise o atomdan bileşik yapısında kaç adet bulunduğunu gösterir (rakam yoksa 1 atomdur).' },
      ],
    }],
  },
  {
    slug: 'sayfa-78', sayfalar: [78], guncelleme: G,
    konu: 'Neler Öğrendik?: Saf maddeler, sembol ve formüller',
    giris: "Sayfa 78'deki 'Neler Öğrendik?' bölümünde tanılayıcı dallanmış ağacı, sembol-formül işaretleme tablosunu ve glikoz sorusunu çözüyoruz.",
    etkinlikler: [
      {
        tur: 'A Bölümü', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 78,
        sorular: [
          { no: 'A', soru: 'İfadelerin D veya Y olduğuna karar vererek doğru çıkışa ulaşınız.',
            cevap: '<strong>3. Çıkış</strong>',
            aciklama: '<ol><li>"Saf maddelerin belirli ayırt edici özellikleri vardır." → <strong>D</strong></li><li>"Bileşikler sembollerle gösterilir." → <strong>Y</strong> (Bileşikler <em>formüllerle</em> gösterilir.)</li><li>"Elementler atomik yapıda olabilir." → <strong>D</strong> → <strong>3. Çıkış</strong></li></ol>' },
        ],
      },
      {
        tur: 'B Bölümü', baslik: 'Formül/sembol sınıflandırma ve element tablosu', sayfa: 78,
        sorular: [
          { no: '1', soru: 'Verilen maddelerin formül veya sembolle gösterilme durumunu belirleyiniz.',
            cevap: '<ul><li><strong>Sembolle gösterilenler (✓):</strong> Mg, Cl, P, Na</li><li><strong>Formülle gösterilenler (✓):</strong> H₂, CO₂, O₂, H₂O, NaOH</li></ul>' },
          { no: '2', soru: 'Element ve sembol tablosunda boş bırakılan yerleri doldurunuz.',
            cevap: '<ul><li><strong>Sol tablo:</strong> Magnezyum → <strong>Mg</strong> · <strong>Sodyum</strong> → Na · Klor → <strong>Cl</strong> · <strong>Azot</strong> → N · İyot → <strong>I</strong> · <strong>Flor</strong> → F</li><li><strong>Sağ tablo:</strong> Altın → <strong>Au</strong> · <strong>Demir</strong> → Fe · Bakır → <strong>Cu</strong> · <strong>Cıva</strong> → Hg · Kurşun → <strong>Pb</strong> · <strong>Bor</strong> → B</li></ul>' },
        ],
      },
      {
        tur: 'C Bölümü', baslik: 'C₆H₁₂O₆ (basit şeker / glikoz) soruları', sayfa: 78,
        sorular: [
          { no: 'a', soru: 'Hangi elementlerden oluşur?', cevap: '<strong>Karbon (C), Hidrojen (H) ve Oksijen (O)</strong>' },
          { no: 'b', soru: 'Bir molekülünde toplam kaç tane atom vardır?',
            cevap: '<strong>24 tane</strong>',
            aciklama: '6 karbon + 12 hidrojen + 6 oksijen = 24 atom.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-79-80', sayfalar: [79, 80], guncelleme: G,
    konu: '3. Bölüm: Karışımlar — Homojen ve heterojen karışımlar',
    giris: "Sayfa 79 ve 80'de günlük hayattaki karışımlara örnekler verip Etkinlik Noktası-7'de homojen ve heterojen karışımları ayırt ediyoruz.",
    konuOzeti: [
      'Her yerinde aynı özelliğin görüldüğü, tek madde gibi duran karışımlara homojen karışım (çözelti) denir.',
      'Bileşenlerin eşit dağılmadığı, dışarıdan bakıldığında birden fazla maddenin ayırt edilebildiği karışımlara heterojen karışım denir.',
    ],
    etkinlikler: [
      {
        tur: 'Bölüm Girişi', baslik: 'Salata, ayran ve limonata karşılaştırması', sayfa: 79,
        sorular: [
          { no: '1', soru: 'Günlük hayatınızdan karışımlara örnekler veriniz ve salata, ayran, limonatanın görünümlerini yapımındaki maddelerle karşılaştırınız.', ornekCevap: true,
            cevap: '<ul><li><strong>Günlük karışım örnekleri:</strong> Çorba, süt, şekerli çay, tuzlu su, meyve suyu, toprak, hava, kolonya.</li><li><strong>Karşılaştırma:</strong> Salatada domates, marul ve salatalık dışarıdan ayrı ayrı seçilebilir. Ayranda yoğurt ve su birlikte görünür ancak bir süre bekleyince yoğurt dibe çöker. Limonatada ise şeker suda tamamen dağıldığı için tek renkli ve tek görünümlü bir sıvı elde edilir.</li></ul>' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-7', baslik: 'Saf olmayan maddeler ve homojen-heterojen ayrımı', sayfa: 80,
        sorular: [
          { no: '0', soru: 'Saf olmayan maddelerin (karışımların) özellikleri neler olabilir?',
            cevap: 'Birden fazla çeşit tanecik içerirler, belirli bir formül veya sembolleri yoktur, bileşenleri belirli bir oranda birleşmez, sabit erime-kaynama noktaları bulunmaz ve fiziksel yöntemlerle ayrılabilirler.' },
          { no: '1', soru: 'Şeker-su, tuz-su karışımları ile kum-su, talaş-su, zeytinyağı-su karışımları arasında ne gibi farklılıklar vardır?',
            cevap: 'Şeker-su ve tuz-su karışımlarının her yerinde aynı görünüm ve özellik vardır (tek madde gibi görünür). Kum-su, talaş-su ve zeytinyağı-su karışımlarında ise maddeler su içinde eşit dağılmaz; kum dibe çöker, talaş ve zeytinyağı üste çıkar.' },
          { no: '2', soru: 'Şeker-su ile tuz-su karışımlarında şeker ve tuzu neden göremediğinizi açıklayınız.',
            cevap: 'Şeker ve tuz suda <strong>çözünerek</strong> gözle görülemeyecek kadar küçük tanecikler hâlinde su taneciklerinin arasına homojen olarak dağılmıştır.' },
          { no: '3', soru: 'Karışımları homojen ve heterojen karışım bölümlerine yerleştiriniz.',
            cevap: '<ul><li><strong>Homojen karışım (Çözelti):</strong> Şeker-su, tuz-su</li><li><strong>Heterojen karışım:</strong> Kum-su, zeytinyağı-su, talaş-su</li></ul>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-82-83', sayfalar: [82, 83], guncelleme: G,
    konu: 'Etkinlik Noktası-8 ve Kontrol Noktası: Karışım türleri',
    giris: "Sayfa 82 ve 83'te fiziksel hâllerine göre karışım örneklerini sınıflandırıp Aysel ve Mehmet'in malzemeleriyle kurabilecekleri karışımları çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-8', baslik: 'Çevremizdeki karışımların sınıflandırılması', sayfa: 82,
        sorular: [
          { no: 'Tablo', soru: 'Fiziksel hâllerine göre karışım örnekleri verip homojen/heterojen olarak sınıflandırınız.', ornekCevap: true,
            cevap: '<ul><li><strong>Sıvı-Sıvı:</strong> Kolonya (alkol-su) → Homojen | Zeytinyağı-su → Heterojen</li><li><strong>Sıvı-Katı:</strong> Tuzlu su → Homojen | Çamurlu su / Ayran → Heterojen</li><li><strong>Sıvı-Gaz:</strong> Gazoz / Soda → Homojen</li><li><strong>Katı-Katı:</strong> Çelik / Tunç (alaşımlar) → Homojen | Salata / Kuruyemiş → Heterojen</li><li><strong>Gaz-Gaz:</strong> Hava → Homojen</li></ul>' },
          { no: '1-2', soru: 'Homojen ve heterojen karışım farkını açıklayınız; örneklerinizden hangileri çözelti olarak adlandırılır?',
            cevap: 'Homojen karışımlarda bileşenler her yere eşit dağılır ve dışarıdan tek madde gibi görünürken, heterojen karışımlarda eşit dağılmaz. Yukarıdaki tüm <strong>homojen karışımlar</strong> (kolonya, tuzlu su, gazoz, çelik, hava) birer <strong>çözeltidir</strong>.' },
        ],
      },
      {
        tur: 'Kontrol Noktası', baslik: 'Aysel ve Mehmet’in hazırlayacağı karışımlar', sayfa: 83,
        sorular: [
          { no: 'a', soru: 'Aysel hangi maddeleri kullanarak homojen bir karışım elde edebilir?',
            cevap: '<strong>Su-tuz</strong>, <strong>su-alkol</strong> ya da <strong>su-tuz-alkol</strong> kullanarak homojen karışım (çözelti) elde edebilir.' },
          { no: 'b', soru: 'Mehmet’in oluşturabileceği homojen karışımda çözücü ve çözünen maddeler hangileri olabilir?',
            cevap: 'Mehmet elindeki <strong>su ve şeker</strong> ile homojen karışım (şekerli su) oluşturabilir. Burada <strong>su çözücü</strong>, <strong>şeker çözünen</strong> maddedir.' },
          { no: 'c', soru: 'Aysel’in tuz ve su kullanarak oluşturabileceği karışım hangi tür karışıma örnektir?',
            cevap: '<strong>Homojen karışım (katı-sıvı çözelti)</strong>.' },
          { no: 'ç', soru: 'Mehmet’in oluşturabileceği heterojen karışımlardan iki tanesini yazınız.',
            cevap: '<strong>Tebeşir tozu-su</strong> ve <strong>zeytinyağı-su</strong> (ayrıca tebeşir tozu-şeker veya üçünün karışımı da heterojendir).' },
          { no: 'd', soru: 'Mehmet, katı-sıvı heterojen karışım oluşturabilmek için hangi maddeleri kullanmalıdır?',
            cevap: '<strong>Tebeşir tozu (katı)</strong> ve <strong>su (sıvı)</strong> (veya tebeşir tozu ile zeytinyağı).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-84-85', sayfalar: [84, 85], guncelleme: G,
    konu: 'Çözünme Hızına Etki Eden Faktörler — Etkinlik Noktası-9 ve 10',
    giris: "Sayfa 84 ve 85'te Arda'nın çayındaki küp-toz şeker olayını yorumluyor, çözünme hızını etkileyen bağımlı ve bağımsız değişkenleri tanımlıyoruz.",
    konuOzeti: [
      'Çözünme hızını etkileyen üç temel faktör vardır: Sıcaklık, temas yüzeyi (tanecik boyutu) ve karıştırma/çalkalama.',
    ],
    etkinlikler: [
      {
        tur: 'Bağlantı Noktası', baslik: 'Küp şeker ve toz şekerin çözünme süresi', sayfa: 84,
        sorular: [
          { no: '1', soru: 'Arda’nın çayındaki şekerin daha geç çözünmesinin sebebini nasıl açıklarsınız? Daha hızlı çözünmesi için başka neler yapabilir?',
            cevap: 'Arda küp şeker, babası ise aynı kütlede daha küçük tanecikli <strong>toz şeker</strong> kullanmıştır. Toz şekerin su ile <strong>temas yüzeyi daha geniş</strong> olduğu için daha hızlı çözünür. Arda şekerinin daha hızlı çözünmesi için şekeri toz hâline getirebilir, çayı daha hızlı karıştırabilir veya daha sıcak su kullanabilir.' },
          { no: '2', soru: 'Günlük hayatta karşılaştığınız çözeltilere ve çözünme süresini etkileyen durumlara örnekler veriniz.', ornekCevap: true,
            cevap: 'Şekerli çay, tuzlu çorba, limonata ve kolonya birer çözeltidir. Çorbadaki tuzun sıcakken hemen erimesi (sıcaklık) veya kahveyi kaşıkla karıştırınca çabuk karışması (karıştırma) çözünme süresini kısaltır.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-10 Değerlendirme', baslik: 'Çözünme hızında bağımlı ve bağımsız değişkenler', sayfa: 85,
        sorular: [
          { no: '1-2', soru: 'Çözünme hızını etkileyen değişkenleri tanımlayıp sebep-sonuç ilişkisini gerekçelendiriniz.',
            cevap: '<ul><li><strong>Temas yüzeyi:</strong> Katı madde ne kadar küçük parçalara ayrılırsa çözücü ile temas eden yüzeyi artar ve çözünme hızlanır (toz şeker &gt; küp şeker).</li><li><strong>Sıcaklık:</strong> Sıcaklık arttıkça tanecikler daha hızlı hareket edip çarpışır, bu nedenle çözünme hızlanır.</li><li><strong>Karıştırma:</strong> Karıştırmak çözünen ve çözücü taneciklerinin temasını artırarak çözünme süresini kısaltır.</li></ul>' },
          { no: '3', soru: 'Bağımsız değişkenler ve bağımlı değişken nelerdir?',
            cevap: '<ul><li><strong>Bağımsız değişkenler (araştırmacının değiştirdiği):</strong> Temas yüzeyi (tanecik boyutu), karıştırma durumu ve suyun sıcaklığı.</li><li><strong>Bağımlı değişken (ölçülen sonuç):</strong> Çözünme hızı (çözünme süresi).</li></ul>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-87', sayfalar: [87], guncelleme: G,
    konu: 'Kontrol Noktası ve Çözünme Hızı Değerlendirme',
    giris: "Sayfa 87'de temas yüzeyi kontrollü deney düzeneklerini ve üç aşamalı deneyin değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [
      {
        tur: 'Kontrol Noktası', baslik: 'Kontrollü deney düzeneği tasarlama', sayfa: 87,
        sorular: [
          { no: '1', soru: '20 °C sıcaklığında 50 ml musluk suyu ve 10 g toz şeker karışımıyla temas yüzeyinin etkisini test etmek için ikinci karışımın özellikleri ne olmalıdır?',
            cevap: 'Diğer bütün değişkenler eşit tutulmalı, yalnızca şekerin tanecik boyutu (temas yüzeyi) değiştirilmelidir: <strong>20 °C sıcaklığında, 50 ml musluk suyu ve 10 g küp şeker (veya pudra şekeri)</strong> kullanılmalı ve eşit hızda karıştırılmalıdır.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-10 (Genel Değerlendirme)', baslik: 'Ölçüm sonuçları ve önermeler', sayfa: 87,
        sorular: [
          { no: '1', soru: 'Ölçüm sonuçlarını karşılaştırarak hangi koşullarda şekerin daha kısa sürede çözündüğünü belirtiniz.',
            cevap: 'Şekerin küçük tanecikli olduğu (<strong>toz şeker</strong>), kabın <strong>karıştırıldığı</strong> ve suyun <strong>sıcak olduğu</strong> durumlarda çözünme daha kısa sürede gerçekleşmiştir.' },
          { no: '2', soru: 'Çözünme hızına etki eden faktörler ile ilgili hangi önermelere ulaştınız?',
            cevap: '<ol><li>Çözünenin temas yüzeyi arttıkça çözünme hızı artar.</li><li>Çözeltiyi karıştırmak çözünme hızını artırır.</li><li>Çözücünün sıcaklığı arttıkça çözünme hızı artar.</li></ol>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-88', sayfalar: [88], guncelleme: G,
    konu: 'Neler Öğrendik?: Karışım eşleştirme, çözeltilerin fiziksel hâlleri ve deney düzeneği',
    giris: "Sayfa 88'deki 'Neler Öğrendik?' bölümünde karışım çeşitlerini, çözeltilerin fiziksel hâllerini ve sıcaklık-çözünme hızı düzeneğini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'A Bölümü', baslik: 'Homojen ve heterojen eşleştirme', sayfa: 88,
        sorular: [
          { no: 'a-e', soru: 'Verilen ifadeleri homojen veya heterojen karışım ile eşleştiriniz.',
            cevap: '<ul><li><strong>a.</strong> Karışımın her yerinde aynı özellik görülür → <strong>Homojen</strong></li><li><strong>b.</strong> Kendisini oluşturan maddelerin eşit dağılmadığı karışımlardır → <strong>Heterojen</strong></li><li><strong>c.</strong> Alkol-su karışımı örnektir → <strong>Homojen</strong></li><li><strong>ç.</strong> Çözelti de denir → <strong>Homojen</strong></li><li><strong>d.</strong> Tuz-şeker karışımı örnek olarak verilebilir → <strong>Heterojen</strong></li><li><strong>e.</strong> Zeytinyağı-su karışımı örnektir → <strong>Heterojen</strong></li></ul>' },
        ],
      },
      {
        tur: 'B Bölümü', baslik: 'Çözeltiyi oluşturan maddelerin fiziksel hâlleri', sayfa: 88,
        sorular: [
          { no: 'Tablo', soru: 'Verilen çözeltilerin karşısına çözücü ve çözünenin fiziksel hâllerini yazınız.',
            cevap: '<ul><li><strong>deniz suyu:</strong> Sıvı - Katı (su + tuz)</li><li><strong>çelik:</strong> Katı - Katı</li><li><strong>hava:</strong> Gaz - Gaz</li><li><strong>lehim:</strong> Katı - Katı</li><li><strong>kolonya:</strong> Sıvı - Sıvı (su + alkol)</li><li><strong>alkollü su:</strong> Sıvı - Sıvı</li><li><strong>tentürdiyot:</strong> Sıvı - Katı (alkol + iyot)</li><li><strong>şekerli su:</strong> Sıvı - Katı (su + şeker)</li><li><strong>gazoz:</strong> Sıvı - Gaz (ve çözünmüş şeker: Sıvı - Gaz - Katı)</li></ul>' },
        ],
      },
      {
        tur: 'C Bölümü', baslik: 'Sıcaklığın çözünme hızına etkisi deneyi', sayfa: 88,
        sorular: [
          { no: 'C', soru: 'Sıcaklığın çözünme hızına etkisini araştırmak için hangi düzenekler kullanılmalıdır? Önermesini yazınız.',
            cevap: '<strong>II ve III numaralı düzenekler</strong> kullanılmalıdır. <strong>Önerme:</strong> Suyun miktarı (60 ml) ve şeker türü/miktarı (20 g toz şeker) aynı tutulduğunda, sıcaklığı daha yüksek olan suyun (40 °C) bulunduğu III. beherde çözünme II. behere (20 °C) göre daha hızlı gerçekleşir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-89-90', sayfalar: [89, 90], guncelleme: G,
    konu: '4. Bölüm: Karışımların Ayrılması — Deniz suyundan tuz ve ayırma yöntemleri',
    giris: "Sayfa 89 ve 90'da deniz suyundan tuz elde edilmesini, karışım ayırma yöntemlerinin neden değiştiğini cevaplıyoruz.",
    konuOzeti: [
      'Karışımlar tanecik boyutu, yoğunluk, çözünürlük veya kaynama noktası farkı gibi fiziksel özellik farklarıyla bileşenlerine ayrılır.',
    ],
    etkinlikler: [
      {
        tur: 'Bağlantı Noktası', baslik: 'Deniz suyundan tuz eldesi ve farklı karışımlar', sayfa: 89,
        sorular: [
          { no: '1', soru: 'Deniz suyundan tuzun nasıl elde edilebildiğini düşünüyorsunuz?',
            cevap: 'Deniz suyundaki suyun güneş ısısı veya ısıtma yardımıyla <strong>buharlaştırılması</strong> sonucunda su buharlaşarak ortamdan uzaklaşır, kapta/tuzlalarda ise katı tuz kalır.' },
          { no: '2', soru: 'Tuz elde etmek için kullanılan yöntem (buharlaştırma) tüm karışımları ayırmak için kullanılabilir mi?',
            cevap: '<strong>Hayır.</strong> Örneğin kolonya (alkol-su) gibi sıvı-sıvı çözeltilerde sıvının biri uçarken ikisi de buharlaşabilir; zeytinyağı-su gibi karışımlarda ise sıvıların buharlaştırılması yerine yoğunluk farkından yararlanmak çok daha uygundur.' },
          { no: '3', soru: 'Kolonya, zeytinyağı-su, süt, meyve suyu gibi karışımlar başka hangi yöntemlerle ayrılabilir?',
            cevap: '<ul><li><strong>Kolonya (alkol-su):</strong> Kaynama noktası farkından yararlanılarak <strong>damıtma (ayrımsal damıtma)</strong> ile ayrılır.</li><li><strong>Zeytinyağı-su:</strong> Yoğunluk farkından yararlanılarak <strong>ayırma hunisi</strong> ile ayrılır.</li><li><strong>Meyve suyu / Süt:</strong> Katı posa veya kaymak gibi bileşenleri yoğunluk farkı, bekletme veya süzme yöntemleriyle ayrılabilir.</li></ul>' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-11 Değerlendirme', baslik: 'Karışımları ayırma yöntemleri çıkarımları', sayfa: 90,
        sorular: [
          { no: '1-2', soru: 'Tartışma sonucunda ulaştığınız çıkarımları ve ayırma yöntemlerini açıklayınız.',
            cevap: 'Karışımları ayırmak için bileşenlerin fiziksel hâlleri ve birbirinden farklı fiziksel özellikleri dikkate alınır: katı-katı (eleme, mıknatısla ayırma), çözünmeyen katı-sıvı (süzme), çözünen katı-sıvı (buharlaştırma), heterojen sıvı-sıvı (ayırma hunisi), homojen sıvı-sıvı (damıtma).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-92', sayfalar: [92], guncelleme: G,
    konu: 'Etkinlik Noktası-12 Değerlendirme ve V Diyagramı',
    giris: "Sayfa 92'de altı farklı karışımın ayırma yöntemleri için kurulan deneylerin değerlendirmesini ve örnek V diyagramı raporunu paylaşıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-12 Değerlendirme', baslik: 'Fiziksel özelliklere göre ayırma ve V diyagramı', sayfa: 92,
      sorular: [
        { no: '1-3', soru: 'Karışımları ayırmak için seçilen yöntemlerde hangi fiziksel özelliklerden yararlandınız?',
          cevap: '<ul><li><strong>Kum-su / Odun talaşı-su:</strong> Tanecik boyutu farkı → <strong>Süzme</strong></li><li><strong>Tuz-su:</strong> Hal değişimi (buharlaşma) / kaynama farkı → <strong>Buharlaştırma</strong></li><li><strong>Zeytinyağı-su:</strong> Yoğunluk farkı → <strong>Ayırma hunisi</strong></li><li><strong>Etil alkol-su:</strong> Kaynama noktası farkı → <strong>Ayrımsal damıtma</strong></li><li><strong>Kepek-un:</strong> Tanecik boyutu farkı → <strong>Eleme</strong></li></ul>' },
        { no: 'V', soru: 'Örnek V diyagramı nasıl doldurulur? (Ör. Zeytinyağı-su karışımı)', ornekCevap: true,
          cevap: '<strong>Karışımın Adı:</strong> Zeytinyağı-su · <strong>Ayırmada Yararlanılan Fiziksel Özellik:</strong> Yoğunluk farkı · <strong>Hipotez:</strong> Birbiri içinde çözünmeyen ve yoğunlukları farklı sıvılar ayırma hunisiyle ayrılabilir · <strong>Ayırma Yöntemi:</strong> Ayırma hunisi ile ayırma · <strong>Deney Sonucu:</strong> Yoğunluğu büyük olan su alttan muslukla alındı, yoğunluğu küçük olan zeytinyağı ayırma hunisinde kaldı.' },
      ],
    }],
  },
  {
    slug: 'sayfa-94', sayfalar: [94], guncelleme: G,
    konu: 'Kontrol Noktası: Karışımları ayırma yöntemleri tablosu',
    giris: "Sayfa 94'te şeker-su, alkol-su, zeytinyağı-su, kum-su ve ham petrol karışımlarının nasıl ayrılacağını tablo hâlinde cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Karışım ve ayırma yöntemleri', sayfa: 94,
      sorular: [
        { no: '1-5', soru: 'Tablodaki karışımların ayrılmasında kullanılabilecek yöntemleri yazınız.',
          cevap: '<ul><li><strong>şeker-su:</strong> Buharlaştırma</li><li><strong>alkol-su:</strong> Damıtma (ayrımsal damıtma)</li><li><strong>zeytinyağı-su:</strong> Ayırma hunisi ile ayırma (yoğunluk farkı)</li><li><strong>kum-su:</strong> Süzme</li><li><strong>ham petrol:</strong> Damıtma (ayrımsal damıtma)</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-95', sayfalar: [95], guncelleme: G,
    konu: 'Neler Öğrendik?: Ayırma yöntemleri (D/Y ve Doğal Parfüm sorusu)',
    giris: "Sayfa 95'teki 'Neler Öğrendik?' bölümünde karışımların ayrılmasıyla ilgili A ve B etkinliklerini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'A Bölümü', baslik: 'Doğru / Yanlış ve yanlışların doğrusu', sayfa: 95,
        sorular: [
          { no: '1', soru: '( ) Deniz suyunu buharlaştırma yöntemini kullanarak ayırabiliriz.', cevap: '<strong>D</strong>' },
          { no: '2', soru: '( ) Salça yapımında yoğunluk farkından yararlanılır.', cevap: '<strong>Y</strong> — Doğrusu: Salça yapımında domates suyundaki suyun uzaklaştırılması için <strong>buharlaştırma</strong> yönteminden yararlanılır.' },
          { no: '3', soru: '( ) Heterojen sıvı-sıvı karışımlar ayırma hunisiyle ayrılabilir.', cevap: '<strong>D</strong>' },
          { no: '4', soru: '( ) Birbiri içinde çözünen katı-sıvı karışımları buharlaştırma ile ayırabiliriz.', cevap: '<strong>D</strong>' },
          { no: '5', soru: '( ) Karışımları ayırmada kimyasal yöntemlerden yararlanılır.', cevap: '<strong>Y</strong> — Doğrusu: Karışımları ayırmada <strong>fiziksel yöntemlerden</strong> yararlanılır.' },
          { no: '6', soru: '( ) Tüm sıvı-sıvı karışımları damıtma yöntemiyle ayırabiliriz.', cevap: '<strong>Y</strong> — Doğrusu: Damıtma <em>homojen</em> sıvı-sıvı karışımlarda (çözeltilerde) kullanılır; zeytinyağı-su gibi heterojen sıvı-sıvı karışımlar <strong>ayırma hunisi</strong> ile ayrılır.' },
        ],
      },
      {
        tur: 'B Bölümü', baslik: 'Eylül’ün Doğal Parfüm projesi', sayfa: 95,
        sorular: [
          { no: '1', soru: 'Eylül’ün yağ ve suyu ayırmak için kullandığı yöntemin adı nedir?',
            cevap: '<strong>Ayırma hunisi ile ayırma</strong>' },
          { no: '2', soru: 'Yağ ve suyu ayırmak için kullandığı yöntemin dayandığı fiziksel özellik nedir?',
            cevap: '<strong>Yoğunluk farkı</strong>' },
          { no: '3', soru: 'Eylül’ün aromatik yağı saflaştırmak için kullandığı ikinci yöntem nedir?',
            cevap: '<strong>Damıtma</strong> (kaynama noktası farkı)' },
          { no: '4', soru: 'Eylül yaptığı işlemler sonucunda ne tür karışımları hangi yöntemlerle ayırmıştır?',
            cevap: 'İlk işlemde birbiri içinde çözünmeyen yağ-su gibi <strong>heterojen sıvı-sıvı karışımını</strong> yoğunluk farkıyla <strong>ayırma hunisi</strong> kullanarak; ikinci işlemde ise birbiri içinde çözünmüş bileşenlerden oluşan <strong>homojen sıvı-sıvı karışımını (çözeltiyi)</strong> kaynama noktaları farkıyla <strong>damıtma</strong> yöntemini kullanarak ayırmıştır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-97', sayfalar: [97], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (A-B): Doğru/Yanlış ve boşluk doldurma',
    giris: "5. Ünite Sonu Değerlendirme sayfası olan 97. sayfada A bölümü Doğru/Yanlış sorularını ve B bölümü boşluk doldurmaları çözüyoruz.",
    etkinlikler: [
      {
        tur: 'A Bölümü', baslik: 'Doğru / Yanlış ve yanlışların doğrusu', sayfa: 97,
        sorular: [
          { no: '1', soru: '( ) Atomun en hızlı hareket eden tanecikleri protonlardır.', cevap: '<strong>Y</strong> — Doğrusu: Atomun en hızlı hareket eden tanecikleri katmanlarda bulunan <strong>elektronlardır</strong>.' },
          { no: '2', soru: '( ) Thomson atom modeli, proton ve elektronların konumlarından dolayı Güneş sistemine benzetilmektedir.', cevap: '<strong>Y</strong> — Doğrusu: Güneş sistemine benzetilen model <strong>Rutherford atom modelidir</strong> (Thomson üzümlü keke benzer).' },
          { no: '3', soru: '( ) Karbon dioksit molekülü iki çeşit atomdan oluşur.', cevap: '<strong>D</strong> (Karbon ve oksijen)' },
          { no: '4', soru: '( ) Elementler her zaman molekül yapılıdır.', cevap: '<strong>Y</strong> — Doğrusu: Elementler moleküler yapıda (O₂, H₂) olabildiği gibi demir, bakır, helyum gibi <strong>atomik yapıda</strong> da olabilir.' },
          { no: '5', soru: '( ) Elementler periyodik tabloya artan atom numaralarına göre dizilmektedir.', cevap: '<strong>D</strong>' },
        ],
      },
      {
        tur: 'B Bölümü', baslik: 'Verilen kavramlarla cümleleri tamamlama', sayfa: 97,
        sorular: [
          { no: '1', soru: 'Atomun merkezinde ........... adı verilen bölge bulunur.', cevap: '<strong>çekirdek</strong>' },
          { no: '2', soru: 'Atom ile ilgili ilk görüş MÖ 400’lü yıllarda ........... tarafından ortaya atılmıştır.', cevap: '<strong>Democritus</strong>' },
          { no: '3', soru: 'Aynı veya farklı cins atomların bir araya gelerek oluşturdukları atom gruplarına ........... denir.', cevap: '<strong>molekül</strong>' },
          { no: '4', soru: 'Saf maddeler element ve ........... olmak üzere iki grupta incelenir.', cevap: '<strong>bileşik</strong>' },
          { no: '5', soru: 'Elementlerin belirli özelliklerine göre sınıflandırıldığı sisteme ........... denir.', cevap: '<strong>periyodik tablo</strong>' },
          { no: '6', soru: 'Kalsiyum elementi ........... sembolü ile gösterilirken potasyum elementi ........... sembolü ile gösterilir.', cevap: '<strong>Ca</strong> · <strong>K</strong>' },
          { no: '7', soru: 'Soframızda kullandığımız tuz ........... formülü ile gösterilir.', cevap: '<strong>NaCl</strong>' },
          { no: '8', soru: 'Alkollü su karışımı ........... yöntemi ile ayrılabilir.', cevap: '<strong>damıtma</strong>' },
          { no: '9', soru: 'Çözeltiyi oluşturan maddelerden genellikle miktarı fazla olan ........... , miktarı az olan ise ........... olarak adlandırılır.', cevap: '<strong>çözücü</strong> · <strong>çözünen</strong>' },
          { no: '10', soru: 'Zeytinyağı-su karışımı ........... kullanılarak ayrılabilir.', cevap: '<strong>ayırma hunisi</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-98-99', sayfalar: [98, 99], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C1-C5): Çözünme hızı, atom grafiği ve tamir masası',
    giris: "Sayfa 98 ve 99'da Ceyda'nın deneyini, element-bileşik karşılaştırmasını, elektron dizilimi gruplarını, nötr atom grafiğini ve periyodik tablo benzetmesini çözüyoruz.",
    etkinlikler: [{
      tur: 'C Bölümü (1-5. Sorular)', baslik: 'Çözünme hızı, elektron dizilimi ve atom grafiği', sayfa: 98,
      sorular: [
        { no: '1-I', soru: 'Ceyda yaptığı deneyde çözünme hızına etki eden faktörlerden hangisini test etmiştir?',
          cevap: '<strong>Temas yüzeyini (tanecik boyutunu)</strong> test etmiştir (toz şeker ve pudra şekeri karşılaştırması).' },
        { no: '1-II', soru: 'Bağımlı, bağımsız ve kontrol edilen değişkenler nelerdir?',
          cevap: '<ul><li><strong>Bağımlı değişken:</strong> Çözünme süresi (çözünme hızı)</li><li><strong>Bağımsız değişken:</strong> Şekerin temas yüzeyi / tanecik boyutu (toz şeker – pudra şekeri)</li><li><strong>Kontrol edilen değişken:</strong> Su miktarı, su sıcaklığı, şeker kütlesi (40 g)</li></ul>' },
        { no: '2', soru: 'H₂ ve C₆H₁₂O₆ maddelerinin sınıflarını, benzerlik ve farklılıklarını yazınız.',
          cevap: '<strong>H₂ element (molekül yapılı), C₆H₁₂O₆ bileşiktir.</strong><br /><strong>Benzerlikleri:</strong> İkisi de saf maddedir, formülle gösterilir ve moleküler yapıdadır.<br /><strong>Farklılıkları:</strong> H₂ tek cins (hidrojen) atomdan oluşur ve kimyasal yollarla daha basit maddelere ayrılamaz; C₆H₁₂O₆ ise üç farklı cins atomdan (C, H, O) oluşur ve kimyasal yollarla ayrılabilir.' },
        { no: '3', soru: '₇N, ₁₀Ne, ₁₅P, ₁₈Ar elementlerinin elektron dağılımlarını yaparak aynı grupta olanları sınıflandırınız.',
          cevap: '<ul><li><strong>₇N:</strong> 2 - 5 (5A grubu)</li><li><strong>₁₀Ne:</strong> 2 - 8 (8A grubu)</li><li><strong>₁₅P:</strong> 2 - 8 - 5 (5A grubu)</li><li><strong>₁₈Ar:</strong> 2 - 8 - 8 (8A grubu)</li></ul><strong>Aynı gruptakiler:</strong> ₇N ile ₁₅P (5A grubu) ve ₁₀Ne ile ₁₈Ar (8A grubu).' },
        { no: '4-I', soru: 'Nötr atom grafiğine göre aşağıdaki ifadelerden hangisi doğrudur?',
          cevap: '<strong>C) Atomun yapısında bulunan yüksüz parçacık sayısı 6’dır.</strong>',
          aciklama: 'Katmanda 4 elektron olduğuna göre nötr atomda proton sayısı da 4’tür. Çekirdekte toplam 10 parçacık (proton + nötron) bulunduğu için nötron sayısı 10 - 4 = 6’dır.' },
        { no: '4-II', soru: 'Grafikteki atomun elektron dağılımını yaparak grup ve periyot numarasını bulunuz.',
          cevap: '4 elektrona sahip olduğu için elektron dizilimi <strong>2 - 2</strong> şeklindedir. 2 katmanı olduğu için <strong>2. periyot</strong>, son katmanında 2 elektron olduğu için <strong>2A grubunda</strong> yer alır (Berilyum).' },
        { no: '4-III', soru: 'Bu atomun kararlı hâle nasıl geçeceğini ve iyon yükünü bulunuz.',
          cevap: 'Son katmanındaki <strong>2 elektronu vererek</strong> dublet kuralına uyar ve kararlı hâle geçer; iyon yükü <strong>+2</strong> olur.' },
        { no: '5-I', soru: 'Düzenli tamir masası ile periyodik tablo arasında nasıl bir benzerlik kurulabilir?', ornekCevap: true,
          cevap: 'Tamir masasında aletlerin özelliklerine göre dizilmesi aranan aleti hızla bulmayı sağlar; periyodik tabloda da elementlerin özelliklerine ve atom numaralarına göre sıralanması bilim insanlarının aradıkları elementin özelliklerini kolayca incelemesini sağlar.' },
        { no: '5-II', soru: 'Periyodik tablodaki grup ve periyot düzeni ile tamir masasındaki yerleşim arasındaki benzerlik nedir?', ornekCevap: true,
          cevap: 'Tamir masasında benzer işlevli aletlerin (örneğin anahtarların boy sırasıyla) aynı sırada veya sütunda toplanması gibi, periyodik tabloda da benzer kimyasal özellik taşıyan elementler aynı grupta (sütunda), katman sayıları aynı olanlar aynı periyotta (satırda) yer alır.' },
        { no: '5-III', soru: 'Düzenli bir sistemin çalışmalarda ne gibi avantajlar sağlayacağını günlük hayattan örneklerle açıklayınız.', ornekCevap: true,
          cevap: 'Kütüphanede kitapların konularına göre raflanması, markette ürünlerin reyonlara ayrılması veya eczanede ilaçların alfabetik dizilmesi hem zamandan tasarruf sağlar hem de hata yapma ihtimalini azaltır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-100-101', sayfalar: [100, 101], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C6-C8 ve Bulmaca)',
    giris: "5. ünitenin son sayfaları olan 100 ve 101. sayfalarda kart oyunu, stadyum atom benzetmesi, karışım ayırma soruları ve ünite bulmacasını çözüyoruz.",
    etkinlikler: [
      {
        tur: 'C Bölümü (6-8. Sorular)', baslik: 'Kart oyunu, stadyum modeli ve K-L-M karışımları', sayfa: 100,
        sorular: [
          { no: '6-I', soru: 'Deniz (sarı-mavi-kırmızı), Yüksel (sarı-sarı-mavi) ve Senem’in (mavi-kırmızı-kırmızı) kartlarına göre hangi ifade doğrudur?',
            cevap: '<strong>A) Deniz’in çektiği kartlarda yazan maddeler tuzlu su, sodyum ve karbon dioksit olabilir.</strong>',
            aciklama: 'Mavi: Element, Kırmızı: Bileşik, Sarı: Karışım. Deniz sırasıyla Sarı (tuzlu su), Mavi (sodyum), Kırmızı (karbon dioksit) çekmiştir.' },
          { no: '6-II', soru: 'Yüksel’in çektiği kartlara (sarı, sarı, mavi) uygun üç madde örneği yazınız.', ornekCevap: true,
            cevap: '<strong>Ayran, salata ve bakır</strong> (iki karışım ve bir element).' },
          { no: '6-III', soru: 'Hangi öğrenci çektiği kartlardan birinin rengini değiştirirse tüm kartlarında saf olmayan madde örnekleri yer alır?',
            cevap: '<strong>Yüksel</strong> (iki sarı kartı vardır; tek mavi kartını sarıya çevirirse üç kartı da karışım yani saf olmayan madde olur).' },
          { no: '7-I', soru: 'Stadyum benzetmesiyle ilgili ifadelerden hangisi yanlıştır?',
            cevap: '<strong>D) Tribünün en üst sırasında oturan bir seyircinin yeşil sahanın merkezine uzaklığı atomun çapını temsil eder.</strong>' },
          { no: '7-II', soru: 'Yanlış ifadenin doğrusunu yazınız.',
            cevap: 'Tribünün en üst sırasında oturan bir seyircinin yeşil sahanın merkezine uzaklığı atomun çapını değil, <strong>atom yarıçapını</strong> temsil eder.' },
          { no: '8-I', soru: 'K-M ve L-M karışımlarıyla ilgili hangi ifade yanlıştır?',
            cevap: '<strong>B) M maddesi sodyum klorür olabilir.</strong>',
            aciklama: 'K-M buharlaşırken kapta K kalıyor ve M L-M ayırma hunisinden ayrılan ilk sıvı olduğuna göre M sıvıdır; sodyum klorür gibi bir katı olamaz.' },
          { no: '8-II', soru: 'K, L ve M maddelerinin fiziksel hâllerini yazınız.',
            cevap: '<ul><li><strong>K:</strong> Katı</li><li><strong>L:</strong> Sıvı</li><li><strong>M:</strong> Sıvı</li></ul>' },
        ],
      },
      {
        tur: 'Ç Bölümü', baslik: '5. Ünite bulmacası', sayfa: 101,
        sorular: [
          { no: '1', soru: 'Yukarıdan aşağıya: Heterojen sıvı-sıvı karışımlarını ayırmak için kullanılan yöntemdir.', cevap: '<strong>AYIRMA HUNİSİ</strong> (yoğunluk farkı esasına dayanır)' },
          { no: '2', soru: 'Yukarıdan aşağıya: Dışarıdan bakıldığında tek bir madde gibi görünen karışımlardır.', cevap: '<strong>HOMOJEN KARIŞIM</strong>' },
          { no: '5', soru: 'Yukarıdan aşağıya: Atom ile ilgili ilk kez bilimsel çalışmalar yapan bilim insanıdır.', cevap: '<strong>DALTON</strong>' },
          { no: '7', soru: 'Yukarıdan aşağıya: Aynı ya da farklı en az iki atomdan oluşan atom gruplarıdır.', cevap: '<strong>MOLEKÜL</strong>' },
          { no: '3', soru: 'Soldan sağa: Elementlerin artan atom numaralarına göre dizildiği sistemdir.', cevap: '<strong>PERİYODİK TABLO</strong>' },
          { no: '4', soru: 'Soldan sağa: Atomun çekirdeğinde bulunan pozitif yüklü taneciktir.', cevap: '<strong>PROTON</strong>' },
          { no: '6', soru: 'Soldan sağa: Maddenin tüm özelliklerini gösteren en küçük yapı taşıdır.', cevap: '<strong>ATOM</strong>' },
          { no: '8', soru: 'Soldan sağa: Katmanlarda hareket eden negatif yüklü taneciktir.', cevap: '<strong>ELEKTRON</strong>' },
          { no: '9', soru: 'Soldan sağa: Her yerinde aynı özelliği göstermeyen karışımlardır.', cevap: '<strong>HETEROJEN KARIŞIM</strong>' },
          { no: '10', soru: 'Soldan sağa: En az iki farklı element atomunun kendi özelliklerini kaybederek oluşturduğu saf maddedir.', cevap: '<strong>BİLEŞİK</strong>' },
        ],
      },
    ],
  },
];
