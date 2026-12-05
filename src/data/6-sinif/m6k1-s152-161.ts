import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 3. Tema: Uzunluk ölçme birimleri ve tema sonu ölçme-değerlendirme (sayfa 152-161).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar152_161: CevapSayfasi[] = [
  {
    slug: 'sayfa-152-153', sayfalar: [152, 153], guncelleme: G,
    konu: 'Performans görevi: Metrik sisteme geçiş süreci',
    giris: 'Sayfa 152 ve 153’teki performans görevinde 4-5 kişilik gruplar metrik sistemi araştırıp poster hazırlıyor. Aşağıda araştırma sorularına kısa örnek cevaplar ve bir poster planı var.',
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Metrik sisteme geçiş süreci', sayfa: 152,
      sorular: [
        { no: '1', soru: 'Metrik sistem nedir?', ornekCevap: true,
          cevap: 'Uzunlukta metreyi temel alan ve birimleri arasında 10’un katlarıyla geçiş yapılan ölçü sistemidir. 18. yüzyılın sonunda Fransa’da ortaya çıkmış, bugün dünyanın neredeyse tamamında kullanılmaktadır.' },
        { no: '2', soru: 'Metrik sistemden önce hangi uzunluk birimleri kullanılıyordu? Türkiye’de geçiş nasıl oldu?', ornekCevap: true,
          cevap: 'Osmanlı döneminde arşın, endaze, zira, kulaç, karış, parmak ve fersah gibi birimler kullanılıyordu; bunlar bölgeden bölgeye farklılık gösteriyordu. Türkiye, 1931’de çıkarılan Ölçüler Kanunu ile metrik sisteme geçmiş ve eski birimler kademeli olarak bırakılmıştır.' },
        { no: '3', soru: 'Metrik sistemi kullanmayan ülkeler var mı? Herkes aynı birimi kullanmazsa ne olur?', ornekCevap: true,
          cevap: 'ABD günlük hayatta hâlâ inç, ayak (feet), yarda ve mil kullanır. Ortak birim kullanılmazsa ticarette, mühendislikte ve bilimde hesap hataları, yanlış üretim ve iletişim sorunları yaşanabilir.' },
        { no: '4', soru: 'Poster nasıl hazırlanabilir?', ornekCevap: true,
          cevap: 'Poster; başlık, “eski birimler – yeni birimler” karşılaştırma tablosu, Türkiye’nin geçiş tarihine dair zaman çizelgesi, km-m-cm-mm basamak şeması ve görsellerden oluşabilir. Kaynaklar posterin altına yazılmalı, sunumda her grup üyesi bir bölümü anlatmalıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-154', sayfalar: [154], guncelleme: G,
    konu: 'Uzunluk ölçme birimleri: Sınıf kapısının yüksekliği',
    giris: 'Sayfa 154’teki Etkinlik 1’de sınıf kapısının yüksekliğini tahmin edip ölçüyor, aynı uzunluğu farklı birimlerle ifade ediyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Uzunluk Ölçme Birimleri', sayfa: 154,
      sorular: [
        { no: 'a', soru: 'Sınıf kapısının yüksekliğini tahmin edip ölçünüz.', ornekCevap: true,
          cevap: 'Tahmin: yaklaşık 2 m. Şerit metreyle ölçüm: 2 m 10 cm (210 cm). Tahmin ölçüme oldukça yakındır.' },
        { no: 'b', soru: 'Kapının yüksekliği farklı birimlerle ifade edilebilir mi?',
          cevap: '<strong>Evet.</strong> 210 cm = 2,1 m = 21 dm = 2100 mm. Uzunluk değişmez, yalnızca birim ve sayı değişir.' },
        { no: 'c', soru: 'Yüksekliğin tam sayı olması için hangi birim kullanılabilir?',
          cevap: 'Daha küçük birimler: <strong>santimetre</strong> (210 cm) veya <strong>milimetre</strong> (2100 mm). Metreyle yazınca 2,1 gibi ondalık gösterim çıkar.' },
        { no: 'ç', soru: 'Ondalık gösterimin basamakları birimlerle ilişkilendirilebilir mi?',
          cevap: '<strong>Evet.</strong> 2,15 m’de birler basamağı metreyi, onda birler desimetreyi, yüzde birler santimetreyi gösterir: 2 m 1 dm 5 cm. Binde birler basamağı da milimetreye karşılık gelir.' },
        { no: 'd', soru: 'Kendi boyunuzu ve arkadaşınızın boyunu ölçüp farklı birimlerle yazınız.', ornekCevap: true,
          cevap: 'Benim boyum 148 cm = 1,48 m = 14,8 dm; arkadaşımın boyu 152 cm = 1,52 m = 1520 mm.' },
      ],
    }],
  },
  {
    slug: 'sayfa-155-156', sayfalar: [155, 156], guncelleme: G,
    konu: 'Uzunluk ölçme birimleri: Hangi birim daha uygun?',
    giris: 'Sayfa 155 ve 156’da metrenin ast ve üst katlarını öğreniyor, Etkinlik 2’de cam kalınlığından iki şehir arası mesafeye kadar her uzunluk için en uygun birimi seçiyoruz.',
    konuOzeti: ['Uzunluğun temel birimi metredir (m). Ast katları: dm, cm, mm. Üst katları: dam, hm, km.', 'Büyük birimden küçük birime geçerken her basamakta 10 ile çarpılır, küçükten büyüğe geçerken 10’a bölünür.', '1 m = 10 dm = 100 cm = 1000 mm; 1 km = 1000 m.'],
    etkinlikler: [{
      tur: 'Etkinlik 2', baslik: 'Ölçelim - Öğrenelim', sayfa: 155,
      sorular: [
        { no: 'a', soru: 'Pencere camının kalınlığı', cevap: '<strong>Milimetre</strong> (örneğin 4 mm)' },
        { no: 'b', soru: '32 sayfalık hikâye kitabının kalınlığı', cevap: '<strong>Milimetre</strong> (örneğin 3 mm)', aciklama: 'Kalınlık 1 cm’den küçük olduğu için milimetre daha uygundur.' },
        { no: 'c', soru: 'Bir köprünün uzunluğu', cevap: '<strong>Metre</strong>; çok uzun köprülerde <strong>kilometre</strong> (örneğin 1,5 km)' },
        { no: 'ç', soru: 'Bir otomobilin uzunluğu', cevap: '<strong>Metre</strong> (yaklaşık 4,5 m)' },
        { no: 'd', soru: 'Bir kalemin boyu', cevap: '<strong>Santimetre</strong> (yaklaşık 17 cm)' },
        { no: 'e', soru: 'Bir odanın eni veya boyu', cevap: '<strong>Metre</strong> (örneğin 4 m)' },
        { no: 'f', soru: 'Akvaryumdaki suyun yüksekliği', cevap: '<strong>Santimetre</strong> (örneğin 35 cm)' },
        { no: 'g', soru: 'Erzurum ile Ankara arası mesafe', cevap: '<strong>Kilometre</strong> (karayoluyla yaklaşık 880 km)' },
        { no: 'ğ', soru: 'Futbol sahasının çevre uzunluğu', cevap: '<strong>Metre</strong> (yaklaşık 350 m)' },
        { no: 'h', soru: 'Desimetreyle ifade edilmesi uygun iki uzunluk yazınız.', ornekCevap: true,
          cevap: 'Bir masanın yüksekliği (yaklaşık 8 dm) ve bir televizyon ekranının genişliği (yaklaşık 12 dm).' },
      ],
    }],
  },
  {
    slug: 'sayfa-157-158', sayfalar: [157, 158], guncelleme: G,
    konu: 'Uzunluk ölçme birimleri arasında dönüşüm',
    giris: 'Sayfa 157 ve 158’deki üç örnekte dm, cm, mm, m ve km arasında dönüşüm yapıyor, boşlukları dolduruyor ve eşit uzunlukları eşleştiriyoruz.',
    etkinlikler: [
      {
        tur: 'Örnek 1', baslik: 'Birim dönüşümleri', sayfa: 157,
        sorular: [
          { no: 'a', soru: '24 dm kaç cm’dir?', cevap: '24 x 10 = <strong>240 cm</strong>' },
          { no: 'b', soru: '100 cm kaç mm’dir?', cevap: '100 x 10 = <strong>1000 mm</strong>' },
          { no: 'c', soru: '250 dm kaç m’dir?', cevap: '250 ÷ 10 = <strong>25 m</strong>' },
          { no: 'ç', soru: '5 mm kaç cm’dir?', cevap: '5 ÷ 10 = <strong>0,5 cm</strong>' },
          { no: 'd', soru: '42 km kaç m’dir?', cevap: '42 x 1000 = <strong>42 000 m</strong>' },
          { no: 'e', soru: '3200 mm kaç cm’dir?', cevap: '3200 ÷ 10 = <strong>320 cm</strong>' },
          { no: 'f', soru: '5 m kaç dm’dir?', cevap: '5 x 10 = <strong>50 dm</strong>' },
          { no: 'g', soru: '3000 m kaç km’dir?', cevap: '3000 ÷ 1000 = <strong>3 km</strong>' },
        ],
      },
      {
        tur: 'Örnek 2', baslik: 'Boşluk doldurma', sayfa: 158,
        sorular: [
          { no: 'a', soru: '90 m kaç km’dir?', cevap: '90 ÷ 1000 = <strong>0,09 km</strong>' },
          { no: 'b', soru: '30 cm’lik 300 cetvel uç uca dizilirse toplam kaç metre olur?',
            cevap: '<strong>90 m</strong>', aciklama: '300 x 30 = 9000 cm; 9000 ÷ 100 = 90 m.' },
          { no: 'c', soru: '1,44 m kaç cm’dir?', cevap: '1,44 x 100 = <strong>144 cm</strong>' },
          { no: 'ç', soru: '152 cm kaç m’dir?', cevap: '152 ÷ 100 = <strong>1,52 m</strong>' },
          { no: 'd', soru: '74 km kaç m’dir?', cevap: '74 x 1000 = <strong>74 000 m</strong>' },
        ],
      },
      {
        tur: 'Örnek 3', baslik: 'Eşit uzunlukları eşleştirme', sayfa: 158,
        sorular: [
          { no: '1', soru: 'Eşit uzunlukları eşleştiriniz.',
            cevap: '5000 m = 5 km · 1 km = 1000 m · 180 cm = 1800 mm · 250 cm = 2,5 m · 3 m = 300 cm · 30 cm = 3 dm · 50 cm = 0,5 m',
            aciklama: '18 metrenin listede eşi yoktur (18 m = 1800 cm); 180 cm ile karıştırılmaması gerekir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-159', sayfalar: [159], guncelleme: G,
    konu: '3. Tema ölçme ve değerlendirme: Meyve fiyatları',
    giris: 'Sayfa 159’daki 1. soruda basamak değerlerinin toplamı olarak verilen meyve fiyatlarını ondalık gösterime çevirip alışveriş tutarlarını hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Soru 1', sayfa: 159,
      sorular: [
        { no: '1a', soru: 'Her meyveden 1 kg alınırsa kaç TL ödenir?',
          cevap: '<strong>D) 280,24</strong>',
          aciklama: 'Elma 45,64 · Portakal 39,25 · Mandalina 42,9 · Muz 99,95 · Armut 52,5 TL. Toplam 280,24 TL.' },
        { no: '1b', soru: '2 kg portakal ve 3 kg armut kaç TL tutar?',
          cevap: '<strong>C) 236</strong>',
          aciklama: '2 x 39,25 = 78,5; 3 x 52,5 = 157,5; 78,5 + 157,5 = 236 TL.' },
        { no: '1c', soru: '150 TL ile hangi meyvelerden birer kilogram alınabilir?',
          cevap: '<strong>C) Elma, Portakal ve Mandalina</strong>',
          aciklama: 'C: 45,64 + 39,25 + 42,9 = 127,79 TL ≤ 150. A: 184,84 TL; B: 152,45 TL; D: 195,35 TL ile 150 TL aşılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-160', sayfalar: [160], guncelleme: G,
    konu: '3. Tema ölçme ve değerlendirme: Kavanoz rafı ve tahta kesme',
    giris: 'Sayfa 160’ta eş raflardaki boşluklardan kavanoz genişliğini ve raf uzunluğunu buluyor, kesim sürelerinden tahta parçalarının uzunluğunu hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Soru 2 ve 3', sayfa: 160,
      sorular: [
        { no: '2a', soru: 'Raflardan birinin uzunluğu kaç cm’dir?',
          cevap: '<strong>492 cm</strong>',
          aciklama: '1. rafta 3 kavanoz + 36,9 dm, 2. rafta 6 kavanoz + 24,6 dm var. Fazladan 3 kavanoz 36,9 − 24,6 = 12,3 dm yer kaplar; bir kavanoz 12,3 ÷ 3 = 4,1 dm. Raf: 3 x 4,1 + 36,9 = 49,2 dm = 492 cm.' },
        { no: '2b', soru: 'Bir rafa en fazla kaç kavanoz dizilebilir?',
          cevap: '49,2 ÷ 4,1 = 492 ÷ 41 = <strong>12 kavanoz</strong>' },
        { no: '2c', soru: 'Boş raflara 2,05 dm genişliğinde en fazla kaç kavanoz dizilebilir?',
          cevap: '<strong>48 kavanoz</strong> (her rafa 24)',
          aciklama: '49,2 ÷ 2,05 = 4920 ÷ 205 = 24; iki rafa 24 x 2 = 48 kavanoz.' },
        { no: '3', soru: 'Her kesim 4 saniye sürüyorsa eşit parçalardan birinin uzunluğu hangisi olamaz?',
          cevap: '<strong>D) 4,<span style="text-decoration:overline">2</span></strong>',
          aciklama: '6 m: 12 ÷ 4 = 3 kesim → 4 parça → 1,5 m. 10 m: 8 ÷ 4 = 2 kesim → 3 parça → 10/3 = 3,3̅ m. 15 m: 76 ÷ 4 = 19 kesim → 20 parça → 0,75 m. 4,2̅ elde edilemez.' },
      ],
    }],
  },
  {
    slug: 'sayfa-161', sayfalar: [161], guncelleme: G,
    konu: '3. Tema ölçme ve değerlendirme: Karton şekli ve taksitler',
    giris: 'Sayfa 161’de dört eş kartondan oluşan şeklin çevresini desimetre, alanını santimetrekare olarak buluyor; indirimli gitar ve keman alışverişinde aylık taksitleri karşılaştırıyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Soru 4 ve 5', sayfa: 161,
      sorular: [
        { no: '4a', soru: 'Şeklin çevresi kaç dm’dir?',
          cevap: '<strong>0,84 dm</strong>',
          aciklama: 'Üst üste 3 karton 3 x 3/5 = 9/5 cm yükseklik verir; dik duran kartonun uzun kenarı da bu yükseklikle çakıştığından uzun kenar 9/5 cm’dir. Şekil 9/5 + 3/5 = 12/5 cm genişliğinde, 9/5 cm yüksekliğinde bir dikdörtgendir. Çevre: 2 x (12/5 + 9/5) = 42/5 = 8,4 cm = 0,84 dm.' },
        { no: '4b', soru: 'Şeklin alanı kaç cm²’dir?',
          cevap: '12/5 x 9/5 = 108/25 = <strong>4,32 cm²</strong>',
          aciklama: 'Kontrol: Bir kartonun alanı 3/5 x 9/5 = 27/25 cm²; 4 karton 108/25 cm².' },
        { no: '5', soru: 'Selçuk’un aylık taksiti Selin’inkinden kaç TL fazladır?',
          cevap: '<strong>110 TL</strong>',
          aciklama: '%20 indirimle gitar 6750 − 1350 = 5400 TL, keman 4500 − 900 = 3600 TL. Selçuk: 5400 TL’nin %25’i 1350 TL peşin, kalan 4050 ÷ 5 = 810 TL taksit. Selin: 9000 TL’nin %30’u 2700 TL peşin, kalan 6300 ÷ 9 = 700 TL taksit. Fark 810 − 700 = 110 TL.' },
      ],
    }],
  },
];
