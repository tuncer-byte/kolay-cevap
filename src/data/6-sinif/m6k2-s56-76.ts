import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 2. Kitap, 6. Tema: Bilinmeyen nicelikler ve cebirsel ifadeler (sayfa 56-76).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar56_76: CevapSayfasi[] = [
  {
    slug: 'sayfa-56-57', sayfalar: [56, 57], guncelleme: G,
    konu: '6. Tema Hazır mıyız ve Başlayalım: Örüntü, akış şeması, tişört kampanyası',
    giris: 'Sayfa 56 ve 57’de sınıf mevcudunu veren sayı cümleleri yazıyor, örüntü kurallarını buluyor, akış şeması sembollerini hatırlıyor ve Harizmi’nin “şey” dediği bilinmeyeni bir tişört kampanyası probleminde arıyoruz.',
    etkinlikler: [
      {
        tur: 'Hazır mıyız?', baslik: 'Hazırlık soruları', sayfa: 56,
        sorular: [
          { no: '1', soru: 'Mevcudu 25 olan sınıf için kız ve erkek sayılarını tahmin ederek sayı cümleleri yazınız.', ornekCevap: true,
            cevap: '12 + 13, 10 + 15, 15 + 10, 9 + 16. Kız sayısı değiştikçe erkek sayısı da değişir; toplam hep 25’tir.' },
          { no: '2', soru: 'Örüntülerin kuralını belirleyiniz.',
            cevap: 'a) 4’er artar; adım sayısının 4 katı (4n). b) 3’er artar; adım sayısının 3 katının 4 fazlası (3n + 4). c) Şekil örüntüsünde her adımda eklenen şekil sayısı sayılarak kural yazılır.' },
          { no: '3', soru: 'Akış şeması sembollerini ve anlamlarını eşleştiriniz.',
            cevap: '<strong>Elips (oval):</strong> başla/bitir · <strong>Paralelkenar:</strong> çıktı (yazdır) · <strong>Dikdörtgen:</strong> hesaplama işlemi · <strong>Eşkenar dörtgen:</strong> karar/karşılaştırma · <strong>Ok:</strong> ilerleme yönü. Bir algoritmanın adım adım şekillerle gösterilmesine <strong>akış şeması</strong>, problem çözme adımlarının sıralanmasına <strong>algoritma</strong> denir.' },
        ],
      },
      {
        tur: 'Başlayalım', baslik: 'Tişört kampanyası', sayfa: 57,
        sorular: [
          { no: '1', soru: 'Geliri hesaplamak için hangi nicelikler gerekir?', cevap: 'Satılan tişört sayısı, bir tişörtün satış fiyatı (500 TL) ve maliyeti (300 TL).' },
          { no: '2', soru: 'Değerinin bilinmesi gereken nicelik hangisidir?', cevap: '<strong>Satılan tişört sayısı.</strong>' },
          { no: '3', soru: 'Geliri nasıl ifade edersiniz?',
            cevap: 'Satılan tişört sayısına <strong>x</strong> dersek satıştan elde edilen para <strong>500 · x</strong>, maliyet düşüldükten sonra kütüphaneye kalan gelir <strong>200 · x</strong> TL olur (500 − 300 = 200).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-58-60', sayfalar: [58, 59, 60], guncelleme: G,
    konu: 'Bilinmeyen nicelikler: Kumbara ve yardım kampanyası',
    giris: 'Sayfa 58-60’ta kumbaraya 15 TL eklenmesini ve kampanyadan 100 TL kalmasını tablo ve cebirsel ifadelerle gösteriyor, değişken ve cebirsel ifade kavramlarını öğreniyoruz.',
    konuOzeti: ['Sayıların yerine kullanılan sembol veya harflere değişken denir.', 'En az bir değişken ve işlem içeren ifadelere cebirsel ifade denir: “bir sayının 15 fazlası” → x + 15.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Kumbarada Para Biriktirmek', sayfa: 58,
        sorular: [
          { no: 'a-b', soru: 'Önceki ay ve son durumdaki para için olası değerleri tabloya yazınız.', ornekCevap: true,
            cevap: '120 + 15 = 135 · 200 + 15 = 215 · 345 + 15 = 360 TL' },
          { no: 'c', soru: 'İki miktar arasındaki ilişki nedir?', cevap: 'Son durumdaki para, önceki aydaki paradan her zaman <strong>15 TL fazladır</strong>.' },
          { no: 'ç', soru: 'Önceki ayki para bir sembolle gösterilirse son durum nasıl ifade edilir?', cevap: 'Önceki ayki para <strong>x</strong> ise son durum <strong>x + 15</strong> TL.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Yardım Kampanyası', sayfa: 59,
        sorular: [
          { no: 'a-b', soru: 'Toplanan ve harcanan para için olası değerleri yazınız.', ornekCevap: true,
            cevap: 'Toplanan 5000 → harcanan 4900 TL · Toplanan 12 600 → harcanan 12 500 TL' },
          { no: 'c', soru: 'Toplanan ve harcanan para arasındaki ilişki nedir?', cevap: 'Harcanan para, toplanan paradan her zaman <strong>100 TL eksiktir</strong>.' },
          { no: 'ç', soru: 'Toplanan para x ise harcanan para nasıl ifade edilir?', cevap: '<strong>x − 100</strong> TL' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-61-64', sayfalar: [61, 62, 63, 64], guncelleme: G,
    konu: 'Cebirsel ifade yazma: Kat, yarım, fazlasının katı, eksiğinin çeyreği',
    giris: 'Sayfa 61-64’te mama, ağaç, kalem ve kayısı örnekleriyle “3 katı”, “yarısı”, “3 fazlasının 4 katı” ve “3 eksiğinin çeyreği” ifadelerini cebirsel olarak yazıyoruz.',
    konuOzeti: ['Bir sayının 3 katı: 3 · x · Yarısı: x/2 · 3 fazlasının 4 katı: 4 · (x + 3) · 3 eksiğinin çeyreği: (x − 3)/4'],
    etkinlikler: [
      {
        tur: 'Etkinlik 3', baslik: 'Hayvan Barınakları', sayfa: 61,
        sorular: [
          { no: 'a-b', soru: 'Taner ve Neşe’nin aldığı mama için olası değerler nelerdir?', ornekCevap: true, cevap: 'Taner 5 kg → Neşe 15 kg · Taner 10 kg → Neşe 30 kg · Taner 12 kg → Neşe 36 kg' },
          { no: 'c', soru: 'Neşe’nin aldığı mamayı gösteren cebirsel ifade nedir?', cevap: 'Taner’in aldığı mama <strong>t</strong> kg ise Neşe <strong>3 · t</strong> kg mama almıştır.' },
        ],
      },
      {
        tur: 'Etkinlik 4', baslik: 'Küresel Isınma', sayfa: 62,
        sorular: [
          { no: 'a-b', soru: 'Zeki ve Asiye’nin diktiği ağaç sayıları için olası değerler nelerdir?', ornekCevap: true, cevap: 'Zeki 8 → Asiye 4 · Zeki 12 → Asiye 6 · Zeki 20 → Asiye 10 (Zeki’nin sayısı çift olmalıdır).' },
          { no: 'c', soru: 'Asiye’nin diktiği ağaç sayısını gösteren cebirsel ifade nedir?', cevap: 'Zeki’nin diktiği ağaç sayısı <strong>z</strong> ise Asiye <strong>z/2</strong> ağaç dikmiştir.' },
        ],
      },
      {
        tur: 'Etkinlik 5', baslik: 'Dayanışma', sayfa: 63,
        sorular: [
          { no: 'a-b', soru: 'Oğuz ve Aysu’nun bağışladığı kalem sayıları için olası değerler nelerdir?', ornekCevap: true, cevap: 'Oğuz 2 → Aysu (2 + 3) · 4 = 20 · Oğuz 5 → Aysu 32 · Oğuz 7 → Aysu 40' },
          { no: 'c', soru: 'Aysu’nun bağışladığı kalem sayısını gösteren cebirsel ifade nedir?', cevap: 'Oğuz’un kalem sayısı <strong>o</strong> ise Aysu <strong>4 · (o + 3)</strong> kalem bağışlamıştır.', aciklama: 'Önce 3 eklendiği için parantez kullanılır; 4 · o + 3 farklı bir ifadedir.' },
        ],
      },
      {
        tur: 'Etkinlik 6', baslik: 'Kayısı Üretimi', sayfa: 64,
        sorular: [
          { no: 'a-b', soru: 'Zehra Hanım ve Yusuf Bey’in ürettiği kayısı için olası değerler nelerdir?', ornekCevap: true, cevap: 'Zehra 7 → Yusuf 1 ton · Zehra 11 → Yusuf 2 ton · Zehra 23 → Yusuf 5 ton', aciklama: 'Sonuç doğal sayı olmalı; bu yüzden Zehra Hanım’ın miktarının 3 eksiği 4’e tam bölünmelidir.' },
          { no: 'c', soru: 'Yusuf Bey’in ürettiği kayısıyı gösteren cebirsel ifade nedir?', cevap: 'Zehra Hanım’ın ürettiği miktar <strong>m</strong> ton ise Yusuf Bey <strong>(m − 3)/4</strong> ton üretmiştir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-65-67', sayfalar: [65, 66, 67], guncelleme: G,
    konu: 'Katsayı, sabit terim ve değişkenin anlamı',
    giris: 'Sayfa 65-67’de “4 · a + 3” ifadesinde katsayı ve sabit terimi tanıyor, denk ifadeler yazıyor, 9m + 5n ifadesini yorumluyor ve kumbara probleminde değişkeni farklı seçince ifadenin nasıl değiştiğini görüyoruz.',
    konuOzeti: ['4 · a + 3 ifadesinde 4 katsayı, 3 sabit terimdir. 4 · a = 4a = a · 4.', 'Değişken hangi nicelik seçilirse ifade ona göre yazılır: kalem k ise defter k + 20; defter d ise kalem d − 20.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 7', baslik: 'Aklından Bir Sayı Tut', sayfa: 65,
        sorular: [
          { no: 'a', soru: '4 · a + 3 ifadesinin anlamı verilen cümleler olabilir mi?', cevap: '<strong>Evet,</strong> ikisi de aynı işlemi anlatır: sayı 4 ile çarpılır, sonuca 3 eklenir.' },
          { no: 'b', soru: 'Katsayı ve sabit terim neye göre belirlenir?', cevap: 'Değişkenin çarpıldığı sayı (4) <strong>katsayı</strong>, değişkenden bağımsız eklenen sayı (3) <strong>sabit terimdir</strong>.' },
          { no: 'c', soru: '12 · a ifadesine katsayıyı değiştirmeden denk ifadeler yazınız.', cevap: '<strong>12a</strong>, <strong>a · 12</strong>, <strong>12 x a</strong>' },
          { no: 'ç', soru: '4 · a ifadesine denk ifadeler yazınız.', cevap: '<strong>a + a + a + a</strong>, <strong>2a + 2a</strong>, <strong>a + 3a</strong>, <strong>5a − a</strong>' },
        ],
      },
      {
        tur: 'Etkinlik 8', baslik: 'Kantin Alışverişi', sayfa: 66,
        sorular: [
          { no: 'a', soru: '9m + 5n ifadesindeki değişkenler neyi temsil edebilir?', ornekCevap: true, cevap: 'm aldığı simit sayısı, n aldığı ayran sayısı olabilir (simit 9 TL, ayran 5 TL). Ya da m simidin fiyatı, n ayranın fiyatı; 9 ve 5 de alınan adetler olabilir.' },
          { no: 'b', soru: 'İfadeye uygun farklı sözel ifadeler yazınız.', ornekCevap: true, cevap: '“Tanesi 9 TL olan simitlerden m tane, tanesi 5 TL olan ayranlardan n tane alındı.” · “Fiyatı m TL olan simitten 9 tane, fiyatı n TL olan ayrandan 5 tane alındı.”' },
        ],
      },
      {
        tur: 'Etkinlik 9', baslik: 'Kumbaradaki Para Miktarı', sayfa: 67,
        sorular: [
          { no: 'a', soru: 'Hamza’nın parası x ise Feyza’nınki nedir?', cevap: '<strong>x + 50</strong> TL' },
          { no: 'b', soru: 'Hamza’nın parası değişince Feyza’nınki de değişir mi?', cevap: '<strong>Evet.</strong> x = 100 → 150 TL, x = 230 → 280 TL. Fark her zaman 50 TL kalır.' },
          { no: 'c', soru: 'Feyza’nın parası y ise Hamza’nınki nedir?', cevap: '<strong>y − 50</strong> TL. Kontrol: y = 150 → 100 TL ✓' },
          { no: 'ç', soru: 'x + 50 ifadesine uygun başka bir durum yazınız.', ornekCevap: true, cevap: '“Bir otobüste x yolcu varken durakta 50 yolcu daha bindi.” · “Ablamın boyu benim boyumdan 50 cm uzundur.”' },
          { no: 'd', soru: 'Değişkenin anlamı hakkındaki genellemeniz nedir?', cevap: 'Değişken, hangi niceliği temsil edeceğine bağlı olarak seçilir. Seçilen değişkene göre aynı durum farklı cebirsel ifadelerle (x + 50 veya y − 50) yazılabilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-68-69', sayfalar: [68, 69], guncelleme: G,
    konu: 'Sözel ifadeden cebirsel ifadeye ve tersi',
    giris: 'Sayfa 68 ve 69’da sözel ifadeleri cebirsel ifadeye, cebirsel ifadeleri de sözel ifadeye çeviriyoruz.',
    etkinlikler: [
      {
        tur: 'Örnek 1', baslik: 'Cebirsel ifade yazma', sayfa: 68,
        sorular: [
          { no: '1', soru: 'Sözel ifadelere uygun cebirsel ifadeleri yazınız.',
            cevap: 'a) <strong>x − 20</strong> b) <strong>3x</strong> c) <strong>x/2</strong> ç) <strong>5x + 7</strong> d) <strong>3(x − 6)</strong> e) <strong>(x + 8)/4</strong>' },
        ],
      },
      {
        tur: 'Örnek 2', baslik: 'Sözel ifade yazma', sayfa: 69,
        sorular: [
          { no: '1', soru: 'Cebirsel ifadelere uygun sözel ifadeler yazınız.', ornekCevap: true,
            cevap: 'a) a − 7: Bir sınıftaki sıra sayısının 7 eksiği<br>b) 2k + 5: Kardeşimin kitap sayısının 2 katının 5 fazlası<br>c) 5(b − 4): Bir sayının 4 eksiğinin 5 katı<br>ç) (m − 7)/2: Bir sayının 7 eksiğinin yarısı<br>d) 5t + 6y: 5 tişört ve 6 yastığın toplam fiyatı (t tişört, y yastık fiyatı)<br>e) 4(3n + 1): Bir sayının 3 katının 1 fazlasının 4 katı' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-70-72', sayfalar: [70, 71, 72], guncelleme: G,
    konu: 'Cebirsel ifade problemleri: Ayak ölçüsü, öğrenci sayısı, süt, otopark, çiftlik, gömlek',
    giris: 'Sayfa 70-72’deki altı problemde durumu cebirsel ifadeyle yazıp değişkene değer vererek sonucu hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Problem 1-6', sayfa: 70,
      sorular: [
        { no: 'P1a', soru: 'Duvarlar arası mesafenin cebirsel ifadesi nedir?', cevap: '<strong>17x + 5</strong> cm' },
        { no: 'P1b', soru: 'x = 15 cm ise mesafe kaç cm’dir?', cevap: '17 · 15 + 5 = <strong>260 cm</strong>' },
        { no: 'P2a', soru: 'Okuldaki öğrenci sayısının cebirsel ifadesi nedir?', cevap: '6-A’daki öğrenci sayısı x ise <strong>13(x − 7)</strong>' },
        { no: 'P2b', soru: 'x = 27 ise okulda kaç öğrenci vardır?', cevap: '13 · (27 − 7) = 13 · 20 = <strong>260</strong>' },
        { no: 'P3a', soru: 'A litre sütün satış gelirinin cebirsel ifadesi nedir?', cevap: '<strong>(A/3) · 65</strong> TL', aciklama: 'Şişe sayısı A/3, her şişe 65 TL.' },
        { no: 'P3b', soru: '60 litre süt satılınca gelir ne olur?', cevap: '60/3 = 20 şişe → 20 · 65 = <strong>1300 TL</strong>' },
        { no: 'P4a', soru: 'Her kattaki araç sayısının cebirsel ifadesi nedir?', cevap: 'Başlangıçtaki araç sayısı x ise <strong>(x + 27)/3</strong>' },
        { no: 'P4b', soru: 'Başlangıçta 33 araç varsa her katta kaç araç olur?', cevap: '(33 + 27)/3 = 60/3 = <strong>20</strong>' },
        { no: 'P5a', soru: 'Koyun ve tavukların ayak sayısının cebirsel ifadesi nedir?', cevap: '<strong>4a + 2b</strong>' },
        { no: 'P5b', soru: '25 koyun ve 55 tavuk varsa toplam ayak sayısı kaçtır?', cevap: '4 · 25 + 2 · 55 = 100 + 110 = <strong>210</strong>' },
        { no: 'P6a', soru: 'Bir gömleğin fiyatını gösteren cebirsel ifadeler nelerdir?', cevap: '<strong>p − 550</strong> veya <strong>(p + 200)/2</strong> TL', aciklama: 'Bir gömlek alınca 550 TL artıyor: fiyat p − 550. İki gömlek için p + 200 TL gerekiyor: bir gömlek (p + 200)/2.' },
        { no: 'P6b', soru: 'p = 1300 TL ise gömleğin fiyatı nedir?', cevap: '1300 − 550 = <strong>750 TL</strong>. Kontrol: (1300 + 200)/2 = 750 ✓' },
      ],
    }],
  },
  {
    slug: 'sayfa-73-76', sayfalar: [73, 74, 75, 76], guncelleme: G,
    konu: '6. Tema izleme testi: Cebirsel ifadeler ve performans görevi',
    giris: 'Sayfa 73-76’da sözel ifadeleri cebirsel ifadeye çevirip değerini hesaplıyor, çubuk uzunlukları ve kalem fiyatı problemlerini çözüyor, eşleştirme yapıyor ve matematik sembolleri infografiği görevine örnek veriyoruz.',
    etkinlikler: [
      {
        tur: 'İzleme Testi', baslik: 'Sorular 1-4', sayfa: 73,
        sorular: [
          { no: '1', soru: 'Cebirsel ifadeleri yazıp değişken 7 iken değerlerini bulunuz.',
            cevap: 'a) x + 13 = <strong>20</strong> b) 6x = <strong>42</strong> c) 5x + 8 = <strong>43</strong> ç) 5(x + 8) = <strong>75</strong>' },
          { no: '2a', soru: '2. çubuğun ifadesine uygun sözel ifade nedir?', cevap: '2. çubuk, 1. çubuktan <strong>5 cm uzundur</strong> (1. çubuğun 5 fazlası).' },
          { no: '2b', soru: '3. çubuğun ifadesine uygun sözel ifade nedir?', cevap: '3. çubuk, 1. çubuğun <strong>7 eksiğinin 3 katıdır</strong>.' },
          { no: '2c', soru: '1. çubuk 20 cm ise diğerleri kaç cm’dir?', cevap: '2. çubuk 20 + 5 = <strong>25 cm</strong>; 3. çubuk 3 · (20 − 7) = <strong>39 cm</strong>' },
          { no: '3a', soru: 'Bir kalemin fiyatını gösteren cebirsel ifade nedir?', cevap: '<strong>(400 − y)/12</strong> TL' },
          { no: '3b', soru: 'Para üstü 40 TL ise bir kalem kaç TL’dir?', cevap: '(400 − 40)/12 = 360/12 = <strong>30 TL</strong>' },
          { no: '4', soru: 'Sözel ifadeleri cebirsel ifadelerle eşleştiriniz.',
            cevap: 'a) <strong>2 · m + 5</strong> b) <strong>a + b + c</strong> c) <strong>(k − 16)/2</strong> ç) <strong>x/4 − 13</strong> d) <strong>8(n + 9)</strong>', aciklama: '8y + 9 ve 5 · m + 2 hiçbir ifadeyle eşleşmez.' },
        ],
      },
      {
        tur: 'Performans Görevi', baslik: 'Matematikte semboller infografiği', sayfa: 75,
        sorular: [
          { no: '1', soru: 'Matematik sembolleri ve cebirsel ifadeler için bir infografik hazırlayınız.', ornekCevap: true,
            cevap: 'İnfografik bölümleri: işlem sembolleri (+, −, x veya ·, ÷), karşılaştırma sembolleri (=, &lt;, &gt;), değişken (x, a, ▲), katsayı ve sabit terim örneği (4a + 3), günlük hayattan cebirsel ifadeler (taksi ücreti: 20 + 15k). Her bölüm bir ikon ve kısa açıklamayla gösterilir; kaynaklar alta yazılır.' },
        ],
      },
    ],
  },
];
