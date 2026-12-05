import type { CevapSayfasi } from '../types';

/** 7. Sınıf Matematik 1. Kitap, 1. Tema: Tam sayılarla işlemler ve problem çözme (sayfa 62-81). */
const G = '2026-12-05';

export const sayfalar62_81: CevapSayfasi[] = [
  {
    slug: 'sayfa-62', sayfalar: [62], guncelleme: G,
    konu: 'Tam sayılarla işlemler: Enerji giderlerindeki değişim, Uygulayalım 29',
    giris: "Tam sayılarla işlemler bölümü, bir ailenin elektrik tasarrufu ve ek tüketimiyle başlıyor. Sayfa 62'de kazanç ve kayıpları pozitif ve negatif tam sayılarla yazıp toplama işlemiyle aylık değişimi buluyor, Uygulayalım 29'da günlük durumları işlemlere çeviriyoruz.",
    etkinlikler: [
      { tur: 'Enerji Giderlerindeki Değişim', baslik: 'Tasarruf ve ek tüketim', sayfa: 62,
        sorular: [
          { no: 'a', soru: 'Ailenin elde ettiği tasarrufu ve ek tüketim bedelini tam sayılarla ifade ediniz.',
            cevap: 'Lambalardan tasarruf <strong>+100</strong>, cihazlardan tasarruf <strong>+70</strong>, çamaşır makinesinin ek tüketimi <strong>−60</strong> (TL).',
            aciklama: 'Aileye kazanç sağlayan durumlar pozitif, ek masraf getiren durum negatif tam sayıyla gösterilir.' },
          { no: 'b', soru: 'Aylık değişimi bulmak için hangi işlem yapılmalıdır?',
            cevap: 'Sayılar <strong>toplanmalıdır</strong>: (+100) + (+70) + (−60) = <strong>+110</strong>. Ailenin aylık enerji gideri <strong>110 TL azalmıştır</strong>.' },
        ] },
      { tur: 'Uygulayalım 29', baslik: 'Durumdan işleme', sayfa: 62,
        sorular: [
          { no: 'b', soru: 'Berk arkadaşından 65 TL, kuzeninden 85 TL borç almıştır. Toplam borç için işlem nedir?',
            cevap: '<strong>(−65) + (−85)</strong> = −150 TL' },
          { no: 'c', soru: 'Deniz seviyesinin 100 m altındaki denizaltı 50 m yükselmiştir. Son konum için işlem nedir?',
            cevap: '<strong>(−100) + (+50)</strong> = −50 m (deniz seviyesinin 50 m altı)' },
          { no: 'ç', soru: 'MÖ 460\'ta doğan Hipokrates\'ten yaklaşık 1440 yıl sonra doğan İbni Sina\'nın doğum yılı için işlem nedir?',
            cevap: '<strong>(−460) + (+1440)</strong> = +980, yani <strong>MS 980</strong>.',
            aciklama: 'Milattan önceki yıllar negatif, milattan sonraki yıllar pozitif sayılarla gösterilir.' },
          { no: 'd', soru: '(−10) + (+6) işlemine uygun bir gerçek yaşam durumu yazınız.',
            cevap: 'Örnek: Hava sıcaklığı sabah −10 °C iken öğlene kadar 6 °C artmıştır. Öğlen sıcaklığı kaç °C\'dir? (Sonuç: −4 °C)', ornekCevap: true },
          { no: 'e', soru: '(−250) + (−80) + (+125) işlemine uygun bir gerçek yaşam durumu yazınız.',
            cevap: 'Örnek: 250 TL borcu olan biri 80 TL daha borç almış, sonra 125 TL ödemiştir. Son durumda borcu ne kadardır? (Sonuç: −205 TL)', ornekCevap: true },
        ] },
    ],
  },
  {
    slug: 'sayfa-63', sayfalar: [63], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 18: Oyun puanları ve sayı doğrusu',
    giris: "Sayfa 63'te iki bölümlü bir oyunda dört öğrencinin aldığı artı ve eksi puanları topluyoruz. Pozitif puanı sağa, negatif puanı sola giden okla göstererek her öğrencinin oyun sonu puanını sayı doğrusunda buluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 18', baslik: 'Oyun sonu puanları', sayfa: 63,
      sorular: [
        { no: 'a', soru: 'Tablodaki puanlar ne anlama gelir? En yüksek puanı bulmak için hangi işlemler yapılmalı?',
          cevap: '"+" işaretli puanlar doğru cevapla <strong>kazanılan</strong>, "−" işaretli puanlar yanlış cevapla <strong>kaybedilen</strong> puanlardır. Her öğrencinin iki bölüm puanı <strong>toplanır</strong>, sonuçlar karşılaştırılır.' },
        { no: 'b', soru: 'Kevser ve Oğuzhan\'ın oyun sonu puanlarını sayı doğrusunda gösteriniz.',
          cevap: 'Kevser: (−4) + (+1) = <strong>−3</strong> (0\'dan 4 birim sola, sonra 1 birim sağa).<br>Oğuzhan: (−2) + (−2) = <strong>−4</strong> (0\'dan 2 birim sola, sonra 2 birim daha sola).',
          cizim: { min: -5, max: 5, adim: 1, isaretler: [{ deger: -4, etiket: 'Oğuzhan −4' }, { deger: -3, etiket: 'Kevser −3' }] } },
      ],
    }],
  },
  {
    slug: 'sayfa-64', sayfalar: [64], guncelleme: G,
    konu: 'Toplama işleminin kuralı ve Uygulayalım 30',
    giris: "Sayfa 64'te oyunun kazananını belirliyor ve aynı işaretli ile farklı işaretli tam sayıların nasıl toplandığına dair kuralı örneklerden çıkarıyoruz. Uygulayalım 30'da sayı doğrusundaki ok modellerine uygun günlük yaşam durumları yazıyoruz.",
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 18', baslik: 'Kazanan ve toplama kuralı', sayfa: 64,
        sorular: [
          { no: 'c', soru: 'Oyun sonu puanı en yüksek öğrenci kimdir?',
            cevap: '<strong>İrem</strong> (+4). Sıralama: İrem +4, Alperen +3, Kevser −3, Oğuzhan −4.' },
          { no: 'ç', soru: 'İki gruptaki toplama işlemlerinin nasıl yapıldığını açıklayınız.',
            cevap: '<strong>Birinci grup (işaretler aynı):</strong> Sayıların mutlak değerleri toplanır, sonuca ortak işaret yazılır. Örnek: (−5) + (−5) = −10.<br><strong>İkinci grup (işaretler farklı):</strong> Mutlak değeri büyük olandan küçük olan çıkarılır, sonuca mutlak değeri büyük olanın işareti yazılır. Örnek: (+6) + (−8) = −2.' },
        ] },
      { tur: 'Uygulayalım 30', baslik: 'Modele uygun durum yazma', sayfa: 64,
        sorular: [
          { no: 'b', soru: 'Önce 0\'dan +5\'e, sonra +5\'ten −4\'e giden oklara uygun bir durum ve işlem yazınız.',
            cevap: 'İşlem: <strong>(+5) + (−9) = −4</strong>. Örnek durum: Zeminin 5 kat üstündeki Ece asansörle 9 kat aşağı inmiştir; son durumda zeminin 4 kat altındadır.', ornekCevap: true,
            cizim: { min: -10, max: 10, adim: 1, isaretler: [{ deger: 5, etiket: '+5' }, { deger: -4, etiket: 'Sonuç −4' }] } },
          { no: 'c', soru: 'Önce 0\'dan −6\'ya, sonra −6\'dan −9\'a giden oklara uygun bir durum ve işlem yazınız.',
            cevap: 'İşlem: <strong>(−6) + (−3) = −9</strong>. Örnek durum: Sıcaklığı −6 °C olan bir kentte gece sıcaklık 3 °C daha düşmüştür; gece sıcaklığı −9 °C\'dir.', ornekCevap: true },
        ] },
    ],
  },
  {
    slug: 'sayfa-65', sayfalar: [65], guncelleme: G,
    konu: 'Uygulayalım 31: Tam sayılarla toplama',
    giris: "Sayfa 65'teki bilgi kutusu tam sayılarla toplamanın iki durumunu örneklerle anlatıyor. Uygulayalım 31'de dört toplamayı sayı doğrusunda gösteriyor, altı işlemi de kurala göre hesaplıyoruz.",
    konuOzeti: [
      'İşaretleri aynı iki tam sayı toplanırken mutlak değerler toplanır, sonuca ortak işaret yazılır: (−20) + (−7) = −27.',
      'İşaretleri farklı iki tam sayı toplanırken büyük mutlak değerden küçüğü çıkarılır, sonuca büyük olanın işareti yazılır: (−12) + (+16) = +4.',
      'Pozitif sayıların önündeki + işareti çoğu zaman yazılmaz, negatiflerin − işareti mutlaka yazılır.',
    ],
    etkinlikler: [{
      tur: 'Uygulayalım 31', baslik: 'Toplama işlemleri', sayfa: 65,
      sorular: [
        { no: '1', soru: 'Toplamaları sayı doğrusunda göstererek sonuçlarını bulunuz: (−8)+(+2), (+10)+(−10), (+15)+(−4), (−6)+2.',
          cevap: '<ul><li>a) (−8) + (+2) = <strong>−6</strong></li><li>b) (+10) + (−10) = <strong>0</strong></li><li>c) (+15) + (−4) = <strong>+11</strong></li><li>ç) (−6) + 2 = <strong>−4</strong></li></ul>',
          aciklama: 'b şıkkında 10 birim sağa gidip 10 birim sola dönülür ve başlangıca (0) varılır. Bir sayı ile ters işaretlisinin toplamı 0\'dır.',
          cizim: { min: -10, max: 2, adim: 1, isaretler: [{ deger: -8, etiket: '−8' }, { deger: -6, etiket: 'a) −6' }] } },
        { no: '2', soru: 'Toplama işlemlerinin sonuçlarını bulunuz.',
          cevap: `<ul>
<li>a) 18 + (−3) = <strong>15</strong></li>
<li>b) (−15) + 25 = <strong>10</strong></li>
<li>c) 9 + (−7) + (−9) = <strong>−7</strong></li>
<li>ç) (−26) + 34 + (−15) = <strong>−7</strong></li>
<li>d) 17 + (−18) + 19 + (−20) = <strong>−2</strong></li>
<li>e) (−6) + (−5) + (−12) = <strong>−23</strong></li>
</ul>`,
          aciklama: 'Üç ya da dört sayıda işlemi soldan sağa yapabilir ya da pozitifleri ve negatifleri ayrı toplayıp sonra birleştirebiliriz. d şıkkında: (17 + 19) + (−18 − 20) = 36 + (−38) = −2.' },
      ],
    }],
  },
  {
    slug: 'sayfa-66', sayfalar: [66], guncelleme: G,
    konu: 'Uygulayalım 32 ve 33: Mutlak değerli toplama, kalori hesabı',
    giris: "Sayfa 66'da mutlak değer içeren toplamaları önce mutlak değerleri hesaplayarak çözüyoruz. Uygulayalım 33'te bir danışanın gün içinde harcadığı ve aldığı kalorileri tam sayılarla yazıp günlük toplam değişimi iki yolla buluyoruz.",
    konuOzeti: ['İşlemde mutlak değer varsa önce mutlak değerin sonucu bulunur, sonra işleme devam edilir: |−5| + |−9| = 5 + 9 = 14.'],
    etkinlikler: [
      { tur: 'Uygulayalım 32', baslik: 'Mutlak değerli toplama', sayfa: 66,
        sorular: [
          { no: 'a', soru: '9 + |−12|', cevap: '9 + 12 = <strong>21</strong>' },
          { no: 'b', soru: '|+12| + |−7| + |−9|', cevap: '12 + 7 + 9 = <strong>28</strong>' },
          { no: 'c', soru: '|10| + |−10| + (−10)', cevap: '10 + 10 + (−10) = <strong>10</strong>',
            aciklama: 'Son terim mutlak değer içinde olmadığı için negatif kalır.' },
        ] },
      { tur: 'Uygulayalım 33', baslik: 'Günlük kalori değişimi', sayfa: 66,
        sorular: [
          { no: 'a', soru: 'Tablodaki durumların kalori değişimine etkisini tam sayılarla yazınız.',
            cevap: 'BMH <strong>−1350</strong>, kahvaltı <strong>+380</strong>, yürüyüş <strong>−250</strong>, öğle yemeği <strong>+600</strong>, ağırlık antrenmanı <strong>−450</strong>, akşam yemeği <strong>+720</strong>.',
            aciklama: 'Harcanan kalori negatif, kazanılan kalori pozitif sayıyla gösterilir.' },
          { no: 'b', soru: 'Gün sonundaki toplam kalori değişimini iki farklı yöntemle bulunuz.',
            cevap: '<strong>1. yöntem (sırayla):</strong> −1350 + 380 = −970; −970 + (−250) = −1220; −1220 + 600 = −620; −620 + (−450) = −1070; −1070 + 720 = <strong>−350</strong>.<br><strong>2. yöntem (ayrı ayrı):</strong> Kazanılan 380 + 600 + 720 = +1700; harcanan 1350 + 250 + 450 = −2050; (+1700) + (−2050) = <strong>−350</strong>.',
            aciklama: 'İki yöntem de aynı sonucu verir: danışan gün sonunda 350 kcal açık vermiştir, bu da kilo verme hedefine uygundur.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-67', sayfalar: [67], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 19: Karabatak ile balık arasındaki fark',
    giris: "Sayfa 67'de deniz seviyesinin 10 m üstündeki karabatak ile 6 m altındaki balık arasındaki farkı iki öğrencinin farklı yollarla bulmasını inceliyoruz. Çıkarma işleminin ters işaretliyle toplama anlamına geldiğini buradan çıkarıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 19', baslik: 'Çıkarma ve toplama ilişkisi', sayfa: 67,
      sorular: [
        { no: 'a', soru: 'Berat\'ın 10 − (−6) işlemi ile Yağmur\'un 10 + (+6) işlemi aynı anlama gelir mi?',
          cevap: '<strong>Evet.</strong> İkisi de karabatak ile balık arasındaki <strong>16 metrelik</strong> farkı verir: 10 − (−6) = 10 + 6 = 16.',
          cizim: { min: -8, max: 12, adim: 2, isaretler: [{ deger: -6, etiket: 'Balık −6' }, { deger: 0 }, { deger: 10, etiket: 'Karabatak +10' }] } },
        { no: 'b', soru: 'Çıkarma işlemi yerine neden toplama işlemi kullanılabilir?',
          cevap: 'Bir sayıdan negatif bir sayıyı çıkarmak, o sayının <strong>ters işaretlisini (pozitifini) eklemekle</strong> aynıdır. Bu yüzden 10 − (−6) yerine 10 + (+6) yazılabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-68', sayfalar: [68], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 20 ve Uygulayalım 34: Banka bakiyesi',
    giris: "Sayfa 68'de −100 TL bakiyeli bir hesapta borç silme, para çekme ve para yatırma durumlarını doğru işlemlerle eşleştiriyoruz. Uygulayalım 34'te havuç kökü, sıcaklık farkı ve yazının icadı gibi durumlar için çıkarma işlemleri yazıyoruz.",
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 20', baslik: 'Esma Hanım\'ın hesabı', sayfa: 68,
        sorular: [
          { no: 'a', soru: 'Her durumun hangi işleme karşılık geldiğini belirleyiniz.',
            cevap: '<ul><li>1) 75 TL borcun silinmesi: <strong>(−100) − (−75)</strong> = −25</li><li>2) 75 TL para çekilmesi: <strong>(−100) + (−75)</strong> = −175</li><li>3) 75 TL para yatırılması: <strong>(−100) + 75</strong> = −25</li></ul>',
            aciklama: 'Borç silmek, hesaptan bir "eksi"yi çıkarmaktır; bu yüzden −(−75) yazılır. Para çekmek hesaba eksi eklemektir.' },
          { no: 'b', soru: 'Hangi durumlar aynı bakiyeyi verir?',
            cevap: '<strong>Borç silinmesi (1) ve para yatırılması (3)</strong>: ikisinde de bakiye <strong>−25 TL</strong> olur.',
            aciklama: '(−100) − (−75) ile (−100) + (+75) aynı sonucu verir; çünkü negatif bir sayıyı çıkarmak pozitifini eklemektir.' },
        ] },
      { tur: 'Uygulayalım 34', baslik: 'Durumdan çıkarma işlemine', sayfa: 68,
        sorular: [
          { no: 'b', soru: 'Havucun kökü 12 cm altta, yaprakları 18 cm üstte. Yükseklik farkı için işlem nedir?',
            cevap: '<strong>(+18) − (−12)</strong> = 30 cm' },
          { no: 'c', soru: 'Elazığ +8 °C, Hatay +12 °C. Sıcaklık farkı için işlem nedir?',
            cevap: '<strong>(+12) − (+8)</strong> = 4 °C' },
          { no: 'ç', soru: 'Yazı MÖ 3200\'de, matbaa MS 1450\'de bulunmuştur. Aradaki süre için işlem nedir?',
            cevap: '<strong>(+1450) − (−3200)</strong> = 4650 yıl' },
          { no: 'd', soru: '(−3) − (+6) işlemine uygun durum yazınız.',
            cevap: 'Örnek: Sıcaklığı −3 °C olan bir yerde sıcaklık 6 °C düşmüştür. Yeni sıcaklık kaç °C\'dir? (Sonuç: −9 °C)', ornekCevap: true },
          { no: 'e', soru: '(−200) − (−100) işlemine uygun durum yazınız.',
            cevap: 'Örnek: Hesabında −200 TL olan birinin 100 TL\'lik borcu silinmiştir. Yeni bakiyesi nedir? (Sonuç: −100 TL)', ornekCevap: true },
        ] },
    ],
  },
  {
    slug: 'sayfa-69', sayfalar: [69], guncelleme: G,
    konu: 'Uygulayalım 35 ve 36: Tam sayılarla çıkarma',
    giris: "Sayfa 69'da çıkarma işlemini, çıkan sayının ters işaretlisiyle toplamaya çevirerek yapıyoruz. Uygulayalım 35 ve 36'da mutlak değerli ve parantezli işlemler dahil on beş çıkarma sorusunu çözüyoruz.",
    konuOzeti: [
      'Tam sayılarda çıkarma, eksilene çıkanın ters işaretlisini eklemektir: (+10) − (−8) = (+10) + (+8) = 18.',
      '−4 − 5 ifadesindeki ortadaki "−" çıkarma işaretidir; ifade (−4) − (+5) = −9 anlamına gelir.',
    ],
    etkinlikler: [
      { tur: 'Uygulayalım 35', baslik: 'Çıkarma işlemleri', sayfa: 69,
        sorular: [
          { no: '1', soru: 'İşlemlerin sonuçlarını bulunuz.',
            cevap: `<ul>
<li>a) (+5) − (+25) = 5 + (−25) = <strong>−20</strong></li>
<li>b) (+13) − (−12) = 13 + 12 = <strong>25</strong></li>
<li>c) (−24) − (−15) = −24 + 15 = <strong>−9</strong></li>
<li>ç) (−3) − (−11) = −3 + 11 = <strong>8</strong></li>
<li>d) (−7) − (−7) = <strong>0</strong></li>
<li>e) (−7) − (+7) = <strong>−14</strong></li>
<li>f) |−14| − (−6) = 14 + 6 = <strong>20</strong></li>
<li>g) |−2| − |+5| = 2 − 5 = <strong>−3</strong></li>
<li>ğ) (+9) + (−2) − (+1) = <strong>6</strong></li>
</ul>` },
        ] },
      { tur: 'Uygulayalım 36', baslik: 'İşaretleri yazılmamış çıkarmalar', sayfa: 69,
        sorular: [
          { no: '1', soru: 'İşlemlerin sonuçlarını bulunuz.',
            cevap: `<ul>
<li>a) 2 − 6 = <strong>−4</strong></li>
<li>b) 8 − (−18) = 8 + 18 = <strong>26</strong></li>
<li>c) −10 − 10 = <strong>−20</strong></li>
<li>ç) |−8| − 5 = 8 − 5 = <strong>3</strong></li>
<li>d) −3 − 4 − 5 = <strong>−12</strong></li>
<li>e) [(16 − 26) − 2] = [−10 − 2] = <strong>−12</strong></li>
</ul>`,
            aciklama: 'Parantezli işlemlerde önce en içteki parantez yapılır.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-70', sayfalar: [70], guncelleme: G,
    konu: 'Problem 1: Sivas\'ın gece sıcaklığı',
    giris: "Sayfa 70'te üç ilin gündüz ve gece sıcaklıkları arasındaki farkı çıkarma işlemiyle buluyoruz. Farkın en fazla olduğu il Sivas olduğuna göre Sivas'ın gece sıcaklığının alabileceği en büyük tam sayıyı adım adım hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Problem 1', baslik: 'Gece ve gündüz sıcaklık farkı', sayfa: 70,
      sorular: [
        { no: 'a', soru: 'Sivas\'ın gece sıcaklığını bulmak için tablodaki değerler arasında nasıl bir ilişki kurulmalı?',
          cevap: 'Her ilin gündüz-gece <strong>farkı</strong> bulunmalı; Sivas\'ın farkı diğer iki ilin farkından <strong>büyük</strong> olmalıdır.' },
        { no: 'b', soru: 'Farkı bulmak için hangi işlem, hangi sırayla yapılmalı?',
          cevap: '<strong>Çıkarma</strong> yapılır: gündüz sıcaklığı − gece sıcaklığı (büyük sayıdan küçük sayı çıkarılır).' },
        { no: 'c', soru: 'Antalya ve Erzurum\'un sıcaklık farklarını bulunuz.',
          cevap: 'Antalya: (+15) − (+11) = <strong>4 °C</strong>. Erzurum: (−5) − (−13) = −5 + 13 = <strong>8 °C</strong>.',
          cizim: { min: -15, max: 0, adim: 1, isaretler: [{ deger: -13, etiket: 'Erzurum gece' }, { deger: -5, etiket: 'Erzurum gündüz' }] } },
        { no: 'ç', soru: 'Sivas\'ın farkı hangi değerleri alabilir? Gece sıcaklığının alabileceği en büyük tam sayı nedir?',
          cevap: 'Fark 8\'den büyük olmalı: <strong>9, 10, 11, …</strong> Fark en az 9 ise gece sıcaklığı en fazla 3 − 9 = <strong>−6 °C</strong> olur.',
          aciklama: 'Kontrol: (+3) − (−6) = 9 &gt; 8 ✓. Gece −5 °C olsaydı fark 8 olur, Erzurum\'la eşit kalırdı.' },
      ],
    }],
  },
  {
    slug: 'sayfa-71', sayfalar: [71], guncelleme: G,
    konu: 'Problem 2: Saat dilimleri (UTC)',
    giris: "Sayfa 71'de İstanbul, Tokyo ve Vancouver'ın UTC saat dilimlerini tam sayı olarak yorumluyoruz. Şehirler arasındaki saat farkını çıkarma işlemiyle bulup iki etkinliğin saatlerini İstanbul saatine çeviriyoruz.",
    etkinlikler: [{
      tur: 'Problem 2', baslik: 'Saat dilimleri', sayfa: 71,
      sorular: [
        { no: 'a', soru: 'UTC değerleri ne anlama gelir?',
          cevap: 'UTC+3: İstanbul ortak saatten <strong>3 saat ileride</strong>; UTC+9: Tokyo <strong>9 saat ileride</strong>; UTC−8: Vancouver <strong>8 saat geride</strong>.' },
        { no: 'b', soru: 'Şehirlerin saatleri birbirine göre ne kadar ileri ya da geridir?',
          cevap: '<ul><li>Tokyo, İstanbul\'dan (+9) − (+3) = <strong>6 saat ileride</strong></li><li>İstanbul, Vancouver\'dan (+3) − (−8) = <strong>11 saat ileride</strong></li><li>Tokyo, Vancouver\'dan (+9) − (−8) = <strong>17 saat ileride</strong></li></ul>' },
        { no: 'c', soru: 'Etkinlik saatleri hangi şehrin saatine göre hesaplanmalı?',
          cevap: '<strong>İstanbul</strong> saatine göre; çünkü Çetin Bey İstanbul\'da yaşıyor ve arkadaşlarıyla görüşmesi de İstanbul\'da olacak.' },
        { no: 'ç', soru: 'Tablodaki boş saatleri doldurunuz.',
          cevap: '<strong>İş toplantısı:</strong> Vancouver 10.00 → İstanbul <strong>21.00</strong> → Tokyo <strong>03.00</strong> (ertesi gün).<br><strong>Spor müsabakası:</strong> Tokyo 22.00 → İstanbul <strong>16.00</strong> → Vancouver <strong>05.00</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-72', sayfalar: [72], guncelleme: G,
    konu: 'Problem 2 (devamı): Görüşme saati ve stratejiler',
    giris: "Sayfa 72'de Çetin Bey'in arkadaşlarıyla görüşebileceği saat aralığını buluyor, saat çizgisi ve işlem stratejilerini karşılaştırıyoruz. Son soruda Brezilya'daki katılımcı için toplantı saatini hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Problem 2', baslik: 'Çözüm ve strateji karşılaştırma', sayfa: 72,
      sorular: [
        { no: 'd', soru: 'Bir strateji geliştirerek problemi çözünüz.',
          cevap: 'Spor müsabakası İstanbul saatiyle 16.00\'da başlar, 1,5 saat sürer ve <strong>17.30</strong>\'da biter. İş toplantısı İstanbul saatiyle <strong>21.00</strong>\'da başlar. Görüşme aralığı: <strong>17.30 ile 21.00 arası</strong>.' },
        { no: 'e', soru: 'Verilen stratejilerden hangisi daha kullanışlıdır?',
          cevap: 'Örnek cevap: 2. strateji (işlemle) daha kullanışlıdır; saat farkı (+3) − (+9) = −6 gibi tek bir çıkarma ile bulunur ve çizim gerektirmez. 1. strateji ise farkı görselleştirdiği için kontrol etmeye yarar.', ornekCevap: true },
        { no: 'f', soru: 'Brezilya (UTC−3) katılımcısı için toplantı başladığında saat kaçtır, nasıl bulunur?',
          cevap: 'Brezilya, Vancouver\'dan (−3) − (−8) = <strong>5 saat ileride</strong>. Toplantı Vancouver\'da 10.00\'da başladığına göre Brezilya\'da saat <strong>15.00</strong>\'tır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-73', sayfalar: [73], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 21: Klima ve çarpma işlemi',
    giris: "Sayfa 73'te klimanın mavi tuşuna her basışta sıcaklığın 2 °C düşmesini tekrarlı toplama ve çarpma olarak yazıyoruz. Örüntüyü devam ettirerek pozitif ile negatifin ve iki negatifin çarpımının işaretini keşfediyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 21', baslik: 'Tekrarlı toplamadan çarpmaya', sayfa: 73,
      sorular: [
        { no: 'a', soru: 'Tablodaki satırları tekrarlı toplama ve çarpma ile doldurunuz.',
          cevap: '<ul><li>3 kere: (−2) + (−2) + (−2) = 3 · (−2) = <strong>−6</strong></li><li>2 kere: (−2) + (−2) = 2 · (−2) = <strong>−4</strong></li><li>1 kere: (−2) = 1 · (−2) = <strong>−2</strong></li><li>0 kere: 0 · (−2) = <strong>0</strong></li></ul>' },
        { no: 'b', soru: 'Pozitif bir tam sayı ile negatif bir tam sayının çarpımı hakkında çıkarımınız nedir?',
          cevap: 'Pozitif ile negatif tam sayının çarpımı <strong>negatiftir</strong>.' },
        { no: 'c', soru: 'Örüntüyü devam ettiriniz.',
          cevap: 'Çarpan 1 azaldıkça sonuç <strong>2 artar</strong>: (−1) · (−2) = <strong>2</strong>, (−2) · (−2) = <strong>4</strong>, (−3) · (−2) = <strong>6</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-74', sayfalar: [74], guncelleme: G,
    konu: 'Çarpmada işaret kuralı ve Uygulayalım 37',
    giris: "Sayfa 74'te örüntüden iki negatif tam sayının çarpımının pozitif olduğu sonucuna ulaşıyoruz. Uygulayalım 37'de internet paketi, su deposu gibi durumları çarpma işlemiyle ifade ediyoruz.",
    konuOzeti: [
      'Aynı işaretli iki tam sayının çarpımı pozitiftir: (−5) · (−7) = +35.',
      'Farklı işaretli iki tam sayının çarpımı negatiftir: (−6) · (+3) = −18.',
    ],
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 21', baslik: 'İki negatifin çarpımı', sayfa: 74,
        sorular: [
          { no: 'ç', soru: 'Negatif iki tam sayının çarpımına ilişkin çıkarımınız nedir?',
            cevap: 'İki negatif tam sayının çarpımı <strong>pozitiftir</strong>.' },
          { no: 'd', soru: '3 · (−6) ve (−3) · (−6) işlemlerinin sonuçları nedir?',
            cevap: '3 · (−6) = <strong>−18</strong>; (−3) · (−6) = <strong>+18</strong>' },
        ] },
      { tur: 'Uygulayalım 37', baslik: 'Durumdan çarpmaya', sayfa: 74,
        sorular: [
          { no: 'b', soru: 'Her dakika 150 MB düşen paket, 15 dakika video izlenince ne kadar değişir?',
            cevap: '15 · (−150) = <strong>−2250 MB</strong>' },
          { no: 'c', soru: 'Her gün 4 litre su boşaltılan depoda 5 günde değişim nedir?',
            cevap: '5 · (−4) = <strong>−20 litre</strong>' },
          { no: 'ç', soru: '15 · (−1) işlemine uygun durum yazınız.',
            cevap: 'Örnek: Bir bitkinin toprağındaki nem her saat 1 birim azalıyor. 15 saatteki değişim nedir? Sonuç: <strong>−15</strong>.', ornekCevap: true },
          { no: 'd', soru: '(−20) · (+5) işlemine uygun durum yazınız.',
            cevap: 'Örnek: Kumbarasından her hafta 20 TL harcayan biri 5 hafta sonunda kumbarasındaki parayı ne kadar değiştirmiştir? Sonuç: <strong>−100 TL</strong>.', ornekCevap: true },
        ] },
    ],
  },
  {
    slug: 'sayfa-75', sayfalar: [75], guncelleme: G,
    konu: 'Uygulayalım 38 ve 39: Tam sayılarla çarpma',
    giris: "Sayfa 75'te mutlak değerli çarpmalar dahil sekiz işlem yapıyoruz. Uygulayalım 39'da çarpımı 24 olan sayı çiftlerini, çarpımı 25 olan negatiflerin en küçük toplamını ve çokgen köşelerindeki sayıların çarpımlarını buluyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 38', baslik: 'Çarpma işlemleri', sayfa: 75,
        sorular: [
          { no: '1', soru: 'Çarpma işlemlerini yapınız.',
            cevap: `<ul>
<li>a) (+4) · (−10) = <strong>−40</strong></li>
<li>b) (−7) · 3 = <strong>−21</strong></li>
<li>c) (−10) · (−10) = <strong>100</strong></li>
<li>ç) 12 · (−2) = <strong>−24</strong></li>
<li>d) |−6| · (−6) = 6 · (−6) = <strong>−36</strong></li>
<li>e) |5| · (−15) = <strong>−75</strong></li>
<li>f) 0 · (−22) = <strong>0</strong></li>
<li>g) |−1| · |−1| = 1 · 1 = <strong>1</strong></li>
</ul>` },
        ] },
      { tur: 'Uygulayalım 39', baslik: 'Çarpım problemleri', sayfa: 75,
        sorular: [
          { no: '1', soru: 'Çarpımı 24 olan iki tam sayı ile yazılabilecek çarpma işlemleri nelerdir?',
            cevap: '1 · 24, 2 · 12, 3 · 8, 4 · 6 ve <strong>negatif çiftler</strong>: (−1) · (−24), (−2) · (−12), (−3) · (−8), (−4) · (−6). (Çarpanların yerleri değiştirilerek de yazılabilir.)' },
          { no: '2', soru: 'Çarpımı 25 olan iki negatif tam sayının toplamı en az kaçtır?',
            cevap: '<strong>−26</strong>',
            aciklama: 'Çiftler (−1, −25) ve (−5, −5)\'tir. Toplamları −26 ve −10; en küçüğü −26.' },
          { no: '3', soru: 'Çokgenlerin köşelerindeki sayıları çarpıp çarpımların toplamını bulunuz.',
            cevap: 'Üçgen: 3 · 10 · (−7) = <strong>−210</strong><br>Kare: 10 · (−4) · 2 · (−7) = <strong>560</strong><br>Beşgen: (−6) · (−2) · 1 · (−15) · 5 = <strong>−900</strong><br>Toplam: −210 + 560 + (−900) = <strong>−550</strong>' },
          { no: '4', soru: 'Çok çarpanlı işlemlerin sonuçlarını bulunuz.',
            cevap: `<ul>
<li>a) (+3) · (−5) · (−6) = <strong>90</strong></li>
<li>b) 7 · (−2) · (+4) = <strong>−56</strong></li>
<li>c) (−2) · (−3) · (−4) · (−5) = <strong>120</strong></li>
<li>ç) (−10) · (−1) · (−5) = <strong>−50</strong></li>
<li>d) |−9| · (−8) · 2 = <strong>−144</strong></li>
<li>e) |−1| · (−11) · 1 = <strong>−11</strong></li>
</ul>`,
            aciklama: 'Negatif çarpan sayısı çift ise sonuç pozitif, tek ise negatiftir.' },
          { no: 'Düşünelim', soru: '(−13) · (+5) · (−9) · (−1) · (+14) çarpımının işareti işlem yapmadan nasıl belirlenir?',
            cevap: 'Negatif çarpanlar sayılır: −13, −9, −1 yani <strong>3 tane (tek)</strong>. Bu yüzden çarpım <strong>negatiftir</strong>.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-76', sayfalar: [76], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 22: Maden asansörü ve bölme',
    giris: "Sayfa 76'da yer altına 24 m inen bir maden asansörünün yolundaki işaret lambalarını sayıyoruz. Derinliği ve lamba aralığını negatif tam sayılarla yazıp bölme işlemine ve asansörün saniyedeki konum değişimine ulaşıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 22', baslik: 'İşaret lambaları', sayfa: 76,
      sorular: [
        { no: 'a', soru: 'Ulaşılan derinliği ve 4 metrelik aralığı temsil eden tam sayılar nedir?',
          cevap: 'Derinlik <strong>−24</strong>, lamba aralığı <strong>−4</strong> (metre).' },
        { no: 'b', soru: 'Kaç lamba ile karşılaşıldığını bulmak için hangi işlem yapılır?',
          cevap: '<strong>(−24) ÷ (−4) = 6</strong> lamba' },
        { no: 'c', soru: 'Lambaların konumlarını modelde gösterip işlem sonucuyla ilişkilendiriniz.',
          cevap: 'Lambalar <strong>−4, −8, −12, −16, −20, −24</strong> metrededir; toplam <strong>6</strong> lamba vardır, bu da bölme sonucuyla aynıdır.',
          cizim: { min: -24, max: 0, adim: 4, isaretler: [{ deger: -24 }, { deger: -20 }, { deger: -16 }, { deger: -12 }, { deger: -8 }, { deger: -4 }] } },
        { no: 'ç', soru: 'Asansör 24 m\'yi 8 saniyede indiğine göre 1 saniyedeki yer değiştirme için işlem nedir?',
          cevap: '<strong>(−24) ÷ 8 = −3</strong>; asansör her saniye 3 m aşağı iner.' },
        { no: 'd', soru: '0 ile −24 arasını 8 eş parçaya ayırıp saniyedeki yer değiştirmeyi gösteriniz.',
          cevap: 'Her parça <strong>3 birim</strong> uzunluğundadır ve aşağı yönlüdür: −3, −6, −9, …, −24. Bu, (−24) ÷ 8 = −3 sonucunu doğrular.',
          cizim: { min: -24, max: 0, adim: 3, isaretler: [{ deger: -3, etiket: '1. sn' }, { deger: -24, etiket: '8. sn' }] } },
      ],
    }],
  },
  {
    slug: 'sayfa-77', sayfalar: [77], guncelleme: G,
    konu: 'Bölmede işaret kuralı ve Uygulayalım 40',
    giris: "Sayfa 77'de bölme işleminde sonucun işaretinin çarpmadaki kuralla aynı olduğunu görüyoruz. Uygulayalım 40'ta asansör, yarışma puanı gibi durumları bölme işlemiyle çözüp kendi örnek durumlarımızı yazıyoruz.",
    konuOzeti: [
      'Aynı işaretli iki tam sayının bölümü pozitiftir: (−72) ÷ (−9) = +8.',
      'Farklı işaretli iki tam sayının bölümü negatiftir: (−33) ÷ (+11) = −3.',
      'Bölme ÷, : ya da kesir çizgisiyle gösterilebilir: (−12) ÷ 2 = (−12) : 2 = −12/2 = −6.',
    ],
    etkinlikler: [
      { tur: 'Düşün-Tartış-Açıkla 22', baslik: 'Genelleme', sayfa: 77,
        sorular: [
          { no: 'e', soru: 'Bölmede sayıların işaretine göre sonuç nasıl değişir?',
            cevap: 'İşaretler <strong>aynıysa sonuç pozitif</strong>, <strong>farklıysa negatiftir</strong>. Bu kural çarpma işlemindeki kuralla aynıdır.' },
          { no: 'f', soru: '15 ÷ (−3) ve (−15) ÷ (−3) işlemlerinin sonuçları nedir?',
            cevap: '15 ÷ (−3) = <strong>−5</strong>; (−15) ÷ (−3) = <strong>+5</strong>' },
        ] },
      { tur: 'Uygulayalım 40', baslik: 'Durumdan bölmeye', sayfa: 77,
        sorular: [
          { no: 'b', soru: 'Kat arası 3 m. Giriş katındaki asansör 18 m aşağı inerse hangi kattadır?',
            cevap: '(−18) ÷ 3 = <strong>−6</strong>; asansör girişin <strong>6 kat altındadır</strong>.' },
          { no: 'c', soru: 'Her yanlışın −3 puan olduğu yarışmada −75 puan alan kaç soruya cevap vermiştir?',
            cevap: '(−75) ÷ (−3) = <strong>25 soru</strong>' },
          { no: 'ç', soru: '(−20) ÷ (+5) işlemine uygun durum yazınız.',
            cevap: 'Örnek: Bir kentte sıcaklık 5 saatte toplam 20 °C düşmüştür. Saatte ortalama değişim nedir? Sonuç: <strong>−4 °C</strong>.', ornekCevap: true },
          { no: 'd', soru: '(−100) ÷ (−10) işlemine uygun durum yazınız.',
            cevap: 'Örnek: Her yanlışın −10 puan olduğu bir oyunda −100 puan alan oyuncu kaç yanlış yapmıştır? Sonuç: <strong>10</strong>.', ornekCevap: true },
        ] },
    ],
  },
  {
    slug: 'sayfa-78', sayfalar: [78], guncelleme: G,
    konu: 'Uygulayalım 41 ve 42: Tam sayılarla bölme, serbest dalış',
    giris: "Sayfa 78'de on iki bölme işlemi yapıyor ve farklı yazılmış kesirlerden değeri eşit olanları eşleştiriyoruz. Uygulayalım 42'de serbest dalış yapan bir dalgıcın derinlik ve süre hesabını bölme ve çarpmayla buluyoruz.",
    etkinlikler: [
      { tur: 'Uygulayalım 41', baslik: 'Bölme işlemleri', sayfa: 78,
        sorular: [
          { no: '1', soru: 'Bölme işlemlerini yapınız.',
            cevap: `<ul>
<li>a) (−45) ÷ 9 = <strong>−5</strong></li>
<li>b) 0 ÷ (−15) = <strong>0</strong></li>
<li>c) (−144) ÷ (−12) = <strong>12</strong></li>
<li>ç) (+63) ÷ (−7) = <strong>−9</strong></li>
<li>d) |−180| ÷ (−5) = 180 ÷ (−5) = <strong>−36</strong></li>
<li>e) (−128) ÷ 16 = <strong>−8</strong></li>
<li>f) (−98) ÷ (−1) = <strong>98</strong></li>
<li>g) 54 ÷ (−1) = <strong>−54</strong></li>
<li>ğ) (−96) ÷ 12 ÷ (−4) = (−8) ÷ (−4) = <strong>2</strong></li>
<li>h) 112 ÷ (−4) ÷ (−7) = (−28) ÷ (−7) = <strong>4</strong></li>
<li>ı) (−49) / 49 = <strong>−1</strong></li>
<li>i) 27 / |−3| = 27 / 3 = <strong>9</strong></li>
</ul>`,
            aciklama: 'Birden fazla bölme varsa soldan sağa sırayla yapılır.' },
          { no: '2', soru: 'Değerleri eşit olan ifadeleri aynı renge boyayınız.',
            cevap: '<strong>−4 olanlar:</strong> −(72/18), −(−72/−18), 72/(−18), (−72)/18<br><strong>+4 olanlar:</strong> −(72/−18), −(−72/18), 72/18, (−72)/(−18)',
            aciklama: 'Önce kesrin kendi işareti bulunur (pay ve payda farklı işaretliyse negatif), sonra öndeki eksi varsa işaret bir kez daha değiştirilir.' },
        ] },
      { tur: 'Uygulayalım 42', baslik: 'Serbest dalış', sayfa: 78,
        sorular: [
          { no: 'a', soru: 'Dakikada 13 m inen dalgıç 78 m derinliğe kaç dakikada ulaşır?',
            cevap: '(−78) ÷ (−13) = <strong>6 dakika</strong>' },
          { no: 'b', soru: 'Aynı hızla 2 dakika daha inerse hangi derinliğe ulaşır?',
            cevap: '(−78) + 2 · (−13) = −78 + (−26) = <strong>−104</strong>; deniz seviyesinin <strong>104 m altı</strong>.',
            aciklama: 'Ya da toplam 8 dakika için 8 · (−13) = −104 olarak da bulunabilir.' },
        ] },
    ],
  },
  {
    slug: 'sayfa-79', sayfalar: [79], guncelleme: G,
    konu: 'Problem 3: Dondurucudaki sarmalar',
    giris: "Sayfa 79'da +12 °C sıcaklığındaki yaprak sarmalarının dondurucuda her 10 dakikada 3 °C soğumasını tam sayılarla modelliyoruz. 1,5 saat sonraki sıcaklığı ve −24 °C'ye ulaşmak için gereken ek süreyi buluyoruz.",
    etkinlikler: [{
      tur: 'Problem 3', baslik: 'Soğuma problemi', sayfa: 79,
      sorular: [
        { no: 'a', soru: 'Problemdeki nicelikleri belirleyip tam sayılarla ifade ediniz.',
          cevap: 'Başlangıç sıcaklığı <strong>+12 °C</strong>, her 10 dakikadaki değişim <strong>−3 °C</strong>, toplam süre <strong>90 dakika</strong> (1,5 saat).' },
        { no: 'b', soru: 'Geçen sürenin sıcaklığa etkisi nedir?',
          cevap: 'Süre arttıkça sıcaklık <strong>düzenli olarak azalır</strong>: her 10 dakikada 3 °C.' },
        { no: 'c', soru: 'Zaman-sıcaklık modelini doldurunuz.',
          cevap: '0, 10, 20, …, 90. dakikalara karşılık sıcaklıklar: 12, 9, 6, 3, 0, −3, −6, −9, −12, <strong>−15</strong> °C.' },
        { no: 'ç', soru: 'Son sıcaklığı bulmak için hangi işlemler yapılır?',
          cevap: '90 ÷ 10 = 9 aralık; 9 · (−3) = −27; 12 + (−27) = <strong>−15 °C</strong>.',
          cizim: { min: -15, max: 12, adim: 3, isaretler: [{ deger: 12, etiket: 'Başlangıç' }, { deger: -15, etiket: '90. dk' }] } },
        { no: 'd', soru: 'Sarmaların −24 °C\'ye ulaşması için 90 dakikadan sonra kaç dakika daha gerekir?',
          cevap: '(−24) − (−15) = −9; (−9) ÷ (−3) = 3 aralık; 3 · 10 = <strong>30 dakika</strong>.' },
        { no: 'e', soru: 'Aynı stratejiyle çözülebilecek yeni bir problem yazınız.',
          cevap: 'Örnek: Sıcaklığı 20 °C olan su, buzdolabında her 15 dakikada 2 °C soğumaktadır. 2 saat sonra suyun sıcaklığı kaç °C olur? (Cevap: 120 ÷ 15 = 8; 8 · (−2) = −16; 20 + (−16) = 4 °C)', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-80', sayfalar: [80], guncelleme: G,
    konu: 'Problem 4: Dağcı ve yükselti',
    giris: "Sayfa 80'de her 100 metre yükselişte havanın 1 °C soğuduğu bir dağda bir dağcının tırmanışını inceliyoruz. Saatteki yükselti değişimini ve süreyi kullanarak tırmanış ile inişte gidilen yolu ve sıcaklık değişimini modelliyoruz.",
    etkinlikler: [{
      tur: 'Problem 4', baslik: 'Tırmanış ve iniş modeli', sayfa: 80,
      sorular: [
        { no: 'a', soru: 'Problemdeki nicelikleri ve anlamlarını belirleyiniz.',
          cevap: 'K noktasındaki sıcaklık <strong>+2 °C</strong>; her 100 m yükselişte sıcaklık <strong>−1 °C</strong>; tırmanışta saatte <strong>+300 m</strong>, 4 saat; inişte saatte <strong>−400 m</strong>, 2 saat.' },
        { no: 'b', soru: 'Zaman, gidilen yol ve sıcaklık arasındaki ilişki nedir?',
          cevap: 'Gidilen yükselti = saatlik değişim × süre. Yükseldikçe sıcaklık düşer, alçaldıkça sıcaklık artar; her 100 m için 1 °C.' },
        { no: 'c', soru: 'Tırmanış ve iniş modellerini doldurunuz.',
          cevap: '<strong>Tırmanırken:</strong> 4 saat; 4 · (+300) = <strong>+1200 m</strong>; 1200 ÷ 100 = 12, sıcaklık değişimi <strong>−12 °C</strong>.<br><strong>İnerken:</strong> 2 saat; 2 · (−400) = <strong>−800 m</strong>; 800 ÷ 100 = 8, sıcaklık değişimi <strong>+8 °C</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-81', sayfalar: [81], guncelleme: G,
    konu: 'Problem 4 (devamı): M noktasının sıcaklığı',
    giris: "Sayfa 81'de dağcının ulaştığı M noktasındaki sıcaklığı işlem sırasıyla buluyor, kitaptaki yükselti farkı stratejisiyle karşılaştırıyoruz. Deniz seviyesindeki sıcaklığı ve su altındaki basınçla ilgili bir problem yazmayı da çözüyoruz.",
    etkinlikler: [{
      tur: 'Problem 4', baslik: 'Çözüm ve yeni problemler', sayfa: 81,
      sorular: [
        { no: 'ç', soru: 'M noktasındaki sıcaklığı bulmak için işlemleri sırasıyla yapınız.',
          cevap: 'L noktası: 2 + (−12) = <strong>−10 °C</strong>. M noktası: −10 + (+8) = <strong>−2 °C</strong>.',
          aciklama: 'Kontrol: K ile M arasındaki yükselti farkı 1200 − 800 = 400 m, bu 4 °C soğuma demektir: 2 + (−4) = −2 °C.' },
        { no: 'd', soru: 'Verilen stratejiyi kendi stratejinizle karşılaştırınız.',
          cevap: 'Örnek cevap: Kitaptaki strateji yalnızca K ile M arasındaki net yükselti farkına baktığı için daha kısadır. Adım adım yöntem ise L noktasındaki sıcaklığı da gösterdiği için daha fazla bilgi verir. İkisi de −2 °C sonucunu verir.', ornekCevap: true },
        { no: 'e', soru: 'M noktasının yükseltisi 700 m ise deniz seviyesindeki sıcaklık kaç °C\'dir?',
          cevap: '700 ÷ 100 = 7; deniz seviyesine inerken sıcaklık 7 °C artar: −2 + 7 = <strong>5 °C</strong>.' },
        { no: 'f', soru: '(−60) : (−10) = 6; 6 · 1 = 6; 6 + 1 = 7 atm çözümüne uygun bir problem yazınız.',
          cevap: 'Örnek: Deniz seviyesinde basınç yaklaşık 1 atm\'dir ve her 10 m derinlikte 1 atm artar. Deniz seviyesinin 60 m altına dalan bir dalgıcın üzerindeki basınç kaç atm olur? (Cevap: 7 atm)', ornekCevap: true },
      ],
    }],
  },
];
