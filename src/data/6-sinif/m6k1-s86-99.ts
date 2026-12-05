import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 3. Tema: Hazır mıyız, ondalık gösterimlerde basamak değeri ve yuvarlama, kesir-bölme ilişkisine giriş (sayfa 86-99).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar86_99: CevapSayfasi[] = [
  {
    slug: 'sayfa-86-88', sayfalar: [86, 87, 88], guncelleme: G,
    konu: 'Hazır mıyız? (Ondalık gösterim, kesirler ve ölçme)',
    giris: '3. temanın ön değerlendirme sayfaları olan 86, 87 ve 88. sayfalarda modellerden ondalık gösterim yazıyor, bölme gerektiren kesir problemlerini çözüyor ve bir tahtanın cetvelle doğru ölçülme biçimini tartışıyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız?', baslik: 'Ön değerlendirme', sayfa: 86,
      sorular: [
        { no: '1', soru: 'Modellere karşılık gelen ondalık gösterimleri yazınız.',
          cevap: 'a) <strong>0,4</strong> b) <strong>0,55</strong> c) <strong>0,68</strong> ç) <strong>0,72</strong>',
          aciklama: 'a) 10 eş parçanın 4’ü boyalı: 4/10. b) 20 parçanın 11’i: 11/20 = 55/100. c) 25 parçanın 17’si: 17/25 = 68/100. ç) 25 parçanın 18’i: 18/25 = 72/100.' },
        { no: '2a', soru: '5 inekten günde 7 litre süt alınıyorsa bir inekten ortalama kaç litre alınır?',
          cevap: '7 ÷ 5 = 7/5 = <strong>1,4 litre</strong> (1’den büyük).' },
        { no: '2b', soru: '12 kg ceviz 15 arkadaşa eşit paylaştırılırsa her birine kaç kg düşer?',
          cevap: '12 ÷ 15 = 12/15 = 4/5 = <strong>0,8 kg</strong> (1’den küçük).',
          aciklama: 'Bölünen bölenden küçükse sonuç 1’den küçük, büyükse 1’den büyük olur.' },
        { no: '3', soru: 'Paydaları eşit iki kesirle toplama-çıkarma gerektiren bir problem kurup çözünüz.', ornekCevap: true,
          cevap: 'Problem: Bir pastanın 3/8’ini Ali, 2/8’ini Ayşe yedi. Toplam kaçını yediler, kaçı kaldı?<br>Çözüm: 3/8 + 2/8 = 5/8 yenmiş; 8/8 − 5/8 = 3/8 kalmıştır. Paydaları eşit kesirlerde paylar toplanır veya çıkarılır, payda aynen yazılır.' },
        { no: '4a', soru: '120 tavuğun 3/8’i beyazsa kaç beyaz, kaç kahverengi tavuk vardır?',
          cevap: '<strong>45 beyaz, 75 kahverengi</strong>',
          aciklama: '120 ÷ 8 = 15, 15 x 3 = 45 beyaz. 120 − 45 = 75 kahverengi.' },
        { no: '4b', soru: 'Sınıfın 3/8’i kız ve 12 kız varsa kaç erkek vardır?',
          cevap: '<strong>20 erkek</strong>',
          aciklama: '3 parça = 12 ise 1 parça = 4, sınıf 8 x 4 = 32 kişi. Erkekler 5 parça = 20.' },
        { no: '5', soru: 'Çarpma ve bölmenin anlamlarını ve aralarındaki ilişkiyi açıklayınız.', ornekCevap: true,
          cevap: 'Çarpma tekrarlı toplamadır (4 x 3 = 3 + 3 + 3 + 3); bölme ise bir miktarı eşit gruplara ayırmaktır. İkisi ters işlemdir: 4 x 3 = 12 ise 12 ÷ 3 = 4. Bu ilişki ondalık gösterimlerde de geçerlidir: 0,5 x 4 = 2 ise 2 ÷ 4 = 0,5.' },
        { no: '6', soru: 'Bir tahta dört farklı biçimde cetvelle ölçülmüştür. Hangileri doğru olabilir?',
          cevap: 'Doğru ölçüm, cetvellerin <strong>sıfır çizgisinin tahtanın ucundan başladığı</strong>, cetvellerin <strong>boşluk bırakmadan ve üst üste binmeden</strong> uç uca eklendiği ölçümdür. Cetveller arasında boşluk ya da çakışma olan, ucu taşan ya da sıfırdan başlamayan ölçümler hatalıdır. Doğru ölçümde üç 10 cm’lik cetvel ve kalan kısım okunarak tahta yaklaşık 3 cetvel boyu (30 cm civarı) bulunur.',
          aciklama: 'Ölçmede başlangıç noktasının doğru seçilmesi ve birimlerin arasında boşluk/çakışma olmaması gerekir.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-89', sayfalar: [89], guncelleme: G,
    konu: 'Başlayalım: Ziyaretçi sayısının basamak tablosu',
    giris: 'Sayfa 89’da 49 181 228 ziyaretçi sayısının basamak tablosundaki 10’un kuvvetleri örüntüsünü inceleyip örüntünün virgülden sonra 0,1 ile devam ettiğini keşfediyoruz.',
    etkinlikler: [{
      tur: 'Başlayalım', baslik: 'Basamakları temsil eden sayılar', sayfa: 89,
      sorular: [
        { no: 'a', soru: 'Basamakları temsil eden sayıların azalan örüntüsünü yazınız.',
          cevap: '<strong>10 000 000, 1 000 000, 100 000, 10 000, 1000, 100, 10, 1</strong>',
          aciklama: 'Her adımda sayı 10’a bölünür (10 kat küçülür).' },
        { no: 'b', soru: 'İlk adımdan önce bir adım olsaydı hangi sayı yazılırdı?',
          cevap: '10 000 000 x 10 = <strong>100 000 000</strong> (yüz milyonlar).' },
        { no: 'c', soru: 'Örüntü bir adım daha devam ettirilirse hangi sayı bulunur?',
          cevap: '1 ÷ 10 = <strong>1/10 = 0,1</strong> (onda birler basamağı).',
          aciklama: 'Örüntü birlerden sonra da 10’a bölünerek sürer; 1/10, 1/100, 1/1000 … ondalık kısmın basamaklarıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-90', sayfalar: [90], guncelleme: G,
    konu: 'Tarihte ondalık gösterim (Kepler, Napier, Stevin, Kâşî)',
    giris: 'Sayfa 90’daki Etkinlik 1’de ondalık gösterimin tarihsel gelişimini inceleyip kesirlerle bağlantısını ve Gıyaseddin Cemşid el-Kâşî’nin katkılarını araştırıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Tarihte Ondalık Gösterim', sayfa: 90,
      sorular: [
        { no: 'a', soru: 'Ondalık gösterim ile kesir ilişkisi ve basamak değerleri nasıl ifade edilebilir?',
          cevap: 'Paydası 10, 100, 1000 olan kesirler ondalık gösterimle yazılabilir: 1/10 = 0,1; 1/100 = 0,01. Virgülden sonraki her basamak bir öncekinin 10’da biridir. Örneğin 0,35 = 3/10 + 5/100.' },
        { no: 'b', soru: 'Sonuçlarınızı diğer gruplarla paylaşınız; geçersiz bulduğunuz bilgileri açıklayınız.', ornekCevap: true,
          cevap: 'Örneğin bir grup "0,5 ile 0,50 farklı sayılardır" derse bunun geçersiz olduğu açıklanır: 5/10 = 50/100 olduğundan ikisi eşittir; sondaki sıfır değeri değiştirmez.' },
        { no: 'c', soru: 'Kâşî’nin ondalık gösterimlerle ilgili çalışmalarını araştırınız.', ornekCevap: true,
          cevap: 'Gıyaseddin Cemşid el-Kâşî (15. yüzyıl) Semerkant’ta Uluğ Bey Rasathanesi’nde çalışmış bir matematikçi ve gök bilimcidir. "Miftâhu’l-Hisâb" (Hesabın Anahtarı) adlı eserinde ondalık kesirleri sistemli biçimde kullanmış ve hesaplama kuralları vermiştir. π sayısını virgülden sonra 16 basamağa kadar doğru hesaplamıştır. Çalışmaları, Stevin’den yaklaşık 150 yıl önce ondalık sistemin gelişmesine katkı sağlamıştır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-91', sayfalar: [91], guncelleme: G,
    konu: 'Ondalık gösterimi kesirlerin toplamı şeklinde yazma (bahçe modeli)',
    giris: 'Sayfa 91’deki Etkinlik 2’de 100 m²’lik bahçenin 2/5’ine domates, 1/25’ine biber ekildiğini kullanarak ekili alanı paydası 10 ve 100 olan kesirlerin toplamı ve ondalık gösterimle yazıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 2', baslik: 'Ondalık Gösterimi Kesirlerin Toplamı Şeklinde Yazma', sayfa: 91,
      sorular: [
        { no: 'a', soru: 'Biber ekili alanı paydası 100 olacak şekilde yazınız.',
          cevap: '1/25 = <strong>4/100</strong>' },
        { no: 'b', soru: 'Domates ekili alanı paydası 10 olacak şekilde yazınız.',
          cevap: '2/5 = <strong>4/10</strong>' },
        { no: 'c', soru: 'Ekili alanın tamamının ondalık gösterimini yazınız.',
          cevap: '4/10 + 4/100 = 44/100 = <strong>0,44</strong>' },
        { no: 'ç', soru: 'Ondalık gösterim ile kesirlerin toplamı eşit midir? Kesirler virgülden sonraki basamaklar mıdır?',
          cevap: '<strong>Evet.</strong> 0,44 = 4/10 + 4/100’dür. 4/10 onda birler basamağını, 4/100 yüzde birler basamağını gösterir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-92', sayfalar: [92], guncelleme: G,
    konu: 'Ondalık gösterimlerde basamak değeri',
    giris: 'Sayfa 92’de ondalık gösterimin basamak değerlerini öğreniyor, Örnek 1’deki modellerin ondalık gösterimlerini paydası 10 ve 100 olan kesirlerin toplamı olarak yazıyoruz.',
    konuOzeti: ['Bir ondalık gösterimin ondalık kısmı paydası 10, 100, 1000 olan kesirlerin toplamı olarak yazılabilir: 0,47 = 4/10 + 7/100.', '12,467 sayısında 4’ün basamak değeri 0,4; 6’nın 0,06; 7’nin 0,007’dir.'],
    etkinlikler: [{
      tur: 'Örnek 1', baslik: 'Modelden ondalık gösterim', sayfa: 92,
      sorular: [
        { no: 'a', soru: 'Mavi modelin ondalık gösterimini bulup kesirlerin toplamı olarak yazınız.',
          cevap: '<strong>0,76 = 7/10 + 6/100</strong>',
          aciklama: '100 kareden ilk 6 satırda 8’er, son 4 satırda 7’şer kare boyalıdır: 48 + 28 = 76.' },
        { no: 'b', soru: 'Pembe modelin ondalık gösterimini bulup kesirlerin toplamı olarak yazınız.',
          cevap: '<strong>0,52 = 5/10 + 2/100</strong>',
          aciklama: 'Bütün 50 eş parçaya ayrılmıştır; üstteki 2 satırda 5’er, alttaki 8 satırda 2’şer parça boyalı: 10 + 16 = 26. 26/50 = 52/100.' },
      ],
    }],
  },
  {
    slug: 'sayfa-93', sayfalar: [93], guncelleme: G,
    konu: 'Sayı doğrusunda ondalık gösterimler',
    giris: 'Sayfa 93’teki Örnek 2’de iki ondalık gösterim arasını 10 cm’ye ayırarak yüzde birler ve binde birler basamağındaki sayıları sayı doğrusunda buluyoruz.',
    etkinlikler: [{
      tur: 'Örnek 2', baslik: 'Sayı doğrusunda yer belirleme', sayfa: 93,
      sorular: [
        { no: 'a', soru: '3,8 ile 3,9 arası 10 cm ise 3,8’in 3 cm sağındaki sayı nedir?',
          cevap: '<strong>3,83 = 3 + 8/10 + 3/100</strong>',
          aciklama: '0,1’lik aralık 10 eş parçaya bölündüğü için her 1 cm 0,01’dir.' },
        { no: 'b', soru: '0,6 ile 0,7 arası 10 cm ise 0,7’nin 4 cm solundaki sayı nedir?',
          cevap: '<strong>0,66 = 6/10 + 6/100</strong>',
          aciklama: '0,70 − 0,04 = 0,66.' },
        { no: 'c', soru: '1,81 ile 1,82 arası 10 cm ise 1,81’in 1 cm sağındaki sayı nedir?',
          cevap: '<strong>1,811 = 1 + 8/10 + 1/100 + 1/1000</strong>',
          aciklama: '0,01’lik aralık 10 parçaya bölündüğünden her 1 cm 0,001’dir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-94', sayfalar: [94], guncelleme: G,
    konu: 'Ondalık gösterimlerde yuvarlama',
    giris: 'Sayfa 94’teki Etkinlik 3’te 6,72 ve 6,77’nin sayı doğrusunda 6,7 ile 6,8’den hangisine yakın olduğunu bulup ondalık gösterimleri yuvarlama kurallarını öğreniyoruz.',
    konuOzeti: ['Yuvarlanacak basamağın sağındaki rakam 0-4 ise basamak aynen kalır, 5-9 ise basamaktaki rakam 1 artırılır; sağdaki rakamlar silinir.'],
    etkinlikler: [{
      tur: 'Etkinlik 3', baslik: 'Ondalık Gösterimleri Yuvarlama', sayfa: 94,
      sorular: [
        { no: 'a', soru: '6,72 sayısı 6,7 ile 6,8’den hangisine daha yakındır?',
          cevap: '<strong>6,7</strong>’ye (6,7’ye uzaklığı 0,02; 6,8’e uzaklığı 0,08).' },
        { no: 'b', soru: '6,77 sayısı 6,7 ile 6,8’den hangisine daha yakındır?',
          cevap: '<strong>6,8</strong>’e (6,8’e uzaklığı 0,03; 6,7’ye uzaklığı 0,07).' },
        { no: 'c', soru: '672’yi onlar basamağına yuvarlayınız; 6,72’nin onda birlere yuvarlanmış değeri ne olur?',
          cevap: '672 → <strong>670</strong>; 6,72 → <strong>6,7</strong>.',
          aciklama: 'İki durumda da yuvarlanan basamağın sağındaki rakam 2’dir (4’ten küçük), bu yüzden basamak değişmez ve sağdakiler sıfırlanır/silinir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-95', sayfalar: [95], guncelleme: G,
    konu: 'Yuvarlama ve sıralama örnekleri, gizli değerler',
    giris: 'Sayfa 95’te ondalık gösterimleri istenen basamağa yuvarlıyor, öğrencileri boy ve kütleye göre sıralıyor ve yuvarlama tablosundan gizlenmiş üç değeri buluyoruz.',
    etkinlikler: [{
      tur: 'Örnekler', baslik: 'Yuvarlama', sayfa: 95,
      sorular: [
        { no: 'Örnek 3', soru: '1,024’ü onda birlere, 18,81’i birlere, 4,445’i yüzde birlere yuvarlayınız.',
          cevap: 'a) <strong>1,0</strong> b) <strong>19</strong> c) <strong>4,45</strong>',
          aciklama: 'a) Onda birlerin sağı 2 → aynen. b) Birlerin sağı 8 → 18 + 1 = 19. c) Yüzde birlerin sağı 5 → 4,44 + 0,01 = 4,45.' },
        { no: 'Örnek 4', soru: 'Berat (1,48 m; 41,76 kg), Beren (1,5 m; 41,9 kg), Alp (1,50 m; 40,99 kg) boy ve kütleye göre büyükten küçüğe sıralanırsa?',
          cevap: 'Boy: <strong>Beren = Alp > Berat</strong> (1,5 = 1,50 > 1,48).<br>Kütle: <strong>Beren > Berat > Alp</strong> (41,9 > 41,76 > 40,99).',
          aciklama: 'Karşılaştırmada önce tam kısımlara, sonra onda birler, yüzde birler basamaklarına bakılır. 1,5 ile 1,50 eşittir.' },
        { no: 'Örnek 5', soru: 'Yuvarlamada değerin artıp azalacağını işaretleyip karalanmayan harflerden gizli üç değeri bulunuz.',
          cevap: '<strong>SAYGI, DÜRÜSTLÜK, HOŞGÖRÜ</strong>',
          aciklama: '0,984: birler 1 (artar), onda birler 1,0 (artar), yüzde birler 0,98 (azalır) → kalan harfler S, A, Y. 194,653: 195 ↑, 194,7 ↑, 194,65 ↓ → G, I, D. 3,333: hepsi azalır → Ü, R, Ü. 8,875: 9 ↑, 8,9 ↑, 8,88 ↑ → S, T, L. 6,618: 7 ↑, 6,6 ↓, 6,62 ↑ → Ü, K, H. 10,067: 10 ↓, 10,1 ↑, 10,07 ↑ → O, Ş, G. 28,288: 28 ↓, 28,3 ↑, 28,29 ↑ → Ö, R, Ü.' },
      ],
    }],
  },
  {
    slug: 'sayfa-96', sayfalar: [96], guncelleme: G,
    konu: 'İzleme testi (Basamak değeri ve yuvarlama)',
    giris: 'Sayfa 96’daki izleme testinde basamak değerleri 9/10 ve 7/1000 olan ondalık gösterimler yazıyor, modellerdeki ondalık gösterimleri onda birlere yuvarlayınca modelde ne değişeceğini buluyoruz.',
    etkinlikler: [{
      tur: 'İzleme Testi', baslik: 'Basamak değeri ve yuvarlama', sayfa: 96,
      sorular: [
        { no: '1', soru: 'Basamak değerleri 9/10 ve 7/1000 olan iki rakam içeren beş ondalık gösterim yazınız.', ornekCevap: true,
          cevap: '<strong>0,907; 0,917; 1,927; 3,957; 12,987</strong>',
          aciklama: '9 onda birler, 7 binde birler basamağında olmalıdır; diğer basamaklar serbesttir.' },
        { no: '2', soru: 'Modellerdeki ondalık gösterimler onda birlere yuvarlanınca modelde ne değişir?',
          cevap: '<ul><li>a) 0,62 → 0,6: <strong>2 bölmenin boyası silinmelidir.</strong></li><li>b) 1,64 → 1,6: ikinci modelde <strong>4 bölmenin boyası silinmelidir.</strong></li><li>c) 0,67 → 0,7: <strong>3 bölme daha boyanmalıdır.</strong></li><li>ç) 0,76 → 0,8: <strong>4 bölme daha boyanmalıdır.</strong></li></ul>',
          aciklama: 'Her model 100 eş kareden oluşur. Yüzde birler rakamı 5’ten küçükse yuvarlama değeri azaltır (boya silinir), 5 veya büyükse artırır (yeni kareler boyanır).' },
      ],
    }],
  },
  {
    slug: 'sayfa-97-98', sayfalar: [97, 98], guncelleme: G,
    konu: 'Kesir ile bölme ilişkisi: Türksat 6A uydusu',
    giris: 'Sayfa 97 ve 98’deki Etkinlik 1’de 15 yıl ömürlü Türksat 6A uydusunun geçen süresini kesir ve ondalık gösterimle ifade ediyor, 1/3 gibi kesirlerin ondalık gösteriminin sonlu olmadığını fark ediyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Kesir ve Bölme İşlemi Arasındaki İlişki', sayfa: 97,
      sorular: [
        { no: 'a', soru: '8 Temmuz 2027’de geçen süre uydunun ömrünün kaçta kaçıdır? Ondalık gösterimini yazınız.',
          cevap: '3/15 = 1/5 = 2/10 = <strong>0,2</strong>',
          aciklama: '2024’ten 2027’ye 3 yıl geçer; toplam ömür 15 yıldır.' },
        { no: 'b', soru: '0,2’yi modelde gösteriniz.',
          cevap: '10 eş parçalı modelde <strong>2 parça</strong> (100’lük modelde 20 kare) boyanır.' },
        { no: 'c', soru: '0,2’yi çözümleyiniz.',
          cevap: '0,2 = <strong>2/10</strong> (0 tam, 2 onda bir).' },
        { no: 'ç', soru: '8 Temmuz 2029’da geçen süre ömrün kaçta kaçıdır?',
          cevap: '5/15 = <strong>1/3</strong>' },
        { no: 'd', soru: '1/3’ün ondalık gösterimi nasıl yazılır, modelde gösterilebilir mi?',
          cevap: '1 ÷ 3 = <strong>0,333…</strong> Ondalık kısmı sonsuza kadar 3 ile devam eder. 1/3 paydası 10, 100 ya da 1000 olacak şekilde genişletilemediği için 10’luk veya 100’lük modelde <strong>tam olarak gösterilemez</strong>; 100’lük modelde yaklaşık 33 kare boyanır.' },
        { no: 'e', soru: 'Bu kesrin çözümlemesi nasıl yapılabilir?',
          cevap: '0,333… = 3/10 + 3/100 + 3/1000 + … biçiminde sonu gelmeyen bir toplam olarak yazılabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-99', sayfalar: [99], guncelleme: G,
    konu: 'Payı paydaya bölerek ondalık gösterimi bulma',
    giris: 'Sayfa 99’daki Etkinlik 2’de 7/5 kesrinin ondalık gösterimini hem genişletme hem de payı paydaya bölme yöntemiyle buluyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 2', baslik: 'Payı Paydaya Bölüyorum, Ondalık Gösterimi Buluyorum', sayfa: 99,
      sorular: [
        { no: '1', soru: '7/5 kesrinin ondalık gösterimini hesap makinesiyle bulup karşılaştırınız; farklı kesirlerle deneyiniz.',
          cevap: '7 ÷ 5 = <strong>1,4</strong>. Genişletme yöntemiyle de 7/5 = 14/10 = 1,4 bulunur; sonuçlar aynıdır. Örnek: 3/4 = 0,75; 9/20 = 0,45; 11/8 = 1,375.',
          aciklama: 'Bölmede kalan bölenden küçük kalınca bölüme virgül konur, kalanın yanına 0 eklenerek bölmeye devam edilir.' },
      ],
    }],
  },
];
