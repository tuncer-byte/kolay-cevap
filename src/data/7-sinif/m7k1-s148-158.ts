import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 2. Tema: düzgün olmayan cisimlerin hacmi, sıvı ölçüleri, hacim ve
 * yüzey alanı problemleri, 2. tema ölçme ve değerlendirme (sayfa 148-158).
 * Kap seviyeleri, ızgara ve küp sayıları PDF görsellerinden/vektörlerinden okundu.
 */
const G = '2026-12-05';

export const sayfalar148_158: CevapSayfasi[] = [
  {
    slug: 'sayfa-148', sayfalar: [148], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 9: Düzgün olmayan cisimlerin hacmi',
    giris: "Sayfa 148'deki deneyde taş, silgi gibi düzgün olmayan cisimlerin hacmini dereceli silindir ve su ile ölçüyoruz. Ölçülen değerler cisme göre değişeceği için yöntemi ve örnek sonuçları verdik.",
    konuOzeti: ['Düzgün olmayan bir cismin hacmi, suya batırıldığında yükselen (ya da taşan) su miktarına eşittir.', '1 L = 10 dL = 100 cL = 1000 mL; 1 mL = 1 cm³.'],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 9', baslik: 'Dereceli silindirle hacim ölçme', sayfa: 148,
      sorular: [
        { no: 'a', soru: 'En küçük cismin hacmini dereceli silindir ve suyla nasıl ölçersiniz?',
          cevap: 'Silindire bir miktar su koyup seviyesini okurum. Cismi suya tamamen batacak biçimde bırakıp yeni seviyeyi okurum. <strong>İki seviye arasındaki fark</strong> cismin hacmidir (ör. 50 mL\'den 58 mL\'ye çıktıysa hacim 8 mL = 8 cm³).' },
        { no: 'b', soru: 'En büyük cismin hacmini nasıl ölçersiniz?',
          cevap: 'Aynı yöntem kullanılır; ancak cisim tamamen batmalı ve su taşmamalıdır. Bunun için yeterince büyük bir kap ve uygun miktarda su seçilir. Cisim silindire sığmıyorsa ağzına kadar dolu bir kaba bırakılır, <strong>taşan su</strong> dereceli silindirde ölçülür.' },
        { no: 'c', soru: 'Seçilen cisme göre sonuçlar farklı mı?', ornekCevap: true,
          cevap: 'Evet, cisimler farklı büyüklükte olduğu için yükselen su miktarları da farklıdır: büyük cisim daha fazla su yükseltir. Yöntem aynıdır; sonuç cismin hacmine bağlıdır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-149', sayfalar: [149], guncelleme: G,
    konu: 'Uygulayalım 4: Taş ve kaşığın hacmi, taşan su',
    giris: "Sayfa 149'da dereceli kaplardaki su seviyelerinden taş ve kaşığın hacmini dm³ cinsinden buluyor, taşan su miktarlarına göre üç cismin hacmini sıralıyoruz.",
    etkinlikler: [{
      tur: 'Uygulayalım 4', baslik: 'Su seviyesiyle hacim', sayfa: 149,
      sorular: [
        { no: '1a', soru: 'Taşı koymadan önceki ve sonraki su seviyeleri farkı ve taşın hacmi?',
          cevap: 'Fark <strong>300 mL</strong>; taşın hacmi <strong>0,3 dm³</strong>.',
          aciklama: 'Su 600 mL\'den 900 mL\'ye çıkmış: 900 − 600 = 300 mL. 1000 mL = 1 L = 1 dm³ olduğundan 300 mL = 0,3 dm³.' },
        { no: '1b', soru: 'Kaşığı koymadan önceki ve sonraki su seviyeleri farkı ve kaşığın hacmi?',
          cevap: 'Fark <strong>200 mL</strong>; kaşığın hacmi <strong>0,2 dm³</strong>.',
          aciklama: 'Su 500 mL\'den 700 mL\'ye çıkmış: 700 − 500 = 200 mL = 0,2 dm³.' },
        { no: '2', soru: 'Taşan su miktarlarına göre cisimlerin hacimlerini küçükten büyüğe sıralayınız.',
          cevap: '<strong>Taş &lt; Araba &lt; Gemi</strong>',
          aciklama: 'Taşan su miktarı cismin hacmine eşittir. Taşın yanındaki ölçek en az, arabanınki ortada, geminin yanındaki ölçek en çok dolmuştur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-150', sayfalar: [150], guncelleme: G,
    konu: 'Performans görevi: Geçmişte ve farklı ülkelerde hacim ve sıvı ölçüleri',
    giris: "Sayfa 150'deki performans görevinde okka, kile, galon, varil gibi eski ve yabancı ölçü birimlerini araştırıp poster hazırlıyoruz. Bu bir araştırma ödevi olduğu için kesin bir cevabı yok; aşağıda posterde kullanılabilecek örnek bilgileri ve bir çalışma planı verdik.",
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Hacim ve sıvı ölçme birimleri araştırması', sayfa: 150,
      sorular: [
        { no: '1', soru: 'Geçmişte ve farklı ülkelerde kullanılan hacim ve sıvı ölçme birimlerini araştırıp poster hazırlayınız.', ornekCevap: true,
          cevap: `Posterde yer verilebilecek örnekler (değerler yaklaşıktır, kaynağınızdan kontrol edin):
<ul>
<li><b>Kile:</b> Osmanlı\'da tahıl ölçmek için kullanılan kap ölçüsü; bölgeden bölgeye değişirdi.</li>
<li><b>Okka:</b> Osmanlı ağırlık ölçüsü (yaklaşık 1,28 kg); yağ, bal gibi ürünlerde de kullanılırdı.</li>
<li><b>Galon:</b> ABD\'de yaklaşık 3,785 L, İngiltere\'de yaklaşık 4,546 L.</li>
<li><b>Varil:</b> Petrol için kullanılan birim, yaklaşık 159 L.</li>
<li><b>Pint, ons:</b> İngiltere ve ABD\'de içecek ölçüleri.</li>
</ul>
Çalışma planı: görev dağılımı yapın; güvenilir kaynakları (gov.tr, edu.tr, sanal müzeler) öğretmeninizle belirleyin; ölçü kaplarının biçimini dönemin ticaret ve tarım ihtiyaçlarıyla ilişkilendirin; bilgileri sade bir dil ve uyumlu renklerle posterde toplayın.` },
      ],
    }],
  },
  {
    slug: 'sayfa-151', sayfalar: [151], guncelleme: G,
    konu: 'Neler Öğrendik? Hacim birimleri tablosu, litre hesapları, yakıt depoları',
    giris: "Sayfa 151'de hacim ölçüleri tablosunu dolduruyor, kapların hacmini litreyle karşılaştırıyor, yakıt depolarının kapasitelerini sıralıyor ve dört kabın kaç litre sıvı alacağını hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Hacim ve sıvı ölçüleri', sayfa: 151,
      sorular: [
        { no: '1', soru: 'Tablodaki boş yerleri doldurunuz.',
          cevap: `<ul>
<li><strong>0,024 m³</strong> = <strong>24 dm³</strong> = 24 000 cm³ = <strong>24 000 000 mm³</strong></li>
<li>0,000012 m³ = <strong>0,012 dm³</strong> = <strong>12 cm³</strong> = <strong>12 000 mm³</strong></li>
<li><strong>0,02 m³</strong> = 20 dm³ = <strong>20 000 cm³</strong> = <strong>20 000 000 mm³</strong></li>
<li><strong>0,0000001 m³</strong> = <strong>0,0001 dm³</strong> = 0,1 cm³ = <strong>100 mm³</strong></li>
<li><strong>0,00125 m³</strong> = <strong>1,25 dm³</strong> = <strong>1250 cm³</strong> = 1 250 000 mm³</li>
</ul>`,
          aciklama: 'Sağdaki (küçük) birime geçerken 1000 ile çarpılır, soldaki (büyük) birime geçerken 1000\'e bölünür.' },
        { no: '2', soru: 'Hacmi 12 litreden az olan kapları belirleyiniz.',
          cevap: '<strong>b</strong> (0,8 L) ve <strong>ç</strong> (6 L) 12 litreden azdır.',
          aciklama: `Hepsini dm'ye çevirip çarpalım (1 dm³ = 1 L):
<ul>
<li>a) 4 · 1,5 · 3 = 18 L</li>
<li>b) 0,2 · 2 · 2 = 0,8 L</li>
<li>c) 10 · 1 · 10 = 100 L</li>
<li>ç) 10 · 0,2 · 3 = 6 L</li>
</ul>` },
        { no: '3', soru: 'Yakıt depolarının kapasitelerini küçükten büyüğe sıralayınız.',
          cevap: '<strong>44,125 L &lt; 445 dL &lt; 4450,5 cL &lt; 44 650 mL &lt; 45 250 mL</strong>',
          aciklama: 'Hepsi litreye çevrilir: 44 650 mL = 44,65 L; 445 dL = 44,5 L; 4450,5 cL = 44,505 L; 44,125 L; 45 250 mL = 45,25 L.' },
        { no: '4', soru: 'Kapları dolduracak sıvı miktarlarını litre cinsinden bulunuz.',
          cevap: '<ul><li>a) <strong>1 L</strong></li><li>b) <strong>84 L</strong></li><li>c) <strong>96 L</strong></li><li>ç) <strong>125 L</strong></li></ul>',
          aciklama: 'Ölçüler dm\'ye çevrilir: a) 1 · 1 · 1 = 1 dm³. b) 6 · 14 · 1 = 84 dm³. c) 4 · 4 · 6 = 96 dm³. ç) 5 · 5 · 5 = 125 dm³. 1 dm³ = 1 L.' },
      ],
    }],
  },
  {
    slug: 'sayfa-152', sayfalar: [152], guncelleme: G,
    konu: 'Problem 1: Konteyner ve kahve kutuları',
    giris: "Sayfa 152'deki problemde konteynerin hacminden bir kahve kutusunun hacmini buluyor, kare prizma biçimindeki kutunun olası ayrıt uzunluklarını hesaplıyor ve aynı stratejiyi ikinci bir konteyner problemine uyguluyoruz.",
    etkinlikler: [{
      tur: 'Problem 1', baslik: 'Kahve kutuları', sayfa: 152,
      sorular: [
        { no: 'a', soru: 'Konteynerin hacmini ve bir kahve kutusunun hacmini dm³ cinsinden bulunuz.',
          cevap: 'Konteyner <strong>28 800 dm³</strong>; bir kahve kutusu <strong>48 dm³</strong>.',
          aciklama: 'Tekstil kutusu: 3,2 · 4,5 · 5 = 72 dm³. 400 kutu konteyneri tam doldurduğu için konteyner 400 · 72 = 28 800 dm³. 600 kahve kutusu da konteyneri doldurur: 28 800 ÷ 600 = 48 dm³.' },
        { no: 'b', soru: 'Kahve kutusunun ayrıt uzunluklarının olası değerlerini yazınız.',
          cevap: '<ul><li><strong>2 dm, 2 dm, 12 dm</strong></li><li><strong>4 dm, 4 dm, 3 dm</strong></li></ul>',
          aciklama: 'Kutu kare prizma: taban ayrıtı a, yükseklik h için a · a · h = 48. Tam sayı ve 1\'den farklı a değerleri: a = 2 → h = 12; a = 4 → h = 3. (a = 3 için 48 ÷ 9 tam sayı değildir.)' },
        { no: 'c', soru: 'Farklı grupların stratejilerini karşılaştırınız.', ornekCevap: true,
          cevap: 'Bir grup önce konteynerin hacmini bulup 600\'e böler; başka bir grup 400 · 72 ÷ 600 işlemini sadeleştirerek (72 · 2 ÷ 3 = 48) doğrudan kutu hacmine ulaşır. İkisi de aynı sonucu verir; ortak nokta, konteyner hacminin iki dizilişte de aynı olmasıdır.' },
        { no: 'ç', soru: '2 m × 3 m × 6 m konteynere taban ayrıtı 2,5 dm kare prizma kutulardan en fazla 960 adet sığıyorsa kutunun yüksekliği kaç cm\'dir?',
          cevap: 'Evet, aynı strateji uygulanır. Kutunun yüksekliği <strong>60 cm</strong>\'dir.',
          aciklama: 'Konteyner 20 dm · 30 dm · 60 dm = 36 000 dm³. Bir kutu 36 000 ÷ 960 = 37,5 dm³. Taban alanı 2,5 · 2,5 = 6,25 dm². Yükseklik 37,5 ÷ 6,25 = 6 dm = 60 cm.' },
      ],
    }],
  },
  {
    slug: 'sayfa-153', sayfalar: [153], guncelleme: G,
    konu: 'Problem 2: Takı kutularını kumaşla kaplamanın maliyeti',
    giris: "Sayfa 153'teki problemde yan yüzü 20 cm × 30 cm olan kare prizma takı kutusunun iki olası biçimini buluyor, yüzey alanlarından kumaş maliyetini hesaplıyor ve alt taban kaplanmazsa ne kadar tasarruf edileceğini buluyoruz.",
    etkinlikler: [{
      tur: 'Problem 2', baslik: 'Takı kutuları', sayfa: 153,
      sorular: [
        { no: 'a', soru: 'Kutuların diğer ayrıt uzunluklarının olası değerlerini yazınız.',
          cevap: '<ul><li>Taban <strong>20 cm × 20 cm</strong>, yükseklik <strong>30 cm</strong></li><li>Taban <strong>30 cm × 30 cm</strong>, yükseklik <strong>20 cm</strong></li></ul>',
          aciklama: 'Kare prizmanın tabanı karedir; yan yüzün bir kenarı taban ayrıtı, diğeri yüksekliktir.' },
        { no: 'b', soru: 'Hangi kutunun kaplama maliyeti daha düşük olur? Tahmininizi gerekçelendiriniz.',
          cevap: '<strong>Tabanı 20 cm × 20 cm olan kutu.</strong> Dört yan yüzün alanı iki kutuda da aynıdır (4 · 600 cm²); fark yalnızca iki kare tabandadır ve küçük taban daha az kumaş ister.' },
        { no: 'c', soru: 'Her iki durum için bir kutunun kumaş maliyetini hesaplayınız.',
          cevap: 'Taban 20 cm: <strong>160 TL</strong>. Taban 30 cm: <strong>210 TL</strong>. Tabanı 20 cm olan kutu daha ucuzdur.',
          aciklama: 'Taban 20: 2 · 400 + 4 · 600 = 3200 cm² = 0,32 m²; 0,32 · 500 = 160 TL. Taban 30: 2 · 900 + 4 · 600 = 4200 cm² = 0,42 m²; 0,42 · 500 = 210 TL.' },
        { no: 'ç', soru: 'Taban ayrıtı 20 cm olan 100 kutunun alt tabanı kaplanmazsa ödenecek tutar ne kadar azalır?',
          cevap: '<strong>2000 TL</strong> azalır.',
          aciklama: 'Bir kutunun alt tabanı 20 · 20 = 400 cm²; 100 kutuda 40 000 cm² = 4 m². 4 · 500 = 2000 TL.' },
      ],
    }],
  },
  {
    slug: 'sayfa-154', sayfalar: [154], guncelleme: G,
    konu: 'Problem 3: Akvaryum, kum ve su',
    giris: "Sayfa 154'teki problemde Samet'in akvaryumundaki suyun yüksekliğini, eklenen kumun hacmini ve akvaryumu doldurmak için gereken su miktarını iki farklı stratejiyle buluyoruz.",
    etkinlikler: [{
      tur: 'Problem 3', baslik: 'Samet\'in akvaryumu', sayfa: 154,
      sorular: [
        { no: 'a', soru: 'Akvaryumdaki suyun yüksekliğini hesaplayınız.', cevap: '<strong>20 cm</strong>',
          aciklama: '20 L = 20 dm³ = 20 000 cm³. Taban alanı 40 · 25 = 1000 cm². Yükseklik 20 000 ÷ 1000 = 20 cm (akvaryum 30 cm yüksekliğinde).' },
        { no: 'b', soru: 'Eklenen kumun hacmi kaç cm³\'tür?', cevap: '<strong>500 cm³</strong>',
          aciklama: 'Su 0,5 cm yükselmiş: 1000 · 0,5 = 500 cm³. Yükselen su kadar hacim kumundur.' },
        { no: 'c', soru: 'Kum eklendikten sonra akvaryumun dolması için kaç litre su gerekir?', cevap: '<strong>9,5 L</strong>',
          aciklama: 'Feyza\'nın yolu: akvaryum 40 · 25 · 30 = 30 000 cm³ = 30 L; su + kum = 20 + 0,5 = 20,5 L; 30 − 20,5 = 9,5 L. Göktuğ\'un yolu: su + kum yüksekliği 20,5 cm; boş kısım 30 − 20,5 = 9,5 cm; 1000 · 9,5 = 9500 cm³ = 9,5 L.' },
        { no: 'ç', soru: 'Su ve kum 41 cm × 20 cm tabanlı, 50 cm yüksekliğinde akvaryuma aktarılırsa kaç litre su eklenmelidir?', cevap: '<strong>20,5 L</strong>',
          aciklama: 'Yeni akvaryum 41 · 20 · 50 = 41 000 cm³ = 41 L. İçindeki su ve kum 20,5 L. 41 − 20,5 = 20,5 L.' },
      ],
    }],
  },
  {
    slug: 'sayfa-155', sayfalar: [155], guncelleme: G,
    konu: 'Problem 4: Diş fırçalarken israf edilen su ve olimpik havuz',
    giris: "Sayfa 155'teki problemde diş fırçalarken musluğu açık bırakmanın ne kadar su israfına yol açtığını hesaplıyor, olimpik bir havuzu doldurmak için kaç kişinin israfının yeteceğini ve bir şehrin günlük tasarrufunu buluyoruz.",
    etkinlikler: [{
      tur: 'Problem 4', baslik: 'Damlaya damlaya havuz olur', sayfa: 155,
      sorular: [
        { no: 'a', soru: 'Tablodaki durumlarda israf edilen su miktarlarını L ve m³ cinsinden bulunuz.',
          cevap: `<ul>
<li>4 kişilik aile, günde 2 kez: <strong>80 L = 0,08 m³</strong></li>
<li>1 milyon nüfuslu şehir, günde 2 kez: <strong>20 000 000 L = 20 000 m³</strong></li>
</ul>`,
          aciklama: 'Bir fırçalama 2 dakika · 5 L = 10 L. Aile: 4 · 2 · 10 = 80 L. Şehir: 1 000 000 · 2 · 10 = 20 000 000 L. 1 m³ = 1000 L.' },
        { no: 'b', soru: 'Bir kişinin günlük israfını hesaplayınız; bir havuz büyüklüğüne ne kadar sürede ulaşır, tahmin ediniz.',
          cevap: 'Günde <strong>20 L</strong>. Tek başına bir olimpik havuzu doldurması <strong>125 000 gün</strong>, yani yaklaşık <strong>342 yıl</strong> sürer.',
          aciklama: 'Havuz 2500 m³ = 2 500 000 L. 2 500 000 ÷ 20 = 125 000 gün; 125 000 ÷ 365 ≈ 342 yıl.' },
        { no: 'c', soru: 'Havuzun hacmini bulunuz; en az kaç kişinin bir kez diş fırçalarken israf ettiği su havuzu doldurur?',
          cevap: 'Havuz <strong>2500 m³</strong>; en az <strong>250 000 kişi</strong>.',
          aciklama: '50 · 25 · 2 = 2500 m³ = 2 500 000 L. Bir kişi bir kez 10 L israf eder: 2 500 000 ÷ 10 = 250 000.' },
        { no: 'ç', soru: '500 bin kişilik şehirde 1 m³ su 30 TL ise herkes musluğu kapatırsa günlük tasarruf kaç TL olur?',
          cevap: '<strong>300 000 TL</strong>',
          aciklama: 'Kişi başı günde 20 L: 500 000 · 20 = 10 000 000 L = 10 000 m³. 10 000 · 30 = 300 000 TL.' },
      ],
    }],
  },
  {
    slug: 'sayfa-156', sayfalar: [156], guncelleme: G,
    konu: 'Neler Öğrendik? Anıtkabir sütunları, olimpik havuz, kargo ücreti',
    giris: "Sayfa 156'da Anıtkabir'deki 44 sütunun toplam hacmini, fayans alanından yola çıkarak olimpik havuzun hacmini litre cinsinden ve kitap kolileri için ödenecek kargo ücretini hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Hacim problemleri', sayfa: 156,
      sorular: [
        { no: '1', soru: 'Sütunların toplam hacmini m³ cinsinden bulunuz.', cevap: '<strong>1386 m³</strong>',
          aciklama: 'Bir sütun: 1,5 · 1,5 · 14 = 2,25 · 14 = 31,5 m³. 44 sütun: 44 · 31,5 = 1386 m³.' },
        { no: '2', soru: 'Olimpik havuzun hacmi kaç litredir?', cevap: '<strong>2 500 000 L</strong>',
          aciklama: 'Taban 50 · 25 = 1250 m². Dört duvar: 1550 − 1250 = 300 m². Duvarların toplam uzunluğu 2 · (50 + 25) = 150 m, derinlik 300 ÷ 150 = 2 m. Hacim 1250 · 2 = 2500 m³ = 2 500 000 L.' },
        { no: '3', soru: 'Kargo şirketine ödenecek ücreti hesaplayınız.', cevap: '<strong>2025 TL</strong>',
          aciklama: 'Bir koli 50 · 30 · 80 = 120 000 cm³ = 120 dm³; 1 dm³\'ten büyük olduğu için 90 TL. 25 koli: 25 · 90 = 2250 TL. 1000 TL\'yi geçtiği için %10 indirim: 2250 − 225 = 2025 TL.' },
      ],
    }],
  },
  {
    slug: 'sayfa-157', sayfalar: [157], guncelleme: G,
    konu: '2. Tema Ölçme ve Değerlendirme (1-4)',
    giris: "Sayfa 157'deki 2. tema değerlendirme sorularında bir yapının olası üstten görünümlerini seçiyor, hacim ve sıvı ölçü birimlerini tamamlıyor, köşesi kesilen prizmanın yüzey alanı ile hacmini ve hacmi 60 m³ olan prizmaların yüzey alanlarını buluyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '2. Tema değerlendirme', sayfa: 157,
      sorular: [
        { no: '1', soru: 'Verilen görünümlerden hangileri yapının üstten görünümü olabilir?',
          cevap: '<strong>I, II ve IV</strong>',
          aciklama: 'Görünen küplere göre yapının üstten görünümü II\'dir. Yapının sol-arka tarafında, önündeki küplerin tamamen gizlediği küpler olabilir: Sol sütunun arka iki sırasındaki boş yerlere gizli küp konursa IV, yalnızca birine konursa I elde edilir. III\'teki sol-orta kare ise öndeki küplerin üstünde açıkta kalırdı ve görselde görünürdü; bu yüzden III olamaz.' },
        { no: '2', soru: 'Boşlukları uygun birimlerle doldurunuz.',
          cevap: `<ul>
<li>a) 3,77 cm³ = 3770 <strong>mm³</strong></li>
<li>b) 260 000 mm³ + 0,24 dm³ = 500 <strong>cm³</strong></li>
<li>c) 1 L + 30 dL = 4 <strong>L</strong></li>
<li>ç) 0,88 dL − 0,2 cL = 86 <strong>mL</strong></li>
<li>d) 2,4 L = 2400 <strong>mL</strong> (veya cm³)</li>
<li>e) 18 L = 18 <strong>dm³</strong></li>
</ul>`,
          aciklama: 'b) 260 000 mm³ = 260 cm³, 0,24 dm³ = 240 cm³; toplam 500 cm³. c) 30 dL = 3 L; 1 + 3 = 4 L. ç) 0,88 dL = 8,8 cL; 8,8 − 0,2 = 8,6 cL = 86 mL.' },
        { no: '3', soru: '4 br × 5 br × 6 br prizmanın köşesinden 1 × 1 × 2 kare prizma kesilirse kalan cismin yüzey alanı ve hacmi nedir?',
          cevap: 'Hacim <strong>118 br³</strong> (2 br³ azaldı); yüzey alanı <strong>148 br²</strong> (değişmedi).',
          aciklama: 'İlk hacim 4 · 5 · 6 = 120 br³; 120 − 1 · 1 · 2 = 118 br³. İlk yüzey alanı 2 · (20 + 24 + 30) = 148 br². Parça köşeden kesildiği için dışarıdan kaybolan üç yüzün yerine, oyuğun içinde aynı ölçülerde üç yeni yüz açığa çıkar. Bu yüzden yüzey alanı değişmez, hacim azalır.' },
        { no: '4', soru: 'Ayrıtları birbirinden farklı, 1\'den büyük tam sayı olan ve hacmi 60 m³ olan prizmaların yüzey alanlarını bulunuz.',
          cevap: '<ul><li>2 × 3 × 10: <strong>112 m²</strong></li><li>2 × 5 × 6: <strong>104 m²</strong></li><li>3 × 4 × 5: <strong>94 m²</strong></li></ul>',
          aciklama: 'Çarpımı 60 olan, birbirinden farklı ve 1\'den büyük üç tam sayı yalnızca bunlardır. 2 · (6 + 20 + 30) = 112; 2 · (10 + 12 + 30) = 104; 2 · (12 + 15 + 20) = 94.' },
      ],
    }],
  },
  {
    slug: 'sayfa-158', sayfalar: [158], guncelleme: G,
    konu: '2. Tema Ölçme ve Değerlendirme (5-7)',
    giris: "Sayfa 158'deki son değerlendirme sorularında şeffaf prizmayı doldurmak için gereken küp sayısını, 3 × 3 × 15'lik tahtalardan küp yapmak için gereken en az parça sayısını ve iki yüzü kareli kâğıtla kaplanan prizmanın olası hacimlerini buluyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '2. Tema değerlendirme', sayfa: 158,
      sorular: [
        { no: '5', soru: 'Şeffaf prizmanın tamamen dolması için kaç eş küp daha gerekir?', cevap: '<strong>63 küp</strong>',
          aciklama: 'Prizma 4 küp genişliğinde, 4 küp derinliğinde ve 5 küp yüksekliğinde: 4 · 4 · 5 = 80 küp alır. İçinde 17 küp var: 80 − 17 = 63.' },
        { no: '6', soru: '3 cm × 3 cm × 15 cm tahtalardan en az kaç tanesiyle küp yapılır?', cevap: '<strong>25 parça</strong>',
          aciklama: 'Küpün ayrıtı hem 3\'ün hem 15\'in katı olmalı; en küçüğü 15 cm. Küpün hacmi 15 · 15 · 15 = 3375 cm³, bir parça 3 · 3 · 15 = 135 cm³: 3375 ÷ 135 = 25. (Tabanı 5 · 5 = 25 parça dik dizerek kurulur.)' },
        { no: '7', soru: 'Kareli kâğıdın parçaları prizmanın karşılıklı olmayan iki yüzünü tam kaplıyorsa prizmanın hacmi ne olabilir?',
          cevap: 'Olası hacimler: <strong>28, 40, 48, 66, 80, 90, 96, 98 br³</strong>.',
          aciklama: `Kareli kâğıt 7 · 4 = 28 birimkaredir. Karşılıklı olmayan iki yüz ortak bir ayrıtı (a) paylaşır: a · b + a · c = a · (b + c) = 28. Ayrıtlar 1'den büyük olduğundan:
<ul>
<li>a = 2, b + c = 14 → (2, 12), (3, 11), (4, 10), (5, 9), (6, 8), (7, 7) → hacim 48, 66, 80, 90, 96, 98</li>
<li>a = 4, b + c = 7 → (2, 5), (3, 4) → hacim 40, 48</li>
<li>a = 7, b + c = 4 → (2, 2) → hacim 28</li>
</ul>` },
      ],
    }],
  },
];
