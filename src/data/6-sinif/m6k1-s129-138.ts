import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 3. Tema: Ondalık gösterimlerle toplama, çıkarma ve çarpma (sayfa 129-138).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar129_138: CevapSayfasi[] = [
  {
    slug: 'sayfa-129', sayfalar: [129], guncelleme: G,
    konu: 'Ondalık gösterimlerle toplama ve çıkarma',
    giris: 'Sayfa 129’daki Etkinlik 9’da basamak tablosunda 3,25 + 2,1 ve 5,7 − 1,49 işlemlerini inceleyip virgüllerin alt alta gelmesi kuralını keşfediyor ve dört işlem yapıyoruz.',
    konuOzeti: ['Ondalık gösterimlerle toplama ve çıkarmada aynı basamaklar (ve virgüller) alt alta yazılır, eksik basamaklara sıfır eklenir; sonuçta virgül aynı hizaya konur.'],
    etkinlikler: [{
      tur: 'Etkinlik 9', baslik: 'Ondalık Gösterimlerle Toplama ve Çıkarma', sayfa: 129,
      sorular: [
        { no: 'a', soru: 'Virgüllerin ve aynı basamaktaki sayıların yerleri hakkında ne söylersiniz?',
          cevap: 'Virgüller alt alta gelir; birler birlerin, onda birler onda birlerin altına yazılır. Eksik basamaklara 0 yazılır (2,1 → 2,10; 5,7 → 5,70). Sonucun virgülü de aynı hizaya konur.' },
        { no: 'b', soru: '6,2 + 3,43; 8,25 + 0,17; 4,35 − 1,8; 3,9 − 2,18 işlemlerini yapınız.',
          cevap: '1) <strong>9,63</strong> 2) <strong>8,42</strong> 3) <strong>2,55</strong> 4) <strong>1,72</strong>',
          aciklama: '6,20 + 3,43 = 9,63; 8,25 + 0,17 = 8,42; 4,35 − 1,80 = 2,55; 3,90 − 2,18 = 1,72.' },
      ],
    }],
  },
  {
    slug: 'sayfa-130', sayfalar: [130], guncelleme: G,
    konu: 'Ondalık gösterim problemleri: Meyve, alışveriş, benzin, indirim',
    giris: 'Sayfa 130’da meyve kütlelerini toplayıp alışveriş tutarını, harcanan benzini ve indirim tutarını ondalık gösterimlerle hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Toplama ve çıkarma', sayfa: 130,
      sorular: [
        { no: 'Problem 16', soru: '3,4 kg elma ve 2,56 kg mandalina toplam kaç kg’dır?',
          cevap: '3,40 + 2,56 = <strong>5,96 kg</strong>' },
        { no: 'Problem 17', soru: '1339,90 TL’lik gömlek ve 1419,99 TL’lik pantolon için toplam kaç TL ödenir?',
          cevap: '1339,90 + 1419,99 = <strong>2759,89 TL</strong>' },
        { no: 'Problem 18', soru: 'Depoda 45,67 L benzin vardı, 27,74 L kaldı. Kaç litre harcandı?',
          cevap: '45,67 − 27,74 = <strong>17,93 L</strong>' },
        { no: 'Problem 19', soru: '720 TL’lik ayakkabı 599,99 TL’ye satılıyorsa indirim kaç TL’dir?',
          cevap: '720,00 − 599,99 = <strong>120,01 TL</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-131', sayfalar: [131], guncelleme: G,
    konu: 'Ondalık gösterimlerle toplama-çıkarma: Tanılayıcı dallanmış ağaç',
    giris: 'Sayfa 131’deki Örnek 2’de ondalık gösterimlerle toplama ve çıkarma kurallarına ilişkin ifadelerin doğruluğunu kontrol ederek ağacın doğru çıkışına ulaşıyoruz.',
    etkinlikler: [{
      tur: 'Örnek 2', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 131,
      sorular: [
        { no: '1', soru: 'Doğru ifadeleri izleyerek hangi çıkışa ulaşılır?',
          cevap: '<strong>1. Çıkış</strong>',
          aciklama: '"Aynı basamaklar alt alta yazılır" → D. Bir sonraki kural ifadesi (eksik basamağa sıfır yazılması / virgülün aynı hizada olması) de doğrudur → D. Son ifade: 7,34 + 21,5 = 7,34 + 21,50 = 28,84 → D. Bu yol 1. çıkıştır. (Diğer ifadeler: 3,12 − 1,56 = 1,56 olduğundan 2,44 yanlış; 34,9 − 3,49 = 31,41 olduğundan 0 yanlış; 5,02 + 1,025 = 6,045 olduğundan 6,27 yanlıştır.)' },
      ],
    }],
  },
  {
    slug: 'sayfa-132', sayfalar: [132], guncelleme: G,
    konu: 'Ondalık gösterim problemi: Kalemle ölçülen şeritler',
    giris: 'Sayfa 132’deki Problem 20’de kaleme göre 2,34 cm kısa olan turuncu şerit ile 5,047 cm uzun olan mavi şeridin uzunluk farkını ve toplamını buluyoruz.',
    etkinlikler: [{
      tur: 'Problem 20', baslik: 'Şeritlerin uzunluğu', sayfa: 132,
      sorular: [
        { no: 'a', soru: 'Mavi şerit turuncu şeritten kaç cm uzundur?',
          cevap: '2,34 + 5,047 = <strong>7,387 cm</strong>',
          aciklama: 'Turuncu şerit kalemden 2,34 cm kısa, mavi şerit kalemden 5,047 cm uzundur; aradaki fark iki değerin toplamıdır.' },
        { no: 'b', soru: 'Kalem 15 cm ise iki şeridin uzunlukları toplamı kaç cm’dir?',
          cevap: '<strong>32,707 cm</strong>',
          aciklama: 'Turuncu: 15 − 2,34 = 12,66 cm. Mavi: 15 + 5,047 = 20,047 cm. Toplam: 12,660 + 20,047 = 32,707 cm.' },
      ],
    }],
  },
  {
    slug: 'sayfa-133', sayfalar: [133], guncelleme: G,
    konu: 'Ondalık gösterimlerle çarpma: Yürüyüş ve muz problemi',
    giris: 'Sayfa 133’teki Etkinlik 10’da 3,2 x 3 işlemini tekrarlı toplama, kesre çevirme ve virgülsüz çarpma yollarıyla çözüp muz problemine uyguluyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 10', baslik: 'Ondalık Gösterimlerle Çarpma İşlemi', sayfa: 133,
      sorular: [
        { no: '1', soru: 'Kilogramı 75 TL olan muzdan 0,5 kg alan Erkan Bey kaç TL öder?',
          cevap: '75 x 0,5 = <strong>37,5 TL</strong>',
          aciklama: 'Kesirle: 75 x 5/10 = 375/10 = 37,5. Virgülsüz çarpma: 75 x 5 = 375, çarpanlarda virgülden sonra toplam 1 basamak olduğundan 37,5. 0,5 kg yarım kilo olduğu için fiyatın yarısı ödenir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-134-135', sayfalar: [134, 135], guncelleme: G,
    konu: 'Ondalık gösterimlerle çarpma modellemeleri',
    giris: 'Sayfa 134 ve 135’teki Etkinlik 11’de 7 x 0,4’ü sayı doğrusunda, 0,3 x 0,4’ü yüzlük kartta modelleyip doğal sayının 1’den küçük ondalık gösterimle çarpımını yorumluyoruz.',
    konuOzeti: ['Ondalık gösterimlerle çarpmada virgüller yokmuş gibi çarpılır; çarpanlardaki virgülden sonraki basamak sayılarının toplamı kadar basamak sağdan ayrılarak virgül konur: 2,45 x 3,7 = 9,065.', 'Bir doğal sayı 1’den küçük bir ondalık gösterimle çarpılınca sonuç o sayıdan küçük olur.'],
    etkinlikler: [{
      tur: 'Etkinlik 11', baslik: 'Ondalık Gösterimlerle Çarpma Modellemeleri', sayfa: 134,
      sorular: [
        { no: 'a', soru: 'Doğal sayı ile 1’den küçük ondalık gösterimin çarpımını doğal sayıyla karşılaştırınız.',
          cevap: 'Çarpım doğal sayıdan <strong>küçüktür</strong>: 7 x 0,4 = 2,8 < 7. Çünkü 7 tane 1’den küçük parça toplanmaktadır.' },
        { no: 'b', soru: '5 x 1,2; 10 x 0,8; 0,5 x 0,7 işlemlerini tahmin edip modelleyerek bulunuz.',
          cevap: '1) <strong>6</strong> 2) <strong>8</strong> 3) <strong>0,35</strong>',
          aciklama: '1) Sayı doğrusunda 1,2’lik 5 adım: 1,2 − 2,4 − 3,6 − 4,8 − 6 (5’ten biraz büyük tahmini doğru). 2) 0,8’lik 10 adım 8’e ulaşır (10’dan küçük). 3) Yüzlük kartta 5 sütun ile 7 satırın kesişimi 35 kare → 0,35 (her iki çarpandan küçük).' },
      ],
    }],
  },
  {
    slug: 'sayfa-136', sayfalar: [136], guncelleme: G,
    konu: 'Ondalık gösterimlerle çarpma problemleri',
    giris: 'Sayfa 136’da zeytin tutarını, geri kalan saatin 3 günlük farkını, bahçe alanını ve alışverişte para üstünü ondalık gösterimlerle çarparak buluyoruz.',
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Ondalık çarpma', sayfa: 136,
      sorular: [
        { no: 'Problem 21', soru: 'Kilogramı 89,4 TL olan zeytinden 0,75 kg alınırsa kaç TL ödenir?',
          cevap: '89,4 x 0,75 = <strong>67,05 TL</strong>',
          aciklama: '894 x 75 = 67 050; virgülden sonra 1 + 2 = 3 basamak → 67,050.' },
        { no: 'Problem 22', soru: 'Saatte 1,5 saniye geri kalan saat 3 günde kaç saniye geri kalır?',
          cevap: '3 gün = 72 saat; 72 x 1,5 = <strong>108 saniye</strong>' },
        { no: 'Problem 23', soru: 'Kenarları 4,8 m ve 7,2 m olan dikdörtgen bahçenin alanı kaç m²’dir?',
          cevap: '4,8 x 7,2 = <strong>34,56 m²</strong>' },
        { no: 'Problem 24', soru: '43,5 TL’den 2,9 kg portakal ve 64,4 TL’den 1,5 kg muz alıp 250 TL veren Berna Hanım kaç TL para üstü alır?',
          cevap: '<strong>27,25 TL</strong>',
          aciklama: 'Portakal 43,5 x 2,9 = 126,15 TL; muz 64,4 x 1,5 = 96,6 TL; toplam 222,75 TL. 250 − 222,75 = 27,25 TL.' },
      ],
    }],
  },
  {
    slug: 'sayfa-137', sayfalar: [137], guncelleme: G,
    konu: 'Ondalık gösterimlerle kısa yoldan çarpma (10, 100, 1000)',
    giris: 'Sayfa 137’deki Etkinlik 12’de ondalık gösterimleri 10, 100 ve 1000 ile çarparken virgülün sağa kaydığını keşfedip dokuz işlemi kısa yoldan yapıyoruz.',
    konuOzeti: ['10 ile çarpmada virgül 1, 100 ile 2, 1000 ile 3 basamak sağa kaydırılır; basamak yetmezse sona sıfır eklenir.'],
    etkinlikler: [{
      tur: 'Etkinlik 12', baslik: 'Kısa Yoldan Çarpma İşlemi', sayfa: 137,
      sorular: [
        { no: '1', soru: 'Kısa yoldan çarpmada gözlemlediğiniz özellikleri yazınız.',
          cevap: 'Sayı 10 ile çarpılınca virgül <strong>1</strong>, 100 ile çarpılınca <strong>2</strong>, 1000 ile çarpılınca <strong>3</strong> basamak sağa kayar (çarpandaki sıfır sayısı kadar). 14,06 x 1000’de basamak yetmediği için sona 0 eklenir: 14 060.' },
        { no: '2', soru: 'İşlemleri kısa yoldan yapınız.',
          cevap: 'a) <strong>91,8</strong> b) <strong>125,6</strong> c) <strong>4120</strong> ç) <strong>178,05</strong> d) <strong>36</strong> e) <strong>42 900</strong> f) <strong>194</strong> g) <strong>8970</strong> ğ) <strong>25</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-138', sayfalar: [138], guncelleme: G,
    konu: 'Ondalık gösterim problemleri: Yemek, çikolata ve adımlar',
    giris: 'Sayfa 138’de 100 kişilik yemek maliyetini, 1000 çikolatanın tutarını ve birbirine doğru yürüyen Esra ile Yağmur’un aldığı yolları hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Problemler', baslik: '10, 100, 1000 ile çarpma ve adımlar', sayfa: 138,
      sorular: [
        { no: 'Problem 25', soru: 'Kişi başı 175,5 TL’den 100 kişilik günlük yemek kaç TL’dir?',
          cevap: '175,5 x 100 = <strong>17 550 TL</strong>' },
        { no: 'Problem 26', soru: '32,75 TL’lik çikolatadan 1000 adet kaç TL’dir?',
          cevap: '32,75 x 1000 = <strong>32 750 TL</strong>' },
        { no: 'Problem 27a', soru: 'Esra’nın adımı 0,45 m, Yağmur’unki 0,1 m daha uzun. Esra 8, Yağmur 10 adım atıyor. Yağmur kaç metre fazla yürür?',
          cevap: '<strong>1,9 m</strong>',
          aciklama: 'Yağmur’un adımı 0,45 + 0,1 = 0,55 m. Yağmur 10 x 0,55 = 5,5 m, Esra 8 x 0,45 = 3,6 m yürür. 5,5 − 3,6 = 1,9 m.' },
        { no: 'Problem 27b', soru: 'Yürüdükleri mesafelerin toplamı kaç metredir?',
          cevap: '5,5 + 3,6 = <strong>9,1 m</strong>' },
        { no: 'Problem 27c', soru: 'Başlangıçta aralarında 25 m varsa son durumda aralarındaki mesafe kaç metredir?',
          cevap: '25 − 9,1 = <strong>15,9 m</strong>' },
      ],
    }],
  },
];
