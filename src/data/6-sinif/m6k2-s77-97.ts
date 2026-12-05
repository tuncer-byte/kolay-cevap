import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 2. Kitap, 6. Tema: Örüntüler, algoritma ve tema sonu değerlendirme (sayfa 77-97).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar77_97: CevapSayfasi[] = [
  {
    slug: 'sayfa-77-78', sayfalar: [77, 78], guncelleme: G,
    konu: 'Örüntü kuralı: Narman Peribacaları otobüsleri ve üçgen örüntüsü',
    giris: 'Sayfa 77 ve 78’de ilk hafta 8, sonraki haftalarda 5’er otobüs eklenen sefer tablosunun ve üçgenlerden oluşan şekil örüntüsünün kuralını sözel ve cebirsel olarak yazıyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Örüntü Kuralı', sayfa: 78,
        sorular: [
          { no: 'a', soru: 'Hafta sayısı ile toplam otobüs sayısı arasındaki ilişki nedir?', cevap: 'Toplam otobüs sayısı, hafta sayısının <strong>5 katının 3 fazlasıdır</strong> (1. hafta 5 + 3 = 8, 2. hafta 10 + 3 = 13…).' },
          { no: 'b', soru: '10. hafta sonunda toplam kaç otobüs hareket eder?', cevap: '5 · 10 + 3 = <strong>53</strong>' },
          { no: 'c', soru: 'n. hafta için örüntü kuralı nedir?', cevap: 'Sözel: Hafta sayısının 5 katının 3 fazlası. Cebirsel: <strong>5n + 3</strong>' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Şekil Örüntüsü', sayfa: 78,
        sorular: [
          { no: 'a', soru: '8. adımda kaç üçgen vardır?', cevap: '3 · 8 = <strong>24</strong>', aciklama: 'Her adımda üç kola birer üçgen eklenir: 3, 6, 9, …' },
          { no: 'b', soru: 'İlk on adımın tablosunu yapınız.', cevap: '1→3, 2→6, 3→9, 4→12, 5→15, 6→18, 7→21, 8→24, 9→27, 10→30' },
          { no: 'c', soru: 'n. adım için örüntü kuralı nedir?', cevap: 'Sözel: Adım sayısının 3 katı. Cebirsel: <strong>3n</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-79-81', sayfalar: [79, 80, 81], guncelleme: G,
    konu: 'Çokgenlerin iç ve dış açılarına ait örüntü',
    giris: 'Sayfa 79-81’de çokgenlerin kenar sayısıyla iç açılar toplamı arasındaki örüntüyü tabloyla bulup n kenarlı düzgün çokgenin iç ve dış açısı için cebirsel ifadeler yazıyor, dokuzgen ve ongende uyguluyoruz.',
    konuOzeti: ['n kenarlı çokgenin iç açılar toplamı (n − 2) · 180°.', 'Düzgün n-genin bir iç açısı (n − 2) · 180° ÷ n, bir dış açısı 360° ÷ n.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 3', baslik: 'Çokgenlerin İç Açı Ölçülerinin Toplamı', sayfa: 80,
        sorular: [
          { no: 'Tablo', soru: 'Kenar sayısı ve iç açılar toplamı tablosunu doldurunuz.',
            cevap: 'Üçgen 3 → 180° · Dörtgen 4 → 360° · Beşgen 5 → 540° · Altıgen 6 → 720° · Yedigen 7 → 900° · Sekizgen 8 → 1080° · n kenarlı → (n − 2) · 180°', aciklama: 'İlişki: Kenar sayısının 2 eksiği kadar üçgen oluşur; her üçgen 180° katar.' },
          { no: 'a', soru: 'n kenarlı çokgenin iç açılar toplamı nedir?', cevap: '<strong>(n − 2) · 180°</strong>' },
          { no: 'b', soru: 'Düzgün n-genin bir iç açısı nedir?', cevap: '<strong>(n − 2) · 180° ÷ n</strong>' },
          { no: 'c', soru: 'Düzgün n-genin bir dış açısı nedir?', cevap: '<strong>360° ÷ n</strong>' },
        ],
      },
      {
        tur: 'Örnekler', baslik: 'Örnek 1 ve 2', sayfa: 81,
        sorular: [
          { no: 'Örnek 1', soru: 'Düzgün dokuzgenin iç ve dış açıları kaç derecedir?', cevap: 'Dış açı 360° ÷ 9 = <strong>40°</strong>, iç açı 180° − 40° = <strong>140°</strong>', aciklama: 'Kontrol: (9 − 2) · 180° ÷ 9 = 1260° ÷ 9 = 140°.' },
          { no: 'Örnek 2', soru: 'Düzgün ongenin iç açılar toplamı kaçtır?', cevap: '(10 − 2) · 180° = <strong>1440°</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-82-83', sayfalar: [82, 83], guncelleme: G,
    konu: 'Örüntü kuralları: Kitap okuma yarışması ve sayı örüntüleri',
    giris: 'Sayfa 82 ve 83’te Ahmet ile Serra’nın okuduğu toplam sayfaların örüntü kuralını yazıyor, altı sayı örüntüsünün kuralını ve istenen terimini, kuralı verilen örüntülerin ilk on terimini buluyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 4', baslik: 'Kitap Okuma Yarışması', sayfa: 82,
        sorular: [
          { no: 'a', soru: 'Bir haftalık toplam sayfa tablolarını doldurunuz.', cevap: 'Ahmet: 30, 38, 46, 54, 62, 70, 78 · Serra: 50, 56, 62, 68, 74, 80, 86' },
          { no: 'b', soru: 'Sütun grafiklerini çiziniz.', ornekCevap: true, cevap: 'Yatay eksene günler, dikey eksene toplam sayfa yazılır. Ahmet’in sütunları 8’er, Serra’nınkiler 6’şar birim uzar; Serra önde başlar ama Ahmet’in sütunları daha hızlı büyür.' },
          { no: 'c', soru: 'Örüntülerin kuralları nedir?', cevap: 'Ahmet: <strong>8n + 22</strong> · Serra: <strong>6n + 44</strong> (n gün sayısı)' },
          { no: 'ç', soru: '20. gün sonundaki toplamlar kurallarla hesaplanabilir mi?', cevap: '<strong>Evet.</strong> Ahmet 8 · 20 + 22 = 182, Serra 6 · 20 + 44 = 164 sayfa. 11. günde ikisi de 110 sayfaya ulaşır; sonra Ahmet öne geçer.' },
        ],
      },
      {
        tur: 'Örnek 3', baslik: 'Sayı örüntüleri', sayfa: 83,
        sorular: [
          { no: '1', soru: '8, 11, 14, … · 12. adım', cevap: 'Adım sayısının 3 katının 5 fazlası: <strong>3n + 5</strong> → 12. adım <strong>41</strong>' },
          { no: '2', soru: '5, 12, 19, … · 20. adım', cevap: '7 katının 2 eksiği: <strong>7n − 2</strong> → <strong>138</strong>' },
          { no: '3', soru: '1, 11, 21, … · 24. adım', cevap: '10 katının 9 eksiği: <strong>10n − 9</strong> → <strong>231</strong>' },
          { no: '4', soru: '6, 12, 18, … · 50. adım', cevap: '6 katı: <strong>6n</strong> → <strong>300</strong>' },
          { no: '5', soru: '40, 45, 50, … · 80. adım', cevap: '5 katının 35 fazlası: <strong>5n + 35</strong> → <strong>435</strong>' },
          { no: '6', soru: '14, 18, 22, … · 100. adım', cevap: '4 katının 10 fazlası: <strong>4n + 10</strong> → <strong>410</strong>' },
        ],
      },
      {
        tur: 'Örnek 4', baslik: 'Kuraldan terimlere', sayfa: 83,
        sorular: [
          { no: 'a', soru: '5n − 2', cevap: '3, 8, 13, 18, 23, 28, 33, 38, 43, 48' },
          { no: 'b', soru: '3n + 4', cevap: '7, 10, 13, 16, 19, 22, 25, 28, 31, 34' },
          { no: 'c', soru: '10n − 5', cevap: '5, 15, 25, 35, 45, 55, 65, 75, 85, 95' },
          { no: 'ç', soru: '4n + 1', cevap: '5, 9, 13, 17, 21, 25, 29, 33, 37, 41' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-84-88', sayfalar: [84, 85, 86, 87, 88], guncelleme: G,
    konu: 'Algoritma: Sözde kod ve akış şeması ile cebirsel ifadeler',
    giris: 'Sayfa 84-88’de kalem, cep harçlığı, pide-ayran ve dikdörtgen çevresi problemlerinin sözde kodunu ve akış şemasını inceleyip cebirsel ifadelerini yazıyoruz.',
    konuOzeti: ['Akış şemasında başla/bitir elips, veri girişi ve çıktı paralelkenar, işlem ve değer atama dikdörtgen, karar eşkenar dörtgenle gösterilir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Beş Kalemin Fiyatının Cebirsel İfadesi', sayfa: 84,
        sorular: [
          { no: 'a', soru: 'Adımlar arasında nasıl bir ilişki vardır?', cevap: 'Adımlar sıralıdır; her adım bir öncekinde girilen bilgiyi kullanır. Kalem sayısı ve fiyatı girilmeden toplam hesaplanamaz.' },
          { no: 'b', soru: '4. adımın cebirsel ifadesi nedir?', cevap: '<strong>5 · x</strong>' },
          { no: 'c', soru: 'Kalem 23 TL ise toplam ücret nedir?', cevap: '5 · 23 = <strong>115 TL</strong>' },
          { no: 'ç', soru: 'Adımlar yer değiştirebilir mi?', cevap: '2. ve 3. adımlar (veri girişleri) kendi aralarında yer değiştirebilir; ancak hesaplama girişlerden önce, yazdırma hesaplamadan önce yapılamaz.' },
          { no: 'd', soru: 'Sözde kodu başka bir probleme uyarlayınız.', ornekCevap: true, cevap: 'Tanesi y TL olan defterden 3 tane alan kişinin ödeyeceği tutar: defter sayısını gir (3), fiyatı gir (y), toplam = 3 · y, yazdır.' },
        ],
      },
      {
        tur: 'Örnek 1-2', baslik: 'Sözde kod yazma', sayfa: 85,
        sorular: [
          { no: 'Örnek 1', soru: 'Cebindeki paranın 15 TL’sini harcayan kişinin kalan parası için sözde kod yazınız.', cevap: '1. Başla 2. Cebindeki parayı gir (x) 3. Kalan para = x − 15 4. Kalan parayı yazdır 5. Bitir' },
          { no: 'Örnek 2', soru: 'Düzgün beşgen, kare ve eşkenar üçgenden oluşan şeklin çevresi için sözde kod yazınız.', cevap: '1. Başla 2. Kenar uzunluğunu gir (x) 3. Çevre = 8 · x 4. Çevreyi yazdır 5. Bitir', aciklama: 'Ortak kenarlar eşit olduğundan tüm kenarlar x’tir. Beşgenden 4, kareden 2, üçgenden 2 kenar çevreye katılır: 8 kenar.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Cebimdeki Bir Miktar Paranın Cebirsel İfadesi', sayfa: 86,
        sorular: [
          { no: 'a', soru: '4. adımın cebirsel ifadesi nedir?', cevap: '<strong>x + 5</strong>' },
          { no: 'b', soru: 'Tabloyu doldurunuz.', cevap: '57 + 5 = <strong>62</strong> · 100 + 5 = <strong>105</strong> · 192 + 5 = <strong>197</strong> · x + 5' },
        ],
      },
      {
        tur: 'Etkinlik 3', baslik: 'Ödenen Bir Miktar Paranın Cebirsel İfadesi', sayfa: 87,
        sorular: [
          { no: 'a', soru: 'Akış şemasına uygun bir problem yazınız.', ornekCevap: true, cevap: 'Üç arkadaş bir lokantada birer pide ve birer ayran yedi. Toplam ne kadar ödediler?' },
          { no: 'b', soru: 'Toplam fiyatın cebirsel ifadesi nedir?', cevap: '<strong>3x + 3y</strong>' },
          { no: 'c', soru: 'Pide 120 TL, ayran 20 TL ise toplam ücret nedir?', cevap: '3 · 120 + 3 · 20 = 360 + 60 = <strong>420 TL</strong>' },
        ],
      },
      {
        tur: 'Örnek 3', baslik: 'Dikdörtgenin çevresi', sayfa: 88,
        sorular: [
          { no: '1', soru: 'Dikdörtgenin çevresi için sözde kod ve akış şeması oluşturunuz.', cevap: 'Sözde kod: 1. Başla 2. Kısa kenarı gir (x) 3. Uzun kenarı gir (y) 4. Çevre = 2 · x + 2 · y 5. Çevreyi yazdır 6. Bitir. Akış şemasında 2 ve 3. adımlar paralelkenar, 4. adım dikdörtgen, 5. adım paralelkenar (çıktı) ile çizilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-89-90', sayfalar: [89, 90], guncelleme: G,
    konu: 'Örüntülerin algoritması: Kibrit çöpü ve daire örüntüsü',
    giris: 'Sayfa 89 ve 90’da döngü içeren akış şemalarıyla kibrit çöpü ve daire örüntülerinin adımlarını yazdırıyor, örüntü kuralını bulup 100. adımı hesaplıyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 4', baslik: 'Kibrit Çöpü Örüntüsünün Algoritması', sayfa: 89,
        sorular: [
          { no: 'a', soru: 'Akış şemasındaki adımlar ve kibrit sayıları nelerdir?', cevap: '1. adım 2, 2. adım 4, 3. adım 6, … 9. adım <strong>18</strong> kibrit çöpü.', aciklama: 'Şemada önce sayı yazdırılıp sonra 18’den büyük mü diye bakıldığından, şemaya harfiyen uyulursa 20 de yazdırılır ve döngü ondan sonra durur.' },
          { no: 'b', soru: 'Adım ve kibrit sayısı ilişkisi nedir? 100. adımda kaç kibrit olur?', cevap: 'Kural <strong>2n</strong>; 100. adımda 2 · 100 = <strong>200</strong> kibrit çöpü.' },
        ],
      },
      {
        tur: 'Örnek 4', baslik: 'Daire örüntüsü', sayfa: 90,
        sorular: [
          { no: 'a', soru: 'Tablodaki ilişkiyi yazınız.', cevap: '1·3, 2·3, 3·3, 4·3 → kural <strong>3n</strong>' },
          { no: 'b', soru: '81. adıma kadar daire sayısını bulan akış şemasını oluşturunuz.', cevap: 'Başla → n = 3 → n’yi yazdır → “n 243’e eşit mi?” → Hayır ise n = n + 3 ve tekrar yazdır; Evet ise Bitir.', aciklama: '81. adımdaki daire sayısı 3 · 81 = 243 olduğu için döngü 243 yazdırılınca durur.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-91-95', sayfalar: [91, 92, 93, 94, 95], guncelleme: G,
    konu: 'Algoritmada hata bulma ve daha kısa algoritma yazma',
    giris: 'Sayfa 91-95’te altıgenin kenarını ve iki yaşın ortalamasını bulan akış şemalarındaki hataları düzeltiyor, iki arsa için kurulan akış şemalarını karşılaştırıyor ve eşkenar üçgen çevresinin sözde kodunu kısaltıyoruz.',
    etkinlikler: [
      {
        tur: 'Örnekler', baslik: 'Örnek 5-8', sayfa: 91,
        sorular: [
          { no: 'Örnek 5', soru: 'Altıgenin kenarını bulan akış şemasındaki hata nedir?', cevap: '“Bir kenar uzunluğu = x · 6” adımı yanlıştır. Çevre 6’ya bölünmelidir: <strong>x ÷ 6</strong>.' },
          { no: 'Örnek 6', soru: 'Yaş ortalamasını bulan akış şemasındaki hata nedir?', cevap: 'Toplam a + b, Bulut’un yaşı (b) <strong>girilmeden önce</strong> hesaplanmıştır. “Bulut’un yaşı, b” giriş adımı toplama adımından önce gelmelidir.' },
          { no: 'Örnek 7a', soru: 'Hangi akış şemasının adım sayısı daha azdır?', cevap: '<strong>2. akış şeması</strong>.' },
          { no: 'Örnek 7b', soru: 'Algoritmaların güçlü ve zayıf yönleri nelerdir?', cevap: '1. şema her arsanın kenarını ayrı bulduğu için anlaşılması kolaydır ama daha uzundur. 2. şema a ÷ 4 + b ÷ 4 = (a + b) ÷ 4 olduğunu kullanarak daha kısadır ama kenarları tek tek göstermez.' },
          { no: 'Örnek 8', soru: 'Eşkenar üçgenin çevresi için sözde kodu kısaltınız.', cevap: '1. Başla 2. Kenar uzunluğunu gir (x) 3. Çevre = 3 · x 4. Çevreyi yazdır 5. Bitir', aciklama: 'Kenarlar eşit olduğu için tek giriş yeterlidir. Akış şeması: elips (Başla) → paralelkenar (x gir) → dikdörtgen (Çevre = 3 · x) → paralelkenar (yazdır) → elips (Bitir).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-96-97', sayfalar: [96, 97], guncelleme: G,
    konu: '6. Tema ölçme ve değerlendirme: Ortalama algoritması, sayı örüntüsü, varil',
    giris: 'Sayfa 96 ve 97’de üç sayının ortalamasını bulan algoritmayı çalıştırıyor, akış şemasındaki örüntünün kuralını yazıyor ve dakikada 3 litre dolan varilin ne zaman taşacağını buluyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Sorular 1-3', sayfa: 96,
      sorular: [
        { no: '1', soru: 'x = 22, y = 41, z = 33 girilirse ekrana kaç yazılır?', cevap: '(22 + 41 + 33) ÷ 3 = 96 ÷ 3 = <strong>32</strong>' },
        { no: '2a', soru: 'Örüntünün ilk sayısı kaçtır?', cevap: '<strong>7</strong>' },
        { no: '2b', soru: 'Ardışık adımlar arasındaki fark kaçtır?', cevap: '<strong>4</strong>' },
        { no: '2c', soru: 'Örüntünün cebirsel kuralı nedir?', cevap: '<strong>4n + 3</strong>' },
        { no: '3a', soru: 'Varildeki su miktarının örüntüsü ve kuralı nedir?', cevap: '8, 11, 14, 17, … (başlangıç ve her dakika sonu); kural <strong>3n + 8</strong> (n dakika)' },
        { no: '3b', soru: '22. dakikada varilde kaç litre su vardır?', cevap: '3 · 22 + 8 = <strong>74 L</strong>' },
        { no: '3c', soru: '120 litrelik varil kaçıncı dakikada taşar?', cevap: '<strong>38. dakikada</strong>', aciklama: '37. dakikada 3 · 37 + 8 = 119 L; 38. dakikada 122 L olur ve 120 L’yi aşar.' },
      ],
    }],
  },
];
