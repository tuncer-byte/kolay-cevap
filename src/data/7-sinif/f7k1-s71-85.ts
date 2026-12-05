import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap, 2. Ünite: Kuvvet ve Enerjiyi Keşfedelim (sayfa 71-85).
 * 2. Bölüm: Enerji Dönüşümleri, İz Bırakanlar ve Ünite Sonu Değerlendirme.
 */
const G = '2026-12-05';

export const sayfalar71_85: CevapSayfasi[] = [
  {
    slug: 'sayfa-71', sayfalar: [71], guncelleme: G,
    konu: 'Enerji Dönüşümleri: Salıncakta sallanan Merve ve Arda',
    giris: "Sayfa 71'de salıncakta sallanan Merve ve Arda'nın en yukarıdaki ve en aşağıdaki noktalarında sahip oldukları potansiyel ve kinetik enerji değişimlerini inceliyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Salıncaktaki enerji değişimi', sayfa: 71,
      sorular: [
        { no: '1', soru: 'Merve ve Arda’nın salıncakta en yukarıda ve en aşağıda oldukları noktalarda hangi tür enerjileri daha fazla olur?',
          cevap: '<ul><li><strong>En yukarıda oldukları noktada:</strong> Yükseklik en büyük, hız sıfır olduğu için <strong>çekim potansiyel enerjileri</strong> en fazladır.</li><li><strong>En aşağıda oldukları noktada:</strong> Yükseklik en az, hız en büyük olduğu için <strong>kinetik enerjileri</strong> en fazladır.</li></ul>' },
        { no: '2', soru: 'Merve salıncakta en yüksek noktadan aşağıya inerken potansiyel ve kinetik enerjisinde nasıl bir değişiklik olur?',
          cevap: 'Aşağıya inerken yüksekliği azaldığı için <strong>çekim potansiyel enerjisi azalır</strong>, hızlandığı için <strong>kinetik enerjisi artar</strong>. Yani potansiyel enerji kinetik enerjiye dönüşür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-72-75', sayfalar: [72, 73, 74, 75], guncelleme: G,
    konu: 'Enerjinin Korunumu ve Etkinlik Noktası-5 (Sarkaç, top, yay, eğik düzlem)',
    giris: "Sayfa 72, 73, 74 ve 75'te enerji dönüşümlerine örnekler veriyor; sarkaç, basketbol topu, sarmal yay ve eğik düzlem deneylerindeki sütun grafiklerini ve sayfa 75'teki 6 değerlendirme sorusunu cevaplıyoruz.",
    etkinlikler: [
      {
        tur: 'Enerjinin Korunumu', baslik: 'Günlük yaşamdan dönüşüm örnekleri', sayfa: 72,
        sorular: [
          { no: 'Örnekler', soru: 'Kinetik ve potansiyel enerjinin birbirine dönüşümüne günlük yaşamdan örnekler veriniz.', ornekCevap: true,
            cevap: '<ul><li>Kaydıraktan kayan çocuğun yukarıdaki potansiyel enerjisinin kayarken kinetik enerjiye dönüşmesi.</li><li>Yukarı atılan topun yükselirken kinetik enerjisinin çekim potansiyel enerjisine dönüşmesi.</li><li>Kurmalı oyuncak veya ok-yay sisteminde esneklik potansiyel enerjisinin kinetik enerjiye dönüşmesi.</li><li>Barajlarda biriken suyun aşağı akarken kinetik enerji kazanıp türbinleri döndürmesi.</li></ul>' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-5 · Grafikler', baslik: 'Sütun grafiklerinin boyanması', sayfa: 73,
        sorular: [
          { no: 'Sarkaç (s.73)', soru: 'Sarkacın başlangıç, en alt ve en üst noktalarındaki kinetik ve potansiyel enerji sütunları nasıl boyanır?',
            cevap: '<ul><li><strong>Başlangıç noktası:</strong> Potansiyel enerji tam (4/4), Kinetik enerji 0.</li><li><strong>En alt nokta:</strong> Potansiyel enerji en düşük (0), Kinetik enerji tam (4/4).</li><li><strong>En üste çıktığı nokta:</strong> Potansiyel enerji tam (4/4), Kinetik enerji 0.</li></ul>' },
          { no: 'Top (s.73)', soru: 'Serbest bırakılan basketbol topunun en üst ve en alt noktalarındaki sütunları nasıl boyanır?',
            cevap: '<ul><li><strong>En üste çıktığı (bırakıldığı) nokta:</strong> Potansiyel enerji tam, Kinetik enerji 0.</li><li><strong>Yere temas etmeden önceki en alt nokta:</strong> Potansiyel enerji 0, Kinetik enerji tam.</li></ul>' },
          { no: 'Yay (s.74)', soru: 'Sıkışan yay ve yaydan çıkan maket arabanın sütunları nasıl boyanır?',
            cevap: '<ul><li><strong>Yayın sıkıştırılmış hâli:</strong> Potansiyel (esneklik) enerji tam, Kinetik enerji 0.</li><li><strong>Yayın serbest bırakıldıktan sonraki hâli:</strong> Potansiyel enerji 0, Kinetik enerji tam.</li></ul>' },
          { no: 'Eğik düzlem (s.74)', soru: 'Eğik düzlemin en üst, orta ve en alt noktalarındaki sütunlar nasıl boyanır?',
            cevap: '<ul><li><strong>En üst nokta:</strong> Potansiyel enerji tam, Kinetik enerji 0.</li><li><strong>Orta nokta:</strong> Potansiyel enerji yarıya iner, Kinetik enerji yarıya çıkar (ikisi eşit).</li><li><strong>En alt nokta:</strong> Potansiyel enerji 0, Kinetik enerji tam.</li></ul>' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-5 · Değerlendirme', baslik: 'Değerlendirme soruları (1-6)', sayfa: 75,
        sorular: [
          { no: '1', soru: 'Sallanan sarkaç topuzunun yükseklik ve hızına göre potansiyel ve kinetik enerjisi nasıl değişir?',
            cevap: 'Başlangıçtan en alt noktaya inerken yükseklik azaldığından <strong>potansiyel enerji azalır</strong>, hız arttığından <strong>kinetik enerji artar</strong>. En alt noktadan karşıdaki en üst noktaya çıkarken yükseklik arttığından <strong>potansiyel enerji artar</strong>, hız azaldığından <strong>kinetik enerji azalır</strong>.' },
          { no: '2', soru: 'Basketbol topu düşerken potansiyel ve kinetik enerjideki değişim nasıldır?',
            cevap: 'Top aşağı düştükçe yerden yüksekliği azaldığı için <strong>çekim potansiyel enerjisi azalır</strong>; hızlandığı için <strong>kinetik enerjisi artar</strong>.' },
          { no: '3', soru: 'Sarmal yayın sıkıştırılıp serbest bırakılmasıyla oluşan enerji değişimi nasıldır?',
            cevap: 'Yay sıkıştırıldığında <strong>esneklik potansiyel enerjisi</strong> depolar. Serbest bırakılınca bu enerji azalırken önündeki maket arabaya aktarılarak <strong>kinetik enerjiye</strong> dönüşür.' },
          { no: '4', soru: 'Eğik düzlemde üst, orta ve alt noktalarda potansiyel ve kinetik enerji nasıl değişir?',
            cevap: 'En üstte yalnızca çekim potansiyel enerjisi vardır. Orta noktaya inerken potansiyel enerji azalır, kinetik enerji artar (yarı yükseklikte eşitlenir). En alt noktada potansiyel enerji sıfırlanır ve kinetik enerji en büyük değerine ulaşır.' },
          { no: '5', soru: 'Kinetik ve potansiyel enerji arasındaki dönüşüm ilişkisi nasıldır? Neden oluşur?',
            cevap: 'Bir enerji türü azalırken aynı miktarda diğer enerji türü artar. Bunun nedeni <strong>enerjinin korunumu</strong>dur: sürtünmesiz ortamda bir cismin yüksekliği veya esnekliği değiştiğinde depolanan potansiyel enerji hareket enerjisine (ya da tam tersine) dönüşür.' },
          { no: '6', soru: 'Toplam enerjiye ilişkin nasıl bir genelleme yapılabilir?',
            cevap: '<strong>Sürtünmenin ihmal edildiği bir sistemde enerji yoktan var olmaz, var olan enerji de yok olmaz; yalnızca biçim değiştirir ve toplam enerji sabit kalır (korunur).</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-76-77', sayfalar: [76, 77], guncelleme: G,
    konu: 'Enerjinin Korunumu Kanunu, Balık Kılçığı Diyagramı ve Cezerî',
    giris: "Sayfa 76'da enerjinin korunumu ve sürtünmenin etkisi ile balık kılçığı performans görevi, sayfa 77'de ise büyük mekanik bilgini Cezerî anlatılıyor. Aşağıda performans görevi örneğini ve Cezerî'yle ilgili pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Enerji yoktan var olmaz, var olan enerji de yok olmaz; yalnızca başka bir enerji türüne dönüşür (Enerjinin Korunumu Kanunu).',
      'Günlük hayatta sürtünme kuvveti nedeniyle kinetik enerjinin bir kısmı ısı ve ses enerjisine dönüşür; bu yüzden hareketli cisim bir süre sonra durur.',
      'Cezerî (1181-1206), "Kitab-ül Hiyel" eserinde su saatleri, şamandıralı fıskiyeler ve yer çekimiyle çalışan otomatik mekanik düzenekler tasarlamıştır.',
    ],
    etkinlikler: [
      {
        tur: 'Performans Görevi', baslik: 'Enerji dönüşümleri balık kılçığı diyagramı', sayfa: 76,
        sorular: [
          { no: 'Diyagram', soru: 'Enerji dönüşümlerini özetleyen balık kılçığı diyagramı nasıl hazırlanabilir?', ornekCevap: true,
            cevap: `<ul>
<li><strong>Balığın başı (ana konu):</strong> Enerjinin Korunumu ve Dönüşümü.</li>
<li><strong>Ana kılçık 1 – Çekim Potansiyel → Kinetik:</strong> Daldan düşen elma, kaydıraktan kayan çocuk, barajdan akan su.</li>
<li><strong>Ana kılçık 2 – Kinetik → Çekim Potansiyel:</strong> Yukarı fırlatılan top, tepeye tırmanan kaykaycı.</li>
<li><strong>Ana kılçık 3 – Esneklik Potansiyel → Kinetik:</strong> Gerilen okun fırlatılması, sıkışan yayın arabayı itmesi.</li>
<li><strong>Ana kılçık 4 – Kinetik → Isı ve Ses:</strong> Sürtünme nedeniyle yavaşlayıp duran cisimler, ellerimizi birbirine sürtünce ısınması.</li>
</ul>` },
        ],
      },
      {
        tur: 'Bilgi Kutusu · Tarihe Not', baslik: 'Cezerî’nin çalışmalarını pekiştir', sayfa: 77,
        sorular: [
          { no: '1', soru: 'Cezerî’nin “Kitab-ül Hiyel” adlı eserindeki mekanik aletler hangi kuvvet ve düzeneklerle çalışıyordu?',
            cevap: 'Yer çekimi kuvvetinin etkisiyle düşürülen ağırlıklar, boşalan kaptaki şamandıralar veya batan cisimler yardımıyla çalışan su saatleri, otomatik müzik aletleri ve fıskiyeler tasarlamıştır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-78', sayfalar: [78], guncelleme: G,
    konu: 'Neler Öğrendik? Kaykaycı Anıl’ın enerji değişimleri (A)',
    giris: "Sayfa 78'de kaykay pistinde A, B ve C noktaları arasında gidip gelen Anıl'ın sürtünmesiz ve sürtünmeli durumlardaki enerji dönüşümlerini açıklıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik? · A', baslik: 'Kaykay pistinde enerji dönüşümü', sayfa: 78,
      sorular: [
        { no: '1', soru: 'Sürtünme kuvveti ihmal edilirse A-B, B-C, C-B ve B-A aralıklarında potansiyel ve kinetik enerji nasıl değişir?',
          cevap: `<ul>
<li><strong>A ve B konumları arası (iniş):</strong> Potansiyel Enerji <strong>azalır</strong> · Kinetik Enerji <strong>artar</strong>.</li>
<li><strong>B ve C konumları arası (çıkış):</strong> Potansiyel Enerji <strong>artar</strong> · Kinetik Enerji <strong>azalır</strong>.</li>
<li><strong>C ve B konumları arası (iniş):</strong> Potansiyel Enerji <strong>azalır</strong> · Kinetik Enerji <strong>artar</strong>.</li>
<li><strong>B ve A konumları arası (çıkış):</strong> Potansiyel Enerji <strong>artar</strong> · Kinetik Enerji <strong>azalır</strong>.</li>
</ul>`,
          aciklama: 'Aşağı inerken yükseklik azalır ve hız artar; yukarı çıkarken yükseklik artar ve hız azalır.' },
        { no: '2', soru: 'Sürtünme kuvveti ihmal edilmezse Anıl’ın enerji dönüşümleri ve hareketi nasıl olur?',
          cevap: 'Sürtünme kuvveti nedeniyle kinetik enerjinin bir kısmı <strong>ısı ve ses enerjisine</strong> dönüşür. Bu nedenle Anıl B noktasından geçip karşı tarafa çıktığında ilk başladığı A yüksekliğine (C noktasına) kadar çıkamaz; her gidiş gelişte ulaşabildiği yükseklik azalır ve bir süre sonra en alt nokta olan B’de durur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-79', sayfalar: [79], guncelleme: G,
    konu: 'Neler Öğrendik? Yay-rampa düzeneği (B) ve sarkaç (C)',
    giris: "Sayfa 79'da sıkıştırılan yayın rampaya doğru fırlattığı cismin enerji dönüşümlerini (B) ve basit sarkaçtaki K, L, M konumlarının enerji grafiğini (C) çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? · B', baslik: 'Yay ve rampa düzeneği', sayfa: 79,
        sorular: [
          { no: 'Ba', soru: 'Sürtünmesiz düzenekte gerçekleşen enerji dönüşümleri nelerdir?',
            cevap: 'Yayın sıkıştırılmasıyla depolanan <strong>esneklik potansiyel enerjisi</strong>, yay serbest bırakılınca A noktasına giderken <strong>kinetik enerjiye</strong> dönüşür. Cisim A’dan B’ye doğru rampayı çıkarken kinetik enerji azalarak <strong>çekim potansiyel enerjisine</strong> dönüşür.' },
          { no: 'Bb', soru: 'Başlangıçta yayda depolanan enerji ile cismin A ve B noktalarındaki enerjilerini karşılaştırınız.',
            cevap: 'Sürtünme ihmal edildiği için toplam enerji korunur: <strong>Yayın sıkışmasıyla elde edilen esneklik potansiyel enerjisi = Cismin A noktasındaki kinetik enerjisi = Cismin B noktasındaki çekim potansiyel enerjisi.</strong> Üç noktadaki toplam enerji birbirine eşittir.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? · C', baslik: 'Sarkacın K, L, M konumları enerji grafiği', sayfa: 79,
        sorular: [
          { no: 'C', soru: 'K, L ve M konumlarında kinetik ve potansiyel enerji sütunları nasıl boyanır?',
            cevap: `<ul>
<li><strong>K konumu (serbest bırakılan en üst nokta):</strong> Kinetik Enerji = <strong>0 (boş)</strong> · Potansiyel Enerji = <strong>tam dolu</strong>.</li>
<li><strong>L konumu (en alt nokta):</strong> Kinetik Enerji = <strong>tam dolu</strong> · Potansiyel Enerji = <strong>0 (en az/boş)</strong>.</li>
<li><strong>M konumu (karşıdaki en üst nokta):</strong> Kinetik Enerji = <strong>0 (boş)</strong> · Potansiyel Enerji = <strong>tam dolu</strong>.</li>
</ul>`,
            aciklama: 'K ve M en yüksek ve hızın anlık sıfır olduğu noktalardır; L ise yüksekliğin en az, hızın en büyük olduğu noktadır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-80', sayfalar: [80], guncelleme: G,
    konu: 'Bilgi kutusu: İz Bırakanlar (Galilei, Joule, Helmholtz, Rankine)',
    giris: "Sayfa 80'de soru yok; kuvvet, hareket, enerji ve termodinamik alanında öncü dört bilim insanı tanıtılıyor. Aşağıda özeti ve kendi pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'Galileo Galilei (1564-1642): Mekanik, sarkaç ve serbest düşüş deneyleriyle modern fiziğin temellerini attı.',
      'James Prescott Joule (1818-1889): Mekanik, ısı ve elektrik enerjilerinin birbirine dönüşebildiğini gösterdi; iş ve enerji birimine "joule" adı verildi.',
      'Hermann von Helmholtz (1821-1894): Enerjinin korunumu kanununu matematiksel olarak gösterdi.',
      'William John Macquorn Rankine (1824-1907): Termodinamiğin kurucularındandır; potansiyel enerji kavramının gelişimine ve buhar makineleri teorisine katkı sundu.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Bilim insanlarını pekiştir', sayfa: 80,
      sorular: [
        { no: '1', soru: 'İş ve enerji birimi olan “joule” adını hangi bilim insanından almıştır?',
          cevap: '<strong>James Prescott Joule</strong>.' },
        { no: '2', soru: 'Enerjinin korunumu kanununu matematiksel olarak gösteren bilim insanı kimdir?',
          cevap: '<strong>Hermann von Helmholtz</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-81', sayfalar: [81], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (A ve B bölümleri)',
    giris: "Sayfa 81'de 2. Ünite Sonu Değerlendirmesinin Doğru/Yanlış (A) ve boşluk doldurma (B) sorularını çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Ünite Sonu Değerlendirme · A', baslik: 'Doğru / Yanlış ifadeleri', sayfa: 81,
        sorular: [
          { no: 'A1', soru: 'Bir cisim uygulanan kuvvet ile aynı yönde hareket ediyorsa iş yapar.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'A2', soru: 'Kuvvet doğrultusunda hareket eden cisme uygulanan kuvvet artarsa fiziksel anlamda yapılan iş de artar.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'A3', soru: 'Kinetik enerji kütle ve hıza bağlıdır.', cevap: '<strong>D (Doğru)</strong>' },
          { no: 'A4', soru: 'Aynı rafta bulunan farklı ağırlıktaki kitapların çekim potansiyel enerjileri aynıdır.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Yükseklikleri aynı olsa da ağırlıkları farklı olduğundan <strong>ağırlığı fazla olan kitabın çekim potansiyel enerjisi daha büyüktür</strong>.' },
          { no: 'A5', soru: 'Salınım hareketi yapan sarkaçta esneklik potansiyel enerjisi ile kinetik enerji dönüşümleri gerçekleşir.',
            cevap: '<strong>Y (Yanlış).</strong> Doğrusu: Sarkaçta <strong>çekim potansiyel enerjisi</strong> ile kinetik enerji dönüşümleri gerçekleşir.' },
        ],
      },
      {
        tur: 'Ünite Sonu Değerlendirme · B', baslik: 'Boşluk doldurma', sayfa: 81,
        sorular: [
          { no: 'B1', soru: 'Fiziksel anlamda iş yapılabilmesi için hareket yönüne dik olmayan … uygulanması gerekir.', cevap: '<strong>kuvvet</strong>' },
          { no: 'B2', soru: 'Kuvvet birimi newton, yol birimi metre olarak alınırsa iş birimi … olarak tanımlanır.', cevap: '<strong>joule</strong>' },
          { no: 'B3', soru: 'Kuvvet doğrultusunda yer değiştirme arttıkça yapılan iş … olarak artar.', cevap: '<strong>doğru orantılı</strong>' },
          { no: 'B4', soru: 'Çekim potansiyel enerjisi cismin … ve yüksekliğine bağlıdır.', cevap: '<strong>ağırlık</strong> (ağırlığına)' },
          { no: 'B5', soru: 'Eşit kütleli iki yarış arabasından birinci olanın … enerjisi diğerine göre daha fazladır.', cevap: '<strong>kinetik</strong>' },
          { no: 'B6', soru: 'Bir sarmal yayın depolayacağı enerji … miktarına bağlıdır.', cevap: '<strong>sıkışma</strong>' },
          { no: 'B7', soru: 'Çekim potansiyel enerjisinin … ile bağlantılı olduğunu araştırmak için eşit ağırlıklı iki cisim kullanılır.', cevap: '<strong>yükseklik</strong>' },
          { no: 'B8', soru: 'Bir sistemde var olan enerji türü … ancak başka bir enerji türüne dönüşebilir.', cevap: '<strong>yok olmaz</strong>' },
          { no: 'B9', soru: 'Kinetik enerji temas hâlindeki yüzey ile … etkisiyle ısı, ses ve diğer enerji türlerine dönüşür.', cevap: '<strong>sürtünme kuvveti</strong> (sürtünme kuvvetinin)' },
          { no: 'B10', soru: 'Bırakılan uçan balonun yukarı doğru hareketi sırasında … enerjisi artar.', cevap: '<strong>çekim potansiyel</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-82', sayfalar: [82], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C bölümü: 1-5. sorular)',
    giris: "Sayfa 82'de fiziksel işin şartları, market çalışanları Eser ile İnci'nin süt kutularını raflara yerleştirirken yaptığı işler ve Sibel Hanım'ın gün içindeki hareketleri sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · C', baslik: 'İş ve enerji soruları (1-5)', sayfa: 82,
      sorular: [
        { no: '1', soru: 'Bir cisme fiziksel anlamda iş yaptırabilmek için gerekli şartlar nelerdir?',
          cevap: '(1) Cisme net bir <strong>kuvvet uygulanmalı</strong>, (2) Cisim <strong>uygulanan kuvvetle aynı doğrultuda yer değiştirmelidir</strong>.' },
        { no: '2', soru: 'Kuvvet ile hareket yönü arasındaki ilişki nasıl olursa iş yapılmamış olur?',
          cevap: 'Cisme uygulanan kuvvet ile cismin hareket doğrultusu <strong>birbirine dikse</strong> (ör. kuvvet yukarı, hareket yatay) ya da kuvvet uygulanmasına rağmen <strong>cisim hiç yer değiştirmiyorsa</strong> fiziksel anlamda iş yapılmamış olur.' },
        { no: '3', soru: 'İş biriminin joule olması için kuvvet ve yol birimleri ne olmalıdır?',
          cevap: 'Kuvvet birimi <strong>newton (N)</strong>, yer değiştirme (yol) birimi <strong>metre (m)</strong> olmalıdır.' },
        { no: '4.I', soru: 'Eser (50 cm rafa) ve İnci (1 m rafa) hakkında verilen ifadelerden hangileri doğrudur?',
          cevap: '<strong>b ve ç</strong> doğru; a ve c yanlıştır.',
          aciklama: 'Eşit ağırlıktaki bir kutuyu İnci 1 m, Eser 0,5 m yukarı çıkarıyor. (b) İnci’nin 1 kutu için yaptığı iş (1 m), Eser’in 2 kutu için yaptığı işe (2 × 0,5 m = 1 m) eşittir → Doğru. Görselde rafta 3 mavi (Eser) ve 2 yeşil (İnci) kutu vardır veya tüm kutularda Eser 3 × 0,5 = 1,5 birim, İnci 2 × 1 = 2 birim iş yaparsa (ç) Eser bir kutu daha az taşıdığında 2 × 0,5 = 1 ≠ 2; ancak kutular eşit sayıda (ör. 3’er veya 4’er kutu değilse): görselde altta 4 mavi, 2 yeşil süt varsa 4 × 0,5 = 2 = 2 × 1! Durum: kutular eşitse (ör. 4 kutu Eser = 2 m, 2 kutu İnci = 2 m), tek başına kesin doğru olan <strong>b</strong> (birim yükseklik 1 m = 2 × 0,5 m) ifadesidir; (ç) toplam kutu sayısına göre değerlendirilir.' },
        { no: '4.II', soru: 'İnci ve Eser tüm kutuları raflara yerleştirdiğinde yaptıkları toplam işler nasıl karşılaştırılır?',
          cevap: 'İnci her kutuyu Eser’in iki katı yüksekliğe (1 m = 2 × 50 cm) çıkardığı için, eşit sayıda kutu taşıdıklarında <strong>İnci Eser’in iki katı iş yapar</strong>. Eğer Eser İnci’nin iki katı sayıda kutu taşırsa yaptıkları toplam işler eşit olur.' },
        { no: '5', soru: 'Sibel Hanım’ın 1-9 numaralı davranışlarından hangilerinde fiziksel anlamda iş yapılmıştır?',
          cevap: '<strong>1, 2, 4, 6, 7 ve 8</strong> numaralı durumlarda iş yapılmıştır (3 ve 5 tartışmalı/özel durum içerir; 9’da ise hiç yer değiştirme yoktur).',
          aciklama: `<ul>
<li><strong>1, 2, 7:</strong> Bilgisayarı kaldırma/koyma, çantayı yerden sırtına alma ve masaya bırakmada kuvvet doğrultusunda düşey yer değiştirme vardır.</li>
<li><strong>4, 6:</strong> Merdivenden inip çıkarken düşey doğrultuda yer değiştirme yapılır.</li>
<li><strong>5:</strong> Çantasını sallamadan yatayda yürürken çantaya uygulanan yukarı kuvvet ile yatay hareket dik olduğu için <em>çanta üzerinde</em> iş yapılmaz.</li>
<li><strong>8:</strong> Tahtaya yazı yazarken kaleme hareket doğrultusunda kuvvet uygulanır (iş yapılır).</li>
<li><strong>3:</strong> Anahtarı döndürürken dönme yönünde kuvvet uygulanır.</li>
<li><strong>9:</strong> Oturduğu yerden bilgisayar okumak zihinsel bir faaliyettir, fiziksel anlamda iş değildir.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-83', sayfalar: [83], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C bölümü: 6-7. sorular)',
    giris: "Sayfa 83'te 50 cm ve 100 cm yüksekliklerden bırakılan bilyenin kinetik ve potansiyel enerji küplerini (6) ve kaçış rampasındaki kamyonların iş ve kinetik enerji karşılaştırmasını (7) çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · C', baslik: 'Enerji dönüşümü ve kaçış rampası (6-7)', sayfa: 83,
      sorular: [
        { no: '6.I', soru: 'B, C, Ç, D ve E noktalarında kinetik enerji (K.E.) ve potansiyel enerji (P.E.) kaçer küple gösterilir?',
          cevap: `<ul>
<li><strong>B noktası</strong> (yarı yükseklik, 50 cm): K.E. = <strong>2 küp</strong> · P.E. = <strong>2 küp</strong></li>
<li><strong>C noktası</strong> (en alt zemin, 0 cm): K.E. = <strong>4 küp</strong> · P.E. = <strong>0 küp</strong></li>
<li><strong>Ç noktası</strong> (en alt zemin, 0 cm): K.E. = <strong>4 küp</strong> · P.E. = <strong>0 küp</strong></li>
<li><strong>D noktası</strong> (yarı yükseklik, 50 cm): K.E. = <strong>2 küp</strong> · P.E. = <strong>2 küp</strong></li>
<li><strong>E noktası</strong> (en üst, 100 cm): K.E. = <strong>0 küp</strong> · P.E. = <strong>4 küp</strong></li>
</ul>`,
          aciklama: 'Sürtünmesiz ortamda toplam enerji her noktada 4 küpe eşittir. Yükseklik yarıya indiğinde (50 cm) potansiyel enerji 4’ten 2 küpe düşer, kalan 2 küp kinetik enerjiye dönüşür.' },
        { no: '6.II', soru: 'Yüzeyin sürtünme kuvveti hesaba katıldığında bilyenin hareketi nasıl olur?',
          cevap: 'Enerjisinin bir kısmı sürtünme nedeniyle <strong>ısı ve sese</strong> dönüşeceği için bilye E noktasına kadar çıkamaz. Her gidiş gelişte biraz daha alçalır ve bir süre sonra en alt düzlemde durur.' },
        { no: '7.I', soru: 'Çekicilerin Görsel 1 ve Görsel 2’deki kamyonları çekerken yaptıkları işleri karşılaştırınız.',
          cevap: '<strong>Görsel 1’deki kamyonu çekerken yapılan iş daha büyüktür</strong> (Görsel 2’dekinin iki katıdır).',
          aciklama: 'Çekici iki araca da eşit kuvvet uygulamış, ancak Görsel 1’deki kamyonu 30 m, Görsel 2’dekini 15 m çekmiştir. Alınan yol 2 katı olduğu için yapılan iş de 2 katıdır.' },
        { no: '7.II', soru: 'Kamyonların kaçış rampasına girdikleri sıradaki kinetik enerjilerini karşılaştırınız.',
          cevap: '<strong>Görsel 1’deki kamyonun kaçış rampasına girdiği andaki kinetik enerjisi daha büyüktür.</strong>',
          aciklama: 'Özdeş ve eşit yüklü kamyonlardan Görsel 1’deki durabilmek için 30 m, Görsel 2’deki 15 m yol gitmiştir. Daha uzun mesafede durabilen kamyonun başlangıç hızı ve dolayısıyla kinetik enerjisi daha fazladır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-84', sayfalar: [84], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (C bölümü: 8-9. sorular)',
    giris: "Sayfa 84'te K, L, M bilyeleriyle çekim potansiyel enerjisinin ağırlık ve yüksekliğe bağlılığını test eden düzenekleri (8) ve koşu yarışmasındaki öğrencilerin kinetik enerjilerini (9) çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme · C', baslik: 'Kontrollü deney ve koşu yarışı (8-9)', sayfa: 84,
      sorular: [
        { no: '8.I', soru: 'Çekim potansiyel enerjisinin ağırlığa bağlı olduğunu göstermek için hangi bilyelerle nasıl bir düzenek kurulmalıdır?',
          cevap: 'Ağırlıkları farklı olan <strong>K (300 N) ile M (200 N)</strong> (veya L ile M) bilyeleri seçilir. İkisi de kum havuzunun üzerine <strong>aynı yükseklikten</strong> serbest bırakılır. K bilyesinin kumda daha derin iz bıraktığı gözlenerek çekim potansiyel enerjisinin ağırlıkla doğru orantılı olduğu ispatlanır.',
          aciklama: 'Kontrollü deneyde test etmek istediğimiz değişken (ağırlık) farklı, yükseklik sabit tutulur.' },
        { no: '8.II', soru: 'Çekim potansiyel enerjisinin yüksekliğe bağlı olduğunu göstermek için nasıl bir düzenek kurulmalıdır?',
          cevap: 'Ağırlıkları eşit olan <strong>K (300 N) ve L (300 N)</strong> bilyeleri seçilir. Biri kum havuzuna <strong>daha yüksekten</strong>, diğeri <strong>daha alçaktan</strong> (farklı yüksekliklerden) bırakılır. Yüksekten bırakılan bilyenin kumda daha derin iz bırakmasıyla çekim potansiyel enerjisinin yüksekliğe bağlı olduğu ispatlanır.' },
        { no: '9.I', soru: 'Aynı kütleli Anıl (48 s), Mert (52 s) ve Erkan’ın (45 s) kinetik enerjilerini karşılaştırınız.',
          cevap: '<strong>Erkan &gt; Anıl &gt; Mert</strong>',
          aciklama: 'Aynı mesafeyi en kısa sürede (45 s) koşan Erkan en hızlı, en uzun sürede (52 s) koşan Mert en yavaştır.' },
        { no: '9.II', soru: 'Kinetik enerjilerinin farklı olmasının nedeni nedir?',
          cevap: 'Kütleleri eşit olmasına rağmen koşu süreleri farklı olduğu için <strong>süratleri (hızları) farklıdır</strong>. Kinetik enerji hızla doğru orantılı olduğundan hızı en büyük olan Erkan’ın kinetik enerjisi en fazladır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-85', sayfalar: [85], guncelleme: G,
    konu: 'Ünite Sonu Değerlendirme (Ç bölümü: Bulmaca)',
    giris: "Sayfa 85'te 2. ünite kavramlarını pekiştiren 8 soruluk kare bulmacanın yukarıdan aşağıya ve soldan sağa tüm cevaplarını veriyoruz.",
    etkinlikler: [
      {
        tur: 'Bulmaca · Yukarıdan Aşağıya', baslik: 'Yukarıdan aşağıya cevaplar', sayfa: 85,
        sorular: [
          { no: '1', soru: 'Cisimlerin konum ve esnekliklerinden dolayı sahip oldukları enerjidir. (16 harf)', cevap: '<strong>POTANSİYEL ENERJİ</strong>' },
          { no: '2', soru: 'Kuvvet uygulandığında şekli değişen, kuvvetin etkisi ortadan kalkınca eski hâline dönen cisimlerdir. (10 harf)', cevap: '<strong>ESNEK CİSİM</strong>' },
          { no: '3', soru: 'İş ve enerji birimidir. (5 harf)', cevap: '<strong>JOULE</strong>' },
          { no: '4', soru: 'Cismin ağırlık ve yüksekliğine bağlı olan potansiyel enerji çeşididir. (5 harf)', cevap: '<strong>ÇEKİM</strong>' },
        ],
      },
      {
        tur: 'Bulmaca · Soldan Sağa', baslik: 'Soldan sağa cevaplar', sayfa: 85,
        sorular: [
          { no: '5', soru: 'Sürtünme kuvveti etkisiyle ortaya çıkan enerji türüdür. (3 harf)', cevap: '<strong>ISI</strong>' },
          { no: '6', soru: 'İş yapabilme yeteneği olarak tanımlanır. (6 harf)', cevap: '<strong>ENERJİ</strong>' },
          { no: '7', soru: 'Cismin hareketinden dolayı sahip olduğu enerji türüdür. (13 harf)', cevap: '<strong>KİNETİK ENERJİ</strong>' },
          { no: '8', soru: 'Bir cismin uygulanan net kuvvet doğrultusunda hareket etmesidir. (2 harf)', cevap: '<strong>İŞ</strong>' },
        ],
      },
    ],
  },
];
