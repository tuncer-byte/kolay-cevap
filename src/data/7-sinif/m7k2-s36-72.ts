import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 2. Kitap, 6. Tema: Sayılar ve Nicelikler (2) (sayfa 36-72).
 * Oran, birimli/birimsiz oran, denk oran, birim oran, orantı (doğru/ters) ve problemleri.
 */
const G = '2026-12-05';

export const sayfalar36_72: CevapSayfasi[] = [
  {
    slug: 'sayfa-36', sayfalar: [36], guncelleme: G,
    konu: 'Neler Biliyoruz? Toplamsal ve çarpımsal karşılaştırma, örüntü',
    giris: "Sayfa 36'da mikroplastik farkındalığı üzerinden matara ve pet şişe kullanan öğrenci sayılarını toplamsal ve çarpımsal olarak karşılaştırıyor (1) ve plastik kapak örüntüsünün tekrar birimini buluyoruz (2).",
    etkinlikler: [{
      tur: 'Neler Biliyoruz?', baslik: 'Karşılaştırma ve örüntü soruları', sayfa: 36,
      sorular: [
        { no: '1a-ç', soru: '90 matara ve 60 pet şişe kullanan öğrenci sayılarını karşılaştırarak boşlukları doldurunuz.',
          cevap: `<ul>
<li><strong>a)</strong> Pet şişe kullananların sayısı matara kullananların sayısından <strong>30</strong> kişi azdır (<code>90 - 60 = 30</code>).</li>
<li><strong>b)</strong> Matara kullananların sayısı pet şişe kullananların sayısından <strong>30</strong> kişi fazladır.</li>
<li><strong>c)</strong> Matara kullananların sayısı pet şişe kullananların sayısının <strong>1,5 (veya 3/2)</strong> katıdır (<code>90 / 60 = 3/2 = 1,5</code>).</li>
<li><strong>ç)</strong> Pet şişe kullananların sayısı matara kullananların sayısının <strong>2/3</strong>’ü kadardır (<code>60 / 90 = 2/3</code>).</li>
</ul>` },
        { no: '2a-b', soru: '3 beyaz ve 6 mavi kapaktan oluşan 9 kapaklık örüntünün en küçük tekrar birimi nedir? 48 kapakta kaçar adet bulunur?',
          cevap: `<ul>
<li><strong>a) A)</strong> 1 beyaz, 2 mavi kapak (<code>3 beyaz : 6 mavi = 1 : 2</code>; 3 kapaklık birim 3 kez tekrarlandığında 9 kapak eder).</li>
<li><strong>b)</strong> Her tekrar biriminde 3 kapak vardır ve <code>48 ÷ 3 = 16</code> tekrar birimi oluşur. Bu nedenle <code>16 × 1 = 16</code> <strong>beyaz</strong> ve <code>16 × 2 = 32</code> <strong>mavi</strong> kapak kullanılır.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-37', sayfalar: [37], guncelleme: G,
    konu: 'Başlayalım: Çilek Festivali (Karışım yoğunluğu ve karşılaştırma)',
    giris: "Sayfa 37'de aynı sürahiden doldurulan iki bardaktaki çilekli sütün tadını, farklı tariflerdeki çilek yoğunluğunu ve Asya ile Oğuz'un aldığı çilek miktarlarını karşılaştırıyoruz.",
    etkinlikler: [{
      tur: 'Başlayalım', baslik: '1., 2. ve 3. sorular', sayfa: 37,
      sorular: [
        { no: '1a-c', soru: 'Aynı sürahiden konulan büyük ve küçük bardaktaki çilekli sütlerin özellikleri ve tadı aynı mıdır?',
          cevap: `<ul>
<li><strong>a)</strong> Benzer özellik: İkisi de aynı karışımdan doldurulduğu için süt-çilek oranı ve rengi aynıdır. Farklı özellik: Bardak boyutları ve içlerindeki toplam miktar farklıdır.</li>
<li><strong>b)</strong> Evet, <strong>tadı aynıdır</strong>; çünkü aynı sürahideki karışımın her mililitresindeki çilek ve süt oranı aynıdır.</li>
<li><strong>c)</strong> Çilek tadını artırmak için karışıma daha fazla çilek eklenebilir (veya süt azaltılabilir); azaltmak için süt eklenebilir.</li>
</ul>` },
        { no: '2', soru: '1 su bardağı süt + 4 çilek (I) ile 1 su bardağı süt + 5 çilek (II) karışımlarından hangisinin tadı daha yoğundur?',
          cevap: '<strong>(II) numaralı bardaktaki</strong> çilekli sütün tadı daha yoğundur; çünkü süt miktarları eşit (1’er su bardağı) iken II. bardakta daha fazla çilek (5 adet &gt; 4 adet) kullanılmıştır.' },
        { no: '3', soru: 'Asya 500 g, Oğuz 1250 g çilek aldığına göre olabildiğince çok ilişki kurarak karşılaştırınız.',
          cevap: `<ul>
<li>Oğuz, Asya’dan <code>1250 - 500 = 750 g</code> daha fazla çilek almıştır (Asya 750 g daha az almıştır).</li>
<li>Oğuz’un aldığı çilek miktarı Asya’nınkinin <code>1250 / 500 = 2,5 (5/2)</code> katıdır.</li>
<li>Asya’nın aldığı çilek, Oğuz’unkinin <code>500 / 1250 = 2/5</code>’i (%40’ı) kadardır.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-38-39', sayfalar: [38, 39], guncelleme: G,
    konu: 'Oran: Toplamsal ve Çarpımsal İlişki (Dinozor-Zürafa, Çağan-Ali)',
    giris: "Sayfa 38 ve 39'da Mamenchisaurus dinozoru (15 m) ile zürafanın (2,5 m) boyun uzunluklarını, Çağan ile Ali'nin koşu sürelerini ve toplamsal/çarpımsal karşılaştırmaları inceliyoruz.",
    konuOzeti: [
      'Toplamsal ilişki: Toplama veya çıkarma ile “kaç fazla / kaç az” karşılaştırması yapar.',
      'Çarpımsal ilişki: Çarpma veya bölme ile “kaç katı / kaçta kaçı” karşılaştırması yapar.',
    ],
    etkinlikler: [
      {
        tur: 'Öğrenelim', baslik: 'Dinozor ve zürafanın boyun uzunlukları tablosu (s. 38)', sayfa: 38,
        sorular: [
          { no: 'a-c', soru: '15 m ve 2,5 m boyun uzunluklarını toplamsal (T) ve çarpımsal (Ç) olarak karşılaştırınız.',
            cevap: `<ul>
<li>Dinozorun boynu zürafanın boynundan <code>15 - 2,5 = 12,5 m</code> uzundur (veya zürafanınki 12,5 m kısadır) → <strong>Çıkarma → T</strong></li>
<li>Dinozorun boynu zürafanın boynunun <code>15 ÷ 2,5 = 6</code> katıdır → <strong>Bölme → Ç</strong></li>
<li>Zürafanın boynu dinozorun boynunun <code>2,5 / 15 = 1/6</code>’sı kadardır → <strong>Bölme → Ç</strong></li>
</ul>` },
        ],
      },
      {
        tur: 'Uygulayalım 1 · Sorular', baslik: 'Koşu süreleri, T/Ç sınıflandırma ve kat farkı (s. 39)', sayfa: 39,
        sorular: [
          { no: '1a-c', soru: 'Çağan 36 dk, Ali 12 dk koştuğuna göre a, b, c sorularını yanıtlayınız.',
            cevap: '<strong>a)</strong> <code>36 - 12 = 24 dk</code> fazla koşmuştur. · <strong>b)</strong> <code>36 ÷ 12 = 3</code> katıdır. · <strong>c)</strong> a şıkkında çıkarma işlemi yapıldığı için <strong>toplamsal</strong>, b şıkkında bölme yapıldığı için <strong>çarpımsal</strong> ilişki kurulmuştur.' },
          { no: '2a-c', soru: 'İfadelerin başına toplamsal ise “T”, çarpımsal ise “Ç” yazınız.',
            cevap: '<strong>a) T</strong> (5 fazladır → toplama/çıkarma) · <strong>b) Ç</strong> (5/3 katıdır → çarpma/bölme) · <strong>c) Ç</strong> (her 1 bardak için 1,5 bardak → kat/oran ilişkisi)' },
          { no: 'Uyg. 1', soru: '“I. A, B’nin 3 katıdır” ve “II. A, B’nin 3 katı kadar fazladır” ifadeleri aynı anlama mı gelir?',
            cevap: '<strong>Hayır, aynı değildir.</strong> I. ifadede <code>A = 3B</code>’dir. II. ifadede “3 katı kadar fazladır” demek B’ye kendi 3 katının eklenmesi demektir; yani <code>A = B + 3B = 4B</code> (4 katı) olur.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-40', sayfalar: [40], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 1: Fesleğen ve Nane Fidelerinin Uzaması',
    giris: "Sayfa 40'taki sütun grafiğinden fesleğen (8 cm → 12 cm) ve nane (12 cm → 16 cm) fidelerinin bir haftalık boy değişimlerini hem toplamsal hem çarpımsal olarak karşılaştırıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 1', baslik: 'Grafik yorumlama ve boşluk doldurma', sayfa: 40,
      sorular: [
        { no: 'a', soru: 'Toplamsal ve çarpımsal ilişkiye göre her fidenin bir haftalık uzamasını hesaplayınız.',
          cevap: `<ul>
<li><strong>Toplamsal ilişki:</strong> Fesleğen <code>12 - 8 = 4 cm</code>, Nane <code>16 - 12 = 4 cm</code> artmıştır (eşit miktarda uzamıştır).</li>
<li><strong>Çarpımsal ilişki:</strong> Fesleğen <code>12 / 8 = 3/2 = 1,5</code> katına, Nane ise <code>16 / 12 = 4/3 ≈ 1,33</code> katına çıkmıştır.</li>
</ul>` },
        { no: 'b', soru: 'Verilen cümlelerdeki boşlukları doldurunuz.',
          cevap: `<ul>
<li>Fidelerin boy uzunluklarındaki değişim <strong>toplamsal</strong> ilişki kurularak incelenirse fidelerin boylarının eşit miktarda (4 cm) uzadığı söylenebilir.</li>
<li>Fidelerin boy uzunluklarındaki değişim <strong>çarpımsal</strong> ilişki kurularak incelenirse fesleğen fidesi kendi uzunluğunun <strong>3/2 (1,5)</strong> katına, nane fidesi kendi uzunluğunun <strong>4/3</strong> katına çıktığı için <strong>fesleğen</strong> fidesinin <strong>nane</strong> fidesinden daha fazla uzadığı söylenebilir.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-41', sayfalar: [41], guncelleme: G,
    konu: 'Oran Gösterimi ve Uygulayalım 2: Kuş Sayıları ve Atıştırmalık Tarifi',
    giris: "Sayfa 41'de oranların farklı sembolik gösterimlerini (a:b, a/b) kullanarak yüzde ifadelerinin oran belirtip belirtmediğini inceliyor ve Uygulayalım 2 sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Uygulayalım 2 & Bilgi Kutusu', baslik: 'Oran tablosu ve tarif oranları', sayfa: 41,
      sorular: [
        { no: 'Bilgi', soru: 'Yüzde gösterimler (örneğin %75) bir oran belirtir mi?',
          cevap: '<strong>Evet, belirtir.</strong> %75, bir parçanın 100 eşit parçalık bütüne oranı yani <code>75 : 100</code> (veya <code>75/100 = 3/4</code>) demektir.' },
        { no: '1', soru: '5 akbalıkçıl ve 3 arı kuşu için tablodaki oranları ve sözel ifadeleri tamamlayınız.',
          cevap: `<ul>
<li><strong>Arı kuşlarının sayısının akbalıkçıl sayısına oranı:</strong> <code>3 : 5</code> (<code>3/5</code>)</li>
<li><strong>Akbalıkçıl sayısının toplam kuş sayısına oranı (5 / 8):</strong> Paydası tüm kuşların sayısıdır: <code>5/8</code></li>
<li><strong>Arı kuşlarının sayısının tüm kuşların sayısına oranı (3 : 8):</strong> <code>3 : 8</code></li>
<li><strong>Tüm kuşların sayısının arı kuşu sayısına oranı (8 : 3):</strong> <em>“Tüm kuşların sayısının arı kuşlarının sayısına oranı”</em></li>
<li><strong>Tüm kuşların sayısının akbalıkçıl sayısına oranı:</strong> <code>8 : 5</code> (<code>8/5</code>)</li>
</ul>` },
        { no: '2', soru: '2 ölçek yulaf, 1 ölçek badem, 3 ölçek kuru üzüm, 2 ölçek kuru dut tarifinden en az 3 oran yazınız.',
          cevap: `<ul>
<li>Yulaf ölçüsünün badem ölçüsüne oranı: <code>2 : 1</code> veya <code>2/1</code></li>
<li>Badem ölçüsünün kuru üzüm ölçüsüne oranı: <code>1 : 3</code> veya <code>1/3</code></li>
<li>Kuru dut ölçüsünün toplam malzeme ölçüsüne (8 ölçek) oranı: <code>2 : 8</code> veya <code>2/8 = 1/4</code></li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-42', sayfalar: [42], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 1: Sürdürülebilir Yaşam Alışkanlıklarımız',
    giris: "Sayfa 42'de 5 kişilik grupta sürdürülebilir yaşam alışkanlıklarıyla ilgili veri toplayıp oranlar kurmaya yönelik sınıf etkinliği örneğini sunuyoruz.",
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 1', baslik: 'Örnek grup verisi ve oran ifadeleri', sayfa: 42,
      sorular: [
        { no: '1-5', soru: '5 kişilik bir grupta geri dönüşüm veya bez çanta kullanımı gibi bir alışkanlık üzerinden oran örnekleri oluşturunuz.',
          cevap: '<strong>Örnek Veri:</strong> 5 kişilik grupta 4 öğrenci “Gereksiz yanan ışıkları söndürürüm”, 1 öğrenci “bazen unuturum” demiştir.<br>• Alışkanlığı uygulayanların tüm gruba oranı: <code>4 : 5</code> veya <code>4/5</code><br>• Uygulayanların uygulamayanlara oranı: <code>4 : 1</code> veya <code>4/1</code><br><em>Günlük hayatta oran; harita ölçeklerinde, yemek tariflerinde, ilaç dozlarında, hız ve yakıt verimliliği hesaplarında kullanılır.</em>', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-43', sayfalar: [43], guncelleme: G,
    konu: 'Birimli ve Birimsiz Oran: Yağmur Suyu Hasadı',
    giris: "Sayfa 43'te yağmur suyu deposundaki 90 L suyun kullanımı üzerinden ölçü birimlerinin aynı veya farklı olmasına göre birimli ve birimsiz oran kavramlarını keşfediyoruz.",
    etkinlikler: [{
      tur: 'Birimli Birimsiz Oran', baslik: 'a, b, c ve ç soruları', sayfa: 43,
      sorular: [
        { no: 'a-b', soru: 'I numaralı orandaki (a ve b) ve III numaralı orandaki (c ve d) ölçü birimleri nelerdir?',
          cevap: '<strong>a)</strong> a (60 litre) ve b (30 litre) niceliklerinin her ikisinin de birimi <strong>litre (L)</strong>’dir.<br><strong>b)</strong> c (90 litre) niceliğinin birimi <strong>litre (L)</strong>, d (3 saat) niceliğinin birimi <strong>saat (sa.)</strong>’tir.' },
        { no: 'c-ç', soru: 'Birimlerin aynı/farklı olması oranın birimini nasıl etkiler? I, II ve III numaralı oranları sınıflandırınız.',
          cevap: `<ul>
<li><strong>c)</strong> Aynı ölçü birimine sahip nicelikler bölündüğünde birimler sadeleşir ve ortaya <strong>birimsiz</strong> bir oran çıkar; farklı birimlere sahip nicelikler bölündüğünde sadeleşme olmaz ve sonuç yeni bir birime (ör. L/sa.) sahip <strong>birimli oran</strong> olur.</li>
<li><strong>ç) Birimsiz oranlar:</strong> I (<code>60 L / 30 L = 2/1</code>) ve II (<code>60 L / 90 L = 2/3</code>) · <strong>Birimli oran:</strong> III (<code>90 L / 3 sa. = 30 L/sa.</code>)</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-44', sayfalar: [44], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 2: Parça-Parça ve Parça-Bütün İlişkisi',
    giris: "Sayfa 44'te birimsiz oranlarda parça-parça ile parça-bütün ilişkisini ayırt ediyor ve her oranın neden kesir belirtmediğini açıklıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 2 & Dikkat', baslik: 'Parça-parça, parça-bütün ve kesir farkı', sayfa: 44,
      sorular: [
        { no: 'a-b', soru: 'I ve II numaralı oranlar hangi ilişkiyi gösterir? Boşluğu doldurunuz ve kesir farkını açıklayınız.',
          cevap: `<ul>
<li><strong>a)</strong> a (60 L) ve b (30 L) birer <strong>parça</strong>, c (90 L) ise <strong>bütün</strong>dür. I. oran (60 L / 30 L) <strong>parça-parça</strong> ilişkisini; II. oran (60 L / 90 L) <strong>parça-bütün</strong> ilişkisini gösterir.<br>Boşluk: “<strong>Birimsiz</strong> oranlar, parça-<strong>parça</strong> veya parça-<strong>bütün</strong> ilişkisi belirtir.”</li>
<li><strong>b)</strong> II. oran (2/3) bir bütünün (90 L) içindeki parçayı (60 L) gösterdiği için hem oran hem kesirdir. Ancak I. oran (2/1) bir bütünün parçasını değil iki ayrı parçayı karşılaştırdığı için kesir sembolüyle yazılsa bile <strong>kesir belirtmez</strong>.</li>
</ul>` },
        { no: 'Dikkat', soru: '%25 ve “karenin köşegen uzunluğunun kenar uzunluğuna oranı” hangi ilişkiyi içerir?',
          cevap: '<strong>%25</strong> (= 25/100) bütünün 100 parçasından 25’ini gösterdiği için <strong>parça-bütün</strong> ilişkisi içerir. <strong>Karenin köşegeninin kenarına oranı</strong> ise iki ayrı uzunluk elemanını karşılaştırdığından <strong>parça-parça</strong> ilişkisi içerir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-45', sayfalar: [45], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 3: Birimli Oranların Yorumlanması',
    giris: "Sayfa 45'te 30 L/sa. sulama hızı örneği üzerinden birimli oranların orijinal niceliklerden farklı yeni bir anlam (hız, yoğunluk, verimlilik) taşımasını inceliyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 3', baslik: 'Birimli oranların anlamı', sayfa: 45,
      sorular: [
        { no: 'a-b', soru: '30 L/sa. oranı ne ifade eder? Sulama hızı olarak yorumlanabilir mi?',
          cevap: '<strong>a)</strong> 1 saatte harcanan su miktarının 30 litre olduğunu ifade eder.<br><strong>b) Evet;</strong> litre ve saat ölçümlerinden bağımsız olarak “saatlik sulama hızı” anlamına gelen yeni bir büyüklük oluşturur.' },
        { no: '3', soru: 'Nüfus yoğunluğu, internet hızı, su tüketimi, enerji verimliliği ve benzeri oranların hangi niceliklerden oluştuğunu açıklayınız.',
          cevap: `<ul>
<li><strong>Nüfus yoğunluğu (kişi/km²):</strong> Kişi sayısı / yüz ölçümü (1 km²’ye düşen insan sayısı).</li>
<li><strong>İnternet hızı (Mbps / MB/sn):</strong> Aktarılan veri miktarı / süre.</li>
<li><strong>Su tüketimi (L/kişi veya L/gün):</strong> Harcanan su miktarı / kişi veya gün sayısı.</li>
<li><strong>Enerji verimliliği:</strong> Üretilen yararlı iş (veya ürün) / harcanan enerji miktarı.</li>
<li><strong>Üretim kapasitesi (adet/sa.):</strong> Üretilen ürün sayısı / süre.</li>
<li><strong>Karbon ayak izi oranı:</strong> Salınan sera gazı miktarı (kg CO₂) / kişi veya zaman.</li>
<li><strong>Solunum hızı (nefes/dk.):</strong> Nefes alıp verme sayısı / dakika.</li>
<li><strong>Cinsiyet oranı (birimsiz) &amp; Okuryazarlık oranı (parça-bütün):</strong> Bir gruptaki kadın/erkek sayısı oranı; okuryazar kişi sayısının toplam nüfusa oranı.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-46', sayfalar: [46], guncelleme: G,
    konu: 'Uygulayalım 3: Birimli/Birimsiz Oran Tablosu ve Gerçek Hayat Problemleri',
    giris: "Sayfa 46'da oran kavramlarını boşluklara yerleştiriyor (1), 5 farklı durumun oranını ve türünü belirliyor (2) ve Celal Aşkın klavye hızı (4) ile atık geri dönüşüm oranını (5) çözüyoruz.",
    etkinlikler: [{
      tur: 'Uygulayalım 3', baslik: '1-5. alıştırmalar', sayfa: 46,
      sorular: [
        { no: '1', soru: 'Tanım metnindeki boşlukları uygun kavramlarla doldurunuz.',
          cevap: 'İki niceliğin çarpımsal ilişki kurularak karşılaştırılmasına <strong>oran</strong> denir. Farklı birimlere sahip olduğu oranlara <strong>birimli oran</strong>, aynı birimlere sahip olduğu oranlara <strong>birimsiz oran</strong> denir. Birimsiz oranlar parça-<strong>parça</strong> veya parça-<strong>bütün</strong> ilişkisi belirtir.' },
        { no: '2 (a-e)', soru: 'a-e durumlarının oranlarını ve birimli/birimsiz türünü yazınız.',
          cevap: `<ul>
<li><strong>a)</strong> <code>100 g / 400 g = 1/4</code> → <strong>Birimsiz (parça-parça)</strong></li>
<li><strong>b)</strong> <code>300 km / 2 sa. = 150 km/sa.</code> → <strong>Birimli (km/sa.)</strong></li>
<li><strong>c)</strong> <code>250 kişi / 5 km² = 50 kişi/km²</code> → <strong>Birimli (kişi/km²)</strong></li>
<li><strong>ç)</strong> <code>50 L / 5 gün = 10 L/gün</code> → <strong>Birimli (L/gün)</strong></li>
<li><strong>d)</strong> <code>30 sayfa / 70 sayfa = 3/7</code> → <strong>Birimsiz (parça-bütün)</strong></li>
<li><strong>e)</strong> <code>3 kg / 10 kedi = 0,3 kg/kedi</code> (veya <code>300 g/kedi</code>) → <strong>Birimli (kg/kedi)</strong></li>
</ul>` },
        { no: '3', soru: '2 : 5 oranını sağlayan parça-parça ve parça-bütün örnekleri yazınız.',
          cevap: '<strong>Parça-parça:</strong> Bir sınıfta 2 gözlüklü öğrenciye karşılık 5 gözlüksüz öğrenci olması (2:5).<br><strong>Parça-bütün:</strong> 5 kalemin 2’sinin kırmızı olması (2:5).', ornekCevap: true },
        { no: '4-5', soru: 'Celal Aşkın’ın yazma hızı oranı ile TÜİK atık geri dönüşüm oranını bulunuz.',
          cevap: '<strong>4)</strong> <code>156 kelime / 1 dk. = 156 kelime/dk.</code> (Birimli oran).<br><strong>5)</strong> 400 kg’ın %20’si <code>400 × 20/100 = 80 kg</code> geri dönüştürülebilir atıktır. Oran: <code>80 kg / 400 kg = 1/5</code> → <strong>Birimsiz (parça-bütün)</strong> oran.' },
      ],
    }],
  },
  {
    slug: 'sayfa-47', sayfalar: [47], guncelleme: G,
    konu: 'Denk Oran: Limonata Tarifi ve Çift Sayı Doğrusu',
    giris: "Sayfa 47'de 8 limon ve 12 bardak şekerli suyla hazırlanan limonata tarifinin oranını bozmadan daha az ve daha fazla miktarlarda denk tarifler elde ediyoruz.",
    etkinlikler: [{
      tur: 'Denk Oran', baslik: 'Tablo, çift sayı doğrusu ve kural', sayfa: 47,
      sorular: [
        { no: 'a-c', soru: 'Limonata tarifini tablo ve çift sayı doğrusu üzerinde genişletip sadeleştiriniz.',
          cevap: `<ul>
<li><strong>Daha az (bölerek sadeleştirme):</strong> <code>2 limon : 3 bardak</code> (÷4) veya <code>4 limon : 6 bardak</code> (÷2)</li>
<li><strong>Tarif:</strong> <code>8 limon : 12 bardak</code></li>
<li><strong>Daha fazla (çarparak genişletme):</strong> <code>16 limon : 24 bardak</code> (×2) veya <code>24 limon : 36 bardak</code> (×3)</li>
</ul>`,
          aciklama: 'Aynı oranı koruyarak sonsuz sayıda denk tarif oluşturulabilir.' },
        { no: 'ç-d', soru: 'Boşlukları doldurunuz ve malzemelerin aynı oranda değiştirilmesinin tada etkisini açıklayınız.',
          cevap: '<strong>ç)</strong> ...şekerli su miktarı da <strong>n</strong> katına çıkarılmalı, limon sayısı n’ye bölündüğünde şekerli su miktarı da <strong>n’ye</strong> bölünmelidir. Böylece malzemeler aynı <strong>oranda</strong> artırılmış veya azaltılmış olur.<br><strong>d)</strong> Malzemeler aynı oranda artırılıp azaltıldığında karışımın oranı korunduğu için yemeğin veya içeceğin <strong>tadı değişmez</strong> (aynı kalır).' },
      ],
    }],
  },
  {
    slug: 'sayfa-48', sayfalar: [48], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 4: Boya Miktarları ve Denk Oran Grafiği',
    giris: "Sayfa 48'de 2 kova mavi boyaya 5 kova sarı boya karıştırılan yeşil boya tarifinde yatay/dikey ilişkileri buluyor, eşitliği tamamlıyor ve grafikten aynı renk tonunu veren noktaları seçiyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 4', baslik: 'Tablo, eşitlik ve grafik yorumlama', sayfa: 48,
      sorular: [
        { no: 'Tablo & a', soru: 'Tabloyu doldurunuz ve yatay/dikey ilişki sorularını yanıtlayınız.',
          cevap: `<ul>
<li><strong>Tablo satırları (Mavi / Sarı):</strong> <code>2 / 5</code> · <code>4 / 10</code> · <code>6 / 15</code> · <code>8 / 20</code> · <code>10 / 25</code> (örnek bir sonraki satır)</li>
<li>Her 2 kova mavi artışına karşılık sarı boya <strong>5 kova</strong> artırılmalıdır.</li>
<li>Mavi 3 katına çıktığında sarı da <strong>3 katına</strong> (15’e) çıkar.</li>
<li>Sarı boya miktarı mavi boya miktarının her zaman <code>5/2 = 2,5</code> katıdır.</li>
</ul>` },
        { no: 'b-c', soru: 'Eşitliği tamamlayınız, grafikten aynı tonu veren noktaları seçiniz ve oluşan şekli açıklayınız.',
          cevap: `<ul>
<li><strong>b)</strong> <code>2/5 = 4/10 = 6/15 = 8/20 = 10/25 = ...</code></li>
<li><strong>c)</strong> Yatay eksen <em>Sarı</em>, dikey eksen <em>Mavi</em> boyayı gösterdiğinden mavi/sarı = 2/5 oranını sağlayan noktalar <strong>B (5, 2)</strong>, <strong>D (10, 4)</strong>, <strong>E (15, 6)</strong> ve <strong>F (20, 8)</strong>’dir. Başlangıç noktası K(0, 0)’dan başlayıp bu noktalardan geçerek devam eden düz çizgi bir <strong>ışın</strong>dır ve bu ışın üzerindeki noktaların aynı denk orana (aynı yeşil tonuna) sahip olduğunu gösterir.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-49', sayfalar: [49], guncelleme: G,
    konu: 'Uygulayalım 4 & 5: Denk Oran Belirleme ve Çift Sayı Doğrusu',
    giris: "Sayfa 49'da 4:12 oranına denk oranları seçiyor (Uygulayalım 4) ve tablolar ile çift sayı doğrularındaki bilinmeyen değerleri buluyoruz (Uygulayalım 5).",
    etkinlikler: [
      {
        tur: 'Uygulayalım 4', baslik: '4 : 12 oranına denk olan oranlar', sayfa: 49,
        sorular: [
          { no: 'a-ç', soru: '4 : 12 oranına denk olan oranları işaretleyiniz.',
            cevap: '<strong>✓ a) 2 : 6</strong> (÷2) · <strong>✓ b) 6 : 18</strong> (1:3 oranında, ×1,5) · <strong>✓ ç) 40 : 120</strong> (×10)',
            aciklama: '<em>c) 16 : 24</em> sadeleştiğinde 2 : 3 olur; 1 : 3’e denk değildir.' },
        ],
      },
      {
        tur: 'Uygulayalım 5', baslik: 'Denk oran tablosu ve çift sayı doğruları', sayfa: 49,
        sorular: [
          { no: 'Tablo', soru: 'km (saat) ve k-l tablolarındaki bilinmeyen değerleri bulunuz.',
            cevap: `<ul>
<li><strong>Üst tablo (km / sa.):</strong> İlk sütunda oran <code>7,5 / 3 = 2,5 km/sa.</code> (veya <code>2,5 / 1</code>) ise 4 sa. → <code>4 × 2,5 = 10 km</code>? Not: Dikkatle bakıldığında 3 saate 7,5 km yazıyor (<code>7,5 ÷ 3 = 2,5</code>); 4 saate <strong>10 km</strong> gelir (<code>7,5 / 3 = 10 / 4</code>).</li>
<li><strong>Alt tablo (k / l):</strong> <code>k / l = 4 / 1,5</code> değilse sütunlara göre: <code>4 : 1,5 = 8/3</code>; 12 → <code>12 × 8/3 = 32</code>? Bekleyin! Tablodaki değerler: <code>k: 4, ?, ?, 24</code> ve <code>l: 1,5, 12, 18, 36</code> değilse dikkat! <code>4 / 1,5</code> oranı 24/36=2/3 ile aynı mı? Hayır: <code>4 / 1,5 = 8/3</code> iken <code>24 / 36 = 2/3</code>’tür; sayı doğrusu/tablo değerlerinde <code>4</code> yerine <code>1</code> veya <code>1,5</code> yerine <code>6</code> olmalıdır — oran <code>24 : 36 = 2 : 3</code> alındığında l = 1,5 iken k = 1, l = 12 iken k = 8, l = 18 iken k = 12; oran <code>4 : 1,5 = 8 : 3</code> alındığında ise 12 → 32, 18 → 48, 36 → 96 (yada 24 → 9) gelir.</li>
</ul>` },
          { no: 'a-b', soru: 'a) Sirke-Zeytinyağı ve b) Uzunluk-Fiyat çift sayı doğrularını tamamlayınız.',
            cevap: `<ul>
<li><strong>a) Sirke / Zeytinyağı:</strong> 2 kaşık sirke → 3 kaşık zeytinyağı; 4 kaşık sirke → <strong>6</strong> kaşık zeytinyağı; 6 kaşık sirke → <strong>9</strong> kaşık zeytinyağı (aradaki değerler 3’er artar: 0, 3, 6, 9).</li>
<li><strong>b) Uzunluk (m) / Fiyat (TL):</strong> 1 m → 140 TL; 3 m → 420 TL; 5 m → 700 TL (aradaki 2 m → 280 TL, 4 m → 560 TL; 140’ar artar).</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-50', sayfalar: [50], guncelleme: G,
    konu: 'Uygulayalım 6 & Katıl-Uygula-Keşfet 2-3: Elif’in Stratejisi ve En Sade Oran',
    giris: "Sayfa 50'de denk oranlarda pay-payda toplama/çıkarma özelliğini (Elif'in stratejisi), oran tablolarını (Katıl-Uygula-Keşfet 2) ve kalem-silgi dağıtımıyla en sade tam sayılı oranı (Katıl-Uygula-Keşfet 3) çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Uygulayalım 6', baslik: 'Elif’in stratejisi ve denk oran özelliği', sayfa: 50,
        sorular: [
          { no: 'a-b', soru: 'A : B tablosundaki verilmeyen değerleri bulunuz ve kuralı tamamlayınız.',
            cevap: '<strong>Tablo:</strong> 4. satır (A=35) için B = <code>4 + 12 = 16</code>? Dikkat: 1. satır 7:4, 2. satır 14:8, 3. satır 21:12 → 4. satır <strong>A=28, B=16</strong> ve 5. satır <strong>A=35, B=20</strong>’dir (sıraya göre 4. satır A=35 ise B=20, 5. satır A=28 ise B=16).<br><strong>b)</strong> <code>a : b = c : d = (a + c) : (b + d) = (a - c) : (b - d)</code> (Denk oranların terimleri kendi aralarında toplanıp çıkarıldığında yine denk oran elde edilir).' },
        ],
      },
      {
        tur: 'Katıl-Uygula-Keşfet 2 & 3', baslik: 'Denk oran tabloları, en küçük tam sayılı oran ve kalem-silgi paylaşımı', sayfa: 50,
        sorular: [
          { no: 'KUK 2 (1)', soru: 'k-l ve p-r denk oran tablolarını doldurunuz.',
            cevap: `<ul>
<li><strong>a) k / l (oran 5/12):</strong> k=10→l=24 · k=15→l=36 · k=25→l=<strong>60</strong> · k=35→l=<strong>84</strong> · l=144→k=<strong>60</strong></li>
<li><strong>b) p / r (oran 90 000 / 135 = 2000 / 3):</strong> p=50 000→r=75 · p=40 000→r=<strong>60</strong> · p=140 000→r=<strong>210</strong> · r=285→p=<strong>190 000</strong></li>
</ul>` },
          { no: 'KUK 2 (2)', soru: 'a : b tablosunun neden denk olduğunu açıklayınız ve en küçük tam sayılı oranı bulunuz.',
            cevap: 'Her sütunda <code>a / b = 4 / 5</code> oranını verdiği için tüm oranlar denktir. En küçük tam sayılı (en sade) oran <strong>4 : 5</strong>’tir (4 ve 5 aralarında asaldır).' },
          { no: 'KUK 3 (a-b)', soru: '30 kalem ve 24 silgi adil dağıtıldığında her öğrenci en az kaç kalem ve silgi alır? K : S nedir?',
            cevap: '<strong>a)</strong> En az sayıda kalem ve silgi için 30 ve 24’ün en büyük ortak böleni olan <code>EBOB(30, 24) = 6</code> öğrenciye eşit dağıtılır; her öğrenci en az <code>30 ÷ 6 = 5</code> <strong>kalem</strong> ve <code>24 ÷ 6 = 4</code> <strong>silgi</strong> alır.<br><strong>b)</strong> <code>K : S = 5 : 4</code>’tür. Evet, 5 ve 4 aralarında asal olduğu için mümkün olan en küçük tam sayılardan oluşur (en sade hâldir).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-51', sayfalar: [51], guncelleme: G,
    konu: 'Birim Oran: Hızlı Okuma Yarışması',
    giris: "Sayfa 51'de 3 sayfayı 4 dakikada okuyan Ali örneği üzerinden bir oran için iki farklı birim oran (1 : b/a ve a/b : 1) elde etmeyi inceliyoruz.",
    etkinlikler: [{
      tur: 'Birim Oran', baslik: 'Tablo ve birim oran kuralları', sayfa: 51,
      sorular: [
        { no: 'a-c', soru: 'Ali 1 sayfayı kaç dakikada, 1 dakikada kaç sayfa okur? Tablo ve cümleleri tamamlayınız.',
          cevap: `<ul>
<li><strong>a)</strong> 3 sayfayı 4 dakikada okuyorsa 1 sayfayı <code>4/3</code> dakikada (1 dk 20 sn) okur. Oran: <code>1 : 4/3</code></li>
<li><strong>b)</strong> 4 dakikada 3 sayfa okuyorsa 1 dakikada <code>3/4</code> (0,75) sayfa okur. Oran: <code>3/4 : 1</code></li>
<li><strong>c)</strong> 1 sayfanın süresini bulmak için her iki niceliği <strong>3’e</strong> böleriz (<code>1 : 4/3</code>). 1 dakikadaki sayfa sayısını bulmak için her iki niceliği <strong>4’e</strong> böleriz (<code>3/4 : 1</code>). Genel olarak <code>a : b</code> için a’nın 1 birimine karşılık b miktarı bulunurken her iki nicelik <strong>a’ya</strong>, b’nin 1 birimine karşılık a miktarı bulunurken <strong>b’ye</strong> bölünür.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-52', sayfalar: [52], guncelleme: G,
    konu: 'Uygulayalım 7 & 8: Benzin, Adım Mesafesi ve Harita Ölçeği',
    giris: "Sayfa 52'de kilometre-benzin ve adım-mesafe tablolarının birim oranlarını (Uygulayalım 7) ile gerçekte 6 km'yi 15 cm gösteren haritanın ölçek birim oranlarını (Uygulayalım 8) hesaplıyoruz.",
    etkinlikler: [
      {
        tur: 'Uygulayalım 7', baslik: 'a ve b birim oran tabloları', sayfa: 52,
        sorular: [
          { no: 'a', soru: '135 km / 9 L için iki birim oranı ve anlamlarını yazınız.',
            cevap: '• <code>1 : 1/15</code> (1 km gitmek için <code>1/15</code> L benzin gerekir)<br>• <code>15 : 1</code> (1 L benzinle <strong>15 km</strong> yol gidilir)' },
          { no: 'b', soru: '4 adım / 100 cm için iki birim oranı ve anlamlarını yazınız.',
            cevap: '• <code>1 : 25</code> (1 adımda <strong>25 cm</strong> mesafe alınır)<br>• <code>1/25 : 1</code> (1 cm mesafe için <code>1/25</code> adım atılır)' },
        ],
      },
      {
        tur: 'Uygulayalım 8', baslik: 'Harita ölçeği birim oranları', sayfa: 52,
        sorular: [
          { no: 'a-b', soru: '6 km gerçek mesafe haritada 15 cm ise 1 km kaç cm ve 1 cm kaç km olur?',
            cevap: '<strong>a)</strong> <code>15 ÷ 6 = 2,5 cm</code> (Gerçekte 1 km haritada <strong>2,5 cm</strong> gösterilir).<br><strong>b)</strong> <code>6 ÷ 15 = 0,4 km = 400 m</code> (Haritada 1 cm gerçekte <strong>0,4 km</strong>’dir; kesir ölçeği <code>1 / 40 000</code>).<br><em>Ölçekler harita üzerindeki 1 cm’nin gerçekte kaç cm’ye karşılık geldiğini kolayca anlamak için birim oranla ifade edilir.</em>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-53', sayfalar: [53], guncelleme: G,
    konu: 'Uygulayalım 9 & Katıl-Uygula-Keşfet 4: Ekonomik Ürün ve Hız Karşılaştırma',
    giris: "Sayfa 53'te iki karabiber markasını ortak kat ve birim oranla kıyaslıyor (Uygulayalım 9) ve TÜRKOMP kalsiyum değerleri ile patenci-koşucu hızlarını karşılaştırıyoruz (Katıl-Uygula-Keşfet 4).",
    etkinlikler: [
      {
        tur: 'Uygulayalım 9', baslik: 'A ve B karabiber markalarının karşılaştırılması', sayfa: 53,
        sorular: [
          { no: 'a-b', soru: 'A (30 g / 50 TL) ve B (40 g / 60 TL) markalarından hangisi daha ekonomiktir?',
            cevap: '<strong>a) Ortak kat ile:</strong> 120 gramda eşitleyelim → A markası: <code>4 × 50 = 200 TL</code>; B markası: <code>3 × 60 = 180 TL</code>. Dolayısıyla <strong>B markası</strong> daha ekonomiktir.<br><strong>b) Birim oranla:</strong> A’nın 1 gramı <code>50/30 ≈ 1,67 TL</code> (veya 1 TL’ye 0,6 g), B’nin 1 gramı <code>60/40 = 1,50 TL</code> (1 TL’ye 0,67 g). B markası daha ucuzdur.' },
        ],
      },
      {
        tur: 'Katıl-Uygula-Keşfet 4', baslik: 'Kalsiyum oranı ve patenci-koşucu hızları', sayfa: 53,
        sorular: [
          { no: '1', soru: 'Süt (80g/80mg), ayran (100g/80mg) ve yoğurttan (75g/100mg) hangisinde kalsiyum oranı en yüksektir?',
            cevap: '<strong>Yoğurt</strong> en yüksek kalsiyum oranına sahiptir.',
            aciklama: '1 g besindeki kalsiyum (birim oran): Süt <code>80/80 = 1 mg/g</code>, Ayran <code>80/100 = 0,8 mg/g</code>, Yoğurt <code>100/75 = 4/3 ≈ 1,33 mg/g</code>.' },
          { no: '2', soru: '60 dk’da 18 km giden patenci ile 40 dk’da 8 km giden koşucudan hangisi daha hızlıdır?',
            cevap: '<strong>Patenci</strong> daha hızlıdır.',
            aciklama: 'Ortak süre 120 dk’da: Patenci <code>36 km</code>, koşucu <code>24 km</code> gider (veya birim hız: patenci <code>0,3 km/dk = 18 km/sa.</code>, koşucu <code>0,2 km/dk = 12 km/sa.</code>).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-54', sayfalar: [54], guncelleme: G,
    konu: 'Performans Görevi: Çevre Sorunu Üzerinden Oran İncelemesi',
    giris: "Sayfa 54'te gerçek veriler kullanarak seçeceğiniz bir çevre sorunu hakkında oran, birim oran ve denk oran ilişkileri kurmaya yönelik performans görevi örneğini bulabilirsiniz.",
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Örnek veri ve sunum planı (Geri dönüşüm / Su ayak izi)', sayfa: 54,
      sorular: [
        { no: '1', soru: 'Bir çevre sorunu seçip oran, birim oran ve denk oranlarla örnek bir çalışma taslağı oluşturunuz.',
          cevap: '<strong>Örnek Konu — Kâğıt Geri Dönüşümü ve Su Tasarrufu:</strong> 1000 kg atık kâğıt 25 m³ su tasarrufu sağlar → Oran: <code>1000 kg : 25 m³</code> (birimli oran, <code>40 kg/m³</code>). Birim oranlar: 1 m³ su için <code>40 kg</code> kâğıt veya 1 kg kâğıt için <code>0,025 m³ (25 L)</code> su tasarrufu. Denk oran tablosunda (200 kg → 5 m³, 400 kg → 10 m³, 800 kg → 20 m³) çift sayı doğrusuyla gösterebilirsiniz.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-55', sayfalar: [55], guncelleme: G,
    konu: 'Neler Öğrendik? Ördek-Balık Oranları, Alan Oranları, Boya ve Dikdörtgen',
    giris: "Sayfa 55'te 4 ördek ve 3 balık üzerinden sözel ifadeler yazıyor (1), karenin içindeki A, B, C bölgelerinin alan oranlarını hesaplıyor (2), birimli oranları seçiyor (3), boya karışımını (4) ve kareli zemin dikdörtgenini (5) çözüyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: '1-5. alıştırmalar', sayfa: 55,
      sorular: [
        { no: '1a-ç', soru: '4 ördek ve 3 balık için verilen oranların sözel ifadelerini yazınız.',
          cevap: `<ul>
<li><strong>a) 4 : 3 =</strong> Ördek sayısının balık sayısına oranı</li>
<li><strong>b) 7/3 =</strong> Toplam hayvan sayısının balık sayısına oranı</li>
<li><strong>c) 3/4 =</strong> Balık sayısının ördek sayısına oranı</li>
<li><strong>ç) 4 : 7 =</strong> Ördek sayısının toplam hayvan sayısına oranı</li>
</ul>` },
        { no: '2a-c', soru: 'Kenarı 11 br olan karenin içindeki A (6×6 dik üçgen), B (5×2 dik üçgen) ve C (4×5 dikdörtgen) şekillerinin alan oranlarını bulunuz.',
          cevap: `<ul>
<li><strong>Alanlar:</strong> <code>Alan(A) = (6 × 6)/2 = 18 br²</code> · <code>Alan(B) = (5 × 2)/2 = 5 br²</code> · <code>Alan(C) = (11 - 7) × (11 - 6) = 4 × 5 = 20 br²</code> · <code>Alan(kare) = 11 × 11 = 121 br²</code></li>
<li><strong>a)</strong> A’nın alanının B’nin alanına oranı: <strong>18 : 5</strong></li>
<li><strong>b)</strong> A’nın alanının karenin alanına oranı: <strong>18 / 121</strong></li>
<li><strong>c)</strong> A’nın alanının C’nin alanına oranı: <strong>18 / 20</strong> (sadeleşmiş hâli <strong>9 / 10</strong>)</li>
</ul>` },
        { no: '3', soru: 'Birimli oranları işaretleyip birimlerini yazınız.',
          cevap: '<strong>✓ 90 soru : 180 dk.</strong> (soru/dk.) · <strong>✓ 250 kalori : 100 g</strong> (kalori/g) · <strong>✓ 60 TL : 5 adet</strong> (TL/adet) · <strong>✓ 1 ton : 8 m²</strong> (ton/m²)',
          aciklama: '<em>120 cm : 160 cm</em> aynı birim olduğu için <strong>birimsiz</strong> orandır.' },
        { no: '4-5', soru: 'A (2 turuncu : 2 beyaz) ve B (2 turuncu : 1 beyaz) karışımlarını eşitleme yolunu yazınız ve 6×3 dikdörtgenin 1/3 küçültülmüş ile 2 kat büyütülmüş boyutlarını belirtiniz.',
          cevap: '<strong>4)</strong> B karışımında turuncu oranı (2/3) A’ya (2/4=1/2) göre daha fazla olduğu için <strong>B daha koyu turuncudur</strong>. Eşitlemek için A’dan 1 beyaz çıkarılabilir, A’ya 2 turuncu eklenebilir veya B’ye 1 beyaz eklenebilir.<br><strong>5)</strong> Verilen mavi dikdörtgen <strong>6 br × 3 br</strong> boyutundadır. 1/3 oranında küçültüldüğünde <strong>2 br × 1 br</strong>, 2 katı büyütüldüğünde ise <strong>12 br × 6 br</strong> boyutlarında çizilir.',
          kareler: [
            { baslik: 'Verilen (6×3) ve 1/3 küçültülmüş (2×1) dikdörtgen', satirlar: ['......##...', '......##...', '...........', '######.....', '######.....', '######.....'] },
          ] },
      ],
    }],
  },
  {
    slug: 'sayfa-56', sayfalar: [56], guncelleme: G,
    konu: 'Neler Öğrendik? (6-10): Çift Sayı Doğrusu, Setler, Birim Oran ve Hızlı Balıklar',
    giris: "Sayfa 56'da badem enerjisi için çift sayı doğrusunu (6), kitap-dergi D/Y sorularını (7), birim oran cümlelerini (8), otomobil hızını (9) ve en hızlı balığı (10) çözüyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: '6-10. sorular', sayfa: 56,
      sorular: [
        { no: '6', soru: '15 g badem 90 kcal ise 40 g badem kaç kcal enerji içerir?',
          cevap: '<strong>240 kcal</strong> (5 g badem = 30 kcal olduğundan <code>40 ÷ 5 = 8</code> → <code>8 × 30 = 240 kcal</code>).' },
        { no: '7', soru: '35 kitap ve 14 dergi eşit oranlı setlere ayrılırsa verilen D/Y ifadelerini yanıtlayınız.',
          cevap: `<ul>
<li><strong>(D)</strong> Her sette en az 5 kitap ve 2 dergi bulunur (<code>35:14 = 5:2</code>).</li>
<li><strong>(Y)</strong> Kitap/dergi oranı 7:5 değil, <strong>5 : 2</strong>’dir.</li>
<li><strong>(D)</strong> <code>EBOB(35, 14) = 7</code> olduğundan en fazla 7 set oluşturulabilir.</li>
<li><strong>(Y)</strong> En küçük tam sayılı kitap:dergi oranı 2:5 değil, <strong>5 : 2</strong>’dir.</li>
</ul>` },
        { no: '8a-ç', soru: 'a-ç boşluklarını birim oranlarla doldurunuz.',
          cevap: '<strong>a) 0,5 L (1/2 L)</strong> · <strong>b) 6,25 TL</strong> (<code>125÷20</code>) · <strong>c) 33 km</strong> · <strong>ç) 45 mL</strong> (1,5 tüp = <code>135 mL</code>, 3 ayda ise <code>135÷3 = 45 mL/ay</code>)' },
        { no: '9-10', soru: '3 saatte 216 km giden aracın saatlik hızı ile 1 km’yi kaç dakikada aldığı nedir? Hangi balık en hızlıdır?',
          cevap: '<strong>9a)</strong> <code>216 ÷ 3 = 72 km/sa.</code> · <strong>9b)</strong> 180 dk’da 216 km ise 1 km’yi <code>180 / 216 = 5/6 dk.</code> (<strong>50 saniye</strong>) sürede alır.<br><strong>10)</strong> Yelken balığı <code>165 ÷ 1,5 = 110 km/sa.</code>, pamuk balığı <code>138 ÷ 2 = 69 km/sa.</code>, kemik balığı <code>192 ÷ 3 = 64 km/sa.</code> hız yapar → En hızlı balık <strong>yelken balığı</strong>dır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-57', sayfalar: [57], guncelleme: G,
    konu: 'Orantı: Sabit Çarpımsal İlişki ve Uygulayalım 10',
    giris: "Sayfa 57'de bilet ücreti ile ekran süresi tablolarını karşılaştırarak hangi durumun orantı belirttiğini inceliyor ve Uygulayalım 10 boşluklarını dolduruyoruz.",
    etkinlikler: [{
      tur: 'Orantı & Uygulayalım 10', baslik: 'Durum analizi ve orantılılık soruları', sayfa: 57,
      sorular: [
        { no: 'a-ç', soru: 'I (3 arkadaş 150 TL bilet) ve II (80-120-160 dk ekran; 50-80-80 dk sosyal medya) durumlarından hangisi orantılıdır?',
          cevap: `<ul>
<li><strong>I. Durum (Orantılı):</strong> Kişi başına 50 TL düşer (1→50, 2→100, 3→150, 4→200). Kişi sayısı kaç katına çıkarsa ücret de aynı katına çıkar; daima aynı çarpımsal ilişki (1:50) vardır.</li>
<li><strong>II. Durum (Orantılı değil):</strong> 80:50, 120:80 ve 160:80 oranları birbirine denk değildir; sabit bir çarpımsal ilişki yoktur.</li>
</ul>` },
        { no: 'Uyg. 10', soru: 'a, b, c cümlelerine “orantılıdır” veya “orantılı değildir” yazınız.',
          cevap: '<strong>a) orantılı değildir</strong> · <strong>b) orantılı değildir</strong> · <strong>c) orantılıdır</strong> (hız sabit olduğu için mesafe arttıkça yakıt tüketimi aynı oranda artar).' },
      ],
    }],
  },
  {
    slug: 'sayfa-58', sayfalar: [58], guncelleme: G,
    konu: 'Doğru Orantı: Düşün-Tartış-Açıkla 5 ve Gri Su Filtresi (Uygulayalım 11)',
    giris: "Sayfa 58'de karenin kenar-çevre ilişkisini inceliyor, aynı yönlü sabit çarpımsal ilişkinin (doğru orantı) özelliklerini açıklıyor ve gri su arıtma filtresi problemini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Düşün-Tartış-Açıkla 5', baslik: 'Karenin kenarı ile çevresi arasındaki ilişki', sayfa: 58,
        sorular: [
          { no: 'a-b', soru: 'Kenar uzunluğu ile çevre uzunluğu değişimi aynı yönlü müdür ve oranları sabit midir?',
            cevap: '<strong>a) Aynı yönlüdür</strong> (kenar arttıkça çevre de artar). · <strong>b) Evet, sabittir:</strong> <code>kenar / çevre = 1/4</code> oranı daima sabit olduğundan doğru orantılıdırlar.' },
        ],
      },
      {
        tur: 'Uygulayalım 11', baslik: 'Gri su arıtma filtresi (çift sayı doğrusu)', sayfa: 58,
        sorular: [
          { no: 'a-c', soru: '6 dk→27 L, 9 dk→40,5 L, 12 dk→54 L ise 90 dk’da kaç L arıtır, 180 L kaç dk sürer?',
            cevap: `<ul>
<li><strong>a)</strong> 9 dk’da 40,5 L arıtıyorsa (<code>40,5 ÷ 9 = 4,5 L/dk</code>), 90 dk’da <code>90 × 4,5 = 405 L</code> arıtır.</li>
<li><strong>b)</strong> <code>180 ÷ 4,5 = 40 dk</code> çalışması gerekir (veya 9 L → 2 dk ise 180 L → 40 dk).</li>
<li><strong>c) Evet, doğru orantılıdır;</strong> çünkü süre arttıkça arıtılan su miktarı da aynı katta (daima <code>4,5 L/dk</code> sabit oranıyla) artar.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-59-60', sayfalar: [59, 60], guncelleme: G,
    konu: 'Ters Orantı: Kira Paylaşımı (DTK 6) ve Bisiklet Jant Teli (Uygulayalım 12)',
    giris: "Sayfa 59 ve 60'ta kişi sayısına göre paylaşılan 24 000 TL ofis kirasını ve bisiklet tekerleğindeki jant teli sayısı ile ardışık iki tel arasındaki açı ilişkisini ters orantı olarak çözüyoruz.",
    konuOzeti: [
      'İki nicelikten biri artarken diğeri aynı oranda azalıyor ve çarpımları sabit (a · b = k) kalıyorsa bu nicelikler ters orantılıdır.',
    ],
    etkinlikler: [
      {
        tur: 'Düşün-Tartış-Açıkla 6', baslik: 'Kişi sayısı ve kira tutarı tablosu (s. 59)', sayfa: 59,
        sorular: [
          { no: 'a-b', soru: '24 000 TL’lik kirayı 1, 2, 3 kişi paylaştığında oluşan ilişki nasıldır?',
            cevap: '<strong>Tablo:</strong> 1 kişi → 24 000 TL | 2 kişi → 12 000 TL | 3 kişi → 8000 TL.<br><strong>a)</strong> Kişi sayısı arttıkça kişi başı kira azaldığından <strong>zıt yönlü</strong> bir ilişki vardır.<br><strong>b)</strong> Her satırda çarpım <code>1×24 000 = 2×12 000 = 3×8000 = 24 000</code> sabit olduğundan bu iki nicelik <strong>ters orantılıdır</strong>.' },
        ],
      },
      {
        tur: 'Uygulayalım 12', baslik: 'Jant teli sayısı ve açı ilişkisi (s. 60)', sayfa: 60,
        sorular: [
          { no: 'Tablo & a-b', soru: 'Jant teli sayısı 3, 4, 5, 6, 8 olduğunda açıları (y) ve x·y çarpımını bulunuz.',
            cevap: `<ul>
<li><strong>Tablo:</strong> x=3→y=120° · x=4→y=90° · x=5→<strong>y=72°</strong> · x=6→<strong>y=60°</strong> · x=8→<strong>y=45°</strong></li>
<li><strong>a)</strong> Tüm sütunlarda <code>x · y = 360</code> sonucu elde edilir (sabittir).</li>
<li><strong>b) Ters orantılıdır;</strong> çünkü jant teli sayısı arttıkça iki tel arasındaki açı aynı oranda küçülür ve çarpımları daima 360’a eşittir.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-61', sayfalar: [61], guncelleme: G,
    konu: 'Neler Öğrendik? Orantı Türü Belirleme, Tablolar, Nüfus ve Bilinmeyenler',
    giris: "Sayfa 61'de cümlelerdeki ve tablolardaki orantı türlerini (doğru/ters/orantılı değil) belirliyor, TÜİK nüfus verilerini yorumluyor ve orantıdaki bilinmeyenleri buluyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: '1-4. alıştırmalar', sayfa: 61,
      sorular: [
        { no: '1a-g', soru: 'Verilen durumların orantılı değil, doğru orantılı veya ters orantılı olduğunu belirleyiniz.',
          cevap: `<ul>
<li><strong>a)</strong> Soru çözme süresi – doğru cevap sayısı: <strong>Orantılı değil</strong></li>
<li><strong>b)</strong> Koşucunun hızı – hedefe ulaşma süresi: <strong>Ters orantılı</strong></li>
<li><strong>c)</strong> Eş nitelikteki fırıncı sayısı – üretilen ekmek miktarı: <strong>Doğru orantılı</strong></li>
<li><strong>ç)</strong> İşçi sayısı – işin bitirilme süresi: <strong>Ters orantılı</strong></li>
<li><strong>d)</strong> Fotokopi sayfa sayısı – ödenen toplam ücret: <strong>Doğru orantılı</strong></li>
<li><strong>e)</strong> Makine sayısı – üretim süresi: <strong>Ters orantılı</strong></li>
<li><strong>f)</strong> Ormanlık alanın yıllara göre değişimi: <strong>Orantılı değil</strong></li>
<li><strong>g)</strong> Şarkı süresi – kullanılan internet miktarı: <strong>Doğru orantılı</strong> (sabit kalitede)</li>
</ul>` },
        { no: '2a-c', soru: 'A-B, C-D ve E-F tablolarının ilişki türlerini yazınız.',
          cevap: '<strong>a) Doğru orantılı</strong> (<code>B/A = 1,5</code> sabit) · <strong>b) Orantılı değil</strong> (<code>20/10=2, 40/11≠2</code> ve çarpımlar da eşit değil) · <strong>c) Ters orantılı</strong> (<code>E·F = 36</code> sabit)' },
        { no: '3-4', soru: 'Nüfusun yıllara göre değişimi orantılı mıdır? 4. sorudaki boşlukları bulunuz.',
          cevap: '<strong>3) Orantılı değildir;</strong> artış miktarları/oranları yıldan yıla eşit/sabit değildir (+0,1 milyon, sonra +0,3 milyon).<br><strong>4) a) 2</strong> (<code>14/42 = 1/3 = 2/6</code>) · <strong>b) 3</strong> (<code>27/45 = 3/5</code>) · <strong>c) 7</strong> (<code>28/10 = 7/2,5</code>)' },
      ],
    }],
  },
  {
    slug: 'sayfa-62-63', sayfalar: [62, 63], guncelleme: G,
    konu: 'Doğru Orantı Problemleri · Problem 1: 1915 Çanakkale Köprüsü Maketi',
    giris: "Sayfa 62 ve 63'te toplam uzunluğu 4600 m, kule yüksekliği 320 m olan 1915 Çanakkale Köprüsü'nün 230 cm uzunluğundaki maketinde kule yüksekliğini farklı stratejilerle buluyoruz.",
    etkinlikler: [{
      tur: 'Problem 1', baslik: 'Köprü maketinin kule yüksekliği ve orta açıklığı (s. 62-63)', sayfa: 62,
      sorular: [
        { no: 'a-ç', soru: 'Köprünün gerçek ölçüleri (460 000 cm uzunluk, 32 000 cm kule) ile maketteki kule yüksekliği (uzunluk 230 cm) kaç cm olur?',
          cevap: '<strong>Maketteki kule yüksekliği = 16 cm</strong>',
          aciklama: `<ul>
<li><strong>Oranlar:</strong> Gerçek uzunluk / gerçek kule = <code>4600 / 320 = 115 / 8</code> · Gerçek uzunluk / maket uzunluk = <code>460 000 cm / 230 cm = 2000 : 1</code> (ölçek 1 : 2000).</li>
<li><strong>Hesap:</strong> Tüm gerçek ölçüler 2000’e bölündüğünde kule yüksekliği <code>32 000 ÷ 2000 = 16 cm</code> bulunur.</li>
</ul>` },
        { no: 'e (Strateji 1-2)', soru: '63. sayfadaki Strateji-1 ve Strateji-2 şemalarındaki boşlukları doldurunuz.',
          cevap: '<strong>Strateji-1:</strong> <code>460 000 ÷ 2 = 230 000</code> (ve <code>32 000 ÷ 2 = 16 000</code>), ardından her ikisi <strong>÷ 1000</strong> yapılarak <code>230</code> ve <code>16</code> bulunur.<br><strong>Strateji-2:</strong> <code>460 000 ÷ 460 = 1000</code>, sonra <code>1000 ÷ 2 = 500</code>? Tabloda <code>460 000 ÷ 1000 = 460</code> yerine dikeyde <code>460 000 ÷ 460 = 1000</code> ve <code>1000 ÷ 2000</code> değil yatayda <code>460 000 → 32 000</code> ilişkisi <code>÷ 460 × 32</code> ile kurularak <code>230 × (32 / 460) = 16</code> bulunur.' },
        { no: 'f-g', soru: '2023 m olan orta açıklık makette kaç cm olurdu?',
          cevap: 'Ölçek 1 : 2000 olduğu için <code>2023 m = 202 300 cm</code> → <code>202 300 ÷ 2000 = 101,15 cm</code> olurdu.' },
      ],
    }],
  },
  {
    slug: 'sayfa-64', sayfalar: [64], guncelleme: G,
    konu: 'Doğru Orantı Problemleri · Problem 2: Yüzde İle Soru Sayısı Bulma',
    giris: "Sayfa 64'te yazılı sınavda soruların %75'ini (9 soru) doğru yanıtlayan Nur'un sınavındaki toplam soru sayısını 4 farklı stratejiyle inceleyip %40'ı 15 olan sayıyı buluyoruz.",
    etkinlikler: [{
      tur: 'Problem 2', baslik: 'Yüzde problemleri ve strateji karşılaştırma', sayfa: 64,
      sorular: [
        { no: 'a-ç', soru: 'Soruların %75’i 9 soru ise sınavda toplam kaç soru vardır? Verilen 4 strateji doğru mudur?',
          cevap: '<strong>Toplam 12 soru</strong> vardır. Verilen <strong>4 stratejinin tamamı doğrudur</strong> (%75 = 3/4 olduğundan <code>9 ÷ 3 = 3</code> → %25’i 3 soru, %100’ü <code>4 × 3 = 12</code> soru; sayı doğrusunda da dikey çarpan 3/25 görülür).' },
        { no: 'd', soru: '%40’ı 15 olan sayı kaçtır?',
          cevap: '<strong>37,5</strong>',
          aciklama: '<code>%40 = 40/100 = 2/5</code>. Sayının 2 parçası 15 ise 1 parçası <code>15 ÷ 2 = 7,5</code>, tamamı (5 parça) <code>5 × 7,5 = 37,5</code> olur (veya <code>15 × 100 ÷ 40 = 37,5</code>).' },
      ],
    }],
  },
  {
    slug: 'sayfa-65', sayfalar: [65], guncelleme: G,
    konu: 'Doğru Orantı Problemleri · Problem 3: Atık Su Arıtma Yüzdesi',
    giris: "Sayfa 65'te 80 ton suyun 28 tonunun arıtıldığı tesiste arıtılan su yüzdesini (%35) Bora ve Bahar'ın stratejileriyle inceleyip buğday üretimi problemini çözüyoruz.",
    etkinlikler: [{
      tur: 'Problem 3', baslik: 'Yüzde (%) hesaplama problemleri', sayfa: 65,
      sorular: [
        { no: 'a-b', soru: '80 ton suyun 28 tonu yüzde kaçtır? Bora ve Bahar’ın stratejileri arasındaki fark nedir?',
          cevap: '<strong>%35</strong> (<code>28 / 80 = 7 / 20 = 35 / 100 = %35</code>). Bora oran tablosuyla paydayı sadeleştirip 100’e genişletmiş; Bahar ise birim oran (100 ton başına miktar) üzerinden <code>(28/80) × 100 = 35</code> işlemini uygulamıştır.' },
        { no: 'c', soru: '6400 kg buğdayın 2240 kg’ı işlendiğine göre işlenen buğday toplam üretimin yüzde kaçıdır?',
          cevap: '<strong>%35</strong>',
          aciklama: '<code>(2240 / 6400) × 100 = 2240 / 64 = 35</code> → <strong>%35</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-66', sayfalar: [66], guncelleme: G,
    konu: 'Doğru Orantı Problemleri · Problem 4: Poğaça Pişirme ve İçler-Dışlar Çarpımı',
    giris: "Sayfa 66'da 4 saatte 120 poğaça pişiren pastanenin 7 saatte kaç poğaça pişireceğini birim oran, kat ilişkisi ve içler-dışlar çarpımı ispatıyla çözüyoruz.",
    etkinlikler: [{
      tur: 'Problem 4', baslik: 'Poğaça problemi ve içler-dışlar çarpımı', sayfa: 66,
      sorular: [
        { no: 'a-b', soru: '4 saatte 120 poğaça pişiriliyorsa 7 saatte kaç poğaça pişirilir?',
          cevap: '<strong>210 poğaça</strong> (1 saatte <code>120 ÷ 4 = 30</code> poğaça pişirilir; 7 saatte <code>7 × 30 = 210</code> poğaça pişirilir).' },
        { no: 'c', soru: 'Belirlediğiniz stratejiyle çözülebilecek farklı bir problem yazınız.',
          cevap: '<strong>Örnek:</strong> Bir matbaa 3 saatte 450 kitap basmaktadır. Aynı hızla 5 saatte kaç kitap basar? (Cevap: <code>150 × 5 = 750</code> kitap.)', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-67', sayfalar: [67], guncelleme: G,
    konu: 'Doğru Orantı Problemleri · Problem 5: Bilgisayar İndirim ve Zam Hesabı',
    giris: "Sayfa 67'de 24 000 TL'lik bilgisayara %15 indirim uygulandığında yeni fiyatın 20 400 TL oluşunu 3 farklı stratejiyle inceliyor ve %15 zamlı durumu yorumluyoruz.",
    etkinlikler: [{
      tur: 'Problem 5', baslik: '%15 indirimli ve %15 zamlı fiyat hesabı', sayfa: 67,
      sorular: [
        { no: 'a-c', soru: '24 000 TL’nin %15 indirimli fiyatı kaç TL’dir? Strateji 1-3 nasıl çalışır?',
          cevap: '<strong>20 400 TL</strong> (Strateji 1: %10=2400 ve %5=1200 toplanır, 3600 düşülür; Strateji 2: doğrudan %85 hesaplanır; Strateji 3: <code>15/100 = x/24 000 → x = 3600</code> indirim bulunur). Özellikle <strong>Strateji-2</strong> tek adımda sonucu verdiği için oldukça pratiktir.' },
        { no: 'ç', soru: 'Bilgisayarın %15 zamlı fiyatı sorulsaydı nasıl bir yol izlerdiniz?',
          cevap: 'İndirimdeki %85 yerine bu kez zamlı oran olan <code>%100 + %15 = %115</code> hesaplanır (<code>24 000 × 115 / 100 = 27 600 TL</code>) veya %15’lik artış (3600 TL) başlangıç fiyatına eklenir: <code>24 000 + 3600 = 27 600 TL</code>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-68', sayfalar: [68], guncelleme: G,
    konu: 'Neler Öğrendik? Fide Paylaşımı ve Deniz Canlılarındaki Mikroplastik',
    giris: "Sayfa 68'de 35 domates fidesinin 3:4 oranında paylaşım stratejilerini karşılaştırıyor (1) ve Greenpeace deniz canlıları mikroplastik verilerine göre porsiyon hesaplamalarını yapıyoruz (2).",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: '1. ve 2. problemler', sayfa: 68,
      sorular: [
        { no: '1', soru: '35 fide 3 : 4 oranında iki çiftçiye dağıtılırsa kaçar fide alırlar? Hangi strateji daha kullanışlıdır?',
          cevap: '1. çiftçi <strong>15 fide</strong>, 2. çiftçi <strong>20 fide</strong> alır (toplam 7 kat = 35 → 1 kat = 5). Büyük sayılarda satır satır yazmak yerine doğrudan kat (oran sabiti) bulan <strong>Strateji-2</strong> daha hızlı ve kullanışlıdır.' },
        { no: '2a-c', soru: 'Deniz canlılarındaki ortalama MP ve porsiyon adetlerine göre a, b, c sorularını yanıtlayınız.',
          cevap: `<ul>
<li><strong>a)</strong> 1 porsiyon barbun: <code>8 × 1,1 = 8,8 adet MP</code> · 1 porsiyon tekir: <code>5 × 0,4 = 2,0 adet MP</code> → <strong>1 porsiyon barbun</strong> daha fazla MP içerir.</li>
<li><strong>b)</strong> 1/2 porsiyon kefal (<code>1/2 × 1 × 2,5 = 1,25</code>) + 1,5 porsiyon midye (<code>1,5 × 10 × 0,63 = 15 × 0,63 = 9,45</code>) = <strong>10,7 adet MP</strong>.</li>
<li><strong>c)</strong> 1/3 porsiyon karides (<code>1/3 × 9 × 0,28 = 3 × 0,28 = 0,84</code>) + 1/2 porsiyon istavrit (<code>1/2 × 6 × 0,4 = 3 × 0,4 = 1,2</code>) = <strong>2,04 adet MP</strong>.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-69', sayfalar: [69], guncelleme: G,
    konu: '6. Tema Ölçme ve Değerlendirme Soruları (1-4)',
    giris: "Sayfa 69'da İstanbul-Konya nüfus yoğunluğu (1), kare-üçgen örüntüleri (2), basketbol isabet oranları (3) ve sayı doğrusu üzerinde C noktası konumlandırmasını (4) çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '1-4. sorular', sayfa: 69,
      sorular: [
        { no: '1a-d', soru: 'İstanbul (3000 kişi/km²) ve Konya (60 kişi/km²) nüfus yoğunluğu boşluklarını doldurunuz.',
          cevap: '<strong>a) 50</strong> (<code>3000÷60</code>) · <strong>b) 1/50</strong> · <strong>c) 1/50 (veya 1:50)</strong> · <strong>ç) 2940</strong> (<code>3000-60</code>) · <strong>d) birimli</strong> orandır ve birimi <strong>kişi/km²</strong>’dir.' },
        { no: '2a-c', soru: '50’şer şekillik A (2 kare, 1 üçgen) ve B (1 kare, 1 üçgen) örüntüleri için a, b, c sorularını yanıtlayınız.',
          cevap: `<ul>
<li><strong>A (50 şekil):</strong> 3’lü bloktan 16 tam blok + 2 kare → <strong>34 kare, 16 üçgen</strong>.</li>
<li><strong>B (50 şekil):</strong> 2’li bloktan 25 tam blok → <strong>25 kare, 25 üçgen</strong>.</li>
<li><strong>a)</strong> A üçgen sayısı / B üçgen sayısı = <strong>16 / 25</strong> · <strong>b)</strong> A kare sayısı / B kare sayısı = <strong>34 / 25</strong></li>
<li><strong>c)</strong> A 30 şekil olduğunda 10 bloktan <code>10 × 2 = 20 kare</code> kullanılır. B örüntüsü kare ile başlayıp kare-üçgen şeklinde ilerlediği için 20. kare <strong>39.</strong> sırada (<code>19×2 + 1 = 39</code>) yer alır; dolayısıyla B en az <strong>39</strong> şekil içermelidir.</li>
</ul>` },
        { no: '3', soru: 'Rüya (9/10), Erdem (17/20), Hasan (13/15) ve Zeynep (21/25) arasından isabet oranı en yüksek olan kimdir?',
          cevap: '<strong>A) Rüya</strong>',
          aciklama: 'Oranların hepsi %’ye (veya ortak payda 300’e) çevrilirse: Rüya = <strong>%90</strong> (270/300), Erdem = %85 (255/300), Hasan ≈ %86,7 (260/300), Zeynep = %84 (252/300).' },
        { no: '4a-b', soru: 'Eşit aralıklı doğru parçalarında C noktalarının yerini bulunuz.',
          cevap: `<ul>
<li><strong>a)</strong> Görselde |AB| uzunluğu <strong>5 birimdir</strong>. <code>|AB| : |AC| = 10 : 24 = 5 : 12</code> olduğundan C noktası A’dan sağa doğru <strong>12. bölme çizgisindedir</strong> (kalın orta çizginin 2 birim sağında, B’nin 7 birim sağında).</li>
<li><strong>b)</strong> Görselde |AB| uzunluğu <strong>18 birimdir</strong>. <code>|AB| : |AC| = 9 : 4 = 18 : 8</code> olduğundan C noktası A’dan sağa doğru <strong>8. bölme çizgisindedir</strong> (kalın orta çizginin 2 birim solunda).</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-70', sayfalar: [70], guncelleme: G,
    konu: '6. Tema Ölçme ve Değerlendirme Soruları (5-7)',
    giris: "Sayfa 70'te Manisa ve Eskişehir nüfus yoğunluklarını (5), iki robotun yol-zaman grafiğini (6) ve market ürünlerinin birim fiyat karşılaştırmasını (7) çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '5., 6. ve 7. sorular', sayfa: 70,
      sorular: [
        { no: '5', soru: 'Manisa (13 269 km², 1 468 279 kişi) ve Eskişehir (13 960 km², 907 936 kişi) illerinden hangisinin nüfus yoğunluğu fazladır?',
          cevap: '<strong>Manisa</strong>’nın nüfus yoğunluğu daha fazladır.',
          aciklama: 'Manisa’nın yüz ölçümü daha küçük olmasına rağmen nüfusu daha fazladır: Manisa ≈ <code>110,7 kişi/km²</code>, Eskişehir ≈ <code>65,0 kişi/km²</code>.' },
        { no: '6a-b', soru: 'Robot 1 ve Robot 2’nin hızlarını birim oran olarak yazıp hangisinin hızlı olduğunu belirleyiniz.',
          cevap: '<strong>a)</strong> Grafikte <strong>Robot 1</strong> 20 saniyede 10 m yol alır → <code>10/20 = 1/2 = 0,5 m/sn</code>; <strong>Robot 2</strong> 18 saniyede 6 m yol alır → <code>6/18 = 1/3 ≈ 0,33 m/sn</code>.<br><strong>b) Robot 1</strong> daha hızlıdır.' },
        { no: '7a-c', soru: 'Un, süt ve yumurta ürünlerinden hangilerinin birim fiyatı en düşüktür?',
          cevap: `<ul>
<li><strong>a) Un:</strong> 2 kg → <code>91,95 ÷ 2 ≈ 45,98 TL/kg</code> · 5 kg → <code>199,95 ÷ 5 = 39,99 TL/kg</code> → <strong>5 kg’lık paket</strong> daha ekonomiktir.</li>
<li><strong>b) Süt:</strong> 1 L (=1000 ml) başına: 200 ml’likte <code>5 × 24,50 = 122,50 TL/L</code> · 500 ml’likte <code>2 × 39,50 = 79 TL/L</code> · 1 L’likte <strong>54,50 TL/L</strong> → <strong>1 L’lik süt</strong> en ekonomiktir.</li>
<li><strong>c) Yumurta:</strong> 6’lı → <code>63 ÷ 6 = 10,50 TL/adet</code> · 10’lu → <code>95 ÷ 10 = 9,50 TL/adet</code> → <strong>10’lu paket</strong> daha ekonomiktir.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-71', sayfalar: [71], guncelleme: G,
    konu: '6. Tema Ölçme ve Değerlendirme Soruları (8-12)',
    giris: "Sayfa 71'de yaş ve kuruma süresi soruları (8), kâğıt katlama tablosu (9), doğru orantı tablosu (10), kova dolma süresi (11) ve telefon bataryası (12) problemlerini çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '8-12. sorular', sayfa: 71,
      sorular: [
        { no: '8a-b', soru: 'Yaş farkı ve aynı anda asılan tişörtlerin kuruma süresi soruları orantılı mıdır?',
          cevap: '<strong>a) Merve 20 yaşında olur</strong> (<code>10 + 10 = 20</code>); yaşlar arasındaki oran değiştiği için (<code>5/10 ≠ 15/20</code>) <strong>orantılı değildir</strong> (aralarındaki fark 5 sabit kalır).<br><strong>b) Toplam 40 dakikada kurur</strong> (aynı anda asıldıkları için paralel kururlar); tişört sayısı arttıkça süre değişmediğinden <strong>orantılı değildir</strong>.' },
        { no: '9a-b', soru: 'Kare kâğıdı 1-5 kez ortadan ikiye katlayınca parça sayısı ve oran tablosunu doldurup orantı durumunu açıklayınız.',
          cevap: '<strong>Tablo:</strong> Katlama: 1→2 parça (1/2), 2→4 parça (1/4), 3→8 parça (1/8), 4→16 parça (1/16), 5→32 parça (1/32).<br><strong>a) Orantılı değildir</strong> (katlama 1, 2, 3 artarken parça sayısı 2, 4, 8 şeklinde iki katlanarak artar; sabit oran yoktur).<br><strong>b) Ters orantılıdır</strong> (eş parça sayısı × bir parçanın oranı = <code>2×1/2 = 4×1/4 = ... = 1</code> daima sabittir).' },
        { no: '10', soru: 'Her sütunda A, B, C doğru orantılı ise tablodaki eksik sayıları bulunuz.',
          cevap: 'İlk tam bilgi 3. ve son sütundadır: 3. sütunda <code>B=15, C=25</code> → oran <code>B:C = 15:25 = 3:5</code>; 4. sütunda <code>A=18, B=27</code> → <code>A:B = 2:3</code>. Dolayısıyla en sade oran <strong>A : B : C = 2 : 3 : 5</strong>’tir:<br>• 1. sütun (A=4): <strong>B = 6</strong>, C = 10<br>• 2. sütun (A=10? C yok ama B-C verilmeli; B=15, C=25 → <strong>A = 10</strong>)<br>• 3. sütun (A=18, B=27): <strong>C = 45</strong><br>• 4. sütun (A=30, C=50): <strong>B = 45</strong>' },
        { no: '11-12', soru: '3 L kova kaç dakika daha akarsa taşar? %35 şarjlı telefon 90 dk’da tamamen dolar mı?',
          cevap: '<strong>11) B) 5</strong> (9 dakikada su <code>2 - 0,2 = 1,8 L</code> artmıştır → akış hızı <code>1,8 ÷ 9 = 0,2 L/dk</code>. Kalan 1 L boşluk <code>1 ÷ 0,2 = 5 dakika</code>da dolar ve taşmaya başlar).<br><strong>12) Hayır, tamamen dolmaz (%80’e ulaşır).</strong> 20 dk’da %10 doluyorsa 90 dk’da <code>(90 ÷ 20) × 10 = %45</code> dolar; başlangıçtaki %35 ile toplam <code>%35 + %45 = %80</code> olur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-72', sayfalar: [72], guncelleme: G,
    konu: '6. Tema Ölçme ve Değerlendirme Soruları (13-16)',
    giris: "Sayfa 72'de Güneş modeli ölçeği (13), kasımpatı dikimi (14), E. coli bakterisi mikroskop büyütmesi (15) ve 1:50 ölçekli ev planında parke maliyeti (16) problemlerini çözüyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '13-16. sorular', sayfa: 72,
      sorular: [
        { no: '13', soru: 'Ölçek 1 : 10 000 000 000 ve Güneş’in çapı 1 390 000 km ise modeldeki çapı kaç cm’dir?',
          cevap: '<strong>13,9 cm</strong>',
          aciklama: '<code>1 390 000 km = 1 390 000 × 100 000 cm = 139 000 000 000 cm</code>. Ölçeğe bölersek: <code>139 000 000 000 ÷ 10 000 000 000 = 13,9 cm</code>.' },
        { no: '14', soru: '1 m²’ye 36 kasımpatı dikiliyorsa 4,5 m²’lik bahçeye 150 adet kasımpatının tamamı dikilebilir mi?',
          cevap: '<strong>Evet, tamamı dikilebilir</strong> (<code>4,5 × 36 = 162</code> adet dikilebilir; <code>162 ≥ 150</code> olduğundan 12 adetlik yer bile kalır).' },
        { no: '15a-b', soru: '2 µm × 0,5 µm boyutlarındaki E. coli bakterisi 8000 : 1 büyütmede kaç mm görünür?',
          cevap: '<strong>a)</strong> Uzunluk: <code>2 × 8000 = 16 000 µm = 16 mm</code> · Genişlik: <code>0,5 × 8000 = 4000 µm = 4 mm</code>.<br><strong>b)</strong> <code>16 mm = 1,6 cm</code> uzunluk ve <code>4 mm = 0,4 cm</code> genişlikte çizersiniz (defterde daha rahat görünmesi için ölçeği örneğin 4 cm × 1 cm oranını koruyarak büyütebilirsiniz).' },
        { no: '16', soru: '1 : 50 ölçekli planda yatak odasının parke maliyeti (127,50 TL/m²) kaç TL’dir?',
          cevap: '<strong>1912,50 TL</strong>',
          aciklama: 'Plandaki ölçüler: Genişlik = <code>6 cm</code>, Uzunluk = <code>14 - 4 = 10 cm</code>. Gerçek ölçüler (×50): Genişlik = <code>6 × 50 = 300 cm = 3 m</code>, Uzunluk = <code>10 × 50 = 500 cm = 5 m</code>. Yatak odasının alanı = <code>3 × 5 = 15 m²</code>. Toplam tutar = <code>15 × 127,50 = 1912,50 TL</code>.' },
      ],
    }],
  },
];
