import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap, 2. Ünite: Kuvvet ve Enerjiyi Keşfedelim (sayfa 58-70).
 * Ön Değerlendirme ve 1. Bölüm: Kuvvet, İş ve Enerji İlişkisi.
 */
const G = '2026-12-05';

export const sayfalar58_70: CevapSayfasi[] = [
  {
    slug: 'sayfa-58', sayfalar: [58], guncelleme: G,
    konu: 'Ön Değerlendirme: Kuvvet, kütle, ağırlık ve hareket',
    giris: "2. ünitenin giriş sayfası olan 58. sayfada bisiklet süren Koray, Dünya-Ay kütle/ağırlık ilişkisi ve hareket/yer değiştirme sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Kuvvet ve hareket hatırlatma soruları', sayfa: 58,
      sorular: [
        { no: '1a', soru: 'Bisiklete hareket yönü ile aynı yönde kuvvet uygulanırsa hareketi nasıl değişir?',
          cevap: 'Bisiklet <strong>hızlanır</strong>.',
          aciklama: 'Hareket eden bir cisme hareketiyle aynı yönde net kuvvet uygulanırsa cismin sürati artar.' },
        { no: '1b', soru: 'Bisiklete hareket yönüne zıt yönde kuvvet uygulanırsa hareketi nasıl değişir?',
          cevap: 'Bisiklet <strong>yavaşlar ve kuvvet devam ederse durur</strong> (hatta ters yönde harekete başlayabilir).' },
        { no: '1c', soru: 'Bisikletin gidonu sola çevrilirse hareket yönü ve doğrultusu nasıl değişir?',
          cevap: 'Bisikletin hem hareket <strong>yönü</strong> hem de hareket <strong>doğrultusu değişir</strong> (sola doğru yönelir).' },
        { no: '2a', soru: 'Cismin Ay’daki kütlesini ölçmek için hangi araç kullanılır?',
          cevap: '<strong>Eşit kollu terazi</strong> (kütle ölçme aracı).' },
        { no: '2b', soru: 'Dünya’da kütlesi 10 kg olan cismin Ay’daki kütlesi kaç kg’dır?',
          cevap: '<strong>10 kg</strong>',
          aciklama: 'Kütle değişmeyen madde miktarıdır; cismin bulunduğu gök cismine göre değişmez.' },
        { no: '2c', soru: 'Cisimlerin Dünya ve Ay’daki ağırlıkları hangi araçla ölçülür ve nasıl değişir?',
          cevap: 'Ağırlık <strong>dinamometre (kuvvetölçer)</strong> ile ölçülür. Ay’daki yer çekimi Dünya’dakinin yaklaşık altıda biri olduğu için cismin <strong>Ay’daki ağırlığı Dünya’dakinden yaklaşık 6 kat daha az</strong> olur.' },
        { no: '3a', soru: 'Öğrenci parka giderken ve eve dönerken hareket etmiş midir? Neden?',
          cevap: '<strong>Evet.</strong> Hem giderken hem de dönerken seçilen sabit bir noktaya (ör. ev veya park) göre zamanla konumu değiştiği için hareket etmiştir.' },
        { no: '3b', soru: 'Öğrenci parka gidip aynı yoldan geri döndüğünde yer değiştirmesi kaç metredir?',
          cevap: '<strong>0 metre</strong>',
          aciklama: 'Yer değiştirme, ilk konum ile son konum arasındaki en kısa mesafedir. Başladığı noktaya (eve) geri döndüğü için yer değiştirmesi sıfırdır.' },
        { no: '3c', soru: 'Öğrencinin parka giderkenki hızı ile dönerkenki hızını karşılaştırınız.',
          cevap: '<strong>Parka giderkenki hızı daha büyüktür.</strong> Aynı yolu giderken 10 dakikada, dönerken 15 dakikada aldığı için gidişte daha hızlıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-59', sayfalar: [59], guncelleme: G,
    konu: 'Kuvvet, İş ve Enerji İlişkisi: Necmettin Öğretmen’in laboratuvar günü',
    giris: "Sayfa 59'da Necmettin Öğretmen'in laboratuvarda nesnelere uyguladığı kuvvetlerin yönünü, etkilerini ve yaptığı işler arasındaki farkları inceliyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Kuvvetin etkileri ve hareket yönleri', sayfa: 59,
      sorular: [
        { no: '1', soru: 'Kuvvetin hangi etkileri vardır? Necmettin Öğretmen’in uyguladığı kuvvetler cisimler üzerinde hangi etkileri oluşturmuştur?',
          cevap: 'Kuvvet cisimleri <strong>hareket ettirme, durdurma, hızlandırma, yavaşlatma, yönünü/doğrultusunu değiştirme ve şeklini değiştirme</strong> etkilerine sahiptir. Öğretmen masayı, sandalyeyi, kalemleri ve yazı tahtasını hareket ettirmiş; kâğıtları buruşturarak şeklini değiştirmiş; kâğıtları kutuya atarak yön ve hareket sağlamıştır.' },
        { no: '2', soru: 'Uygulanan kuvvetler doğrultusunda hareket eden cisimler hangileridir?',
          cevap: '<strong>Öğretmen masası</strong> (itme yönünde pencereye doğru), <strong>düşen kalem ve silgi</strong> (yukarı kuvvet yönünde masaya), <strong>sandalye</strong> (yukarı kaldırma yönünde), <strong>beyaz yazı tahtası</strong> (çekme yönünde sağa) ve <strong>çöp kâğıtları</strong> (atma yönünde kutuya).' },
        { no: '3', soru: 'Çantayı omzuna takıp masaya bırakana kadar çantaya uygulanan kuvvet yönü ile çantanın hareket yönü nasıldır?',
          cevap: '<ul><li>Yerden alıp omzuna kaldırırken: kuvvet <strong>yukarı</strong>, hareket <strong>yukarı</strong> (aynı doğrultu ve yön).</li><li>Laboratuvara yürürken: omzu çantayı <strong>yukarı</strong> doğru taşır, ancak çanta <strong>yatay</strong> doğrultuda ilerler (kuvvet ve hareket birbirine diktir).</li><li>Masaya bırakırken: kuvvet yukarı yönde desteklerken çanta <strong>aşağı</strong> doğru iner.</li></ul>' },
        { no: '4', soru: 'Öğretmenin yaptığı işlerin hepsi yapılış şekli ve etkileri bakımından benzer midir? Farkları nelerdir?', ornekCevap: true,
          cevap: 'Hayır, benzer değildir. Bazı durumlarda cisim kuvvetle aynı doğrultuda hareket etmiştir (masayı itmek, kalemi yerden kaldırmak). Bazı durumlarda ise çantayı omzunda taşırken yürümek gibi kuvvetle hareket birbirine diktir ya da bilgisayardaki planı okumak gibi zihinsel bir çalışma vardır. Fiziksel anlamda yalnızca kuvvet doğrultusunda yer değiştirme olduğunda iş yapılmış sayılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-60-61', sayfalar: [60, 61], guncelleme: G,
    konu: 'Fiziksel Anlamda İş (Etkinlik Noktası 1 ve 2)',
    giris: "Sayfa 60 ve 61'de fiziksel anlamda işin koşullarını belirliyor ve dört günlük yaşam görselindeki kuvvet, doğrultu, yön ve iş yapılma durumlarını matris tabloda dolduruyoruz.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-1', baslik: 'Fiziksel anlamda işin nitelikleri', sayfa: 60,
        sorular: [
          { no: '1', soru: 'Kuvvetin cisimler üzerindeki etkisi ile ilgili tartışma çıkarımları nelerdir?',
            cevap: 'Kuvvet uygulanan her cisim hareket etmez (ör. duvarı ittiğimizde duvar yer değiştirmez). Bir cismin hareket etmesi için uygulanan kuvvetin engeli aşacak büyüklükte olması gerekir.' },
          { no: '2', soru: 'Fiziksel anlamdaki işin nitelikleri nelerdir?',
            cevap: 'Fiziksel anlamda iş yapılabilmesi için iki şart gereklidir: (1) Cisme net bir <strong>kuvvet uygulanmalı</strong>, (2) Cisim <strong>uygulanan kuvvetle aynı doğrultuda yer değiştirmelidir</strong>.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-2', baslik: 'Günlük yaşam örnekleri matris tablosu', sayfa: 61,
        sorular: [
          { no: 'Tablo', soru: 'I, II, III ve IV numaralı görseller için kuvvet ve hareket özelliklerini tabloya yazınız.',
            cevap: `<ul>
<li><strong>I (Oyuncak arabayı 100 N kuvvetle iten çocuk):</strong> Büyüklük: 100 N · Doğrultu: Yatay · Yön: Sola (batı) · Yer değiştirme: Var · Hareket doğrultusu: Yatay · Hareket yönü: Sola (batı).</li>
<li><strong>II (50 N’lık çantayı sırtında taşıyan öğrenci):</strong> Büyüklük: 50 N · Doğrultu: Düşey · Yön: Yukarı · Yer değiştirme: Var · Hareket doğrultusu: Yatay · Hareket yönü: Sola (batı).</li>
<li><strong>III (500 N’lık halteri yukarı kaldıran sporcu):</strong> Büyüklük: 500 N · Doğrultu: Düşey · Yön: Yukarı · Yer değiştirme: Var · Hareket doğrultusu: Düşey · Hareket yönü: Yukarı.</li>
<li><strong>IV (Testereyi 20 N kuvvetle aşağı iten marangoz):</strong> Büyüklük: 20 N · Doğrultu: Düşey · Yön: Aşağı · Yer değiştirme: Var · Hareket doğrultusu: Düşey · Hareket yönü: Aşağı.</li>
</ul>` },
          { no: 'Değerlendirme 1', soru: 'Fiziksel anlamda iş yapılan görseller hangileridir?',
            cevap: '<strong>I, III ve IV.</strong>',
            aciklama: 'I, III ve IV’te cisim uygulanan kuvvetle aynı doğrultuda yer değiştirmiştir. II numarada ise kuvvet düşey (yukarı), hareket yatay (sola) olduğu için fiziksel anlamda iş yapılmamıştır.' },
          { no: 'Değerlendirme 2', soru: 'Verilerden fiziksel anlamda iş hakkında nasıl bir çıkarımda bulunulur?',
            cevap: 'Cisme kuvvet uygulandığında cisim hareket etse bile, hareket doğrultusu kuvvet doğrultusuyla aynı değilse (ör. birbirine dikse) fiziksel anlamda iş yapılmaz.' },
          { no: 'Değerlendirme 3', soru: 'Fiziksel anlamda iş ile günlük hayattaki iş kavramı aynı mıdır? Neden?',
            cevap: '<strong>Hayır, aynı değildir.</strong> Günlük hayatta ders çalışmak, kitap okumak veya ağır bir çantayı sırtında taşımak da iş olarak adlandırılır. Fiziksel anlamda iş için mutlaka kuvvet ve o kuvvet doğrultusunda yer değiştirme gerekir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-62', sayfalar: [62], guncelleme: G,
    konu: 'Bilgi kutusu: Fiziksel anlamda işin koşulları ve birimi (Joule)',
    giris: "Sayfa 62'de çağrı merkezi çalışanı ile inşaat ustasının işleri karşılaştırılıyor, fiziksel işin iki koşulu ve iş birimi Joule (J) tanıtılıyor. Aşağıda özeti ve pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Fiziksel anlamda iş yapılabilmesi için (1) cisme net kuvvet uygulanmalı ve (2) cisim uygulanan kuvvet doğrultusunda yer değiştirmelidir.',
      'Yapılan iş, uygulanan net kuvvet ve kuvvet doğrultusundaki yer değiştirme ile doğru orantılıdır.',
      'Kuvvet birimi newton (N), yer değiştirme birimi metre (m) alınırsa iş birimi joule (J) olur.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Fiziksel iş ve Joule birimini pekiştir', sayfa: 62,
      sorular: [
        { no: '1', soru: 'Bilgisayar başında çağrı karşılayan çalışan ile tuğla taşıyıp duvar ören ustadan hangisi fiziksel anlamda daha belirgin işler yapar?',
          cevap: '<strong>İnşaat ustası.</strong> Tuğla ve harca kuvvet uygulayıp onları kuvvet doğrultusunda yukarı ve ileri hareket ettirerek fiziksel anlamda iş yapar. Çağrı merkezi çalışanının yaptığı iş ise zihinsel/iletişim işidir (tuşlara basmak dışında büyük bir kütle yer değiştirmez).' },
        { no: '2', soru: 'Koli taşıyarak yatay koridorda yürüyen çalışan neden fiziksel anlamda iş yapmamış sayılır?',
          cevap: 'Çünkü koliye yer çekimine karşı <strong>yukarı yönde (düşey)</strong> kuvvet uygular; ancak koli yukarı değil <strong>yatay</strong> doğrultuda ilerlemektedir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-63', sayfalar: [63], guncelleme: G,
    konu: 'Kontrol Noktası: Koliyi taşıyan Ahmet ve grafikle iş karşılaştırması',
    giris: "Sayfa 63'te okul kütüphanesine kitap kolisi taşıyan Ahmet'in yol boyunca yaptığı işleri inceliyor ve sütun grafiklerine göre K, L, M, N kitaplarına yapılan işleri sıralıyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Fiziksel iş ve grafik soruları', sayfa: 63,
      sorular: [
        { no: '1', soru: 'Ahmet koliyi A noktasından C noktasına taşırken A, A-B, B-C ve C bölümlerinde fiziksel anlamda iş yapılır mı?',
          cevap: `<ul>
<li><strong>A noktasında:</strong> <strong>İş yapılır.</strong> Koli yerden yukarı kaldırılırken kuvvet de hareket de düşey (yukarı) yöndedir.</li>
<li><strong>A-B aralığında:</strong> <strong>İş yapılmaz.</strong> Koli sallanmadan yatay taşındığı için yukarı yönlü kuvvet ile yatay hareket birbirine diktir.</li>
<li><strong>B-C aralığında:</strong> <strong>İş yapılır.</strong> Merdiven çıkılırken koli düşey yönde yukarı yükseltildiği için uygulanan kuvvet doğrultusunda yer değiştirme vardır.</li>
<li><strong>C noktasında:</strong> <strong>İş yapılır</strong> (yere kontrollü indirilirken kuvvet düşey doğrultuda etki eder ve koli düşeyde yer değiştirir; yere konup bırakıldıktan sonra hareket bittiği için iş yapılmaz).</li>
</ul>` },
        { no: '2', soru: 'Grafiklere göre K, L, M ve N kitaplarına uygulanan fiziksel işlerin büyüklüğünü sıralayınız.',
          cevap: '<strong>M &gt; L &gt; K = N</strong>',
          aciklama: 'Grafikte dört kitaba da eşit kuvvet (100 N) uygulanmıştır. Kuvvet doğrultusunda alınan yollar M = 3 m, L = 2 m, K = 1 m, N = 1 m’dir. Yapılan iş kuvvet × yol olduğundan sıralama M (300 J) &gt; L (200 J) &gt; K (100 J) = N (100 J) olur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-64', sayfalar: [64], guncelleme: G,
    konu: 'Enerji ve Enerji Çeşitleri',
    giris: "Sayfa 64'te iş yapabilme yeteneği olan enerji kavramını, çocuk ile çiçek taşıyan adamın harcadığı enerjiyi ve günlük yaşamdaki enerji çeşitlerini inceliyoruz.",
    konuOzeti: [
      'Enerji, iş yapabilme yeteneğidir ve birimi iş birimi gibi joule (J)’dür.',
      'Günlük yaşamda kinetik, potansiyel (çekim ve esneklik), ısı, ışık, elektrik gibi farklı enerji çeşitleri görülür.',
    ],
    etkinlikler: [{
      tur: 'Enerji Çeşitleri', baslik: 'İş ve enerji ilişkisi soruları', sayfa: 64,
      sorular: [
        { no: '1', soru: 'Tahta blokları dizen çocuk ile el arabasında çiçek taşıyan adamın harcadığı enerji hakkında ne söylenebilir?',
          cevap: 'İkisi de fiziksel anlamda iş yaptığı için <strong>enerji harcamışlardır</strong>. El arabası ve çiçekler tahta bloklardan daha ağır ve taşınan mesafe daha büyük olduğundan, el arabasını iten adam daha fazla iş yapmış ve daha fazla enerji harcamıştır.' },
        { no: '2', soru: 'Bir futbol maçında seyirciler mi yoksa futbolcular mı daha fazla enerji harcar?',
          cevap: '<strong>Futbolcular</strong> maç boyunca koştukları, topa vurdukları ve sürekli yer değiştirdikleri için oturan seyircilere göre çok daha fazla enerji harcarlar.' },
        { no: '3', soru: 'Günlük yaşamda karşınıza çıkan enerji çeşitlerine örnekler veriniz.', ornekCevap: true,
          cevap: 'Koşan çocuğun sahip olduğu <strong>kinetik enerji</strong>, barajda biriken suyun <strong>çekim potansiyel enerjisi</strong>, gerilmiş yayın <strong>esneklik potansiyel enerjisi</strong>, ampulün yaydığı <strong>ışık ve ısı enerjisi</strong>, ev aletlerini çalıştıran <strong>elektrik enerjisi</strong>.' },
        { no: '4', soru: 'Uçan kuş, potaya giden basketbol topu ve denizde yüzen balık hangi tür enerjiye sahiptir?',
          cevap: 'Üçü de hareket hâlinde oldukları için <strong>kinetik enerjiye</strong> sahiptir. Ayrıca uçan kuş ve havadaki basketbol topu yerden belirli bir yükseklikte oldukları için aynı zamanda <strong>çekim potansiyel enerjisine</strong> de sahiptir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-65-66', sayfalar: [65, 66], guncelleme: G,
    konu: 'Etkinlik Noktası-3: Kinetik ve potansiyel enerjiyi karşılaştırma',
    giris: "Sayfa 65 ve 66'da verilen dört görseli hareket, konum ve esneklik açısından sınıflandırıyor; kinetik ve potansiyel enerji türlerinin benzerlik ve farklılıklarını açıklıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-3', baslik: 'Kinetik ve potansiyel enerji sınıflandırması', sayfa: 65,
      sorular: [
        { no: '2-3', soru: 'I–IV görsellerinin enerji kaynaklarını (hareket, konum, esneklik) ve sahip oldukları enerji türlerini yazınız.',
          cevap: `<ul>
<li><strong>I. Topa doğru koşan çocuklar:</strong> Hareketinden kaynaklanır → <strong>Kinetik enerji</strong>.</li>
<li><strong>II. Yarış pistinde virajı dönen araba:</strong> Hareketinden kaynaklanır → <strong>Kinetik enerji</strong>.</li>
<li><strong>III. Barajda biriken su:</strong> Konumundan (yüksekliğinden) kaynaklanır → <strong>Potansiyel enerji (çekim potansiyel enerjisi)</strong>.</li>
<li><strong>IV. Motosikletin ağırlığı ile sıkışan çelik yay:</strong> Esnekliğinden kaynaklanır → <strong>Potansiyel enerji (esneklik potansiyel enerjisi)</strong>.</li>
</ul>` },
        { no: '4', soru: 'Bu örneklerin kinetik ve potansiyel enerji kavramlarına ilişkin özellikleri nelerdir?',
          cevap: 'Hareket hâlindeki cisimlerin sahip olduğu enerji <strong>kinetik enerjidir</strong>. Durgun olsa bile bulunduğu yükseklik veya sıkışma/gerilme durumu nedeniyle depoladığı enerji ise <strong>potansiyel enerjidir</strong>.' },
        { no: '5', soru: 'Kinetik ve potansiyel enerjinin benzerlik ve farklılıkları nelerdir?',
          cevap: '<ul><li><strong>Benzerlikleri:</strong> İkisi de birer enerji türüdür, iş yapabilme yeteneği sağlar, birimleri joule (J)’dür ve birbirine dönüşebilirler.</li><li><strong>Farklılıkları:</strong> Kinetik enerji cismin hareketine (hız ve kütleye) bağlıdır; potansiyel enerji ise cismin konumuna (yükseklik, ağırlık) veya esneklik durumuna (sıkışma/gerilme) bağlıdır.</li></ul>' },
        { no: '6', soru: 'Konuyla ilgili neleri merak ediyorsunuz?', ornekCevap: true,
          cevap: 'Barajdaki durgun suyun potansiyel enerjisinin türbinleri döndürerek nasıl elektrik enerjisine dönüştüğünü ve hız iki katına çıktığında kinetik enerjinin kaç kat arttığını merak ediyorum.' },
        { no: 'Değerlendirme', soru: 'Kinetik ve potansiyel enerjiyi etkileyen etmenler nelerdir?',
          cevap: '<ul><li><strong>Kinetik enerji:</strong> Cismin <strong>kütlesi</strong> ve <strong>hızı</strong>.</li><li><strong>Çekim potansiyel enerjisi:</strong> Cismin <strong>ağırlığı (kütlesi)</strong> ve yerden <strong>yüksekliği</strong>.</li><li><strong>Esneklik potansiyel enerjisi:</strong> Esnek cismin <strong>cinsi (esnekliği)</strong> ve <strong>sıkışma/gerilme miktarı</strong>.</li></ul>' },
        { no: 'Tartışma', soru: 'Sayfa 66’da bisiklet süren çocuk ile denizde ilerleyen tekneden hangisinin kinetik enerjisi daha fazla olabilir?',
          cevap: 'Teknenin kütlesi bisiklet ve çocuktan çok daha büyük olduğu için, aynı veya yakın hızlarda hareket ettiklerinde <strong>teknenin kinetik enerjisi daha fazladır</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-67', sayfalar: [67], guncelleme: G,
    konu: 'Kontrol Noktası: Kinetik enerjinin hız ve kütleye bağlılığı',
    giris: "Sayfa 67'de lunapark yarışındaki Erdem ile Fatih'in durma mesafelerini ve yedikule oyunundaki basketbol ile plastik topların devirdiği taş sayılarını kinetik enerji faktörleriyle açıklıyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Kinetik enerji kütle ve hıza nasıl bağlıdır?', sayfa: 67,
      sorular: [
        { no: '1', soru: 'Aynı kütleye sahip araçlardan yarışı birinci bitiren Erdem’in durma mesafesinin daha uzun olmasının nedeni nedir?',
          cevap: 'Erdem’in hızı Fatih’inkinden daha fazla olduğu için sahip olduğu <strong>kinetik enerji daha büyüktür</strong>. Kütleler eşitken hız arttıkça kinetik enerji artar; bu nedenle Erdem’in aracını durdurmak için daha uzun bir fren mesafesi gerekir.' },
        { no: '2', soru: 'Aynı hızla atılan basketbol topunun plastik topa göre daha fazla taş devirmesinin nedeni nedir?',
          cevap: 'Basketbol topunun <strong>kütlesi plastik topun kütlesinden daha büyüktür</strong>. Hızlar eşitken kütlesi büyük olan cismin kinetik enerjisi daha fazla olur; bu yüzden basketbol topu taşlara daha fazla enerji aktararak 6 taşı devirmiştir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-68', sayfalar: [68], guncelleme: G,
    konu: 'Potansiyel Enerji: Çekim ve esneklik potansiyel enerjisi',
    giris: "Sayfa 68'de gerilmiş lastik, sarmal yay ve ağaç dalındaki elma örneklerini inceleyip çekim ve esneklik potansiyel enerjisine günlük yaşamdan örnekler veriyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'Çekim ve esneklik potansiyel enerjisi örnekleri', sayfa: 68,
      sorular: [
        { no: 'Tartışma', soru: 'Gerilmiş paket lastiği, sarmal yay ve ağaç dalında duran elma hangi potansiyel enerjiye sahiptir?',
          cevap: 'Gerilmiş paket lastiği ve sarmal yay <strong>esneklik potansiyel enerjisine</strong>, yerden belirli yükseklikte ağaç dalında duran elma ise <strong>çekim potansiyel enerjisine</strong> sahiptir.' },
        { no: '1', soru: 'Çekim potansiyel enerjisine günlük yaşamdan örnekler veriniz.', ornekCevap: true,
          cevap: 'Yüksek binanın tepesindeki su deposu, baraj kapaklarının arkasında biriken su, masa veya kitaplık rafında duran kitaplar, yüksekten paraşütle atlamak üzere olan sporcu ve dalda asılı duran meyveler.' },
        { no: '2', soru: 'Esneklik potansiyel enerjisine sahip araçlara ve kullanıldığı yerlere günlük hayattan örnekler veriniz.', ornekCevap: true,
          cevap: '<ul><li><strong>Tükenmez kalem yayı:</strong> Kalemin ucunu açıp kapatmada kullanılır.</li><li><strong>Otomobil süspansiyon yayları ve yatak yayları:</strong> Darbe emmede ve esneklik sağlamada kullanılır.</li><li><strong>Ok ve yay / sapan / trambolin:</strong> Gerilip bırakıldığında ok veya cisme hareket enerjisi kazandırır.</li><li><strong>Mandal yayı ve kurmalı saat zembereği:</strong> Sıkıştırma ve mekanik güç depolama sağlar.</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-69', sayfalar: [69], guncelleme: G,
    konu: 'Etkinlik Noktası-4: Kinetik ve potansiyel enerji posteri',
    giris: "Sayfa 69'daki Etkinlik Noktası-4 grup çalışmasının değerlendirme sorularını cevaplayıp günlük yaşamdan enerji örnekleri veriyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-4', baslik: 'Etkinlik değerlendirmesi', sayfa: 69,
      sorular: [
        { no: '1', soru: 'Posteri hazırlama ve sunum sürecinde hangi aşamalarda kinetik enerji, hangi aşamalarda potansiyel enerji kullandınız?', ornekCevap: true,
          cevap: 'Kalemlerle yazı yazarken, kâğıdı kesip yapıştırırken ve sunum sırasında ayağa kalkıp el-kol hareketleri yaparken <strong>kinetik enerji</strong> oluşur. Fon kartonunu veya kalemleri masanın ya da tahtanın üstüne yüksekte tuttuğumuzda <strong>çekim potansiyel enerjisi</strong>, kurşun kalem yayı veya zımba yayını bastırdığımızda ise <strong>esneklik potansiyel enerjisi</strong> depolanır.' },
        { no: '2', soru: 'Günlük hayattan kinetik ve potansiyel enerjiye örnekler veriniz.', ornekCevap: true,
          cevap: '<strong>Kinetik enerji:</strong> Yolda giden tren, uçan martı, dönen rüzgâr gülü. <strong>Potansiyel enerji:</strong> Çatıda duran kar kütlesi, gerilmiş sapan lastiği, yüksekteki dalgıç.' },
      ],
    }],
  },
  {
    slug: 'sayfa-70', sayfalar: [70], guncelleme: G,
    konu: 'Neler Öğrendik? 1. bölüm kavram haritası, D/Y ve boşluk doldurma',
    giris: "Sayfa 70'te 1. bölüm sonu değerlendirmesi olan kavram haritasını (A), Doğru/Yanlış ifadelerini (B) ve boşluk doldurma cümlelerini (C) çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · A', baslik: 'Kavram haritası', sayfa: 70,
        sorular: [
          { no: 'A', soru: 'Kavram haritasındaki boş kutulara hangi kavramlar yazılmalıdır?',
            cevap: `<ul>
<li>Market arabasını ileri doğru hareket ettiren çocuk → (yapmıştır) → <strong>İş</strong></li>
<li>İş → (doğru orantılıdır) → sol kutular: <strong>Alınan yol (Yer değiştirme)</strong> ve <strong>Kuvvet</strong>; kuvvetin altında "birimidir" okunun gösterdiği kutu: <strong>Newton (N)</strong></li>
<li>İş ve Enerji’nin sağında "birimidir" oklarının birleştiği ortak kutu: <strong>Joule (J)</strong></li>
<li>İş → (yapabilme yeteneğidir) → <strong>Enerji</strong></li>
<li>Enerji çeşitleri: hareketinden dolayı sahiptir → <strong>Kinetik enerji</strong>; konumundan dolayı sahiptir → <strong>Potansiyel enerji</strong></li>
</ul>` },
        ],
      },
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Doğru / Yanlış ifadeleri', sayfa: 70,
        sorular: [
          { no: 'B1', soru: 'İş birimi joule olarak ifade edilir.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'B2', soru: 'Bir cismin kinetik enerjisi sahip olduğu yüksekliğe bağlıdır.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Bir cismin <strong>çekim potansiyel enerjisi</strong> sahip olduğu yüksekliğe bağlıdır (kinetik enerji kütle ve hıza bağlıdır).' },
          { no: 'B3', soru: 'Cisim, uygulanan kuvvet doğrultusunda yer değiştiriyorsa fiziksel anlamda iş yapılmıştır.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'B4', soru: 'Halteri başının üstünde tutan sporcu iş yapmış sayılır.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Halteri sabit tutan sporcu haltere yer değiştirme yaptırmadığı için fiziksel anlamda <strong>iş yapmamış</strong> sayılır.' },
          { no: 'B5', soru: 'Gerilen bir sarmal yayın esneklik potansiyel enerjisi vardır.', cevap: '<strong>D (Doğru)</strong>' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · C', baslik: 'Boşluk doldurma', sayfa: 70,
        sorular: [
          { no: 'C1', soru: 'Fiziksel anlamda … cisme uygulanan kuvvete ve cismin aldığı yola bağlıdır.', cevap: '<strong>iş</strong>' },
          { no: 'C2', soru: 'Aynı kütleye sahip iki hareketliden hızı az olanın … enerjisi de azdır.', cevap: '<strong>kinetik</strong>' },
          { no: 'C3', soru: 'Sırt çantasıyla merdivenlerden çıkan çocuk … olur.', cevap: '<strong>iş yapmış</strong>' },
          { no: 'C4', soru: 'Salıncakta oturan çocuğun … enerjisi vardır.', cevap: '<strong>çekim potansiyel</strong>' },
          { no: 'C5', soru: 'Paket lastiğinin depolayacağı enerjiyi arttırmak için … miktarını arttırmak gerekir.', cevap: '<strong>gerilme</strong>' },
        ],
      },
    ],
  },
];
