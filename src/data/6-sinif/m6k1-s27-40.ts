import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 1. Tema: Kalansız bölünebilme, izleme testi ve asal sayılara giriş (sayfa 27-40).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar27_40: CevapSayfasi[] = [
  {
    slug: 'sayfa-27', sayfalar: [27], guncelleme: G,
    konu: 'Kalansız bölünebilme: "Kalansız bölünür mü?" oyunu',
    giris: 'Sayfa 27’deki Etkinlik 1’de iki basamaklı sayıların 2, 3, 4, 5 veya 9’a kalansız bölünüp bölünmediğini hızlıca anlamanın yollarını tartışıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Kalansız Bölünür mü?', sayfa: 27,
      sorular: [
        { no: '1', soru: 'Karttaki sayının 2, 3, 4, 5 veya 9’a bölünüp bölünmediğini anlarken kullandığınız yöntemleri açıklayınız.', ornekCevap: true,
          cevap: '<ul><li><strong>2:</strong> Sayı çift mi, yani birler basamağı 0, 2, 4, 6, 8 mi?</li><li><strong>5:</strong> Birler basamağı 0 veya 5 mi?</li><li><strong>3 ve 9:</strong> Rakamların toplamı 3’ün ya da 9’un katı mı?</li><li><strong>4:</strong> Sayının yarısı yine çift mi? (İki basamaklı sayılar için son iki basamağın 4’ün katı olması.)</li></ul>Başta çarpım tablosunu kullanarak deneme yapılabilir; bu yöntemler ise bölme yapmadan karar vermeyi sağlar.' },
        { no: '2', soru: 'Öğretmeniniz neden sizden daha hızlı cevap veriyor olabilir?', ornekCevap: true,
          cevap: 'Öğretmen bölme işlemi yapmak yerine <strong>bölünebilme kurallarını</strong> (son basamağa ya da rakamlar toplamına bakmayı) kullanıyor olabilir. Bu kurallar birkaç saniyede sonuç verir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-28-30', sayfalar: [28, 29, 30], guncelleme: G,
    konu: 'Kalansız bölünebilme: 2, 5 ve 10 ile bölünebilme (fındık paketleri)',
    giris: 'Sayfa 28, 29 ve 30’da en fazla 100 kg fındığın 2, 5 ve 10 kg’lık paketlere tam doldurulabileceği miktarları yüzlük tabloda işaretleyerek 2, 5 ve 10 ile bölünebilme kurallarını keşfediyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 2', baslik: '2, 5 ve 10 ile Kalansız Bölünebilme', sayfa: 28,
      sorular: [
        { no: '1a', soru: 'Fındıklar 2 kg’lık paketlere tam doldurulacaksa toplanan miktar ne olabilir? Yüzlük tabloda işaretleyiniz.',
          cevap: '<strong>2, 4, 6, 8, 10, …, 98, 100</strong> (bütün çift sayılar, 50 sayı).' },
        { no: '1b-1d', soru: 'Kullandığınız yöntemi açıklayıp 2 ile bölünebilme kuralını yazınız.',
          cevap: 'Miktarlar 2’nin katlarıdır; tablodaki 2., 4., 6., 8. ve 10. sütunlar işaretlenir. Kural: <strong>Birler basamağı 0, 2, 4, 6 veya 8 olan sayılar 2’ye kalansız bölünür.</strong> Kontrol: 346 → son rakam 6, 346 ÷ 2 = 173 ✓; 517 → son rakam 7, bölünmez.' },
        { no: '2a', soru: 'Fındıklar 5 kg’lık paketlere tam doldurulacaksa miktar ne olabilir?',
          cevap: '<strong>5, 10, 15, 20, …, 95, 100</strong> (20 sayı).' },
        { no: '2b-2d', soru: 'Yöntemi açıklayıp 5 ile bölünebilme kuralını yazınız.',
          cevap: 'Miktarlar 5’in katlarıdır; tabloda yalnızca 5. ve 10. sütunlar işaretlenir. Kural: <strong>Birler basamağı 0 veya 5 olan sayılar 5’e kalansız bölünür.</strong> Kontrol: 1 235 ÷ 5 = 247 ✓; 812 bölünmez.' },
        { no: '3a', soru: 'Fındıklar 10 kg’lık paketlere tam doldurulacaksa miktar ne olabilir?',
          cevap: '<strong>10, 20, 30, 40, 50, 60, 70, 80, 90, 100</strong>.' },
        { no: '3b-3d', soru: 'Yöntemi açıklayıp 10 ile bölünebilme kuralını yazınız.',
          cevap: 'Miktarlar 10’un katlarıdır; tabloda yalnızca son sütun işaretlenir. Kural: <strong>Birler basamağı 0 olan sayılar 10’a kalansız bölünür.</strong> Kontrol: 4 560 ÷ 10 = 456 ✓; 4 565 bölünmez.',
          aciklama: '10’a bölünen sayılar hem 2’ye hem 5’e bölünür; bu yüzden son rakam hem çift hem de 0 veya 5 olmalı, yani 0 olmalıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-31', sayfalar: [31], guncelleme: G,
    konu: '2, 5 ve 10 ile bölünebilme örnekleri',
    giris: 'Sayfa 31’deki örneklerde son basamağa bakarak verilen sayılardan 2’ye, 5’e ve hem 2’ye hem 5’e bölünebilenleri buluyoruz.',
    konuOzeti: ['Birler basamağı 0, 2, 4, 6, 8 olan sayılar 2’ye; 0 veya 5 olanlar 5’e; 0 olanlar 10’a kalansız bölünür.'],
    etkinlikler: [{
      tur: 'Örnekler', baslik: '2, 5 ve 10 ile bölünebilme', sayfa: 31,
      sorular: [
        { no: 'Örnek 1', soru: '250, 305, 1453, 2786, 751, 3334, 1005, 6892 sayılarından 2 ile bölünebilenler hangileridir?',
          cevap: '<strong>250, 2786, 3334, 6892</strong>',
          aciklama: 'Son rakamları 0, 6, 4, 2 olan sayılar çifttir; 305, 1453, 751 ve 1005 tektir.' },
        { no: 'Örnek 2', soru: '72, 335, 5551, 1200, 945, 3155, 634, 2470 sayılarından 5 ile bölünebilenler hangileridir?',
          cevap: '<strong>335, 1200, 945, 3155, 2470</strong>',
          aciklama: 'Son rakamı 0 ya da 5 olanlar seçilir; 72, 5551 ve 634 5’e bölünmez.' },
        { no: 'Örnek 3', soru: '850, 1075, 652, 980, 48, 6745, 3070, 2024 sayılarından hem 2 hem 5 ile bölünebilenler hangileridir?',
          cevap: '<strong>850, 980, 3070</strong>',
          aciklama: 'Hem 2’ye hem 5’e bölünen sayının son rakamı 0 olmalıdır (bu sayılar 10’a da bölünür).' },
      ],
    }],
  },
  {
    slug: 'sayfa-32', sayfalar: [32], guncelleme: G,
    konu: '3 ve 9 ile kalansız bölünebilme (rakamlar toplamı)',
    giris: 'Sayfa 32’deki Etkinlik 3’te 3’ün ve 9’un katlarının rakamları toplamını tabloya yazarak 3 ve 9 ile bölünebilme kurallarını buluyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 3', baslik: '3 ve 9 ile Kalansız Bölünebilme', sayfa: 32,
      sorular: [
        { no: 'Tablo', soru: '3’ün ve 9’un iki basamaklı katlarından dörder tane seçip rakamları toplamını yazınız.', ornekCevap: true,
          cevap: '<strong>Tablo-1 (3’ün katları):</strong> 12 → 3, 21 → 3, 27 → 9, 33 → 6, 42 → 6<br><strong>Tablo-2 (9’un katları):</strong> 18 → 9, 27 → 9, 36 → 9, 45 → 9, 99 → 18' },
        { no: '1', soru: 'Tablo-1’e bakarak 3 ile bölünebilme hakkında genelleme yapınız.',
          cevap: '3’ün katlarının rakamları toplamı her zaman <strong>3’ün katıdır</strong> (3, 6, 9, 12, …).' },
        { no: '2', soru: 'Tablo-2’ye bakarak 9 ile bölünebilme hakkında genelleme yapınız.',
          cevap: '9’un katlarının rakamları toplamı her zaman <strong>9’un katıdır</strong> (9, 18, …).' },
        { no: '3', soru: 'Genellemelerinizi farklı sayılarla kontrol ediniz.', ornekCevap: true,
          cevap: '378: 3 + 7 + 8 = 18 → hem 3’e hem 9’a bölünür (378 ÷ 9 = 42). 105: 1 + 0 + 5 = 6 → 3’e bölünür (35), 9’a bölünmez. 241: 2 + 4 + 1 = 7 → ikisine de bölünmez.' },
        { no: '4', soru: '3 ile bölünebilme kuralı nedir?',
          cevap: 'Rakamları toplamı <strong>3’ün katı</strong> olan sayılar 3’e kalansız bölünür.' },
        { no: '5', soru: '9 ile bölünebilme kuralı nedir?',
          cevap: 'Rakamları toplamı <strong>9’un katı</strong> olan sayılar 9’a kalansız bölünür.',
          aciklama: '9’un her katı 3’ün de katı olduğu için 9’a bölünen her sayı 3’e de bölünür; tersi her zaman doğru değildir (ör. 12).' },
      ],
    }],
  },
  {
    slug: 'sayfa-33', sayfalar: [33], guncelleme: G,
    konu: '3 ve 9 ile bölünebilme örnekleri',
    giris: 'Sayfa 33’teki örneklerde rakamlar toplamına bakarak 3’e ve 9’a bölünen sayıları seçiyor, bilinmeyen basamaklarla kurulmuş bir soruda en büyük toplamı buluyoruz.',
    konuOzeti: ['Bir doğal sayının rakamları toplamı 3’ün katıysa sayı 3’e, 9’un katıysa 9’a kalansız bölünür.'],
    etkinlikler: [{
      tur: 'Örnekler', baslik: '3 ve 9 ile bölünebilme', sayfa: 33,
      sorular: [
        { no: 'Örnek 4', soru: '27, 152, 3600, 305, 2045, 249, 5314, 1002 sayılarından 3 ile bölünebilenler hangileridir?',
          cevap: '<strong>27, 3600, 249, 1002</strong>',
          aciklama: 'Rakamlar toplamları: 27 → 9, 3600 → 9, 249 → 15, 1002 → 3 (3’ün katı). 152 → 8, 305 → 8, 2045 → 11, 5314 → 13 (3’ün katı değil).' },
        { no: 'Örnek 5', soru: '45, 184, 314, 6016, 3222, 873, 3647, 7992 sayılarından 9 ile bölünebilenler hangileridir?',
          cevap: '<strong>45, 3222, 873, 7992</strong>',
          aciklama: 'Rakamlar toplamları 9, 9, 18 ve 27’dir. 184 → 13, 314 → 8, 6016 → 13, 3647 → 20 olduğundan bunlar 9’a bölünmez.' },
        { no: 'Örnek 6', soru: '14▲ sayısı 3 ile, 27■ sayısı 9 ile kalansız bölünüyorsa ▲ + ■ en fazla kaçtır?',
          cevap: '<strong>16</strong>',
          aciklama: '14▲: 1 + 4 + ▲ = 5 + ▲ 3’ün katı olmalı → ▲ = 1, 4 veya 7. 27■: 2 + 7 + ■ = 9 + ■ 9’un katı olmalı → ■ = 0 veya 9. En büyük toplam 7 + 9 = 16.' },
      ],
    }],
  },
  {
    slug: 'sayfa-34', sayfalar: [34], guncelleme: G,
    konu: 'Dijital saat örneği ve hem 2’ye hem 3’e bölünebilme',
    giris: 'Sayfa 34’te dijital saatteki sayının hem 5’e hem 9’a bölünmesi için geçmesi gereken süreyi buluyor, Etkinlik 4’te hem 2’ye hem 3’e bölünen sayıların 6’nın katı olduğunu görüyoruz.',
    konuOzeti: ['Hem 2’ye hem 3’e kalansız bölünen bir doğal sayı 6’ya da kalansız bölünür.'],
    etkinlikler: [
      {
        tur: 'Örnek 7', baslik: 'Dijital saat', sayfa: 34,
        sorular: [
          { no: '1', soru: 'Saat 10:09’u gösteriyor (1009 sayısı). Oluşan sayının hem 5’e hem 9’a bölünmesi için en az kaç dakika geçmelidir?',
            cevap: 'En az <strong>26 dakika</strong> (saat 10:35 olur, 1035 sayısı).',
            aciklama: '5’e bölünmesi için son rakam 0 veya 5 olmalı: 10:10, 10:15, 10:20, 10:25, 10:30, 10:35 … Rakamlar toplamları 2, 7, 3, 8, 4, 9’dur. İlk kez 9’un katı olan 1035’tir. 10:35 − 10:09 = 26 dakika.' },
        ],
      },
      {
        tur: 'Etkinlik 4', baslik: 'Hem 2’ye Hem de 3’e Kalansız Bölünebilme', sayfa: 34,
        sorular: [
          { no: '1', soru: 'İki renkle de işaretlenen sayılar hangileridir, hangi sayının katıdır?',
            cevap: '<strong>6, 12, 18, 24, 30, 36, 42, 48</strong>. Bunlar <strong>6’nın katlarıdır</strong>.' },
          { no: '2', soru: 'Hem 2’ye hem 3’e bölünen sayılar hakkında genelleme yapınız.',
            cevap: 'Hem 2’ye hem 3’e kalansız bölünen sayılar <strong>6’ya da kalansız bölünür</strong>.' },
          { no: '3', soru: 'Genellemenizi farklı sayılarla kontrol ediniz.', ornekCevap: true,
            cevap: '114: çift ve 1 + 1 + 4 = 6 → 114 ÷ 6 = 19 ✓. 81: 3’e bölünür ama tek olduğu için 6’ya bölünmez. 70: çift ama 7 + 0 = 7 olduğundan 6’ya bölünmez.' },
          { no: '4', soru: 'Bir sayının hem 2’ye hem 3’e bölünebilmesi için ölçütler nelerdir?',
            cevap: 'Birler basamağı <strong>çift</strong> (0, 2, 4, 6, 8) olmalı ve rakamları toplamı <strong>3’ün katı</strong> olmalıdır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-35', sayfalar: [35], guncelleme: G,
    konu: '6 ve 4 ile kalansız bölünebilme',
    giris: 'Sayfa 35’te 6’ya bölünen sayıları seçiyor, Etkinlik 5’te 100-149 arasındaki 4’ün katlarını işaretleyerek 4 ile bölünebilme kuralını buluyoruz.',
    konuOzeti: ['Son iki basamağı 00 veya 4’ün katı olan doğal sayılar 4’e kalansız bölünür.'],
    etkinlikler: [
      {
        tur: 'Örnek 8', baslik: '6 ile bölünebilme', sayfa: 35,
        sorular: [
          { no: '1', soru: '755, 564, 1024, 82, 1251, 54, 2000, 906 sayılarından 6 ile bölünebilenler hangileridir?',
            cevap: '<strong>564, 54, 906</strong>',
            aciklama: '755 ve 1251 tektir. Çift olanların rakamlar toplamı: 564 → 15 ✓, 1024 → 7 ✗, 82 → 10 ✗, 54 → 9 ✓, 2000 → 2 ✗, 906 → 15 ✓.' },
        ],
      },
      {
        tur: 'Etkinlik 5', baslik: '4 ile Kalansız Bölünebilme', sayfa: 35,
        sorular: [
          { no: '1', soru: 'Tablodaki 4’ün katlarını sırayla yazıp 4 ile bölünebilme hakkında genelleme yapınız.',
            cevap: '<strong>100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 148</strong>. Bu sayıların son iki basamağı (00, 04, 08, 12, 16, 20, …, 48) 4’ün katıdır.' },
          { no: '2', soru: 'Genellemenizi farklı sayılarla kontrol ediniz.', ornekCevap: true,
            cevap: '2 316: son iki basamak 16 → 2 316 ÷ 4 = 579 ✓. 1 730: son iki basamak 30, 4’e bölünmez → 1 730 de bölünmez.' },
          { no: '3', soru: '4 ile bölünebilme kuralı nedir?',
            cevap: '<strong>Son iki basamağı 00 ya da 4’ün katı</strong> olan sayılar 4’e kalansız bölünür.',
            aciklama: '100, 4’e bölündüğü için yüzler ve daha büyük basamaklar her zaman 4’e bölünür; bu yüzden yalnızca son iki basamağa bakmak yeterlidir.' },
        ],
      },
      {
        tur: 'Örnek 9', baslik: '4 ile bölünebilme', sayfa: 35,
        sorular: [
          { no: '1', soru: '64, 350, 128, 1074, 3142, 784, 5056, 870 sayılarından 4 ile bölünebilenler hangileridir?',
            cevap: '<strong>64, 128, 784, 5056</strong>',
            aciklama: 'Son iki basamaklar 64, 28, 84, 56 → 4’ün katı. 50, 74, 42, 70 → 4’ün katı değil.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-36', sayfalar: [36], guncelleme: G,
    konu: '"Aklımdan bir sayı tuttum" bölünebilme problemi',
    giris: 'Sayfa 36’daki Problem 1’de ipuçlarından Yusuf, Ayşe, Ali ve Ceren’in tuttuğu sayıları bulup fark ve toplamların 9, 6 ve 10 ile bölünebilmesini inceliyoruz.',
    etkinlikler: [{
      tur: 'Problem 1', baslik: 'Aklımdan bir sayı tuttum', sayfa: 36,
      sorular: [
        { no: 'Sayılar', soru: 'Dört arkadaşın tuttuğu sayılar nelerdir?',
          cevap: 'Yusuf <strong>738</strong>, Ayşe <strong>95</strong>, Ceren <strong>98</strong>, Ali <strong>108</strong>.',
          aciklama: 'Yusuf: 73_ sayısı 9’a bölünmeli, 7 + 3 + _ = 18 → birler 8. Ayşe: 5’e bölünen en büyük iki basamaklı sayı 95. Ceren: en büyük iki basamaklı çift sayı 98. Ali: hem 3’e hem 4’e bölünen sayı 12’nin katıdır; en küçük üç basamaklı olanı 108.' },
        { no: 'a', soru: 'Yusuf ve Ali’nin sayılarının farkı 9 ile bölünür mü?',
          cevap: '738 − 108 = 630; 6 + 3 + 0 = 9 → <strong>Evet, bölünür</strong>.' },
        { no: 'b', soru: 'Ceren ve Ayşe’nin sayılarının toplamı 6 ile bölünür mü?',
          cevap: '98 + 95 = 193; sayı tek olduğu için 2’ye, dolayısıyla 6’ya <strong>bölünmez</strong>.' },
        { no: 'c', soru: 'Ceren, Ayşe ve Yusuf’un sayılarının toplamının 10 ile bölümünden kalan kaçtır?',
          cevap: '98 + 95 + 738 = 931 → kalan <strong>1</strong>.',
          aciklama: '10’a bölümden kalan, sayının birler basamağıdır.' },
        { no: 'ç', soru: 'Bölme yapmadan bölünebilme kurallarını kullanmanın faydasını değerlendiriniz.', ornekCevap: true,
          cevap: 'Kurallar sayesinde uzun bölme işlemi yapmadan, yalnızca son basamaklara ya da rakamlar toplamına bakarak saniyeler içinde karar verdik. Bu hem zaman kazandırır hem de işlem hatası riskini azaltır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-37', sayfalar: [37], guncelleme: G,
    konu: 'İzleme testi (Kalansız bölünebilme)',
    giris: 'Sayfa 37’deki izleme testinde 4, 6 ve 9’a bölünebilen sayıları seçiyor, bölünebilme kurallarıyla ilgili doğru-yanlış ve problem sorularını çözüyoruz.',
    etkinlikler: [{
      tur: 'İzleme Testi', baslik: 'Kalansız bölünebilme', sayfa: 37,
      sorular: [
        { no: '1', soru: '4, 6 ve 9’a kalansız bölünen sayıları işaretleyiniz.',
          cevap: '<ul><li>a) 4: <strong>16, 48</strong> (26, 70, 82 bölünmez)</li><li>b) 6: <strong>30, 54, 96</strong> (14 ve 88’in rakamları toplamı 3’ün katı değil)</li><li>c) 9: <strong>18, 45, 72</strong> (39 ve 84’ün rakamları toplamı 12)</li></ul>' },
        { no: '2', soru: 'Doğru-yanlış ifadelerini işaretleyiniz.',
          cevap: 'a) <strong>Y</strong> b) <strong>D</strong> c) <strong>D</strong> ç) <strong>D</strong> d) <strong>Y</strong>',
          aciklama: 'a) Son rakamın çift olması 2’ye bölünmeyi gösterir, 6 için rakamlar toplamı da 3’ün katı olmalıdır (ör. 14). b) 9’un katı aynı zamanda 3’ün katıdır. d) 9 kuralı rakamlar toplamıyla ilgilidir (ör. 10 ve 19 9’a bölünmez).' },
        { no: '3', soru: '175 TL’si olan Şermin’in alacağı kitabın fiyatı hem 2’ye hem 3’e bölünüyorsa en fazla kaç TL’dir?',
          cevap: '<strong>174 TL</strong>',
          aciklama: 'Fiyat 6’nın katı olmalı ve 175’i geçmemeli. 174 çift ve 1 + 7 + 4 = 12 olduğundan 6’ya bölünür (6 x 29).' },
        { no: '4', soru: 'Hem 5 hem 9 ile bölünen sayıların yazılı olduğu balonlar patlatıldı. Hangi renk balonlar patlamadı?',
          cevap: '<strong>Kırmızı (335) ve sarı (594)</strong> balonlar patlamadı.',
          aciklama: '180, 270 ve 495’in son rakamı 0 veya 5, rakamları toplamı 9 veya 18’dir; patlar. 335’in rakamları toplamı 11, 594’ün son rakamı 4’tür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-38', sayfalar: [38], guncelleme: G,
    konu: 'Asal sayılar: Bilgi hayat kurtarır (zemin modelleri)',
    giris: 'Sayfa 38’deki Etkinlik 1’de alanı 2-9 m² olan dikdörtgen zeminleri birim karelerle modelleyerek bazı sayıların yalnızca tek sıra hâlinde dizilebildiğini, yani asal olduğunu fark ediyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Bilgi Hayat Kurtarır', sayfa: 38,
      sorular: [
        { no: '1', soru: '2, 3, 5 ve 7’nin çarpanları hakkında ne söylenebilir?',
          cevap: 'Bu sayıların her birinin yalnızca <strong>iki çarpanı</strong> vardır: 1 ve sayının kendisi (2 = 1 x 2, 3 = 1 x 3, 5 = 1 x 5, 7 = 1 x 7).' },
        { no: '2', soru: 'Bölümlerin zeminlerini 1 m²’lik karelerle modelleyiniz.',
          cevap: '<ul><li>2 m²: 1 x 2</li><li>3 m²: 1 x 3</li><li>4 m²: 1 x 4, 2 x 2</li><li>5 m²: 1 x 5</li><li>6 m²: 1 x 6, 2 x 3</li><li>7 m²: 1 x 7</li><li>8 m²: 1 x 8, 2 x 4</li><li>9 m²: 1 x 9, 3 x 3</li></ul>' },
        { no: '3', soru: 'Bazı zeminleri tek sıra hâlinde dizmekten başka seçenek yoktu. Nedeni nedir?',
          cevap: '2, 3, 5 ve 7 m²’lik zeminler yalnızca tek sıra hâlinde dizilebilir; çünkü bu sayılar <strong>1 ve kendisinden başka sayıya bölünmez</strong>. Böyle sayılara asal sayı denir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-39', sayfalar: [39], guncelleme: G,
    konu: 'Asal sayılar: Eratosthenes kalburu',
    giris: 'Sayfa 39’daki Etkinlik 2’de Eratosthenes kalburu yöntemiyle 100’e kadar olan asal sayıları buluyor; 1’in neden asal olmadığını ve asal sayıların sonsuzluğunu tartışıyoruz.',
    konuOzeti: ['Yalnızca iki farklı doğal sayı çarpanı (1 ve kendisi) olan sayılara asal sayı denir. Örneğin 23 = 1 x 23 biçiminde yazılabildiği için asaldır.'],
    etkinlikler: [{
      tur: 'Etkinlik 2', baslik: 'Eratosthenes Kalburu', sayfa: 39,
      sorular: [
        { no: 'Tablo', soru: 'Kalbur yöntemiyle 100’e kadar olan asal sayıları yazınız.',
          cevap: '<strong>2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97</strong> (25 tane).',
          aciklama: '2, 3, 5 ve 7’nin katları silindiğinde geriye yalnızca asallar kalır. 100’e kadar bir sayı asal değilse mutlaka 2, 3, 5 veya 7’ye bölünür; çünkü 11 x 11 = 121 > 100.' },
        { no: '1', soru: '1 neden asal sayı değildir?',
          cevap: '1’in yalnızca <strong>bir</strong> çarpanı vardır (1 = 1 x 1). Asal sayıların ise tam iki farklı çarpanı olmalıdır.' },
        { no: '2', soru: '2’den başka çift asal sayı var mıdır?',
          cevap: '<strong>Hayır.</strong> 2’den büyük her çift sayı 1, 2 ve kendisi olmak üzere en az üç çarpana sahiptir.' },
        { no: '3', soru: 'Asal sayıların sonu var mıdır?', ornekCevap: true,
          cevap: '<strong>Hayır</strong>, asal sayılar sonsuzdur. Ne kadar büyük bir asal bulunursa bulunsun ondan daha büyük bir asal sayı vardır (bunu yaklaşık 2300 yıl önce Öklid göstermiştir).' },
      ],
    }],
  },
  {
    slug: 'sayfa-40', sayfalar: [40], guncelleme: G,
    konu: 'Asal sayılar: EVET-HAYIR oyunu',
    giris: 'Sayfa 40’taki Etkinlik 3’te 1-25 numaralı kartlarla oynanan EVET-HAYIR oyununda bölen ilişkisini kullanarak 1’in ve asal sayıların özel durumunu buluyoruz.',
    konuOzeti: ['En küçük asal sayı 2’dir ve 2’den başka çift asal sayı yoktur.'],
    etkinlikler: [{
      tur: 'Etkinlik 3', baslik: 'EVET-HAYIR', sayfa: 40,
      sorular: [
        { no: '1', soru: 'Tüm arkadaşlarına "EVET" diyen öğrencinin kartındaki sayı kaçtır?',
          cevap: '<strong>1</strong>',
          aciklama: '1 her doğal sayıyı kalansız böler. Bu yüzden hangi kart kaldırılırsa kaldırılsın 1’e sahip öğrenci "EVET" der.' },
        { no: '2', soru: 'En fazla "HAYIR" cevabı alan öğrencinin kartındaki sayı kaçtır?',
          cevap: '<strong>1</strong>',
          aciklama: '1’i kendisinden başka hiçbir sayı bölmez; 1’i kaldıran öğrenci diğer 24 arkadaşından "HAYIR" alır. Asal kartlar ise 1’e sahip öğrenciden bir "EVET" alır.' },
        { no: '3', soru: 'Yalnızca bir "EVET" alan öğrencilerin kartlarındaki sayılar nelerdir?',
          cevap: '<strong>2, 3, 5, 7, 11, 13, 17, 19, 23</strong> (1-25 arasındaki asal sayılar).',
          aciklama: 'Asal sayıların bölenleri 1 ve kendisidir; kendisi kartı kaldıran öğrencide olduğu için tek "EVET" 1’den gelir.' },
      ],
    }],
  },
];
