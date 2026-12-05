import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 3. Tema: Ondalık gösterimlerle bölme, yüzde hesaplama ve performans görevi (sayfa 139-151).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar139_151: CevapSayfasi[] = [
  {
    slug: 'sayfa-139', sayfalar: [139], guncelleme: G,
    konu: 'Ondalık gösterimlerle bölme: Zeytinyağı şişeleri',
    giris: 'Sayfa 139’daki Etkinlik 13’te 15 litre zeytinyağını 0,5 litrelik, 20 litreyi 1,25 litrelik şişelere doldurmak için gereken şişe sayısını ondalık gösterimi kesre çevirerek buluyoruz.',
    konuOzeti: ['Bir doğal sayı 1’den küçük bir ondalık gösterime bölününce sonuç o sayıdan büyük olur.'],
    etkinlikler: [{
      tur: 'Etkinlik 13', baslik: 'Ondalık Gösterimlerle Bölme İşlemi', sayfa: 139,
      sorular: [
        { no: 'a', soru: '15 L zeytinyağı için kaç tane 0,5 L’lik şişe gerekir?',
          cevap: '15 ÷ 0,5 = 150/10 ÷ 5/10 = 150 ÷ 5 = <strong>30 şişe</strong>',
          aciklama: '0,5 = 5/10; 15’i de paydası 10 olan kesir (150/10) yazınca paylar bölünür. Her litreye 2 şişe gittiği için 15 x 2 = 30 diye de düşünülebilir.' },
        { no: 'b', soru: '20 L zeytinyağı için kaç tane 1,25 L’lik şişe gerekir?',
          cevap: '20 ÷ 1,25 = 2000/100 ÷ 125/100 = 2000 ÷ 125 = <strong>16 şişe</strong>' },
        { no: 'c', soru: 'Bir doğal sayıyı 1’den küçük ve 1’den büyük ondalık gösterimlere bölünce sonuçları sayıyla karşılaştırınız.',
          cevap: '1’den küçük sayıya bölünce sonuç <strong>büyür</strong> (15 ÷ 0,5 = 30 > 15); 1’den büyük sayıya bölünce sonuç <strong>küçülür</strong> (20 ÷ 1,25 = 16 < 20).' },
      ],
    }],
  },
  {
    slug: 'sayfa-140-141', sayfalar: [140, 141], guncelleme: G,
    konu: 'Ondalık gösterimlerle bölme: Yüzlük kart modelleri ve problemler',
    giris: 'Sayfa 140 ve 141’de yüzlük kartlardaki 0,60 ve 0,75’in içinde kaç tane 0,15 ve 0,005 olduğunu iki yöntemle buluyor, süt fiyatı ile pirinç-bulgur gelirini hesaplıyoruz.',
    konuOzeti: ['1. yol: Ondalık gösterimler kesre çevrilip kesirlerle bölme yapılır: 3,5 ÷ 0,5 = 35/10 ÷ 5/10 = 7.', '2. yol: Bölünen ve bölen aynı anda 10, 100 veya 1000 ile çarpılarak doğal sayıya çevrilir: 1,8 ÷ 0,45 = 180 ÷ 45 = 4.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 14', baslik: 'Ondalık Gösterimlerle Bölme İşlemi', sayfa: 140,
        sorular: [
          { no: 'a', soru: '1. modeldeki ondalık gösterimde kaç tane 0,15 vardır? (Genişletme yöntemiyle)',
            cevap: '1. model <strong>0,60</strong>’ı gösterir (6 sütun). 0,60 ÷ 0,15 = 60 ÷ 15 = <strong>4</strong>',
            aciklama: 'İki sayı da 100 ile çarpılarak doğal sayıya çevrilir. Modelde 15’er karelik 4 grup oluşur.' },
          { no: 'b', soru: '2. modeldeki ondalık gösterimde kaç tane 0,15 vardır? (Kesre çevirerek)',
            cevap: '2. model <strong>0,75</strong>’i gösterir. 75/100 ÷ 15/100 = 75 ÷ 15 = <strong>5</strong>' },
          { no: 'c', soru: '1. modeldeki sayı 0,005’e bölünürse sonuç ne olur? (Kesre çevirerek)',
            cevap: '600/1000 ÷ 5/1000 = 600 ÷ 5 = <strong>120</strong>' },
          { no: 'ç', soru: '2. modeldeki sayı 0,005’e bölünürse sonuç ne olur? (Genişleterek)',
            cevap: '0,75 ÷ 0,005 = 750 ÷ 5 = <strong>150</strong>',
            aciklama: 'Bölende virgülden sonra 3 basamak olduğu için iki sayı da 1000 ile çarpılır; 0,75’te basamak yetmediğinden sona 0 eklenir (750).' },
        ],
      },
      {
        tur: 'Problemler', baslik: 'Ondalık bölme problemleri', sayfa: 141,
        sorular: [
          { no: 'Problem 28', soru: '3,5 L süte 157,5 TL ödenirse sütün litresi kaç TL’dir?',
            cevap: '157,5 ÷ 3,5 = 1575 ÷ 35 = <strong>45 TL</strong>' },
          { no: 'Problem 29', soru: '48,4 kg pirinç 1,1 kg’lık (150 TL), 66 kg bulgur 1,2 kg’lık (130 TL) paketlere konup satılırsa gelir kaç TL olur?',
            cevap: '<strong>13 750 TL</strong>',
            aciklama: 'Pirinç: 48,4 ÷ 1,1 = 484 ÷ 11 = 44 paket → 44 x 150 = 6600 TL. Bulgur: 66 ÷ 1,2 = 660 ÷ 12 = 55 paket → 55 x 130 = 7150 TL. Toplam 13 750 TL.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-142', sayfalar: [142], guncelleme: G,
    konu: 'Ondalık gösterimlerle kısa yoldan bölme (10, 100, 1000)',
    giris: 'Sayfa 142’deki Etkinlik 15’te 10, 100 ve 1000’e bölmede virgülün sola kaydığını gözlemleyip dokuz işlemi kısa yoldan yapıyoruz.',
    konuOzeti: ['10’a bölmede virgül 1, 100’e bölmede 2, 1000’e bölmede 3 basamak sola kaydırılır; basamak yetmezse sayının soluna sıfır eklenir.'],
    etkinlikler: [{
      tur: 'Etkinlik 15', baslik: 'Kısa Yoldan Bölme İşlemi', sayfa: 142,
      sorular: [
        { no: '1', soru: 'Kısa yoldan bölmede kullanılan özellikleri belirleyiniz.',
          cevap: 'Bölendeki sıfır sayısı kadar virgül <strong>sola</strong> kaydırılır. Doğal sayılarda virgül sayının sonunda kabul edilir (23 = 23,0 → 2,3). Basamak yetmezse sola sıfır eklenir (23 ÷ 1000 = 0,023).' },
        { no: '2', soru: 'İşlemleri kısa yoldan yapınız.',
          cevap: 'a) <strong>0,918</strong> b) <strong>0,01256</strong> c) <strong>0,00412</strong> ç) <strong>1,94</strong> d) <strong>0,897</strong> e) <strong>0,4569</strong> f) <strong>4,1</strong> g) <strong>9,58</strong> ğ) <strong>0,008</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-143', sayfalar: [143], guncelleme: G,
    konu: 'Ondalık bölme problemleri: Kolonya, mısır unu, fidan',
    giris: 'Sayfa 143’te 1000 şişeye dağıtılan kolonyayı, 0,1 kg’lık paketten kilogram fiyatını ve her ay eşit uzayan fidanın büyüme hızını buluyoruz.',
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Ondalık bölme', sayfa: 143,
      sorular: [
        { no: 'Problem 30', soru: '990,8 L kolonya 1000 şişeye eşit doldurulursa bir şişede kaç litre olur?',
          cevap: '990,8 ÷ 1000 = <strong>0,9908 L</strong>' },
        { no: 'Problem 31', soru: '0,1 kg’lık paket mısır unu 25,75 TL ise kilogramı kaç TL’dir?',
          cevap: '25,75 ÷ 0,1 = 257,5 ÷ 1 = <strong>257,5 TL</strong>',
          aciklama: '1 kg = 10 tane 0,1 kg olduğundan fiyat 10 ile çarpılır.' },
        { no: 'Problem 32a', soru: 'Başlangıçta 24 4/5 cm olan fidan 8. ay sonunda 60,8 cm ise ayda kaç cm uzar?',
          cevap: '<strong>4,5 cm</strong>',
          aciklama: '24 4/5 = 24,8 cm. 8 ayda 60,8 − 24,8 = 36 cm uzamış; 36 ÷ 8 = 4,5 cm.' },
        { no: 'Problem 32b', soru: '5. ay sonunda fidanın boyu kaç cm’dir?',
          cevap: '24,8 + 5 x 4,5 = 24,8 + 22,5 = <strong>47,3 cm</strong>' },
        { no: 'Problem 32c', soru: 'Fidanın boyu kaç ay sonra 100 cm’yi geçer?',
          cevap: '<strong>17 ay</strong> sonra',
          aciklama: '16. ay sonunda 24,8 + 72 = 96,8 cm; 17. ay sonunda 96,8 + 4,5 = 101,3 cm olur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-144-145', sayfalar: [144, 145], guncelleme: G,
    konu: 'Bir çokluğun yüzde kadarını hesaplama: İndirimli pantolon',
    giris: 'Sayfa 144 ve 145’teki Etkinlik 16’da 600 TL’lik pantolonun %40 indirimli fiyatını problem çözme adımlarıyla buluyor, aynı yolu %60 zamlı fiyat problemine uyguluyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 16', baslik: 'Bir Çokluğun Yüzde Kadarını Hesaplama', sayfa: 144,
      sorular: [
        { no: '1', soru: '600 TL’lik pantolon ikinci mağazada %40 indirimliyse Ahmet oradan alsaydı kaç TL kâr ederdi?',
          cevap: '<strong>240 TL</strong>',
          aciklama: 'İndirim: 600 x 40/100 = 240 TL; indirimli fiyat 360 TL. Kontrol: 600’ün %60’ı = 360 ✓.' },
        { no: '10. Adım', soru: '800 TL’lik pantolon ikinci mağazada %60 zamlıysa Ahmet oradan alsaydı kaç TL zarar ederdi?',
          cevap: '<strong>480 TL</strong>',
          aciklama: 'Zam: 800 x 60/100 = 480 TL; zamlı fiyat 800 + 480 = 1280 TL. Fark 1280 − 800 = 480 TL. Kısa yol: 800’ün %160’ı = 1280.' },
      ],
    }],
  },
  {
    slug: 'sayfa-146', sayfalar: [146], guncelleme: G,
    konu: 'Yüzde problemi: KDV hesabı',
    giris: 'Sayfa 146’daki Problem 33’te maliyeti 120 TL ve 80 TL olan ürünlere %20 ve %10 KDV ekleyerek ödenecek tutarı problem çözme adımlarıyla buluyoruz.',
    etkinlikler: [{
      tur: 'Problem 33', baslik: 'KDV', sayfa: 146,
      sorular: [
        { no: '1', soru: 'Deterjan (120 TL, %20 KDV) ve diş macunundan (80 TL, %10 KDV) birer tane alındığında kaç TL ödenir?',
          cevap: '<strong>232 TL</strong>',
          aciklama: '<strong>Deterjan:</strong> KDV 120 x 20/100 = 24 TL → 144 TL. <strong>Diş macunu:</strong> KDV 80 x 10/100 = 8 TL → 88 TL. Toplam 144 + 88 = 232 TL. <strong>Tahmin:</strong> KDV’ler toplam yaklaşık 30 TL, ödeme 200 + 30 ≈ 230 TL. <strong>Kontrol:</strong> 120’nin %120’si 144, 80’in %110’u 88 ✓.' },
      ],
    }],
  },
  {
    slug: 'sayfa-147', sayfalar: [147], guncelleme: G,
    konu: 'Yüzde problemleri: Bellek, ders saati, kol saati, yolculuk',
    giris: 'Sayfa 147’de 512 GB’nin %50’sini, bir günün %25’ini, 900 TL’nin %80’ini ve 700 km’nin %15’ini hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Problemler', baslik: 'Yüzde hesaplama', sayfa: 147,
      sorular: [
        { no: 'Problem 34', soru: '512 GB belleğin %50’si dolu. Kaç GB doludur?',
          cevap: '512 x 50/100 = <strong>256 GB</strong>' },
        { no: 'Problem 35', soru: 'Ferhat günün %25’inde ders çalışıyor. Kaç saat çalışır?',
          cevap: '24 x 25/100 = <strong>6 saat</strong>' },
        { no: 'Problem 36', soru: '900 TL’nin %80’i ile saat alındı. Saat kaç TL’dir?',
          cevap: '900 x 80/100 = <strong>720 TL</strong>' },
        { no: 'Problem 37', soru: '700 km yolun %15’i gidildikten sonra mola verildi. Kaç km gidilmiştir?',
          cevap: '700 x 15/100 = <strong>105 km</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-148', sayfalar: [148], guncelleme: G,
    konu: 'Yüzde problemi: Makarna kampanyası',
    giris: 'Sayfa 148’deki Problem 38’de %30 indirimli makarnanın tek ve iki paket alımında (ikincisi %40 zamlı) ödenecek tutarları hesaplıyor, kampanyanın işe yarayıp yaramadığını yorumluyoruz.',
    etkinlikler: [{
      tur: 'Problem 38', baslik: 'Makarna kampanyası', sayfa: 148,
      sorular: [
        { no: 'a', soru: 'Etiket fiyatı 20 TL olan makarnadan bir paket kaç TL’dir?',
          cevap: '20 − 20 x 30/100 = 20 − 6 = <strong>14 TL</strong>' },
        { no: 'b', soru: 'Etiket fiyatı 30 TL olan makarnadan bir paket kaç TL’dir?',
          cevap: '30 − 9 = <strong>21 TL</strong>' },
        { no: 'c', soru: '20 TL’lik makarnadan iki paket kaç TL’dir?',
          cevap: '<strong>42 TL</strong>',
          aciklama: 'Birinci paket 14 TL; ikinci paket %40 zamlı: 20 + 8 = 28 TL. 14 + 28 = 42 TL.' },
        { no: 'ç', soru: '30 TL’lik makarnadan iki paket kaç TL’dir?',
          cevap: '<strong>63 TL</strong>',
          aciklama: 'Birinci 21 TL; ikinci 30 + 12 = 42 TL. Toplam 63 TL.' },
        { no: 'd', soru: 'Marketin önlemi işe yarar mı?', ornekCevap: true,
          cevap: '<strong>Evet, büyük ölçüde işe yarar.</strong> İki paket alan kişi kampanyasız fiyattan bile fazla öder (20 TL’lik makarnada 40 yerine 42 TL). Bu yüzden müşteriler genellikle yalnızca bir paket alır. Ancak aynı kişinin farklı zamanlarda tekrar gelip tek tek alması bu önlemle engellenemez.' },
      ],
    }],
  },
  {
    slug: 'sayfa-149', sayfalar: [149], guncelleme: G,
    konu: 'Yüzde ve ondalık gösterim problemi: İp alışverişi',
    giris: 'Sayfa 149’daki Problem 39’da pembe ipin %90’ı kadar mavi ip ve mavi ipin %80’i kadar kırmızı ipin uzunluğunu bulup alışverişin toplam tutarını hesaplıyoruz.',
    etkinlikler: [{
      tur: 'Problem 39', baslik: 'İpler', sayfa: 149,
      sorular: [
        { no: 'a', soru: 'Kırmızı ipin uzunluğu kaç cm’dir?',
          cevap: '<strong>432 cm</strong>',
          aciklama: 'Mavi ip 600 x 90/100 = 540 cm; kırmızı ip 540 x 80/100 = 432 cm.' },
        { no: 'b', soru: '2 mavi, 4 pembe ve 3 kırmızı ip için toplam kaç TL ödenir?',
          cevap: '<strong>191,4 TL</strong>',
          aciklama: '2 x 26,50 = 53; 4 x 18,25 = 73; 3 x 21,80 = 65,4. Toplam 53 + 73 + 65,4 = 191,4 TL.' },
      ],
    }],
  },
  {
    slug: 'sayfa-150-151', sayfalar: [150, 151], guncelleme: G,
    konu: 'Performans görevi: Çevremizdeki atıkların geri dönüşümü',
    giris: 'Sayfa 150 ve 151’deki performans görevinde evdeki atıkların ne kadarının geri dönüştürülebildiğini araştırıp kesir, ondalık ve yüzde olarak raporluyoruz. Aşağıda örnek bir çalışma planı var.',
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Atıkların geri dönüşümü', sayfa: 150,
      sorular: [
        { no: '1', soru: 'Evdeki atıkların geri dönüştürülebilir kısmını kesir, ondalık ve yüzde olarak ifade ediniz.', ornekCevap: true,
          cevap: 'Örnek veri: Bir haftada 10 kg çöp birikti; 2 kg kâğıt-karton, 1,5 kg plastik, 0,5 kg cam, 1 kg metal geri dönüştürülebilir (toplam 5 kg). Geri dönüştürülebilir kısım: 5/10 = 1/2 = 0,5 = %50. Plastik: 1,5/10 = 0,15 = %15.' },
        { no: '2', soru: 'Verilerinizle bir problem kurup çözünüz.', ornekCevap: true,
          cevap: 'Problem: Ailemiz geri dönüştürülebilir atıkların yalnızca %60’ını ayrı topluyor. Haftalık 5 kg geri dönüştürülebilir atığın kaç kilogramı ayrı toplanıyor? Çözüm: 5 x 60/100 = 3 kg. Kalan 2 kg çöpe karışıyor; bir yılda (52 hafta) 104 kg atık geri kazanılamıyor.' },
        { no: '3', soru: 'Raporu nasıl hazırlamalısınız?', ornekCevap: true,
          cevap: 'Rapor; amaç, veri toplama yöntemi, tablo ve grafik, kesir-ondalık-yüzde hesapları, kurulan problemler ve öneriler (atıkları ayrıştırma, israfı azaltma) bölümlerinden oluşabilir. Puanlama anahtarına göre özgün, sade, görsellerle desteklenmiş ve uygun araçlarla hazırlanmış olmalıdır.' },
      ],
    }],
  },
];
